// screens/MemberVerification.tsx
import { Picker } from "@react-native-picker/picker";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// 🔹 Navigator type import karo (same jo App.tsx me define hai)
import { RootStackParamList } from "../App";

// 🔹 Props types
type MemberVerificationNavigationProp = StackNavigationProp<
  RootStackParamList,
  "MemberVerification"
>;
type MemberVerificationRouteProp = RouteProp<
  RootStackParamList,
  "MemberVerification"
>;

type Props = {
  navigation: MemberVerificationNavigationProp;
  route: MemberVerificationRouteProp;
};

export default function MemberVerification({ navigation }: Props) {
  const [society, setSociety] = useState("Green Meadows Apts.");
  const [tower, setTower] = useState("");
  const [relation, setRelation] = useState("Owner");
  const router = useRouter();
  const uploadProof = () => {
    Alert.alert(
      "Upload",
      "Implement file picker here (ImagePicker / DocumentPicker)."
    );
  };

  const submit = () => {
    if (!society.trim() || !tower.trim()) {
      Alert.alert("Error", "Please fill all required details.");
      return;
    }
    // TODO: call API to upload details
    // navigation.navigate("VerificationPending");
    router.push("/VerificationPending");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.heading}>Complete Member Verification</Text>

          <TextInput
            style={styles.input}
            placeholder="Society Name"
            value={society}
            onChangeText={setSociety}
          />

          <TextInput
            style={styles.input}
            placeholder="Tower/Unit Number"
            value={tower}
            onChangeText={setTower}
          />

          <View style={styles.field}>
            <Picker
              selectedValue={relation}
              onValueChange={setRelation}
              style={styles.picker}
            >
              <Picker.Item label="Owner" value="Owner" />
              <Picker.Item label="Tenant" value="Tenant" />
            </Picker>
          </View>

          <TouchableOpacity style={styles.uploadBtn} onPress={uploadProof}>
            <Text>Upload Proof of Residence</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={submit}>
            <Text style={styles.buttonText}>SUBMIT COMPLETE DETAILS</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center", paddingBottom: 40 },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 10,
    elevation: 4,
  },
  heading: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
  field: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
  },
  picker: { height: 44, width: "100%" },
  input: {
    borderWidth: 1,
    borderColor: "#e1e1e1",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  uploadBtn: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#23585A",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
