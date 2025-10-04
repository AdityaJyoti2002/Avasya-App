import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SocietryVerification() {
  const router = useRouter();
  const [form, setForm] = useState({ address: "", towers: "", flats: "" });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Complete Society Verification</Text>

      <TextInput
        placeholder="Full Address"
        style={styles.input}
        value={form.address}
        onChangeText={(t) => setForm({ ...form, address: t })}
      />

      <View style={styles.row}>
        <TextInput
          placeholder="Total Towers"
          style={[styles.input, styles.halfInput]}
          value={form.towers}
          onChangeText={(t) => setForm({ ...form, towers: t })}
        />
        <TextInput
          placeholder="Total Flats"
          style={[styles.input, styles.halfInput]}
          value={form.flats}
          onChangeText={(t) => setForm({ ...form, flats: t })}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/SocietyDashboard")}
      >
        <Text style={styles.buttonText}>SUBMIT COMPLETE DETAILS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  input: { backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: "#ddd" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  halfInput: { flex: 1, marginHorizontal: 4 },
  button: { backgroundColor: "#006d77", padding: 15, borderRadius: 8, marginTop: 10 },
  buttonText: { color: "#fff", fontWeight: "600", textAlign: "center" },
});
