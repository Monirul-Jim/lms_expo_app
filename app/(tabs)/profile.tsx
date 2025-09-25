// import React from "react";
// import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
// import { useAppSelector, useAppDispatch } from "@/redux/hooks";
// import { RootState } from "@/redux/store";
// import { setUser } from "@/redux/feature/authSlice";
// import { useRouter } from "expo-router";
// import { useGetSingleUserQuery } from "@/redux/api/authApi";
// import { User, Mail, Phone, LogOut } from 'lucide-react-native';

// const Profile = () => {
//   const user = useAppSelector((state: RootState) => state.auth.user);
//   const dispatch = useAppDispatch();
//   const router = useRouter();
//   const { data, isLoading } = useGetSingleUserQuery(user?.userId);

//   const userData = data?.data || user;

//   if (!user) {
//     return (
//       <View style={styles.centeredContainer}>
//         <Text style={styles.errorText}>⚠️ You are not logged in.</Text>
//         <TouchableOpacity style={styles.loginButton} onPress={() => router.replace("/login")}>
//           <Text style={styles.loginButtonText}>Go to Login</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   const handleLogout = () => {
//     dispatch(setUser({ user: null, token: null }));
//     router.replace("/login");
//   };

//   return (
//     <View style={styles.container}>
//       {/* Profile Header */}
//       <View style={styles.headerContainer}>
//         <View style={styles.profileIconCircle}>
//           <User size={60} color="#334155" />
//         </View>
//         <Text style={styles.profileName}>{userData?.name || "My Profile"}</Text>
//       </View>

//       {/* Profile Information Cards */}
//       <View style={styles.infoSection}>
//         {isLoading ? (
//           <>
//             <View style={styles.skeletonCard} />
//             <View style={styles.skeletonCard} />
//             <View style={styles.skeletonCard} />
//           </>
//         ) : (
//           <>
//             <View style={styles.infoCard}>
//               <Mail size={24} color="#6B7280" style={styles.icon} />
//               <View>
//                 <Text style={styles.label}>Email Address:</Text>
//                 <Text style={styles.value}>{userData?.email || "N/A"}</Text>
//               </View>
//             </View>

//             <View style={styles.infoCard}>
//               <Phone size={24} color="#6B7280" style={styles.icon} />
//               <View>
//                 <Text style={styles.label}>Contact:</Text>
//                 <Text style={styles.value}>{userData?.contact_no || "N/A"}</Text>
//               </View>
//             </View>

//             <View style={styles.infoCard}>
//               <User size={24} color="#6B7280" style={styles.icon} />
//               <View>
//                 <Text style={styles.label}>Name:</Text>
//                 <Text style={styles.value}>{userData?.name || "N/A"}</Text>
//               </View>
//             </View>
//           </>
//         )}
//       </View>

//       {/* Logout Button */}
//       <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
//         <LogOut size={20} color="#fff" style={styles.logoutIcon} />
//         <Text style={styles.logoutText}>Log Out</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Profile;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f8fafc",
//     padding: 24,
//   },
//   centeredContainer: {
//     flex: 1,
//     backgroundColor: "#f8fafc",
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 24,
//   },
//   headerContainer: {
//     alignItems: 'center',
//     marginBottom: 40,
//     marginTop: 20,
//   },
//   profileIconCircle: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     backgroundColor: '#e2e8f0',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 3 },
//     elevation: 5,
//   },
//   profileName: {
//     fontSize: 26,
//     fontWeight: "700",
//     color: "#111827",
//   },
//   infoSection: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     padding: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 6,
//     marginBottom: 20,
//   },
//   infoCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 14,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f1f5f9',
//   },
//   icon: {
//     marginRight: 15,
//   },
//   label: {
//     fontSize: 14,
//     color: "#6B7280",
//     fontWeight: "500",
//     marginBottom: 2,
//   },
//   value: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#111827",
//   },
//   logoutButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 30,
//     backgroundColor: "#ef4444",
//     paddingVertical: 14,
//     borderRadius: 12,
//     shadowColor: "#ef4444",
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 8,
//   },
//   logoutText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//     marginLeft: 8,
//   },
//   logoutIcon: {
//     marginRight: 4,
//   },
//   errorText: {
//     fontSize: 18,
//     color: "#DC2626",
//     textAlign: "center",
//     marginTop: 40,
//   },
//   loginButton: {
//     marginTop: 20,
//     backgroundColor: '#4F46E5',
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   loginButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
  
//   skeletonCard: {
//     height: 60,
//     backgroundColor: "#e2e8f0",
//     borderRadius: 10,
//     marginVertical: 8,
//   },
// });

import React, { useEffect, useRef } from "react";
import { View, StyleSheet, TouchableOpacity, Animated, Dimensions } from "react-native";
import {
  Text,
  Surface,
  Button,
  Avatar,
  List,
  Divider,
  useTheme,
  ActivityIndicator,
  Card,
} from "react-native-paper";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { RootState } from "@/redux/store";
import { setUser } from "@/redux/feature/authSlice";
import { useRouter } from "expo-router";
import { useGetSingleUserQuery } from "@/redux/api/authApi";

const { width, height } = Dimensions.get('window');

const EnhancedProfile = () => {
  const user = useAppSelector((state: RootState) => state.auth.user);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const theme = useTheme();
  const { data, isLoading } = useGetSingleUserQuery(user?.userId);

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const avatarScale = useRef(new Animated.Value(0)).current;

  const userData = data?.data || user;

  useEffect(() => {
    // Entry animations
    Animated.sequence([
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
      ]),
      Animated.spring(avatarScale, {
        toValue: 1,
        tension: 150,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (!user) {
    return (
      <View style={[styles.centeredContainer, { backgroundColor: theme.colors.background }]}>
        <Surface style={styles.errorSurface} elevation={2}>
          <Text variant="headlineSmall" style={[styles.errorTitle, { color: theme.colors.error }]}>
            ⚠️ Not Logged In
          </Text>
          <Text style={[styles.errorText, { color: theme.colors.onSurface }]}>
            Please log in to view your profile
          </Text>
          <Button 
            mode="contained" 
            style={styles.loginButton}
            onPress={() => router.replace("/login")}
          >
            Go to Login
          </Button>
        </Surface>
      </View>
    );
  }

  const handleLogout = () => {
    // Animate out before logout
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      dispatch(setUser({ user: null, token: null }));
      router.replace("/login");
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.ScrollView
        style={[
          styles.scrollView,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <Surface style={[styles.headerSurface, { backgroundColor: theme.colors.surface }]} elevation={4}>
          <Animated.View
            style={[
              styles.avatarContainer,
              {
                transform: [{ scale: avatarScale }],
              },
            ]}
          >
            <Avatar.Text
              size={100}
              label={userData?.name?.charAt(0)?.toUpperCase() || "U"}
              style={[styles.avatar, { backgroundColor: theme.colors.primary }]}
              labelStyle={{ fontSize: 36, color: theme.colors.onPrimary }}
            />
            <View style={[styles.onlineIndicator, { backgroundColor: theme.colors.primary }]} />
          </Animated.View>
          
          <Text variant="headlineMedium" style={[styles.profileName, { color: theme.colors.onSurface }]}>
            {userData?.name || "My Profile"}
          </Text>
          
          <Text variant="bodyLarge" style={[styles.profileSubtitle, { color: theme.colors.onSurfaceVariant }]}>
            Welcome back! 👋
          </Text>
        </Surface>

        {/* Profile Information */}
        <Card style={[styles.infoCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
          <Card.Content style={styles.cardContent}>
            <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.primary }]}>
              Personal Information
            </Text>
            
            {isLoading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
                <Text style={{ color: theme.colors.onSurface, marginTop: 16 }}>
                  Loading profile data...
                </Text>
              </View>
            ) : (
              <>
                <List.Item
                  title="Email Address"
                  description={userData?.email || "Not provided"}
                  left={(props) => <List.Icon {...props} icon="email" color={theme.colors.primary} />}
                  style={styles.listItem}
                  titleStyle={{ color: theme.colors.onSurface }}
                  descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                />
                <Divider style={styles.divider} />
                
                <List.Item
                  title="Contact Number"
                  description={userData?.contact_no || "Not provided"}
                  left={(props) => <List.Icon {...props} icon="phone" color={theme.colors.primary} />}
                  style={styles.listItem}
                  titleStyle={{ color: theme.colors.onSurface }}
                  descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                />
                <Divider style={styles.divider} />
                
                <List.Item
                  title="Full Name"
                  description={userData?.name || "Not provided"}
                  left={(props) => <List.Icon {...props} icon="account" color={theme.colors.primary} />}
                  style={styles.listItem}
                  titleStyle={{ color: theme.colors.onSurface }}
                  descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                />
              </>
            )}
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <Card style={[styles.actionsCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
          <Card.Content>
            <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.primary }]}>
              Quick Actions
            </Text>
            
            <View style={styles.actionButtonsContainer}>
              <Button
                mode="outlined"
                icon="pencil"
                style={styles.actionButton}
                contentStyle={styles.actionButtonContent}
                onPress={() => {/* Edit profile logic */}}
              >
                Edit Profile
              </Button>
              
              <Button
                mode="outlined"
                icon="cog"
                style={styles.actionButton}
                contentStyle={styles.actionButtonContent}
                onPress={() => {/* Settings logic */}}
              >
                Settings
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Logout Button */}
        <Surface style={styles.logoutContainer} elevation={1}>
          <Button
            mode="contained"
            icon="logout"
            onPress={handleLogout}
            style={[styles.logoutButton, { backgroundColor: theme.colors.error }]}
            contentStyle={styles.logoutButtonContent}
            labelStyle={{ color: theme.colors.onError }}
          >
            Log Out
          </Button>
        </Surface>
      </Animated.ScrollView>
    </View>
  );
};

export default EnhancedProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  headerSurface: {
    margin: 16,
    marginBottom: 8,
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: 'white',
  },
  profileName: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  profileSubtitle: {
    textAlign: 'center',
    fontStyle: 'italic',
  },
  infoCard: {
    margin: 16,
    marginBottom: 8,
    borderRadius: 16,
  },
  actionsCard: {
    margin: 16,
    marginBottom: 8,
    borderRadius: 16,
  },
  cardContent: {
    padding: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  listItem: {
    paddingVertical: 8,
  },
  divider: {
    marginVertical: 8,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
  },
  actionButtonContent: {
    paddingVertical: 8,
  },
  logoutContainer: {
    margin: 16,
    padding: 16,
    borderRadius: 16,
  },
  logoutButton: {
    borderRadius: 12,
  },
  logoutButtonContent: {
    paddingVertical: 12,
  },
  errorSurface: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    maxWidth: 300,
  },
  errorTitle: {
    textAlign: 'center',
    marginBottom: 12,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: 24,
  },
  loginButton: {
    borderRadius: 12,
  },
});