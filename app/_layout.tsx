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
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#ffffff" },
            headerTitleStyle: { color: "#2c3e50", fontWeight: "700" },
            headerTintColor: "#2c3e50",
            contentStyle: { backgroundColor: "#f5f5f5" },
          }}
        >
          <Stack.Screen
            name="index"
            options={{ title: "Creador de CV" }}
          />
          <Stack.Screen
            name="personal-info"
            options={{ title: "Información Personal" }}
          />
          <Stack.Screen
            name="experience"
            options={{ title: "Experiencia" }}
          />
          <Stack.Screen
            name="education"
            options={{ title: "Educación" }}
          />
          <Stack.Screen
            name="preview"
            options={{ title: "Vista Previa" }}
          />
        </Stack>
      </CVProvider>
    </SafeAreaProvider>
  );
}
