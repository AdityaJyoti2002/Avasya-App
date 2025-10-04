import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>are you </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/MemberSignUp")}
      >
        <Text style={styles.buttonText}>Go to Member SignUp</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/societySignup")}
      >
        <Text style={styles.buttonText}>Go to Society member SignUp</Text>
      </TouchableOpacity>

      {/* <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/SocietyDashboard")}
      >
        <Text style={styles.buttonText}>Go to dashboard</Text>
      </TouchableOpacity> */}

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/SuperAdminLogin")}
      >
        <Text style={styles.buttonText}>Go to super admin</Text>
      </TouchableOpacity>

      {/* <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/ RequestSent?name=Aditya")}
      >
        <Text style={styles.buttonText}>Go to Request Sent</Text>
      </TouchableOpacity> */}

      {/* <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/MemberVerification")}
      >
        <Text style={styles.buttonText}>Go to Member Verification</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/VerificationPending")}
      >
        <Text style={styles.buttonText}>Go to Verification Pending</Text>
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#3B82F6",
    padding: 14,
    borderRadius: 8,
    marginVertical: 8,
    width: 220,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
