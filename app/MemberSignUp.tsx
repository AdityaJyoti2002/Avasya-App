// screens/MemberSignUp.tsx
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { RootStackParamList } from "../App";

type Props = {
  navigation: StackNavigationProp<RootStackParamList, "MemberSignUp">;
  route: RouteProp<RootStackParamList, "MemberSignUp">;
};

export default function MemberSignUp({ navigation }: Props) {
  const router = useRouter();
  const [userType, setUserType] = useState<"Resident" | "Staff">("Resident");
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!fullName.trim() || !contact.trim() || !password.trim()) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }
    router.push(`/ RequestSent`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
  <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
    <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">

          <View style={styles.navbar}>
            <TouchableOpacity onPress={() => router.back()} style={{ padding: 4 }}>
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.navbarTitle}>COMMUNI-GATE</Text>
              <View style={{ width: 28 }} />
          </View>

          {/* Sign-Up Card */}
          <View style={styles.card}>
            <Text style={styles.heading}>MEMBER SIGN-UP</Text>

            <View style={styles.field}>
              <Picker
                selectedValue={userType}
                onValueChange={(value) => setUserType(value as "Resident" | "Staff")}
                style={styles.picker}
              >
                <Picker.Item label="Resident" value="Resident" />
                <Picker.Item label="Staff" value="Staff" />
              </Picker>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={fullName}
              onChangeText={setFullName}
            />
            <TextInput
              style={styles.input}
              placeholder="Contact Number"
              keyboardType="phone-pad"
              value={contact}
              onChangeText={setContact}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>SUBMIT SETUP REQUEST</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#EAF2F3" },
  flex: { flex: 1 },
  scrollContainer: { flexGrow: 1, justifyContent: "flex-start", padding: 24 },

  // Navbar
  navbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#23585A",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  navbarTitle: { color: "#fff", fontWeight: "700", fontSize: 20, textAlign: "center" },

  // Card
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 12,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 16, color: "#23585A" },

  field: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
  },
  picker: { height: 48, width: "100%" },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: "#F9F9F9",
  },

  button: {
    backgroundColor: "#23585A",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
