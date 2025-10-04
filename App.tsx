import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import HomeScreen from './app/index';
import RequestSent from "./app/ RequestSent";
import MemberSignUp from "./app/MemberSignUp";
import MemberVerification from "./app/MemberVerification";
import VerificationPending from "./app/VerificationPending";

export type RootStackParamList = {
  Home: undefined;
  MemberSignUp: undefined;
  RequestSent: { name?: string };
  MemberVerification: undefined;
  VerificationPending: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="MemberSignUp" component={MemberSignUp} />
        <Stack.Screen name="RequestSent" component={RequestSent} />
        <Stack.Screen name="MemberVerification" component={MemberVerification} />
        <Stack.Screen name="VerificationPending" component={VerificationPending} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
