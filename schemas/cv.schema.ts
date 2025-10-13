// schemas/cv.schema.ts
import { z } from "zod";

/* ---------- Personal Info ---------- */
const nameRegex = /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u;

export const personalInfoSchema = z.object({
    fullName: z
        .string()
        .min(1, "El nombre es obligatorio")
        .min(3, "Debe tener al menos 3 caracteres")
        .max(80, "Máximo 80 caracteres")
        .refine((v: string) => nameRegex.test(v.trim()), {
            message:
                "El nombre solo puede contener letras (incluye acentos/ñ), espacios, apostrofes (') y guiones (-)",
        })
        .transform((s) => s.replace(/\s+/g, " ").trim()), // ← transformación al final
    email: z.string().trim().email("Email inválido"),
    phone: z
        .string()
        .optional()
        .refine((v?: string) => !v || /^[\d+\s()-]{7,20}$/.test(v), "Teléfono inválido"),
    location: z.string().optional(),
    summary: z.string().max(300, "Máximo 300 caracteres").optional(),
});


export type PersonalInfoForm = z.infer<typeof personalInfoSchema>;

/* ---------- Utilidades de fecha ---------- */
const looseDate = z
    .string()
    .min(1, "Fecha obligatoria")
    .refine(
        (v) =>
            /^([A-Za-zÁÉÍÓÚáéíóú]{3,9}\s+\d{4}|\d{1,2}[-/]\d{4}|\d{4}[-/]\d{1,2}|\d{4})$/.test(
                v.trim()
            ),
        "Formato de fecha inválido"
    );

const looseDateOptional = z
    .string()
    .optional()
    .refine(
        (v) =>
            !v ||
            v.toLowerCase() === "actual" ||
            /^([A-Za-zÁÉÍÓÚáéíóú]{3,9}\s+\d{4}|\d{1,2}[-/]\d{4}|\d{4}[-/]\d{1,2}|\d{4})$/.test(
                v.trim()
            ),
        "Formato de fecha inválido"
    );

const normalizeToYYYYMM = (s: string) => {
    const t = s.trim().toLowerCase();
    if (t === "actual") return "9999-12";
    if (/^\d{4}$/.test(t)) return `${t}-01`;
    if (/^\d{1,2}[-/]\d{4}$/.test(t)) {
        const [m, y] = t.split(/[-/]/);
        return `${y.padStart(4, "0")}-${m.padStart(2, "0")}`;
    }
    if (/^\d{4}[-/]\d{1,2}$/.test(t)) {
        const [y, m] = t.split(/[-/]/);
        return `${y.padStart(4, "0")}-${m.padStart(2, "0")}`;
    }
    const months = [
        "enero", "febrero", "marzo", "abril", "mayo", "junio",
        "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];
    const m = months.findIndex((mm) => t.startsWith(mm));
    const y = t.match(/\d{4}/)?.[0] ?? "1900";
    const mm = m >= 0 ? String(m + 1).padStart(2, "0") : "01";
    return `${y}-${mm}`;
};

/* ---------- Experiencia ---------- */
export const experienceSchema = z
    .object({
        company: z.string().min(1, "Empresa obligatoria").max(30),
        position: z.string().min(1, "Cargo obligatorio").max(30),
        startDate: looseDate,
        endDate: looseDateOptional, // permite vacío o "Actual"
        description: z.string().max(300, "Máximo 300 caracteres").optional(),
    })
    .superRefine((val, ctx) => {
        if (val.endDate) {
            const start = normalizeToYYYYMM(val.startDate);
            const end = normalizeToYYYYMM(val.endDate);
            if (start > end) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ["endDate"],
                    message: "La fecha fin no puede ser anterior a la fecha de inicio",
                });
            }
        }
    });

export type ExperienceForm = z.infer<typeof experienceSchema>;

/* ---------- Educacion ---------- */
export const educationSchema = z.object({
    institution: z.string().min(1, "Institución obligatoria").max(30),
    degree: z.string().min(1, "Título/Grado obligatorio").max(50, "Máximo 50 caracteres"),
    field: z.string().max(50, "Máximo 50 caracteres").optional(),
    graduationYear: z
        .string()
        .optional()
        .refine((v) => !v || /^(19\d{2}|20\d{2}|2100)$/.test(v), "Año inválido (1900–2100)"),
});

export type EducationForm = z.infer<typeof educationSchema>;
