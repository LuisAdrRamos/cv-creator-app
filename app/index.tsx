// app/index.tsx - Dark mode

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useCVContext } from "../context/CVContext";

export default function HomeScreen() {
    const router = useRouter();
    const { cvData } = useCVContext();

    const isPersonalInfoComplete = cvData.personalInfo.fullName && cvData.personalInfo.email;
    const hasExperience = cvData.experiences.length > 0;
    const hasEducation = cvData.education.length > 0;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Crea tu CV Profesional</Text>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>1. Información Personal</Text>
                <Text style={styles.status}>{isPersonalInfoComplete ? "✓ Completado" : "Pendiente"}</Text>
                <TouchableOpacity style={styles.button} onPress={() => router.push("/personal-info")}>
                    <Text style={styles.buttonText}>Editar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>2. Experiencia</Text>
                <Text style={styles.status}>
                    {hasExperience ? `✓ ${cvData.experiences.length} agregada(s)` : "Pendiente"}
                </Text>
                <TouchableOpacity style={styles.button} onPress={() => router.push("/experience")}>
                    <Text style={styles.buttonText}>Agregar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>3. Educación</Text>
                <Text style={styles.status}>
                    {hasEducation ? `✓ ${cvData.education.length} agregada(s)` : "Pendiente"}
                </Text>
                <TouchableOpacity style={styles.button} onPress={() => router.push("/education")}>
                    <Text style={styles.buttonText}>Agregar</Text>
                </TouchableOpacity>
            </View>

            <View style={{ marginTop: 30 }}>
                <TouchableOpacity
                    style={[styles.button, styles.successButton]}
                    onPress={() => router.push("/preview")}
                >
                    <Text style={styles.buttonText}>Ver Vista Previa del CV</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#0b0f14" },           // dark bg
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#e6edf3" }, // light text
    section: {
        backgroundColor: "#161b22",                                               // dark card
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#30363d",
    },
    sectionTitle: { fontSize: 18, fontWeight: "600", color: "#e6edf3", marginBottom: 8 },
    status: { fontSize: 14, color: "#3fb950", marginBottom: 12 },               // green success
    button: {
        backgroundColor: "#1f6feb",                                               // blue primary
        padding: 16,
        borderRadius: 8,
    },
    successButton: {
        backgroundColor: "#2ea043",                                               // green confirm
    },
    buttonText: { color: "#ffffff", fontSize: 16, textAlign: "center", fontWeight: "600" },
});
