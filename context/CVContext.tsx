// context/CVContext.tsx

import React, { createContext, useContext, useState, ReactNode } from "react";
import { CVData, PersonalInfo, Experience, Education } from "../types/cv.types";

export type SkillLevel = "Básico" | "Intermedio" | "Avanzado" | "Experto";
export type Skill = { id: string; name: string; level: SkillLevel };

const genId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

interface CVContextType {
    cvData: CVData;
    updatePersonalInfo: (info: PersonalInfo) => void;

    addExperience: (exp: Experience) => void;
    updateExperience: (id: string, exp: Experience) => void;
    deleteExperience: (id: string) => void;

    addEducation: (edu: Education) => void;
    updateEducation: (id: string, edu: Education) => void;
    deleteEducation: (id: string) => void;

    skills: Skill[];
    addSkill: (s: Omit<Skill, "id">) => void;
    removeSkill: (id: string) => void;
    updateSkill: (id: string, patch: Partial<Omit<Skill, "id">>) => void;
    clearSkills: () => void;
}

const CVContext = createContext<CVContextType | undefined>(undefined);

export const CVProvider = ({ children }: { children: ReactNode }) => {
    const [cvData, setCVData] = useState<CVData>({
        personalInfo: {
            fullName: "",
            email: "",
            phone: "",
            location: "",
            summary: "",
        },
        experiences: [],
        education: [],
    });

    const [skills, setSkills] = useState<Skill[]>([]);

    /* Personal Info */
    const updatePersonalInfo = (info: PersonalInfo) => {
        setCVData((prev) => ({ ...prev, personalInfo: info }));
    };

    /* Experience */
    const addExperience = (exp: Experience) => {
        setCVData((prev) => ({ ...prev, experiences: [...prev.experiences, exp] }));
    };
    const updateExperience = (id: string, exp: Experience) => {
        setCVData((prev) => ({
            ...prev,
            experiences: prev.experiences.map((e) => (e.id === id ? exp : e)),
        }));
    };
    const deleteExperience = (id: string) => {
        setCVData((prev) => ({
            ...prev,
            experiences: prev.experiences.filter((e) => e.id !== id),
        }));
    };

    /* Education */
    const addEducation = (edu: Education) => {
        setCVData((prev) => ({ ...prev, education: [...prev.education, edu] }));
    };
    const updateEducation = (id: string, edu: Education) => {
        setCVData((prev) => ({
            ...prev,
            education: prev.education.map((e) => (e.id === id ? edu : e)),
        }));
    };
    const deleteEducation = (id: string) => {
        setCVData((prev) => ({
            ...prev,
            education: prev.education.filter((e) => e.id !== id),
        }));
    };

    /* Skills */
    const addSkill = (input: Omit<Skill, "id">) => {
        const name = input.name.trim();
        if (!name) return;
        const exists = skills.some((s) => s.name.toLowerCase() === name.toLowerCase());
        if (exists) return;
        setSkills((prev) => [...prev, { ...input, name, id: genId() }]);
    };
    const removeSkill = (id: string) => setSkills((prev) => prev.filter((s) => s.id !== id));
    const updateSkill = (id: string, patch: Partial<Omit<Skill, "id">>) =>
        setSkills((prev) =>
            prev.map((s) =>
                s.id === id ? { ...s, ...patch, name: patch.name?.trim() ?? s.name } : s
            )
        );
    const clearSkills = () => setSkills([]);

    return (
        <CVContext.Provider
            value={{
                cvData,
                updatePersonalInfo,
                addExperience,
                updateExperience,
                deleteExperience,
                addEducation,
                updateEducation,
                deleteEducation,
                skills,
                addSkill,
                removeSkill,
                updateSkill,
                clearSkills,
            }}
        >
            {children}
        </CVContext.Provider>
    );
};

export const useCVContext = () => {
    const context = useContext(CVContext);
    if (!context) throw new Error("useCVContext debe usarse dentro de CVProvider");
    return context;
};
