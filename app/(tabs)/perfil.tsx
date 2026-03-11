import { Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function Perfil() {

 // dados e funções do AuthContext
 const { user, logout } = useAuth();

 const router = useRouter();

 // Função executada quando clicar no botão de logout
 function handleLogout() {

 logout(); // limpa o usuário do contexto

 // redireciona para tela de login
 router.replace("/login");
 }

 return (
 <ThemedView style={styles.container}>

 {/* Título da tela */}
 <ThemedText type="title">
 Perfil do Usuário
 </ThemedText>

 {/* Nome vindo do contexto */}
 <ThemedText style={styles.userText}>
 Nome: {user?.name}
 </ThemedText>

 {/* Email vindo do contexto */}
 <ThemedText style={styles.userText}>
 Email: {user?.email}
 </ThemedText>

 {/* Botão para sair da conta */}
 <Button title="Logout" onPress={handleLogout} />

 </ThemedView>
 );
}

const styles = StyleSheet.create({

 // container centralizado
 container: {
 flex: 1,
 justifyContent: "center",
 alignItems: "center",
 gap: 20,
 },

 // texto das informações do usuário
 userText: {
 fontSize: 18,
 },

});
