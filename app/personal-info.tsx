// app/personal-info.tsx

import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { PersonalInfo } from "../types/cv.types";

export default function PersonalInfoScreen() {
  const router = useRouter();
  const { cvData, updatePersonalInfo } = useCVContext();

  const [form, setForm] = useState<PersonalInfo>({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
  });

  // Cargar valores actuales (si existen) al abrir la pantalla
  useEffect(() => {
    if (cvData?.personalInfo) setForm(cvData.personalInfo);
  }, [cvData]);

  const handleSave = () => {
    updatePersonalInfo(form);
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Información Personal</Text>

        <InputField
          label="Nombre completo *"
          placeholder="Ej: Luis Adrián Ramos Guzmán"
          value={form.fullName}
          onChangeText={(t) => setForm({ ...form, fullName: t })}
        />

        <InputField
          label="Email *"
          placeholder="tuemail@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={form.email}
          onChangeText={(t) => setForm({ ...form, email: t })}
        />

        <InputField
          label="Teléfono"
          placeholder="+593 99 999 9999"
          keyboardType="phone-pad"
          value={form.phone}
          onChangeText={(t) => setForm({ ...form, phone: t })}
        />

        <InputField
          label="Ubicación"
          placeholder="Quito, Ecuador"
          value={form.location}
          onChangeText={(t) => setForm({ ...form, location: t })}
        />

        <InputField
          label="Resumen profesional"
          placeholder="Breve descripción de tu perfil, fortalezas y objetivos…"
          value={form.summary}
          onChangeText={(t) => setForm({ ...form, summary: t })}
          multiline
          numberOfLines={5}
          style={{ height: 120, textAlignVertical: "top" }}
        />

        <NavigationButton title="Guardar" onPress={handleSave} />
        <NavigationButton
          title="Volver"
          onPress={() => router.back()}
          variant="secondary"
          style={{ marginTop: 12 }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  content: { padding: 20 },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 16,
  },
});