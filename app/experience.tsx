// app/experience.tsx
import React from "react";
import {
    View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { experienceSchema, type ExperienceForm } from "../schemas/cv.schema";

import { DatePickerField } from "@/components/DatePickerFiled";
import { formatYYYYMM } from "@/utils/date";

export default function ExperienceScreen() {
    const router = useRouter();
    const { cvData, addExperience, deleteExperience } = useCVContext();

    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
        reset,
        watch,
    } = useForm<ExperienceForm>({
        resolver: zodResolver(experienceSchema),
        defaultValues: {
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            description: "",
        },
        mode: "onChange",
    });

    const descVal = useWatch({ control, name: "description" }) ?? "";

    const onAdd = (data: ExperienceForm) => {
        addExperience({ id: Date.now().toString(), ...data });
        reset(); // limpia formulario
        Alert.alert("Éxito", "Experiencia agregada correctamente");
    };

    const handleDelete = (id: string) => {
        Alert.alert("Confirmar", "¿Estás seguro de eliminar esta experiencia?", [
            { text: "Cancelar", style: "cancel" },
            { text: "Eliminar", style: "destructive", onPress: () => deleteExperience(id) },
        ]);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Agregar Nueva Experiencia</Text>

                <Controller
                    control={control}
                    name="company"
                    render={({ field }) => (
                        <InputField
                            label="Empresa *"
                            placeholder="Nombre de la empresa"
                            value={field.value}
                            onChangeText={field.onChange}
                            onBlur={field.onBlur}
                            error={errors.company?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="position"
                    render={({ field }) => (
                        <InputField
                            label="Cargo *"
                            placeholder="Tu posición"
                            value={field.value}
                            onChangeText={field.onChange}
                            onBlur={field.onBlur}
                            error={errors.position?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="startDate"
                    render={({ field }) => (
                        <DatePickerField
                            label="Fecha de Inicio *"
                            placeholder="Ej: 2023-01"
                            value={field.value}
                            onChangeText={field.onChange}
                            format={formatYYYYMM}
                            initialDate={new Date()}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="endDate"
                    render={({ field }) => (
                        <DatePickerField
                            label="Fecha de Fin"
                            placeholder="Ej: 2023-12 o 'Actual'"
                            value={field.value}
                            onChangeText={field.onChange}
                            format={formatYYYYMM}
                            initialDate={new Date()}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="description"
                    render={({ field }) => (
                        <InputField
                            label="Descripción"
                            placeholder="Describe tus responsabilidades y logros..."
                            value={field.value}
                            onChangeText={field.onChange}
                            onBlur={field.onBlur}
                            multiline
                            numberOfLines={4}
                            style={{ height: 100, textAlignVertical: "top" }}
                            helperText={`${descVal.length}/300`}
                            error={errors.description?.message}
                        />
                    )}
                />

                <NavigationButton
                    title="Agregar Experiencia"
                    onPress={handleSubmit(onAdd)}
                    style={{ opacity: isValid ? 1 : 0.8 }}
                />

                {cvData.experiences.length > 0 && (
                    <>
                        <Text style={styles.listTitle}>Experiencias Agregadas</Text>
                        {cvData.experiences.map((exp) => (
                            <View key={exp.id} style={styles.card}>
                                <View style={styles.cardContent}>
                                    <Text style={styles.cardTitle}>{exp.position}</Text>
                                    <Text style={styles.cardSubtitle}>{exp.company}</Text>
                                    <Text style={styles.cardDate}>
                                        {exp.startDate} - {exp.endDate || "Actual"}
                                    </Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.deleteButton}
                                    onPress={() => handleDelete(exp.id)}
                                >
                                    <Text style={styles.deleteButtonText}>✕</Text>
                                </TouchableOpacity>
                            </View>
                        ))}
                    </>
                )}

                <NavigationButton
                    title="Volver"
                    onPress={() => router.back()}
                    variant="secondary"
                    style={{ marginTop: 16 }}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f5f5f5" },
    content: { padding: 20 },
    sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#2c3e50", marginBottom: 16 },
    listTitle: { fontSize: 18, fontWeight: "600", color: "#2c3e50", marginTop: 24, marginBottom: 12 },
    card: {
        backgroundColor: "#fff", borderRadius: 8, padding: 16, marginBottom: 12, flexDirection: "row",
        shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2,
    },
    cardContent: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: "600", color: "#2c3e50", marginBottom: 4 },
    cardSubtitle: { fontSize: 14, color: "#7f8c8d", marginBottom: 4 },
    cardDate: { fontSize: 12, color: "#95a5a6" },
    deleteButton: {
        width: 32, height: 32, borderRadius: 16, backgroundColor: "#e74c3c",
        justifyContent: "center", alignItems: "center",
    },
    deleteButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
