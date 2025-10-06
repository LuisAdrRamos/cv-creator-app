// app/education.tsx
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
import { educationSchema, type EducationForm } from "../schemas/cv.schema";

import { DatePickerField } from "@/components/DatePickerFiled";
import { formatYYYY } from "@/utils/date";

export default function EducationScreen() {
    const router = useRouter();
    const { cvData, addEducation, deleteEducation } = useCVContext();

    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
        reset,
        watch,
    } = useForm<EducationForm>({
        resolver: zodResolver(educationSchema),
        defaultValues: {
            institution: "",
            degree: "",
            field: "",
            graduationYear: "",
        },
        mode: "onChange",
    });

    const fieldVal = useWatch({ control, name: "field" }) ?? "";

    const onAdd = (data: EducationForm) => {
        addEducation({ id: Date.now().toString(), ...data });
        reset();
        Alert.alert("Éxito", "Educación agregada correctamente");
    };

    const handleDelete = (id: string) => {
        Alert.alert("Confirmar", "¿Estás seguro de eliminar esta educación?", [
            { text: "Cancelar", style: "cancel" },
            { text: "Eliminar", style: "destructive", onPress: () => deleteEducation(id) },
        ]);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Agregar Nueva Educación</Text>

                <Controller
                    control={control}
                    name="institution"
                    render={({ field }) => (
                        <InputField
                            label="Institución *"
                            placeholder="Nombre de la universidad/institución"
                            value={field.value}
                            onChangeText={field.onChange}
                            onBlur={field.onBlur}
                            error={errors.institution?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="degree"
                    render={({ field }) => (
                        <InputField
                            label="Título/Grado *"
                            placeholder="Ej: Licenciatura, Maestría"
                            value={field.value}
                            onChangeText={field.onChange}
                            onBlur={field.onBlur}
                            error={errors.degree?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="field"
                    render={({ field }) => (
                        <InputField
                            label="Área de Estudio"
                            placeholder="Ej: Ingeniería en Sistemas"
                            value={field.value}
                            onChangeText={field.onChange}
                            onBlur={field.onBlur}
                            helperText={`${fieldVal.length}/50`}
                            error={errors.field?.message}
                        />
                    )}
                />


                <Controller
                    control={control}
                    name="graduationYear"
                    render={({ field }) => (
                        <DatePickerField
                            label="Año de Graduación"
                            placeholder="Ej: 2023"
                            value={field.value}
                            onChangeText={field.onChange}
                            format={formatYYYY}
                            initialDate={new Date()}
                            // Opcional: restringe rango de años
                            minimumDate={new Date(1900, 0, 1)}
                            maximumDate={new Date(2100, 11, 31)}
                        />
                    )}
                />

                <NavigationButton
                    title="Agregar Educación"
                    onPress={handleSubmit(onAdd)}
                    style={{ opacity: isValid ? 1 : 0.8 }}
                />

                {cvData.education.length > 0 && (
                    <>
                        <Text style={styles.listTitle}>Educación Agregada</Text>
                        {cvData.education.map((edu) => (
                            <View key={edu.id} style={styles.card}>
                                <View style={styles.cardContent}>
                                    <Text style={styles.cardTitle}>{edu.degree}</Text>
                                    <Text style={styles.cardSubtitle}>{edu.field}</Text>
                                    <Text style={styles.cardInstitution}>{edu.institution}</Text>
                                    <Text style={styles.cardDate}>{edu.graduationYear}</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.deleteButton}
                                    onPress={() => handleDelete(edu.id)}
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
    cardInstitution: { fontSize: 14, color: "#95a5a6", marginBottom: 2 },
    cardDate: { fontSize: 12, color: "#95a5a6" },
    deleteButton: {
        width: 32, height: 32, borderRadius: 16, backgroundColor: "#e74c3c",
        justifyContent: "center", alignItems: "center",
    },
    deleteButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
