// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   Linking,
// } from "react-native";
// import { useForm, Controller, SubmitHandler } from "react-hook-form";
// import { useLoginUserMutation } from "@/redux/api/authApi";
// import { useAppDispatch } from "@/redux/hooks";
// import { verifyToken } from "@/components/VerifyToken/VerifyToken";
// import { setUser, TUser } from "@/redux/feature/authSlice";
// import { useRouter } from "expo-router";
// import { Eye, EyeOff } from "lucide-react-native";

// interface FormData {
//   email_or_contact: string;
//   password: string;
// }

// type ErrorData = {
//   message?: string;
// };

// const Login = () => {
//   const router = useRouter();
//   const dispatch = useAppDispatch();

//   const [successMessage, setSuccessMessage] = useState<string | null>(null);
//   const [errorMessage, setErrorMessage] = useState<string | null>(null);
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<FormData>();

//   const [showPassword, setShowPassword] = useState(false);
//   const [loginUser, { data, isLoading, error }] = useLoginUserMutation();
//   const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

//   const onSubmit: SubmitHandler<FormData> = async (data) => {
//     setSuccessMessage(null);
//     setErrorMessage(null);

//     try {
//       const res = await loginUser(data).unwrap();

//       if (res?.data?.accessToken) {
//         // ✅ Success
//         const user = verifyToken(res?.data?.accessToken) as TUser;
//         dispatch(setUser({ user, token: res?.data?.accessToken }));

//         setSuccessMessage("আপনি সফলভাবে লগইন হয়েছেন।");
//         router.push("/");
//       } else if (res?.message === "User not found here!") {
//         // ❌ Specific error
//         setErrorMessage("ইউজার পাওয়া যায়নি, দয়া করে আবার চেষ্টা করুন।");
//       } else {
//         // ❌ General error
//         setErrorMessage("আপনার ইমেইল/মোবাইল নাম্বার বা পাসওয়ার্ড সঠিক নয়।");
//       }
//     } catch (err: any) {
//       console.error("Login failed:", err);
//       setErrorMessage(
//         err?.data?.message || "একটি সমস্যা হয়েছে, দয়া করে আবার চেষ্টা করুন।"
//       );
//     }
//   };

//   // function isFetchBaseQueryError(error: unknown): error is { data: ErrorData } {
//   //   return typeof error === "object" && error !== null && "data" in error;
//   // }

//   return (
//     <KeyboardAvoidingView
//       style={styles.wrapper}
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//     >
//       <ScrollView
//         contentContainerStyle={styles.container}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.card}>
//           <Text style={styles.header}>Hey, Welcome Back !</Text>
//           <Text style={styles.subheader}>Access your account</Text>
//           {/* Success Message */}
//           {/* {data?.message && <Text style={styles.success}>{data.message}</Text>} */}
//           {successMessage && (
//             <Text style={styles.success}>{successMessage}</Text>
//           )}
//           {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

//           {/* Email */}
//           <Controller
//             control={control}
//             name="email_or_contact"
//             rules={{ required: "Email is required" }}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <View style={styles.inputGroup}>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Email address"
//                   keyboardType="email-address"
//                   autoCapitalize="none"
//                   value={value}
//                   onBlur={onBlur}
//                   onChangeText={onChange}
//                   placeholderTextColor="#9CA3AF"
//                 />
//                 {errors.email_or_contact && (
//                   <Text style={styles.error}>
//                     {errors.email_or_contact.message}
//                   </Text>
//                 )}
//               </View>
//             )}
//           />

//           {/* Password */}
//           <Controller
//             control={control}
//             name="password"
//             rules={{ required: "Password is required" }}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <View style={styles.inputGroup}>
//                 <View style={styles.passwordWrapper}>
//                   <TextInput
//                     style={styles.passwordInput}
//                     placeholder="Password"
//                     secureTextEntry={!showPassword}
//                     value={value}
//                     onBlur={onBlur}
//                     onChangeText={onChange}
//                     placeholderTextColor="#9CA3AF"
//                   />
//                   <TouchableOpacity onPress={togglePasswordVisibility}>
//                     {showPassword ? (
//                       <EyeOff size={20} color="#6B7280" />
//                     ) : (
//                       <Eye size={20} color="#6B7280" />
//                     )}
//                   </TouchableOpacity>
//                 </View>
//                 {errors.password && (
//                   <Text style={styles.error}>{errors.password.message}</Text>
//                 )}
//                 {/* {isFetchBaseQueryError(error) && error.data?.message && (
//                   <Text style={styles.error}>{error.data.message}</Text>
//                 )} */}
//               </View>
//             )}
//           />

//           {/* Login Button */}
//           <TouchableOpacity
//             style={[styles.loginButton, isLoading && styles.disabled]}
//             onPress={handleSubmit(onSubmit)}
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <ActivityIndicator color="#fff" />
//             ) : (
//               <Text style={styles.loginText}>Sign In</Text>
//             )}
//           </TouchableOpacity>

//           {/* Footer */}
//           <Text style={styles.footer}>
//             Don't have an account?{" "}
//             <Text
//               style={styles.register}
//               onPress={() => {
//                 // Open external website
//                 Linking.openURL("https://bdjob-preparation.vercel.app/");
//               }}
//             >
//               Visit Here
//             </Text>
//           </Text>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default Login;
// const styles = StyleSheet.create({
//   wrapper: {
//     flex: 1,
//     backgroundColor: "#F3F4F6",
//   },
//   container: {
//     flexGrow: 1,
//     justifyContent: "center",
//     paddingHorizontal: 24,
//     paddingVertical: 40,
//   },
//   success: {
//     color: "#16A34A", // green
//     fontSize: 14,
//     marginTop: 10,
//     textAlign: "center",
//     fontWeight: "600",
//   },

//   card: {
//     backgroundColor: "#FFFFFF",
//     padding: 24,
//     borderRadius: 16,
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   header: {
//     textAlign: "center",
//     fontSize: 26,
//     fontWeight: "700",
//     color: "#111827",
//     marginBottom: 6,
//   },
//   subheader: {
//     textAlign: "center",
//     fontSize: 15,
//     color: "#6B7280",
//     marginBottom: 24,
//   },
//   inputGroup: {
//     marginBottom: 20,
//   },
//   input: {
//     backgroundColor: "#F9FAFB",
//     borderWidth: 1,
//     borderColor: "#D1D5DB",
//     borderRadius: 12,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     fontSize: 16,
//     color: "#111827",
//   },
//   passwordWrapper: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F9FAFB",
//     borderWidth: 1,
//     borderColor: "#D1D5DB",
//     borderRadius: 12,
//     paddingHorizontal: 16,
//   },
//   passwordInput: {
//     flex: 1,
//     fontSize: 16,
//     paddingVertical: 12,
//     color: "#111827",
//   },
//  error: {
//   color: "#DC2626", // red
//   fontSize: 14,
//   marginTop: 10,
//   textAlign: "center",
//   fontWeight: "600",
// },
//   rememberRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 24,
//   },
//   checkbox: {
//     width: 20,
//     height: 20,
//     borderRadius: 6,
//     borderWidth: 2,
//     borderColor: "#D1D5DB",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 10,
//   },
//   checkboxChecked: {
//     backgroundColor: "#4F46E5",
//     borderColor: "#4F46E5",
//   },
//   rememberText: {
//     fontSize: 14,
//     color: "#374151",
//   },
//   loginButton: {
//     backgroundColor: "#4F46E5",
//     paddingVertical: 16,
//     borderRadius: 12,
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   loginText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   disabled: {
//     opacity: 0.6,
//   },
//   footer: {
//     textAlign: "center",
//     color: "#6B7280",
//     fontSize: 14,
//   },
//   register: {
//     color: "#4F46E5",
//     fontWeight: "600",
//   },
// });