import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SuperAdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    // Simple dummy check
    if (email === "admin@test.com" && password === "1234") {
      router.push("/SuperAdminDashboard");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>COMMUNI-GATE</Text>
      <Text style={styles.title}>SUPER-ADMIN LOGIN</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOG IN</Text>
      </TouchableOpacity>

      <Text style={styles.forgot}>Forgot Password?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#ECF2F9" },
  logo: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 20 },
  input: { width: "80%", height: 45, borderWidth: 1, borderColor: "#ccc", borderRadius: 6, marginBottom: 12, paddingHorizontal: 10 },
  button: { backgroundColor: "#00796B", width: "80%", height: 45, justifyContent: "center", alignItems: "center", borderRadius: 6 },
  buttonText: { color: "#fff", fontWeight: "600" },
  forgot: { marginTop: 12, color: "#00796B" },
});
