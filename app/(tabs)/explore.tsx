import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { ActivityIndicator, Button } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

import { useGetQuestionsOfAnExamQuery } from "@/redux/api/questionsApi";
import {
  useExamResultQuery,
  useSubmitExamUserMutation,
} from "@/redux/api/resultApi";
import { useGetMyExamPaymentQuery } from "@/redux/api/examApi";
import { useAppSelector } from "@/redux/hooks";
import { RootState } from "@/redux/store";

// Types
type Exam = {
  _id: string;
  id: string;
  title: string;
  course_id?: { title: string };
  fee: number;
  exam_type: string; // "0" | "1"
  total_marks: number;
  is_active: boolean;
};

type Payment = {
  _id: string;
  trx_id: string;
  exam_id: Exam;
  createdAt: string;
};

type QuestionMark = {
  mark_obtained: number;
};

type ExamResult = {
  _id: string;
  exam_id: Exam;
  question_mark: QuestionMark[];
  total_marks: number;
};
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useRouter } from "expo-router";

function isFetchBaseQueryError(error: unknown): error is FetchBaseQueryError {
  return typeof error === "object" && error !== null && "data" in error;
}

const MyExamsScreen = () => {
  const user = useAppSelector((state: RootState) => state.auth.user);
  const { data: payments, isLoading, isError } = useGetMyExamPaymentQuery({});
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [pdfUrl, setPdfUrl] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [viewQuestionsModal, setViewQuestionsModal] = useState(false);
  const router = useRouter();

  const { data: examResultData } = useExamResultQuery({
    user_id: user?.userId,
  });
  const allExamResults = examResultData?.exams?.data || [];

  const [submitExamUser] = useSubmitExamUserMutation();

  const handlePdfSubmit = async () => {
    if (!pdfUrl) {
      Alert.alert("⚠️ Invalid PDF", "Please enter a valid public PDF URL.");
      return;
    }

    try {
      const payload = {
        user_id: user?.userId,
        exam_id: selectedExam?._id,
        exam_type: selectedExam?.exam_type,
        answer: pdfUrl,
        question_id: selectedExam?.id,
        question_mark: [],
        total_marks: selectedExam?.total_marks,
        total_correct_answer: 0,
        total_wrong_answer: 0,
        isApproved: false,
      };

      const result = await submitExamUser(payload);
      const response = result?.data;
      const error = result?.error;

      if (response?.success) {
        Alert.alert("✅ Success", "Your answer was submitted successfully.");
        setModalVisible(false);
        setPdfUrl("");
        return;
      }

      let errorMessage = "";
      if (isFetchBaseQueryError(error)) {
        errorMessage =
          (error.data as any)?.message ||
          (error.error as any)?.data?.message ||
          "";
      }

      if (errorMessage?.includes("E11000 duplicate key error")) {
        Alert.alert(
          "⚠️ Already Submitted",
          "You have already submitted your answer for this exam."
        );
      } else {
        Alert.alert("❌ Submission Failed", "Please try again.");
      }
    } catch (err) {
      console.error("Error submitting PDF:", err);
      Alert.alert("❌ Error", "Unexpected error occurred.");
    }
  };
  const getUserResultForExam = (examId: string) => {
    return allExamResults?.data?.find(
      (result: ExamResult) => result.exam_id?._id === examId
    );
  };
  const handleCoursePress = (courseId: string) => {
    router.push({
      pathname: "/quizexam/[id]",
      params: { id: courseId },
    });
  };

  const renderExamItem = ({ item }: { item: Payment }) => {
    const exam = item.exam_id;
    const date = new Date(item.createdAt).toLocaleDateString();
    const isQuiz = exam.exam_type === "0";

    if (!exam?.is_active) {
      return (
        <View style={styles.inactiveExam}>
          <Text style={styles.inactiveText}>
            ⚠️ {exam.title} is currently inactive.
          </Text>
        </View>
      );
    }

    const result = getUserResultForExam(exam._id);
    const obtainedMark =
      result?.question_mark?.reduce(
        (acc: number, q: QuestionMark) => acc + q.mark_obtained,
        0
      ) || 0;
    return (
      <View style={styles.card}>
        <Text style={styles.title}>{exam.title}</Text>
        <Text>📚 {exam.course_id?.title}</Text>
        <Text>💰 Fee: {exam.fee}</Text>
        <Text>📅 Date: {date}</Text>
        <Text>🧾 Type: {isQuiz ? "Quiz" : "Written"}</Text>
        <Text>🧾 TX ID: {item.trx_id}</Text>
        {result ? (
          <Text style={{ marginTop: 8, fontWeight: "bold", color: "#2563eb" }}>
            🎯 Your Result:{" "}
            {isQuiz
              ? `${result.total_correct_answer} / ${result.total_marks}`
              : `${obtainedMark} / ${result.total_marks}`}
          </Text>
        ) : (
          <Text style={{ marginTop: 8, color: "#999" }}>
            📤 Not submitted yet
          </Text>
        )}

        <View style={styles.buttonGroup}>
          {!isQuiz ? (
            <>
              <Button
                mode="contained"
                style={styles.button}
                onPress={() => {
                  setSelectedExam(exam);
                  setViewQuestionsModal(true);
                }}
              >
                View Questions
              </Button>
              <Button
                mode="outlined"
                style={styles.button}
                onPress={() => {
                  setSelectedExam(exam);
                  setModalVisible(true);
                }}
              >
                Submit PDF Answer
              </Button>
            </>
          ) : (
            <Button mode="contained" onPress={() => handleCoursePress(exam.id)}>
              Take Quiz
            </Button>
          )}
        </View>
      </View>
    );
  };

  const { data: questionsData } = useGetQuestionsOfAnExamQuery(
    selectedExam?._id,
    { skip: !viewQuestionsModal }
  );

  const isLink = (text: string) => /^https?:\/\//i.test(text);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>🎓 My Exams</Text>

        {isLoading ? (
          <ActivityIndicator size="large" />
        ) : isError ? (
          <Text style={styles.errorText}>❌ Error loading exams</Text>
        ) : payments?.payments?.data?.length === 0 ? (
          <Text style={styles.noDataText}>
            You haven't purchased any exams.
          </Text>
        ) : (
          <FlatList
            data={payments?.payments?.data}
            keyExtractor={(item) => item._id}
            renderItem={renderExamItem}
            contentContainerStyle={styles.list}
          />
        )}
      </View>

      {/* Submit PDF Modal */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>📤 Submit Your PDF Answer</Text>
          <Text style={styles.warningText}>
            ⚠️ Please make sure the link is public and accessible. You can only
            submit once.
          </Text>
          <TextInput
            placeholder="Paste your public PDF URL"
            value={pdfUrl}
            onChangeText={setPdfUrl}
            style={styles.input}
            keyboardType="url"
          />
          <View style={styles.buttonRow}>
            <Button mode="contained" onPress={handlePdfSubmit}>
              ✅ Submit
            </Button>
            <Button onPress={() => setModalVisible(false)} color="#ff4444">
              ❌ Cancel
            </Button>
          </View>
        </View>
      </Modal>

      {/* View Questions Modal */}
      <Modal visible={viewQuestionsModal} animationType="slide">
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Questions</Text>
          {questionsData?.data?.length > 0 ? (
            <FlatList
              data={questionsData.data}
              keyExtractor={(item) => item._id}
              renderItem={({ item }) => (
                <View style={styles.card}>
                  {isLink(item.question) ? (
                    <TouchableOpacity
                      onPress={() => Linking.openURL(item.question)}
                    >
                      <Text style={{ color: "#2563eb", fontWeight: "bold" }}>
                        🔗 View PDF Question
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <Text>{item.question}</Text>
                  )}
                  <Text>📝 Mark: {item.mark}</Text>
                </View>
              )}
            />
          ) : (
            <Text>No questions available</Text>
          )}
          <Button onPress={() => setViewQuestionsModal(false)}>Close</Button>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default MyExamsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  container: {
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  list: {
    paddingBottom: 80,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  buttonGroup: {
    marginTop: 10,
    gap: 10,
  },
  button: {
    marginVertical: 5,
  },
  errorText: {
    color: "red",
    textAlign: "center",
  },
  noDataText: {
    textAlign: "center",
    color: "#555",
    fontSize: 16,
  },
  modalContent: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 20,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 20,
    padding: 12,
    borderRadius: 6,
  },
  inactiveExam: {
    padding: 16,
    backgroundColor: "#ffe4e1",
    marginBottom: 10,
    borderRadius: 6,
  },
  inactiveText: {
    color: "#b22222",
    fontWeight: "bold",
  },
  warningText: {
    backgroundColor: "#fff3cd",
    color: "#856404",
    padding: 10,
    marginBottom: 15,
    borderRadius: 6,
    fontSize: 14,
    lineHeight: 20,
    borderWidth: 1,
    borderColor: "#ffeeba",
  },
  buttonRow: {
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "center",
  },
});
