import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./src/screens/Home";
import Activity from "./src/screens/Activity";
import { enableScreens } from "react-native-screens";

const Stack = createNativeStackNavigator();
enableScreens();
function MainStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Activity" component={Activity} />
      <Stack.Screen name="Home" component={Home} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  );
}
