export interface CommandResponse {
  output: string;
  isHtml?: boolean;
}

const LINE = "══════════════════════════════════════════════════════════════════════";

/**
 * Comandos de la consola EdwinOS v2.7.0.
 * Fuente de verdad: CV actualizado (noviembre 2026). No incluir certificaciones
 * hasta que estén obtenidas.
 */
export const terminalCommands: Record<string, string | CommandResponse> = {
  help: `Comandos disponibles en EdwinOS v2.7.0:
  • whoami          - Perfil profesional
  • experience      - Trayectoria y clientes (17 intervenciones SAP)
  • sap             - Módulos, tipos de proyecto y herramientas SAP
  • ai              - Automatización con IA: ETL, agentes y herramientas
  • projects        - Proyectos destacados y repositorios
  • skills          - Dominio técnico por área
  • education       - Formación académica
  • cleancore       - Enfoque Clean Core
  • hire            - Propuesta de valor para reclutadores
  • cv              - Resumen curricular
  • contact         - Canales de contacto
  • joke            - Humor corporativo
  • coffee          - Protocolo pre Go-Live
  • abap            - ABAP y Clean Core
  • matrix          - Píldora azul o píldora roja
  • dance           - Danza folclórica y disciplina
  • clear           - Limpiar la pantalla`,

  cv: `${LINE}
CURRICULUM VITAE // EDWIN JUNIOR FLORES SANCHEZ
${LINE}
• Perfil: Consultor Funcional SAP S/4HANA (FI/CO · MM · PS) | Automatización con IA
• Experiencia: 2 años y 9 meses en SEIDOR · 17 intervenciones (Greenfield, Bluefield,
  rollouts y upgrades; Cloud Public, Cloud Private y On-Premise)
• Formación: Bachiller en Ingeniería de Sistemas de Información (USIL, Tercio Superior)
• Hitos:
  - Migración de 4 millones de registros con Migration Cockpit (Clínica Internacional)
  - ETL con Python e IA: -80 % de tiempo del proceso
  - Primer lugar, Concurso Capstone USIL (Jul. 2025) con el proyecto RIA
  - Una de las primeras implementaciones Greenfield de S/4HANA Cloud Public en Perú (Zafranal)
• Idiomas: Español (nativo) · Inglés avanzado (Británico)
• Ubicación: Lima, Perú

-> WhatsApp: https://wa.me/51910193590
-> Correo: ejuniorfloress@gmail.com`,

  whoami: `${LINE}
EDWIN JUNIOR FLORES SANCHEZ
${LINE}
Rol: Consultor Funcional SAP S/4HANA (FI/CO · MM · PS) y Bachiller en Ingeniería de Sistemas
Empresa actual: SEIDOR (proyectos en paralelo)
Formación: USIL — Tercio Superior · BYU-Idaho (Applied Business Management, en curso)
Ubicación: Lima, Perú (UTC-5)

Enfoque: llevar la robustez de SAP S/4HANA a un nivel superior de eficiencia
con automatización: pruebas, ETL y agentes de IA para SAP GUI y Fiori.`,

  sap: `${LINE}
SAP S/4HANA — MÓDULOS, PROYECTOS Y HERRAMIENTAS
${LINE}
• Núcleo: FI/CO, MM y PS sobre Cloud Public, Cloud Private y On-Premise.
• Integración: QM, PP, EWM, SD (básico) y Basis (transportes, rendimiento, jobs,
  auditoría, copia de mandante).
• Tipos de proyecto: Greenfield, migración selectiva Bluefield (SNP), rollouts y upgrades,
  en proyectos GROW y RISE with SAP.
• Procesos: Record-to-Report, Procure-to-Pay, control de costos de proyectos.
• Localización fiscal: Perú y México.
• Herramientas: Migration Cockpit, CBC, Fiori, Joule, SAP Cloud ALM, Solution Manager,
  Panaya, Extensibilidad Key User, ABAP Cloud, Eclipse ADT.
• Metodología: SAP Activate (Fit-to-Standard), Best Practices, Clean Core, Cutover, UAT, RICEF.`,

  ai: `${LINE}
AUTOMATIZACIÓN CON IA APLICADA A SAP
${LINE}
• ETL con Python e IA (Clínica Internacional): extracción desde los sistemas de origen y
  preparación de datos para Migration Cockpit — reducción del 80 % del tiempo del proceso.
• Agentes de IA para SAP GUI y Fiori: automatizan pruebas y cargas de migración y
  documentan evidencias.
• Formación interna en SEIDOR: SAP Joule, GROW y RISE with SAP, Clean Core e IA generativa.
• Herramientas de trabajo: Codex, Claude Code, Antigravity y MCP (Model Context Protocol).
• Documentación de resultados de pruebas asistida por IA (Antamina).`,

  projects: `${LINE}
PROYECTOS DESTACADOS
${LINE}
1. RIA (Reactive Intelligent Agent) — Primer lugar, Concurso Capstone USIL (Jul. 2025)
   Arquitectura de agentes inteligentes reactivos para aprendizaje didáctico.

2. CapeSync — Sistema de gestión para voluntariado (Capellanía USIL)
   Plataforma en React y PostgreSQL para el control operativo de actividades.
   Demo: https://capellania-usil-voluntariado-2026.vercel.app/

3. Migración de datos y ETL con IA [código privado / SEIDOR]
   Pipeline para Clínica Internacional: 4 M de registros, -80 % de tiempo ETL.

4. SportMatch Connect — https://github.com/jojiz29/sportmatch-connect
5. Puka Power E-Commerce — https://github.com/EdwinFlores19/puka-power-pagweb-ecommerce
6. Migración de MYPES con ETL de IA — https://github.com/danieliriartehub/ProyectoFinalDIAE-Grupo2
7. MVP PrediRent 2025 — https://github.com/EdwinFlores19/MVP-PREDIRENT-2025`,

  experience: `${LINE}
TRAYECTORIA PROFESIONAL
${LINE}
• SEIDOR (Feb. 2024 – Actualidad) — Consultor Funcional SAP S/4HANA
  - Actual: Universidad Andina del Cusco (PS, pruebas integrales) · Ambipar (PS & CO, rollout)
  - Cloud ALM / RISE: PRODAC · Migración de datos: Clínica Internacional
  - Upgrades: ECOSAC (MM/PP/QM) · Talma (1809 → 2023) · Antamina (QA PS) · Rokys (FI/CO)
  - Greenfield: NUAM Exchange (FI/CO) · Zafranal (FI, Cloud Public)
  - Bluefield: MINSUR (MM, SNP)
  - Especializadas: STRACON, Ecuajugos, Sierra Metals, ZINSA, Industrias San Miguel, OSINERGMIN

• UNJFSC (Ene. – Mar. 2022) — Practicante de Sistemas
  SQL Server (consultas y diccionario de datos) y mantenimiento de aplicaciones en Java, C# y VB.`,

  skills: `${LINE}
DOMINIO TÉCNICO
${LINE}
• SAP núcleo:        S/4HANA Cloud Public/Private/On-Premise · FI & CO · MM · PS · Migration Cockpit
                     CBC · Fiori · Joule · Key User · ABAP Cloud · ABAP · CDS · Roles y autorizaciones
• SAP integración:   QM · PP · EWM · SD (básico) · Basis
• Gestión y pruebas: Cloud ALM · Solution Manager · Panaya · Test Management · MS Project · Bizagi
• Datos y código:    Python · SQL · ETL · JavaScript · React · .NET · C# · Java · agentes de IA
• Herramientas IA:   Codex · Claude Code · Antigravity · MCP · Eclipse ADT · Git/GitHub · IntelliJ
• Metodologías:      SAP Activate · Best Practices · Clean Core · Cutover · UAT · RICEF · Scrum/Kanban`,

  education: `${LINE}
FORMACIÓN ACADÉMICA
${LINE}
• Bachiller en Ingeniería de Sistemas de Información — USIL · 2021–2026 · Tercio Superior
• Mención en Emprendimiento e Innovación Tecnológica — USIL · 2024–2026
• Applied Business Management (Bachelor's, en curso) — BYU-Idaho (en línea) · 2026–Actualidad
• Inglés Avanzado — Asociación Cultural Peruano Británica (Británico) · 2026
• Alumno de Excelencia USIL y delegado de todos los cursos`,

  cleancore: `${LINE}
CLEAN CORE — S/4HANA
${LINE}
"El mejor código Z es aquel que no hace falta escribir."

• Extensibilidad Key User y ABAP Cloud para mantener el core estándar.
• Menos deuda técnica: upgrades más simples (Talma 1809 → 2023, Antamina, ECOSAC).
• Herramientas estándar (Migration Cockpit, Best Practices, BC Sets) antes que desarrollos a medida.
• Experiencia aplicada: Zafranal (validaciones y sustituciones con Key User y ABAP Cloud).`,

  hire: `${LINE}
¿POR QUÉ CONTRATAR A EDWIN FLORES?
${LINE}
1. Perfil funcional + técnico:
   FI/CO, MM y PS con Python, SQL y agentes de IA en un mismo consultor.

2. Resultados medibles:
   - 4 M de registros migrados con Migration Cockpit
   - -80 % de tiempo en el proceso ETL con Python e IA

3. Experiencia en todo el ciclo:
   Greenfield, Bluefield, rollouts, upgrades, soporte productivo y capacitación,
   en 9 sectores (minería, salud, aviación, bolsa de valores, consumo masivo, y más).

4. Colaboración:
   Formación a usuarios y trainees, coordinación con gerentes de proyecto y referencias
   disponibles bajo solicitud.

-> WhatsApp: (+51) 910 193 590
-> Correo: ejuniorfloress@gmail.com`,

  joke: `${LINE}
[HUMOR CORPORATIVO // SAP & IA]
${LINE}
• ¿Cómo se reconoce a un consultor SAP en un Go-Live?
  Es el único que sonríe cuando el log dice "0 errores".

• Un upgrade sin código Z es como un lunes sin reuniones:
  existe, pero hay que protegerlo con Clean Core.

• Un script tradicional falla si Fiori mueve un botón dos píxeles.
  Un agente de IA se adapta y deja la evidencia documentada.`,

  coffee: `${LINE}
[PROTOCOLO PRE GO-LIVE]
${LINE}
Estado: HTTP 200 OK — Café servido.

Combustible recomendado para:
✓ Cierres contables
✓ Mock loads y cutover
✓ Sesiones de pruebas integrales
✓ Ajustes de último minuto antes del Go-Live`,

  abap: `${LINE}
[ABAP & CLEAN CORE]
${LINE}
SELECT SINGLE * FROM t_consultores
  INTO @DATA(ls_edwin)
  WHERE nombre = 'EDWIN FLORES'
    AND clean_core_ready = 'X'.

IF sy-subrc = 0.
  WRITE: / 'Entiende la lógica transaccional de ABAP y construye'.
  WRITE: / 'el futuro desacoplado: ABAP Cloud, Python y agentes de IA.'.
ENDIF.`,

  matrix: `${LINE}
[PÍLDORA AZUL O PÍLDORA ROJA]
${LINE}
Píldora azul: cargas manuales de Excel y el Go-Live con los dedos cruzados.
Píldora roja: ETL con Python e IA, conciliaciones controladas y evidencia documentada.

La elección es tuya.`,

  dance: `${LINE}
[DANZA FOLCLÓRICA & DISCIPLINA]
${LINE}
Elenco de danzas folclóricas de la USIL:
1. Sincronía: si un bailarín pierde el compás, la coreografía falla; en un Go-Live pasa igual.
2. Temple: presentarse ante público forja serenidad bajo presión.
3. Identidad: orgullo por la cultura peruana y por el trabajo en equipo.`,

  contact: `${LINE}
CONTACTO
${LINE}
• WhatsApp / Teléfono: (+51) 910 193 590 — https://wa.me/51910193590
• Correo: ejuniorfloress@gmail.com
• LinkedIn: https://www.linkedin.com/in/edwin-junior-flores-sanchez
• GitHub: https://github.com/EdwinFlores19
• Ubicación: Lima, Perú (UTC-5)
• Referencias profesionales disponibles bajo solicitud.`
};
