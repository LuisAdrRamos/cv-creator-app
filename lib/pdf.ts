// lib/pdf.ts

import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import type { Skill } from "../context/CVContext";
import type { CVData } from "../types/cv.types";

const css = `
  * { font-family: -apple-system, Roboto, Segoe UI, Arial; }
    body { padding: 24px; color: #111827; }
    h1 { font-size: 26px; margin: 0 0 8px; }
    h2 { font-size: 18px; margin: 18px 0 8px; }
    .muted { color: #6b7280; }
    .section { margin-top: 12px; }
    .chips { display:flex; flex-wrap:wrap; gap:8px; }
    .chip { display:inline-block; padding:6px 10px; border-radius:999px; background:#f3f4f6; }
    .item { margin: 10px 0; }
    .title { font-weight:700 }
    .sub { color:#6b7280 }
    .date { color:#9ca3af; font-size:12px }
`;

export async function exportCVtoPDF(cvData: CVData, skills: Skill[]) {
    const p = cvData.personalInfo;
    const skillsHTML =
        skills.length > 0
            ? `<div class="section"><h2>Habilidades</h2>
            <div class="chips">
                ${skills
                    .map((s) => `<span class="chip"><span class="title">${escape(s.name)}</span> — ${escape(s.level)}</span>`)
                    .join("")}
            </div>
            </div>`
            : "";

    const expHTML =
        cvData.experiences.length > 0
            ? `<div class="section"><h2>Experiencia</h2>
            ${cvData.experiences
                    .map(
                        (e) => `<div class="item">
                    <div class="title">${escape(e.position)}</div>
                    <div class="sub">${escape(e.company)}</div>
                    <div class="date">${escape(e.startDate)} - ${escape(e.endDate || "Actual")}</div>
                    ${e.description ? `<div>${escape(e.description)}</div>` : ""}
                </div>`
                    )
                    .join("")}
            </div>`
            : "";

    const eduHTML =
        cvData.education.length > 0
            ? `<div class="section"><h2>Educación</h2>
            ${cvData.education
                    .map(
                        (ed) => `<div class="item">
                    <div class="title">${escape(ed.degree)}</div>
                    ${ed.field ? `<div class="sub">${escape(ed.field)}</div>` : ""}
                    <div class="sub">${escape(ed.institution)}</div>
                    ${ed.graduationYear ? `<div class="date">${escape(ed.graduationYear)}</div>` : ""}
                </div>`
                    )
                    .join("")}
            </div>`
            : "";

    const html = `<!DOCTYPE html>
<html><head><meta charSet="utf-8" /><style>${css}</style></head>
<body>
    <h1>${escape(p.fullName || "Currículum")}</h1>
    <div class="muted">
        ${escape(p.email || "")}${p.email ? " · " : ""}${escape(p.phone || "")}${p.phone ? " · " : ""}${escape(p.location || "")}
    </div>
    ${p.summary ? `<div class="section"><h2>Perfil</h2><div>${escape(p.summary)}</div></div>` : ""}
    ${skillsHTML}
    ${expHTML}
    ${eduHTML}
</body></html>`;

    const { uri } = await Print.printToFileAsync({ html });

    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
        await Sharing.shareAsync(uri, {
            mimeType: "application/pdf",
            dialogTitle: "Compartir CV",
            UTI: "com.adobe.pdf",
        });
    }

    return uri;
}

function escape(s?: string) {
    if (!s) return "";
    return s
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
