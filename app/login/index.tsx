import { Button, View, Text, TextInput, useColorScheme } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const theme = useColorScheme();
  const textColor = theme === "dark" ? "#fff" : "#000";

  function handleLogin() {
    login(email, name);
    router.replace("/(tabs)");
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 22, marginBottom: 20, color: textColor }}>
        Bem-vindo
      </Text>

      <TextInput
        placeholder="Digite seu nome"
        placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          width: 220,
          marginBottom: 20,
          padding: 10,
          borderRadius: 5,
          color: textColor,
        }}
      />

      <TextInput
        placeholder="Digite seu email"
        placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          width: 220,
          marginBottom: 20,
          padding: 10,
          borderRadius: 5,
          color: textColor,
        }}
      />

      <Button title="Entrar no Sistema" onPress={handleLogin} />
    </View>
  );
}