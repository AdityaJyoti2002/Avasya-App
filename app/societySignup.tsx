import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SocietySignup() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>COMMUNI-GATE</Text>

      <TextInput
        placeholder="Your Full Name"
        style={styles.input}
        value={form.name}
        onChangeText={(t) => setForm({ ...form, name: t })}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={form.email}
        onChangeText={(t) => setForm({ ...form, email: t })}
      />
      <TextInput
        placeholder="Contact Number"
        style={styles.input}
        value={form.phone}
        onChangeText={(t) => setForm({ ...form, phone: t })}
      />
      <TextInput
        placeholder="Confirm Password"
        secureTextEntry
        style={styles.input}
        value={form.password}
        onChangeText={(t) => setForm({ ...form, password: t })}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/Societyverification")}  // 👈 Navigate using useRouter
      >
        <Text style={styles.buttonText}>SUBMIT SETUP REQUEST</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2", alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: { width: "100%", backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: "#ddd" },
  button: { backgroundColor: "#006d77", padding: 15, borderRadius: 8, width: "100%", marginTop: 10 },
  buttonText: { color: "#fff", fontWeight: "600", textAlign: "center" },
});
