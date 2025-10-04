// screens/VerificationPending.js
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function VerificationPending() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.check}>✓</Text>
        <Text style={styles.title}>VERIFICATION PENDING</Text>
        <Text style={styles.body}>
          Thank you! Your complete details have been sent for verification. We will notify you once your account is fully active.
        </Text>
        <TouchableOpacity
                  style={styles.button}
                  onPress={() => router.push("/MemberHome")}
                >
                  <Text style={styles.buttonText}>Continue</Text>
                </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#23585A",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 160,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  box: { width: "100%", alignItems: "center" },
  check: { fontSize: 72, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  body: { textAlign: "center", color: "#444" },
});
