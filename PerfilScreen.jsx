import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useUserContext } from '../contexts/UserContext';
import { useThemeContext } from '../contexts/ThemeContext';

export default function PerfilScreen() {
  const { users } = useUserContext();
  const { theme, ChangeTheme } = useThemeContext();

  const toggleTheme = () => {
    ChangeTheme(theme === "#fff" ? "#000" : "#fff"); 
  };

  return (
    <View style={[styles.container, { backgroundColor: theme }]}>
      <Text style={styles.title}>Perfil</Text>
      {users.length > 0 ? (
        <Text style={styles.name}>Bem-vindo, {users[users.length - 1]}!</Text>
      ) : (
        <Text>Nenhum usuário logado.</Text>
      )}
      <TouchableOpacity style={styles.button} onPress={toggleTheme}>
        <Text style={styles.buttonText}>Mudar tema</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 15, color: "lightblue" },
  name: { fontSize: 20, color: "blue" },
  button: {
    borderRadius: 20,
    backgroundColor: "#3498db",
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginTop: 20,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16 },
});
