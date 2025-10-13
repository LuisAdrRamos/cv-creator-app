// app/_layout.tsx

import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CVProvider } from "../context/CVContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <CVProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#0d1117" },      // dark header
            headerTitleStyle: { color: "#e6edf3", fontWeight: "700" },
            headerTintColor: "#e6edf3",
            contentStyle: { backgroundColor: "#0b0f14" },      // dark content
          }}
        >
          <Stack.Screen name="index" options={{ title: "Creador de CV" }} />
          <Stack.Screen name="photo" options={{ title: "Tomar fotografia" }} />
          <Stack.Screen name="personal-info" options={{ title: "Información Personal" }} />
          <Stack.Screen name="experience" options={{ title: "Experiencia" }} />
          <Stack.Screen name="education" options={{ title: "Educación" }} />
          <Stack.Screen name="skills" options={{ title: "Habilidades" }} />
          <Stack.Screen name="preview" options={{ title: "Vista Previa" }} />
        </Stack>
      </CVProvider>
    </SafeAreaProvider>
  );
}
