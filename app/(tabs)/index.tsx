// import React from "react";
// import {
//   View,
//   ScrollView,
//   Linking,
//   StyleSheet,
// } from "react-native";
// import {
//   Text,
//   Card,
//   Button,
//   ActivityIndicator,
//   useTheme,
// } from "react-native-paper";
// import { useGetMyCourseSubscriptionsHistoryQuery } from "@/redux/api/courseApi";
// import EmptyContent from "@/components/EmptyContent/EmptyContent";
// import Timer from "@/components/Timer/Timer";
// import { useRouter } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context"; // ✅ Use this instead of deprecated one

// type CourseSubscription = {
//   _id: string;
//   expire_date: string;
//   course_id: {
//     _id: string;
//     title: string;
//     banner: string;
//     routine?: string;
//     sub_category_id: {
//       title: string;
//       category_id: {
//         title: string;
//       };
//     };
//   };
// };

// type APIResponse = {
//   courseSubscription: {
//     data: CourseSubscription[];
//   };
// };

// export default function Index() {
//   const { data, isLoading, isError } = useGetMyCourseSubscriptionsHistoryQuery({});
//   const courseSubs = (data as APIResponse)?.courseSubscription?.data;
//   const theme = useTheme();
//   const router = useRouter();

//   const handleRoutinePress = (url: string) => {
//     Linking.openURL(url).catch((err) => console.error("Failed to open URL:", err));
//   };

//   const handleCoursePress = (courseId: string) => {
//     router.push({
//       pathname: "/course-details/[id]",
//       params: { id: courseId },
//     });
//   };

//   if (isLoading) {
//     return (
//       <View style={styles.centered}>
//         <ActivityIndicator animating={true} size="large" />
//       </View>
//     );
//   }

//   if (!isLoading && isError) {
//     return (
//       <View style={styles.centered}>
//         <Text style={styles.errorText}>এখনও কোনো কোর্স কেনা হয়নি</Text>
//       </View>
//     );
//   }

//   if (!isLoading && !isError && (!courseSubs || courseSubs.length === 0)) {
//     return <EmptyContent />;
//   }

//   return (
//     <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
//       <ScrollView contentContainerStyle={styles.container}>
//         {courseSubs?.map((item) => (
//           <Card key={item._id} style={styles.card}>
//             <Card.Title
//               title={item.course_id.title}
//               subtitle={`${item.course_id.sub_category_id.category_id.title} • ${item.course_id.sub_category_id.title}`}
//             />
//             <Card.Cover source={{ uri: item.course_id.banner }} resizeMode="cover" />
//             <Card.Content>
//               <Timer expireDate={item.expire_date} />
//               {item.course_id.routine ? (
//                 <Button
//                   mode="contained"
//                   style={styles.button}
//                   onPress={() => handleRoutinePress(item.course_id.routine!)}
//                 >
//                   See Routine
//                 </Button>
//               ) : (
//                 <Text style={styles.routineText}>Routine Coming Soon</Text>
//               )}
//             </Card.Content>
//             <Card.Actions style={styles.actions}>
//               <Button
//                 onPress={() => handleCoursePress(item.course_id._id)}
//                 mode="outlined"
//                 textColor={theme.colors.primary}
//               >
//                 Start Your Course
//               </Button>
//             </Card.Actions>
//           </Card>
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }
// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#f9f9f9",
//   },
//   container: {
//     padding: 16,
//     alignItems: "center",
//   },
//   card: {
//     width: "100%",
//     maxWidth: 360,
//     marginBottom: 20,
//     borderRadius: 10,
//     elevation: 4,
//     backgroundColor: "#fff",
//   },
//   button: {
//     marginTop: 12,
//     backgroundColor: "#2196F3",
//   },
//   routineText: {
//     marginTop: 10,
//     color: "#FB8C00",
//     textAlign: "center",
//   },
//   actions: {
//     justifyContent: "center",
//     paddingBottom: 10,
//   },
//   centered: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 16,
//     backgroundColor: "#fff",
//   },
//   errorText: {
//     fontSize: 16,
//     backgroundColor: "#f44336",
//     color: "#fff",
//     padding: 10,
//     borderRadius: 6,
//     textAlign: "center",
//   },
// });
import React, { useEffect, useRef } from "react";
import {
  View,
  ScrollView,
  Linking,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import {
  Text,
  Card,
  Button,
  ActivityIndicator,
  useTheme,
  Surface,
  Chip,
  IconButton,
} from "react-native-paper";
import { useGetMyCourseSubscriptionsHistoryQuery } from "@/redux/api/courseApi";
import EmptyContent from "@/components/EmptyContent/EmptyContent";
import Timer from "@/components/Timer/Timer";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

type CourseSubscription = {
  _id: string;
  expire_date: string;
  course_id: {
    _id: string;
    title: string;
    banner: string;
    routine?: string;
    sub_category_id: {
      title: string;
      category_id: {
        title: string;
      };
    };
  };
};

type APIResponse = {
  courseSubscription: {
    data: CourseSubscription[];
  };
};

export default function EnhancedCourseSubscriptions() {
  const { data, isLoading, isError } = useGetMyCourseSubscriptionsHistoryQuery({});
  const courseSubs = (data as APIResponse)?.courseSubscription?.data;
  const theme = useTheme();
  const router = useRouter();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (courseSubs && courseSubs.length > 0) {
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
          tension: 100,
          friction: 7,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [courseSubs]);

  const handleRoutinePress = (url: string) => {
    Linking.openURL(url).catch((err) => console.error("Failed to open URL:", err));
  };

  const handleCoursePress = (courseId: string) => {
    router.push({
      pathname: "/course-details/[id]",
      params: { id: courseId },
    });
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Surface style={styles.loadingSurface} elevation={2}>
          <ActivityIndicator animating={true} size="large" color={theme.colors.primary} />
          <Text style={[styles.loadingText, { color: theme.colors.onSurface }]}>
            Loading your courses...
          </Text>
        </Surface>
      </View>
    );
  }

  if (!isLoading && isError) {
    return (
      <View style={styles.centered}>
        <Surface style={styles.errorSurface} elevation={1}>
          <IconButton icon="alert-circle" size={48} iconColor={theme.colors.error} />
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            এখনও কোনো কোর্স কেনা হয়নি
          </Text>
        </Surface>
      </View>
    );
  }

  if (!isLoading && !isError && (!courseSubs || courseSubs.length === 0)) {
    return <EmptyContent />;
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]} edges={["top", "left", "right"]}>
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.headerContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Surface style={styles.headerSurface} elevation={1}>
            <Text variant="headlineMedium" style={[styles.headerTitle, { color: theme.colors.primary }]}>
              My Courses
            </Text>
            <Chip icon="book-open" mode="outlined">
              {courseSubs?.length || 0} Enrolled
            </Chip>
          </Surface>
        </Animated.View>

        {courseSubs?.map((item, index) => (
          <Animated.View
            key={item._id}
            style={[
              {
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { scale: scaleAnim },
                ],
              },
            ]}
          >
            <CourseCard
              item={item}
              index={index}
              theme={theme}
              onRoutinePress={handleRoutinePress}
              onCoursePress={handleCoursePress}
            />
          </Animated.View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const CourseCard = ({ item, index, theme, onRoutinePress, onCoursePress }) => {
  const cardAnim = useRef(new Animated.Value(0)).current;
  const pressAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(cardAnim, {
      toValue: 1,
      duration: 600,
      delay: index * 200,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(pressAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.cardContainer,
        {
          opacity: cardAnim,
          transform: [
            { scale: pressAnim },
            {
              translateY: cardAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Card
        style={[styles.card, { backgroundColor: theme.colors.surface }]}
        elevation={4}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Card.Cover 
          source={{ uri: item.course_id.banner }} 
          style={styles.cardCover}
        />
        
        <Card.Content style={styles.cardContent}>
          <Text variant="titleLarge" style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
            {item.course_id.title}
          </Text>
          
          <View style={styles.categoryContainer}>
            <Chip 
              icon="folder" 
              mode="outlined" 
              compact
              style={styles.categoryChip}
            >
              {item.course_id.sub_category_id.category_id.title}
            </Chip>
            <Chip 
              icon="tag" 
              mode="outlined" 
              compact
              style={styles.categoryChip}
            >
              {item.course_id.sub_category_id.title}
            </Chip>
          </View>

          <Surface style={styles.timerSurface} elevation={1}>
            <Timer expireDate={item.expire_date} />
          </Surface>

          <View style={styles.buttonContainer}>
            {item.course_id.routine ? (
              <Button
                mode="contained-tonal"
                icon="calendar-clock"
                style={styles.routineButton}
                onPress={() => onRoutinePress(item.course_id.routine!)}
              >
                See Routine
              </Button>
            ) : (
              <Surface style={styles.comingSoonSurface} elevation={0}>
                <Text style={[styles.routineText, { color: theme.colors.primary }]}>
                  📅 Routine Coming Soon
                </Text>
              </Surface>
            )}
          </View>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button
            mode="contained"
            icon="play-circle"
            onPress={() => onCoursePress(item.course_id._id)}
            style={[styles.startButton, { backgroundColor: theme.colors.primary }]}
            contentStyle={styles.startButtonContent}
          >
            Start Course
          </Button>
        </Card.Actions>
      </Card>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  headerContainer: {
    marginBottom: 24,
  },
  headerSurface: {
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  cardContainer: {
    marginBottom: 20,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardCover: {
    height: 200,
  },
  cardContent: {
    padding: 20,
  },
  cardTitle: {
    marginBottom: 12,
    fontWeight: 'bold',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryChip: {
    marginRight: 4,
  },
  timerSurface: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonContainer: {
    marginBottom: 8,
  },
  routineButton: {
    borderRadius: 12,
  },
  comingSoonSurface: {
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  routineText: {
    fontWeight: '500',
  },
  actions: {
    padding: 20,
    paddingTop: 0,
  },
  startButton: {
    flex: 1,
    borderRadius: 12,
  },
  startButtonContent: {
    paddingVertical: 8,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  loadingSurface: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 200,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  errorSurface: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 200,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
});