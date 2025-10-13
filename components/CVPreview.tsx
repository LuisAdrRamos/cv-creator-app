// components/CVPreview.tsx
import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { CVData } from "../types/cv.types";
import type { Skill } from "../context/CVContext";

interface CVPreviewProps {
    cvData: CVData;
    skills?: Skill[];
}

export const CVPreview = ({ cvData, skills = [] }: CVPreviewProps) => {
    const { personalInfo, experiences, education } = cvData;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                {/* Header con foto */}
                <View style={styles.header}>
                    {personalInfo.profileImage ? (
                        <Image
                            source={{ uri: personalInfo.profileImage }}
                            style={styles.profileImage}
                        />
                    ) : null}

                    <View style={styles.headerText}>
                        <Text style={styles.name}>
                            {personalInfo.fullName ? personalInfo.fullName : "Nombre"}
                        </Text>
                        {personalInfo.email ? (
                            <Text style={styles.contact}>{`📧 ${personalInfo.email}`}</Text>
                        ) : null}
                        {personalInfo.phone ? (
                            <Text style={styles.contact}>{`📱 ${personalInfo.phone}`}</Text>
                        ) : null}
                        {personalInfo.location ? (
                            <Text style={styles.contact}>{`📍 ${personalInfo.location}`}</Text>
                        ) : null}
                    </View>
                </View>

                {/* Resumen */}
                {personalInfo.summary ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Resumen Profesional</Text>
                        <Text style={styles.text}>{personalInfo.summary}</Text>
                    </View>
                ) : null}

                {/* Habilidades */}
                {skills.length > 0 ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Habilidades</Text>
                        <View style={styles.chipsWrap}>
                            {skills.map((s) => (
                                <View key={s.id} style={styles.chip}>
                                    {/* una sola etiqueta Text por chip */}
                                    <Text style={styles.chipText}>
                                        <Text style={styles.chipBold}>{s.name}</Text>
                                        <Text>{` — ${s.level}`}</Text>
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                ) : null}

                {/* Experiencia */}
                {experiences.length > 0 ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Experiencia Laboral</Text>
                        {experiences.map((exp) => (
                            <View key={exp.id} style={styles.item}>
                                <Text style={styles.itemTitle}>{exp.position}</Text>
                                <Text style={styles.itemSubtitle}>{exp.company}</Text>
                                <Text style={styles.itemDate}>
                                    {`${exp.startDate} - ${exp.endDate || "Actual"}`}
                                </Text>
                                {exp.description ? (
                                    <Text style={styles.itemDescription}>{exp.description}</Text>
                                ) : null}
                            </View>
                        ))}
                    </View>
                ) : null}

                {/* Educación */}
                {education.length > 0 ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Educación</Text>
                        {education.map((edu) => (
                            <View key={edu.id} style={styles.item}>
                                <Text style={styles.itemTitle}>{edu.degree}</Text>
                                {edu.field ? (
                                    <Text style={styles.itemSubtitle}>{edu.field}</Text>
                                ) : null}
                                <Text style={styles.itemSubtitle}>{edu.institution}</Text>
                                {edu.graduationYear ? (
                                    <Text style={styles.itemDate}>{edu.graduationYear}</Text>
                                ) : null}
                            </View>
                        ))}
                    </View>
                ) : null}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    content: { padding: 20 },
    header: { flexDirection: "row", marginBottom: 24, alignItems: "center" },
    profileImage: {
        width: 100, height: 100, borderRadius: 50, marginRight: 16, borderWidth: 3, borderColor: "#3498db",
    },
    headerText: { flex: 1 },
    name: { fontSize: 28, fontWeight: "bold", color: "#2c3e50", marginBottom: 8 },
    contact: { fontSize: 14, color: "#7f8c8d", marginBottom: 4 },
    section: { marginBottom: 24 },
    sectionTitle: {
        fontSize: 20, fontWeight: "bold", color: "#3498db", marginBottom: 12,
        borderBottomWidth: 2, borderBottomColor: "#3498db", paddingBottom: 4,
    },
    text: { fontSize: 14, color: "#2c3e50", lineHeight: 20 },
    chipsWrap: { flexDirection: "row", flexWrap: "wrap" },
    chip: {
        backgroundColor: "#ecf0f1",
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 999,
        marginRight: 8,
        marginBottom: 8,
    },
    chipText: { color: "#2c3e50", fontSize: 13 },
    chipBold: { fontWeight: "700", color: "#2c3e50" },
    item: { marginBottom: 16 },
    itemTitle: { fontSize: 16, fontWeight: "600", color: "#2c3e50", marginBottom: 4 },
    itemSubtitle: { fontSize: 14, color: "#7f8c8d", marginBottom: 2 },
    itemDate: { fontSize: 12, color: "#95a5a6", marginBottom: 4 },
    itemDescription: { fontSize: 14, color: "#2c3e50", lineHeight: 20, marginTop: 4 },
});
