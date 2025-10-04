import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MemberHome() {
    const router = useRouter();
  const cards = [
    { title: "verification Profile", body: "Your profile is 80% complete" },
    { title: "Notifications", body: "3 new notifications" },
    { title: "Tasks", body: "2 pending verifications" },
  ];

  const handleVerification = () => {
    router.push("/MemberVerification"); // navigate to verification page
    };
  return (
    <View style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <Text style={styles.navbarTitle}>COMMUI MEMBER</Text>
      </View>

      {/* Cards */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {cards.map((card, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardBody}>{card.body}</Text>
            <TouchableOpacity style={styles.button} onPress={handleVerification}>
              <Text style={styles.buttonText}>Verification</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  navbar: {
    height: 60,
    backgroundColor: "#23585A",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  navbarTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  scrollContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  cardBody: {
    fontSize: 14,
    color: "#555",
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#2E5C5E",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});
