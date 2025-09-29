import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useUserContext } from '../contexts/UserContext';

export default function LoginScreen({ navigation }) {
  const [name, setName] = useState("");
  const { addUser } = useUserContext();

  const handleLogin = () => {
    if (name.trim() !== "") {
      addUser(name); 
      navigation.navigate("Perfil"); 
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Digite seu nome:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Seu nome"
      />
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#aaa", borderRadius: 5, padding: 10, width: "80%", marginBottom: 15 },
});
