import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
const SocietyVerificationList = () => {
    const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Society Verification List</Text>

      <ScrollView>
        <View style={styles.card}>
          <Text>Harmony Heights</Text>
          <Text>Admin: Anjali Rao</Text>
          <Text>Date: 2023-10-27</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.verify}><Text style={styles.actionText}>Verify</Text></TouchableOpacity>
            <TouchableOpacity style={styles.reject}><Text style={styles.actionText}>Reject</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text>Desert Palm Estates</Text>
          <Text>Admin: Imran Khan</Text>
          <Text>Date: 2023-10-27</Text>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.verify}><Text style={styles.actionText}>Verify</Text></TouchableOpacity>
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
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 8, marginBottom: 12, elevation: 2 },
  actionRow: { flexDirection: "row", justifyContent: "flex-end", marginTop: 10 },
  verify: { backgroundColor: "blue", padding: 8, borderRadius: 6, marginRight: 8 },
  reject: { backgroundColor: "red", padding: 8, borderRadius: 6 },
  actionText: { color: "#fff", fontWeight: "600" },
});

export default SocietyVerificationList;
