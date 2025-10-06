// app/personal-info.tsx
import React from "react";
import { ScrollView, StyleSheet, Alert } from "react-native";
import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalInfoSchema, type PersonalInfoForm } from "../schemas/cv.schema";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";

export default function PersonalInfoScreen() {
    const { cvData, updatePersonalInfo } = useCVContext();

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<PersonalInfoForm>({
        resolver: zodResolver(personalInfoSchema),
        defaultValues: {
            fullName: cvData.personalInfo.fullName,
            email: cvData.personalInfo.email,
            phone: cvData.personalInfo.phone || "",
            location: cvData.personalInfo.location || "",
            summary: cvData.personalInfo.summary || "",
        },
        mode: "onChange",
    });

    const summaryVal = useWatch({ control, name: "summary" }) ?? "";

    const onSubmit = (data: PersonalInfoForm) => {
        updatePersonalInfo({
            fullName: data.fullName,
            email: data.email,
            phone: data.phone ?? "",
            location: data.location ?? "",
            summary: data.summary ?? "",
        });

        Alert.alert("Éxito", "Información personal guardad Correctamente")
    };

    return (
        <ScrollView style={{ flex: 1, backgroundColor: "#f5f5f5", padding: 20 }}>
            <Controller
                control={control}
                name="fullName"
                render={({ field }) => (
                    <InputField
                        label="Nombre completo *"
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                        error={errors.fullName?.message}
                    />
                )}
            />

            <Controller
                control={control}
                name="email"
                render={({ field }) => (
                    <InputField
                        label="Email *"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                        error={errors.email?.message}
                    />
                )}
            />

            <Controller
                control={control}
                name="phone"
                render={({ field }) => (
                    <InputField
                        label="Teléfono"
                        keyboardType="phone-pad"
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                        error={errors.phone?.message}
                    />
                )}
            />

            <Controller
                control={control}
                name="location"
                render={({ field }) => (
                    <InputField
                        label="Ubicación"
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                        error={errors.location?.message}
                    />
                )}
            />

            <Controller
                control={control}
                name="summary"
                render={({ field }) => (
                    <InputField
                        label="Resumen profesional"
                        multiline
                        numberOfLines={5}
                        style={{ height: 120, textAlignVertical: "top" }}
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                        helperText={`${summaryVal.length}/300`}
                        error={errors.summary?.message}
                    />
                )}
            />

            <NavigationButton title="Guardar" onPress={handleSubmit(onSubmit)} />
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
