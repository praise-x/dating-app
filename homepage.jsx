import React, { useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const { height: screenHeight } = Dimensions.get("window");
const isCompactScreen = screenHeight < 780;

function PasswordField({
  placeholder,
  value,
  onChangeText,
  visible,
  onToggleVisibility,
}: {
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  visible: boolean;
  onToggleVisibility: () => void;
}) 
  return (
    <View style={styles.inputWrapper}>
      <TextInput
        style={[styles.input, styles.inputWithIcon]}
        placeholder={placeholder}
        placeholderTextColor="#B0B0B0"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={!visible}
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={styles.eyeButton}
        onPress={onToggleVisibility}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons
          name={visible ? "eye-outline" : "eye-off-outline"}
          size={22}
          color="#444444"
        />
      </TouchableOpacity>
    </View>
  );
}

export default function SignUpScreen() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
        translucent={false}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <View>
              <View style={styles.header}>
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => router.back()}
                >
                  <Ionicons name="chevron-back" size={20} color="#222222" />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Sign up</Text>
                <View style={styles.headerSpacer} />
              </View>

              <View style={styles.titleSection}>
                <Text style={styles.title}>Create an account</Text>
                <Text style={styles.subtitle}>Create account to continue</Text>
              </View>

              <View style={styles.form}>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="User Name"
                    placeholderTextColor="#B0B0B0"
                    value={userName}
                    onChangeText={setUserName}
                    autoCapitalize="none"
                    returnKeyType="next"
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Email Address"
                    placeholderTextColor="#B0B0B0"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    returnKeyType="next"
                  />
                </View>

                <PasswordField
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  visible={showPassword}
                  onToggleVisibility={() =>
                    setShowPassword((current) => !current)
                  }
                />

                <PasswordField
                  placeholder="Re enter Password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  visible={showConfirmPassword}
                  onToggleVisibility={() =>
                    setShowConfirmPassword((current) => !current)
                  }
                />

                <TouchableOpacity
                  style={styles.signUpButton}
                  activeOpacity={0.85}
                >
                  <Text style={styles.signUpButtonText}>Sign Up</Text>
                </TouchableOpacity>

                <Text style={styles.termsText}>
                  by Sign up you are agrees with our{"\n"}
                  <Text style={styles.termsLink}>
                    terms & condition of use
                  </Text>
                </Text>
              </View>
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Already have account?{" "}
                <Text
                  style={styles.loginLink}
                  onPress={() => router.push("/login")}
                >
                  Log in
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 4 : 8,
    paddingBottom: 4,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E9E9E9",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111111",
  },
  headerSpacer: {
    width: 44,
  },
  titleSection: {
    paddingHorizontal: 28,
    paddingTop: isCompactScreen ? 20 : 28,
    paddingBottom: isCompactScreen ? 20 : 24,
  },
  title: {
    fontSize: isCompactScreen ? 28 : 32,
    fontWeight: "800",
    color: "#111111",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#9D9D9D",
  },
  form: {
    paddingHorizontal: 28,
    gap: isCompactScreen ? 16 : 18,
  },
  inputWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  input: {
    height: isCompactScreen ? 68 : 72,
    borderWidth: 1,
    borderColor: "#ECECEC",
    borderRadius: 16,
    paddingHorizontal: 22,
    fontSize: 15,
    color: "#222222",
    backgroundColor: "#FFFFFF",
  },
  inputWithIcon: {
    paddingRight: 58,
  },
  eyeButton: {
    position: "absolute",
    right: 18,
    height: isCompactScreen ? 68 : 72,
    justifyContent: "center",
  },
  signUpButton: {
    height: isCompactScreen ? 68 : 72,
    marginTop: 2,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F52C78",
    shadowColor: "#F52C78",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  signUpButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },
  termsText: {
    marginTop: 0,
    textAlign: "center",
    fontSize: 13,
    lineHeight: 20,
    color: "#8E8E8E",
  },
  termsLink: {
    color: "#F52C78",
    fontWeight: "700",
  },
  footer: {
    alignItems: "center",
    paddingTop: isCompactScreen ? 18 : 24,
    paddingBottom: Platform.OS === "android" ? 16 : 10,
  },
  footerText: {
    fontSize: 14,
    color: "#7D7D7D",
  },
  loginLink: {
    color: "#F52C78",
    fontWeight: "800",
  },
});