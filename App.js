import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./Screens/LoginScreen.jsx";
import PerfilScreen from "./Screens/PerfilScreen.jsx";
import { UseProvider } from "./contexts/UserContext.jsx"; 
import { ThemeProvider } from "./contexts/ThemeContext.jsx"; 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <UseProvider>
      <ThemeProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Perfil" component={PerfilScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ThemeProvider>
    </UseProvider>
  );
}
