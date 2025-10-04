import { useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const Member = () => {
  const router = useRouter();

  const handleVerification = () => {
    router.push("/OTPValidation"); // navigate to verification page
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>COMMUI MEMBER</Text>
      <Button title="Change passworld" onPress={handleVerification} />
    </View>
  );
};

export default Member;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
