import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const SocietySetupApprovalList = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Society Setup Approval List</Text>
      <TextInput style={styles.search} placeholder="Search" />

      <ScrollView>
        <View style={styles.card}>
          <Text>Society: Meadows Apts.</Text>
          <Text>Admin: rallu.s@email.com</Text>
          <Text>Date: 2023-10-26</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.approve}><Text style={styles.actionText}>Approve</Text></TouchableOpacity>
            <TouchableOpacity style={styles.reject}><Text style={styles.actionText}>Reject</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text>Society: Ocean Breeze Towers</Text>
          <Text>Admin: rallu.s@email.com</Text>
          <Text>Date: 2023-10-26</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.approve}><Text style={styles.actionText}>Approve</Text></TouchableOpacity>
            <TouchableOpacity style={styles.reject}><Text style={styles.actionText}>Reject</Text></TouchableOpacity>
          </View>
        </View>
      </ScrollView>

       <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backText}>⬅ Back</Text>
            </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    backBtn: { marginTop: 20, backgroundColor: "#00796B", padding: 12, borderRadius: 6, alignItems: "center" },
  backText: { color: "#fff", fontWeight: "600" },
  container: { flex: 1, padding: 20, backgroundColor: "#F6F9FC" },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  search: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, paddingHorizontal: 10, height: 40, marginBottom: 15 },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 8, marginBottom: 12, elevation: 2 },
  actionRow: { flexDirection: "row", justifyContent: "flex-end", marginTop: 10 },
  approve: { backgroundColor: "green", padding: 8, borderRadius: 6, marginRight: 8 },
  reject: { backgroundColor: "red", padding: 8, borderRadius: 6 },
  actionText: { color: "#fff", fontWeight: "600" },
});

export default SocietySetupApprovalList;
