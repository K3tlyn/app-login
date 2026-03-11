import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import PrivateRoute from "@/components/PrivateRote";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {

 const colorScheme = useColorScheme();

 return (

 // PrivateRoute impede acesso às tabs se o usuário não estiver logado
 <PrivateRoute>

 <Tabs
 screenOptions={{
 tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint, 
 headerShown: false, 
 tabBarButton: HapticTab, 
 }}
 >

 {/* Tela Home */}
 <Tabs.Screen
 name="index"
 options={{
 title: "Home",
 tabBarIcon: ({ color }) => (
 <IconSymbol size={28} name="house.fill" color={color} />
 ),
 }}
 />

 {/* Tela Explore */}
 <Tabs.Screen
 name="explore"
 options={{
 title: "Explore",
 tabBarIcon: ({ color }) => (
 <IconSymbol size={28} name="paperplane.fill" color={color} />
 ),
 }}
 />

 {/* Nova Tela: Perfil */}
 <Tabs.Screen
 name="perfil"
 options={{
 title: "Perfil",
 tabBarIcon: ({ color }) => (
 <IconSymbol size={28} name="person.fill" color={color} />
 ),
 }}
 />

 </Tabs>
 </PrivateRoute>
 );
}

