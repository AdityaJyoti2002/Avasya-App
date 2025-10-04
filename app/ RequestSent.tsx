// screens/RequestSent.tsx
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  name?: string;
};

export default function RequestSent({ name = "" }: Props) {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.check}>✓</Text>
        <Text style={styles.title}>REQUEST SENT!</Text>
        <Text style={styles.body}>
          Thank you{name ? `, ${name}` : ""}! Your initial setup request has been sent for approval.
          We will notify you by email when it’s processed.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/memberpage")}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  box: {
    width: "100%",
    alignItems: "center",
  },
  check: {
    fontSize: 72,
    marginBottom: 10,
    color: "#28a745",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },
  body: {
    textAlign: "center",
    color: "#444",
    marginBottom: 20,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#23585A",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 160,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
