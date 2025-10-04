import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SuperAdminDashboard() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome, Super-Admin!</Text>

      <View style={styles.statsRow}>
        <View style={styles.card}>
          <Text style={styles.number}>128</Text>
          <Text>Total Societies</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.number}>12</Text>
          <Text>Pending Approvals</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.number}>99.9%</Text>
          <Text>System Uptime</Text>
        </View>
      </View>

      <Text style={styles.quickTitle}>Quick Links</Text>
      <View style={styles.quickRow}>
        <TouchableOpacity style={styles.quickButton} onPress={() => router.push("/approval-list")}>
          <Text style={styles.quickText}>Pending Approvals</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickButton} onPress={() => router.push("/SocietySetupApprovalList")}>
          <Text style={styles.quickText}>Society Setup Approval</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickButton} onPress={() => router.push("/SocietyVerificationList")}>
          <Text style={styles.quickText}>Society Verification</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F9FC", padding: 20 },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 20 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 8, alignItems: "center", flex: 1, marginHorizontal: 5, elevation: 2 },
  number: { fontSize: 20, fontWeight: "bold", marginBottom: 5 },
  quickTitle: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
  quickRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 20, flexWrap: "wrap" },
  quickButton: { backgroundColor: "#00796B", padding: 12, borderRadius: 6, margin: 5 },
  quickText: { color: "#fff", fontWeight: "600" },
});
