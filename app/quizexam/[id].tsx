// import { useGetSingleExamQuery } from "@/redux/api/examApi";
// import { useGetMyQuestionsEnrollHistoryQuery } from "@/redux/api/questionsApi";
// import {
//   useExamResultQuery,
//   useSubmitExamUserMutation,
// } from "@/redux/api/resultApi";
// import { useAppSelector } from "@/redux/hooks";
// import { RootState } from "@/redux/store";
// import { useLocalSearchParams } from "expo-router";
// import { useState } from "react";
// import { Modal } from "react-native";
// import {
//   Alert,
//   Button,
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
// } from "react-native";
// import { ActivityIndicator } from "react-native-paper";

// const QuizExam = () => {
//   const user = useAppSelector((state: RootState) => state.auth.user);
//   const { id } = useLocalSearchParams<{ id: string }>();
//   const [submitExamUser] = useSubmitExamUserMutation();
//   const { data, isLoading } = useGetMyQuestionsEnrollHistoryQuery(id);
//   const [selectedOptions, setSelectedOptions] = useState<{
//     [key: string]: string;
//   }>({});
//   const [quizSubmitted, setQuizSubmitted] = useState(false);

//   const [quizResult, setQuizResult] = useState<{
//     correct: number;
//     wrong: number;
//     total: number;
//     message: string;
//   } | null>(null);

//   const {
//     data: exam,
//     isLoading: loading,
//     isError: error,
//   } = useGetSingleExamQuery(id);
//   const { data: examResult } = useExamResultQuery({
//     exam_type: 0,
//     exam_id: id,
//     user_id: user?.userId,
//   });
//   const handleOptionSelect = (questionId: string, selectedKey: string) => {
//     setSelectedOptions((prev) => ({
//       ...prev,
//       [questionId]: selectedKey,
//     }));
//   };
//   const handleSubmit = async () => {
//     if (examResult?.exams) {
//       Alert.alert("Already Submitted", "You have already submitted this quiz.");
//       return;
//     }
//     const totalQuestions = data?.data?.length || 0;

//     let totalCorrectAnswers = 0;
//     const answers = data?.data?.map((quiz: any) => {
//       const selectedOption = selectedOptions[quiz.id];
//       const correctAnswer = quiz.correct_answer;

//       const isCorrect = selectedOption === correctAnswer;
//       if (isCorrect) totalCorrectAnswers++;

//       return {
//         question: quiz.question,
//         correct_answer: correctAnswer,
//         options: quiz.options.map((opt: any) => Object.values(opt)[0]),
//         answer: selectedOption || "No answer given",
//         is_correct: isCorrect ? 1 : 0,
//       };
//     });

//     const totalWrongAnswers = totalQuestions - totalCorrectAnswers;

//     const payload = {
//       user_id: user?.userId,
//       exam_id: id,
//       exam_type: "0",
//       answer: JSON.stringify(answers),
//       total_marks: totalQuestions,
//       total_correct_answer: totalCorrectAnswers,
//       total_wrong_answer: totalWrongAnswers,
//       isApproved: true,
//     };

//     try {
//       const response = await submitExamUser(payload).unwrap(); // Use `.unwrap()` if you're using RTK Query
//       if (response) {
//         const isPassed = totalCorrectAnswers / totalQuestions >= 0.7;
//         const message = isPassed
//           ? "🎉 Congratulations! You passed the quiz!"
//           : "❌Our MCQ requirements is 70% of its total mark you should gain to pass . Sorry, you didn’t pass. Try again next time!";

//         setQuizResult({
//           correct: totalCorrectAnswers,
//           wrong: totalWrongAnswers,
//           total: totalQuestions,
//           message,
//         });

//         setQuizSubmitted(true);
//       }
//     } catch (err) {
//       console.error("Submission failed:", err);
//       Alert.alert("Submission Failed", "Please try again.");
//     }
//   };

//   return (
//     <ScrollView style={{ padding: 16 }}>
//       {isLoading || loading ? (
//         <ActivityIndicator size="large" />
//       ) : (
//         <>
//           {data?.data?.map((quiz: any, index: number) => (
//             <View key={quiz.id} style={styles.questionContainer}>
//               <Text style={styles.questionText}>
//                 {index + 1}. {quiz.question}
//               </Text>

//               {quiz.options?.map((option: object, idx: number) => {
//                 const key = Object.keys(option)[0];
//                 const value = option[key];
//                 const isSelected = selectedOptions[quiz.id] === key;

//                 return (
//                   <TouchableOpacity
//                     key={idx}
//                     style={[
//                       styles.optionContainer,
//                       isSelected && styles.optionSelected,
//                     ]}
//                     onPress={() => handleOptionSelect(quiz.id, key)}
//                   >
//                     <View
//                       style={[
//                         styles.radioCircle,
//                         isSelected && styles.radioCircleSelected,
//                       ]}
//                     />
//                     <Text style={styles.optionText}>{value}</Text>
//                   </TouchableOpacity>
//                 );
//               })}
//             </View>
//           ))}

//           <View style={styles.submitButtonContainer}>
//             <Button title="Submit Quiz" onPress={handleSubmit}   disabled={!!examResult?.exams} />
//           </View>
//         </>
//       )}
//       <Modal
//         visible={quizSubmitted}
//         transparent={true}
//         animationType="slide"
//         onRequestClose={() => setQuizSubmitted(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>{quizResult?.message}</Text>
//             <Text>Total Questions: {quizResult?.total}</Text>
//             <Text>✅ Correct Answers: {quizResult?.correct}</Text>
//             <Text>❌ Wrong Answers: {quizResult?.wrong}</Text>

//             <TouchableOpacity
//               style={styles.closeButton}
//               onPress={() => setQuizSubmitted(false)}
//             >
//               <Text style={{ color: "#fff", fontWeight: "bold" }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </ScrollView>
//   );
// };
// const styles = StyleSheet.create({
//   timerContainer: {
//     alignSelf: "flex-end",
//     backgroundColor: "transparent",
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 4,
//     marginBottom: 8,
//   },
//   timerWarning: {
//     backgroundColor: "#ef4444", // Tailwind red-500
//   },
//   timerText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#000",
//   },
//   questionContainer: {
//     marginBottom: 24,
//     padding: 12,
//     backgroundColor: "#f9fafb", // Tailwind gray-100
//     borderRadius: 8,
//   },
//   questionText: {
//     fontSize: 16,
//     fontWeight: "700",
//     marginBottom: 12,
//   },
//   optionContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 10,
//     paddingHorizontal: 8,
//     borderWidth: 1,
//     borderColor: "#d1d5db", // Tailwind gray-300
//     borderRadius: 6,
//     marginBottom: 8,
//   },
//   optionSelected: {
//     backgroundColor: "#bfdbfe", // Tailwind blue-200
//     borderColor: "#3b82f6", // Tailwind blue-500
//   },
//   radioCircle: {
//     height: 20,
//     width: 20,
//     borderRadius: 10,
//     borderWidth: 2,
//     borderColor: "#6b7280", // Tailwind gray-500
//     marginRight: 12,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   radioCircleSelected: {
//     borderColor: "#3b82f6",
//     backgroundColor: "#3b82f6",
//   },
//   optionText: {
//     fontSize: 16,
//   },
//   submitButtonContainer: {
//     marginVertical: 20,
//     marginHorizontal: 12,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: "rgba(0, 0, 0, 0.5)",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   modalContent: {
//     backgroundColor: "white",
//     padding: 24,
//     borderRadius: 12,
//     width: "80%",
//     alignItems: "center",
//     elevation: 5,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 16,
//     textAlign: "center",
//   },
//   closeButton: {
//     marginTop: 20,
//     backgroundColor: "#3b82f6", // Tailwind blue-500
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 6,
//   },
// });

// export default QuizExam;
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Animated,
  Dimensions,
  Alert,
} from "react-native";
import {
  Text,
  Surface,
  Button,
  ActivityIndicator,
  useTheme,
  Card,
  RadioButton,
  ProgressBar,
  Chip,
  Portal,
  Modal,
  IconButton,
} from "react-native-paper";
import { useGetSingleExamQuery } from "@/redux/api/examApi";
import { useGetMyQuestionsEnrollHistoryQuery } from "@/redux/api/questionsApi";
import {
  useExamResultQuery,
  useSubmitExamUserMutation,
} from "@/redux/api/resultApi";
import { useAppSelector } from "@/redux/hooks";
import { RootState } from "@/redux/store";
import { useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router";
const { width } = Dimensions.get("window");

const EnhancedQuizExam = () => {
  const user = useAppSelector((state: RootState) => state.auth.user);
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();

  const [submitExamUser] = useSubmitExamUserMutation();
  const { data, isLoading } = useGetMyQuestionsEnrollHistoryQuery(id);
  const [selectedOptions, setSelectedOptions] = useState<{
    [key: string]: string;
  }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [quizResult, setQuizResult] = useState<{
    correct: number;
    wrong: number;
    total: number;
    message: string;
  } | null>(null);

  const {
    data: exam,
    isLoading: loading,
    isError: error,
  } = useGetSingleExamQuery(id);

  const { data: examResult } = useExamResultQuery({
    exam_type: 0,
    exam_id: id,
    user_id: user?.userId,
  });

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const questionCardAnims = useRef<Animated.Value[]>([]).current;

  // Initialize question animations
  useEffect(() => {
    if (data?.data) {
      data.data.forEach((_, index) => {
        if (!questionCardAnims[index]) {
          questionCardAnims[index] = new Animated.Value(0);
        }
      });
    }
  }, [data]);

  // Entry animations
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 80,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    // Animate progress bar
    if (data?.data) {
      const progress = Object.keys(selectedOptions).length / data.data.length;
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [selectedOptions, data]);

  // Animate question cards
  useEffect(() => {
    if (data?.data) {
      data.data.forEach((_, index) => {
        if (questionCardAnims[index]) {
          Animated.timing(questionCardAnims[index], {
            toValue: 1,
            duration: 600,
            delay: index * 100,
            useNativeDriver: true,
          }).start();
        }
      });
    }
  }, [data]);

  const handleOptionSelect = (questionId: string, selectedKey: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [questionId]: selectedKey,
    }));

    // Animate selection
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };
  const submittedExams = examResult?.exams?.data?.data || [];
  const alreadySubmitted = submittedExams.length > 0;
  const handleSubmit = async () => {
    if (alreadySubmitted) {
      Alert.alert("Already Submitted", "You have already submitted this quiz.");
      return;
    }

    const totalQuestions = data?.data?.length || 0;
    const answeredQuestions = Object.keys(selectedOptions).length;

    if (answeredQuestions < totalQuestions) {
      Alert.alert(
        "Incomplete Quiz",
        `You have answered ${answeredQuestions} out of ${totalQuestions} questions. Submit anyway?`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Submit", onPress: () => performSubmit() },
        ]
      );
      return;
    }

    performSubmit();
  };

  const performSubmit = async () => {
    const totalQuestions = data?.data?.length || 0;
    let totalCorrectAnswers = 0;

    const answers = data?.data?.map((quiz: any) => {
      const selectedOption = selectedOptions[quiz.id];
      const correctAnswer = quiz.correct_answer;
      const isCorrect = selectedOption === correctAnswer;
      if (isCorrect) totalCorrectAnswers++;

      return {
        question: quiz.question,
        correct_answer: correctAnswer,
        options: quiz.options.map((opt: any) => Object.values(opt)[0]),
        answer: selectedOption || "No answer given",
        is_correct: isCorrect ? 1 : 0,
      };
    });

    const totalWrongAnswers = totalQuestions - totalCorrectAnswers;

    const payload = {
      user_id: user?.userId,
      exam_id: id,
      exam_type: "0",
      answer: JSON.stringify(answers),
      total_marks: totalQuestions,
      total_correct_answer: totalCorrectAnswers,
      total_wrong_answer: totalWrongAnswers,
      isApproved: true,
    };

    try {
      const response = await submitExamUser(payload).unwrap();
      if (response) {
        const isPassed = totalCorrectAnswers / totalQuestions >= 0.7;
        const message = isPassed
          ? "🎉 Congratulations! You passed the quiz!"
          : "❌ Our MCQ requirements is 70% of its total mark you should gain to pass. Sorry, you didn't pass. Try again next time!";

        setQuizResult({
          correct: totalCorrectAnswers,
          wrong: totalWrongAnswers,
          total: totalQuestions,
          message,
        });

        setQuizSubmitted(true);
      }
    } catch (err) {
      console.error("Submission failed:", err);
      Alert.alert("Submission Failed", "Please try again.");
    }
  };

  const getProgressPercentage = () => {
    if (!data?.data) return 0;
    return Object.keys(selectedOptions).length / data.data.length;
  };

  const getAnsweredCount = () => {
    return Object.keys(selectedOptions).length;
  };


  if (isLoading || loading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <Surface style={styles.loadingSurface} elevation={4}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text
            variant="bodyLarge"
            style={{ marginTop: 16, color: theme.colors.onSurface }}
          >
            Loading quiz questions...
          </Text>
        </Surface>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        {/* Header with Progress */}
        <Surface
          style={[
            styles.headerSurface,
            { backgroundColor: theme.colors.surface },
          ]}
          elevation={3}
        >
          <View style={styles.headerContent}>
            <Text
              variant="titleLarge"
              style={[styles.quizTitle, { color: theme.colors.onSurface }]}
            >
              Quiz Examination
            </Text>
            <View style={styles.progressContainer}>
              <Text
                variant="bodyMedium"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Progress: {getAnsweredCount()}/{data?.data?.length || 0}
              </Text>
              <ProgressBar
                progress={getProgressPercentage()}
                color={theme.colors.primary}
                style={styles.progressBar}
              />
            </View>
            <View style={styles.chipContainer}>
              <Chip icon="help-circle" mode="outlined" compact>
                {data?.data?.length || 0} Questions
              </Chip>
              <Chip
                icon="check-circle"
                mode={
                  getAnsweredCount() === data?.data?.length
                    ? "flat"
                    : "outlined"
                }
                compact
              >
                {getAnsweredCount()} Answered
              </Chip>
            </View>
          </View>
        </Surface>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {data?.data?.map((quiz: any, index: number) => (
            <Animated.View
              key={quiz.id}
              style={[
                {
                  opacity: questionCardAnims[index] || 1,
                  transform: [
                    {
                      translateY:
                        questionCardAnims[index]?.interpolate({
                          inputRange: [0, 1],
                          outputRange: [50, 0],
                        }) || 0,
                    },
                  ],
                },
              ]}
            >
              <QuestionCard
                quiz={quiz}
                index={index}
                selectedOptions={selectedOptions}
                onOptionSelect={handleOptionSelect}
                theme={theme}
              />
            </Animated.View>
          ))}

          {/* Submit Button */}
          <Surface style={styles.submitContainer} elevation={2}>
            <Button
              mode="contained"
              icon="send"
              onPress={handleSubmit}
              disabled={alreadySubmitted}
              style={[
                styles.submitButton,
                {
                  backgroundColor: alreadySubmitted
                    ? theme.colors.surfaceDisabled // 💡 Greyed out style when disabled
                    : theme.colors.primary, // 💡 Active button color
                },
              ]}
              contentStyle={styles.submitButtonContent}
            >
              {alreadySubmitted ? "Already Submitted" : "Submit Quiz"}
            </Button>

            {!alreadySubmitted && (
              <Text
                variant="bodySmall"
                style={[
                  styles.submitHint,
                  { color: theme.colors.onSurfaceVariant },
                ]}
              >
                Make sure you've answered all questions before submitting
              </Text>
            )}
          </Surface>
        </ScrollView>
      </Animated.View>

      {/* Result Modal */}
      <Portal>
        <Modal
          visible={quizSubmitted}
          onDismiss={() => setQuizSubmitted(false)}
          contentContainerStyle={[
            styles.modalContainer,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <ResultModal
            result={quizResult}
            theme={theme}
            onClose={() => setQuizSubmitted(false)}
          />
        </Modal>
      </Portal>
    </View>
  );
};

const QuestionCard = ({
  quiz,
  index,
  selectedOptions,
  onOptionSelect,
  theme,
}) => {
  const isAnswered = selectedOptions[quiz.id];

  return (
    <Card
      style={[
        styles.questionCard,
        {
          backgroundColor: theme.colors.surface,
          borderLeftWidth: 4,
          borderLeftColor: isAnswered
            ? theme.colors.primary
            : theme.colors.outline,
        },
      ]}
      elevation={isAnswered ? 4 : 2}
    >
      <Card.Content style={styles.questionContent}>
        <View style={styles.questionHeader}>
          <Chip icon="help-circle" mode="outlined" compact>
            Question {index + 1}
          </Chip>
          {isAnswered && (
            <Chip icon="check" mode="flat" compact>
              Answered
            </Chip>
          )}
        </View>

        <Text
          variant="titleMedium"
          style={[styles.questionText, { color: theme.colors.onSurface }]}
        >
          {quiz.question}
        </Text>

        <RadioButton.Group
          onValueChange={(value) => onOptionSelect(quiz.id, value)}
          value={selectedOptions[quiz.id] || ""}
        >
          {quiz.options?.map((option: object, idx: number) => {
            const key = Object.keys(option)[0];
            const value = option[key];

            return (
              <Surface
                key={idx}
                style={[
                  styles.optionSurface,
                  selectedOptions[quiz.id] === key &&
                    styles.selectedOptionSurface,
                  {
                    backgroundColor:
                      selectedOptions[quiz.id] === key
                        ? theme.colors.primaryContainer
                        : theme.colors.surface,
                  },
                ]}
                elevation={selectedOptions[quiz.id] === key ? 2 : 0}
              >
                <RadioButton.Item
                  label={value}
                  value={key}
                  labelStyle={[
                    styles.optionLabel,
                    {
                      color:
                        selectedOptions[quiz.id] === key
                          ? theme.colors.onPrimaryContainer
                          : theme.colors.onSurface,
                    },
                  ]}
                  style={styles.radioItem}
                />
              </Surface>
            );
          })}
        </RadioButton.Group>
      </Card.Content>
    </Card>
  );
};

const ResultModal = ({ result, theme, onClose }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const isPassed = result && result.correct / result.total >= 0.7;

  return (
    <Animated.View
      style={[
        styles.resultModalContent,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.resultHeader}>
        <Text
          variant="headlineSmall"
          style={[styles.resultTitle, { color: theme.colors.onSurface }]}
        >
          {isPassed ? "🎉 Congratulations!" : "📚 Keep Learning!"}
        </Text>
        <IconButton
          icon="close"
          onPress={onClose}
          iconColor={theme.colors.onSurface}
        />
      </View>

      <Surface style={styles.resultSurface} elevation={1}>
        <Text style={[styles.resultMessage, { color: theme.colors.onSurface }]}>
          {result?.message}
        </Text>
      </Surface>

      <View style={styles.resultStats}>
        <View style={styles.statItem}>
          <Text
            variant="headlineMedium"
            style={[styles.statNumber, { color: theme.colors.primary }]}
          >
            {result?.total}
          </Text>
          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            Total Questions
          </Text>
        </View>

        <View style={styles.statItem}>
          <Text
            variant="headlineMedium"
            style={[styles.statNumber, { color: "#4CAF50" }]}
          >
            {result?.correct}
          </Text>
          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            ✅ Correct
          </Text>
        </View>

        <View style={styles.statItem}>
          <Text
            variant="headlineMedium"
            style={[styles.statNumber, { color: "#F44336" }]}
          >
            {result?.wrong}
          </Text>
          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            ❌ Wrong
          </Text>
        </View>
      </View>

      <Button
        mode="contained"
        onPress={onClose}
        style={styles.closeButton}
        contentStyle={styles.closeButtonContent}
      >
        Close
      </Button>
    </Animated.View>
  );
};

export default EnhancedQuizExam;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  loadingSurface: {
    padding: 32,
    borderRadius: 16,
    alignItems: "center",
    minWidth: 200,
  },
  headerSurface: {
    padding: 20,
    margin: 16,
    marginBottom: 8,
    borderRadius: 16,
  },
  headerContent: {
    gap: 12,
  },
  quizTitle: {
    fontWeight: "bold",
    textAlign: "center",
  },
  progressContainer: {
    gap: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  chipContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 8,
  },
  questionCard: {
    marginBottom: 20,
    borderRadius: 16,
  },
  questionContent: {
    padding: 20,
  },
  questionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  questionText: {
    marginBottom: 20,
    fontWeight: "600",
    lineHeight: 24,
  },
  optionSurface: {
    borderRadius: 12,
    marginVertical: 4,
    overflow: "hidden",
  },
  selectedOptionSurface: {
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.1)",
  },
  radioItem: {
    paddingVertical: 8,
  },
  optionLabel: {
    fontSize: 16,
    lineHeight: 20,
  },
  submitContainer: {
    padding: 20,
    borderRadius: 16,
    marginTop: 20,
  },
  submitButton: {
    borderRadius: 12,
  },
  submitButtonContent: {
    paddingVertical: 12,
  },
  submitHint: {
    textAlign: "center",
    marginTop: 12,
    fontStyle: "italic",
  },
  modalContainer: {
    margin: 20,
    borderRadius: 20,
    padding: 0,
    maxHeight: "80%",
  },
  resultModalContent: {
    padding: 24,
  },
  resultHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  resultTitle: {
    fontWeight: "bold",
  },
  resultSurface: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  resultMessage: {
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
  },
  resultStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 24,
  },
  statItem: {
    alignItems: "center",
    gap: 8,
  },
  statNumber: {
    fontWeight: "bold",
  },
  closeButton: {
    borderRadius: 12,
  },
  closeButtonContent: {
    paddingVertical: 8,
  },
});
