// app/skills.tsx

import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "expo-router";
import { useCVContext } from "../context/CVContext";
import { NavigationButton } from "../components/NavigationButton";

type Level = "Básico" | "Intermedio" | "Avanzado" | "Experto";
type FormData = { name: string; level: Level };

const levels: Level[] = ["Básico", "Intermedio", "Avanzado", "Experto"];

export default function SkillsScreen() {
    const router = useRouter();
    const { skills, addSkill, removeSkill } = useCVContext();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm<FormData>({
        defaultValues: { name: "", level: "Básico" },
        mode: "onChange",
    });

    const onSubmit = (data: FormData) => {
        const name = data.name.trim();
        if (!name) return;
        addSkill({ name, level: data.level });
        reset({ name: "", level: "Básico" });
    };

    return (
        <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
            <View style={{ padding: 20 }}>
                <Text style={styles.title}>Habilidades</Text>

                {/* Nombre */}
                <Controller
                    control={control}
                    name="name"
                    rules={{
                        required: "La habilidad es obligatoria",
                        minLength: { value: 2, message: "Mínimo 2 caracteres" },
                        maxLength: { value: 40, message: "Máximo 40 caracteres" },
                    }}
                    render={({ field: { value, onChange, onBlur } }) => (
                        <View style={{ marginBottom: 12 }}>
                            <Text style={styles.label}>Nombre</Text>
                            <TextInput
                                placeholder="Ej. React Native"
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                style={styles.input}
                                placeholderTextColor="#aaa"
                            />
                            {errors.name && <Text style={styles.error}>{errors.name.message}</Text>}
                        </View>
                    )}
                />

                {/* Nivel */}
                <Controller
                    control={control}
                    name="level"
                    rules={{ required: "Selecciona un nivel" }}
                    render={({ field: { value, onChange } }) => (
                        <View style={{ marginBottom: 12 }}>
                            <Text style={styles.label}>Nivel</Text>
                            <View style={styles.levelsWrap}>
                                {levels.map((lvl) => (
                                    <TouchableOpacity
                                        key={lvl}
                                        onPress={() => onChange(lvl)}
                                        style={[
                                            styles.levelChip,
                                            value === lvl && { backgroundColor: "#2c3e50", borderColor: "#2c3e50" },
                                        ]}
                                    >
                                        <Text style={{ color: value === lvl ? "#fff" : "#2c3e50" }}>{lvl}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                            {errors.level && <Text style={styles.error}>{errors.level.message}</Text>}
                        </View>
                    )}
                />

                <NavigationButton
                    title="Añadir habilidad"
                    onPress={handleSubmit(onSubmit)}
                    style={{ opacity: isValid ? 1 : 0.85, marginBottom: 16 }}
                />

                {/* Listado */}
                {skills.length > 0 && (
                    <>
                        <Text style={[styles.label, { marginBottom: 8 }]}>Agregadas</Text>
                        <FlatList
                            data={skills}
                            keyExtractor={(item) => item.id}
                            contentContainerStyle={{ gap: 8 }}
                            renderItem={({ item }) => (
                                <View style={styles.skillCard}>
                                    <Text style={{ fontWeight: "700" }}>{item.name}</Text>
                                    <Text style={{ color: "#6b7280" }}>{item.level}</Text>
                                    <TouchableOpacity
                                        onPress={() => removeSkill(item.id)}
                                        style={styles.delete}
                                    >
                                        <Text style={{ color: "#fff", fontWeight: "700" }}>Eliminar</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        />
                    </>
                )}

                <NavigationButton
                    title="Volver"
                    onPress={() => router.back()}
                    variant="secondary"
                    style={{ marginTop: 16 }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    title: { fontSize: 22, fontWeight: "700", color: "#2c3e50", marginBottom: 12 },
    label: { fontSize: 14, fontWeight: "600", color: "#2c3e50" },
    input: {
        borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12,
        fontSize: 16, backgroundColor: "#fff", marginTop: 6,
    },
    error: { color: "#e74c3c", marginTop: 6 },
    levelsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 6 },
    levelChip: {
        paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999,
        borderWidth: 1, borderColor: "#ccc", backgroundColor: "transparent",
    },
    skillCard: {
        backgroundColor: "#fff", borderWidth: 1, borderColor: "#e5e7eb",
        borderRadius: 12, padding: 12, gap: 2,
    },
    delete: {
        alignSelf: "flex-start", marginTop: 6,
        backgroundColor: "#ef4444", borderRadius: 8, paddingVertical: 6, paddingHorizontal: 12,
    },
});
