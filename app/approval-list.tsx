import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ApprovalListScreen() {
  const router = useRouter();
  const members = [
    { id: 1, name: "Pooja Sharma", type: "Resident", email: "pooja.s@email.com" },
    { id: 2, name: "Rahul Verma", type: "Resident", email: "rahul@email.com" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Member Setup Approval List</Text>

      {members.map((m) => (
        <View key={m.id} style={styles.card}>
          <Text style={styles.memberText}>Member Name: {m.name}</Text>
          <Text>Member Type: {m.type}</Text>
          <Text>Email: {m.email}</Text>

          <View style={styles.row}>
            <TouchableOpacity style={[styles.actionBtn, styles.approveBtn]}>
              <Text style={styles.actionText}>Approve</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]}>
              <Text style={styles.actionText}>Reject</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>⬅ Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 8, marginBottom: 15, elevation: 3 },
  memberText: { fontWeight: "600", marginBottom: 5 },
  row: { flexDirection: "row", marginTop: 10 },
  actionBtn: { flex: 1, padding: 10, borderRadius: 6, marginHorizontal: 5, alignItems: "center" },
  approveBtn: { backgroundColor: "#2d6a4f" },
  rejectBtn: { backgroundColor: "#d00000" },
  actionText: { color: "#fff", fontWeight: "600" },
  backBtn: { marginTop: 20, backgroundColor: "#00796B", padding: 12, borderRadius: 6, alignItems: "center" },
  backText: { color: "#fff", fontWeight: "600" },
});
