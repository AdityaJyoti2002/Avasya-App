import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SocietyDashboardScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Society Admin Dashboard</Text>

      <View style={styles.row}>
        <View style={styles.card}><Text>Total Members</Text></View>
        <View style={styles.card}><Text>Pending Approvals</Text></View>
        <View style={styles.card}><Text>Notice Board</Text></View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/approval-list")}
      >
        <Text style={styles.buttonText}>Member Setup Approval List</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Member Verification List</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  card: { backgroundColor: "#fff", width: 100, height: 100, borderRadius: 8, justifyContent: "center", alignItems: "center", elevation: 3 },
  button: { backgroundColor: "#006d77", padding: 15, borderRadius: 8, marginBottom: 10 },
  buttonText: { color: "#fff", fontWeight: "600", textAlign: "center" },
});
