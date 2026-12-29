const GOOGLE_SKILLS_PUBLIC_PROFILE =
  'https://www.skills.google/public_profiles/ef93df73-2513-4db1-8de0-03e22b109ca6';

export interface CommandResponse {
  output: string;
  isHtml?: boolean;
}

const LINE = "══════════════════════════════════════════════════════════════════════";

/**
 * Comandos de la consola EdwinOS v4.0.0.
 * Fuente de verdad: CV Maestro actualizado (23 dic. 2026) y credenciales verificadas.
 */
export const terminalCommands: Record<string, string | CommandResponse> = {
  help: `Comandos disponibles en EdwinOS v4.0.0 (Atajo rápido global: Ctrl+K / Cmd+K):
  • whoami          - Perfil profesional ejecutivo
  • certs           - 70 credenciales verificadas (SAP, Anthropic, Google, PMI)
  • experience      - Trayectoria y clientes (17 intervenciones SAP)
  • sap             - Módulos, tipos de proyecto y herramientas SAP
  • ai              - Automatización con IA: ETL, agentes, MCP y ADK
  • projects        - Proyectos destacados y repositorios
  • skills          - Dominio técnico por área
  • education       - Formación académica (USIL, BYU-Idaho, Británico)
  • cleancore       - Enfoque Clean Core & extensibilidad desacoplada
  • hire            - Propuesta de valor para reclutadores
  • cv              - Resumen curricular actualizado
  • contact         - Canales de contacto directo
  • joke            - Humor corporativo SAP & IA
  • coffee          - Protocolo pre Go-Live
  • abap            - ABAP y Clean Core
  • matrix          - Píldora azul o píldora roja
  • dance           - Danza folclórica y disciplina
  • clear           - Limpiar la pantalla`,

  certs: `${LINE}
BÓVEDA DE CREDENCIALES & INSIGNIAS DIGITALES VERIFICADAS (70 TOTAL)
${LINE}
1. SAP Learning (52 credenciales oficiales: 44 insignias Badger + 8 rutas/cursos)
   • SAP Business AI & Joule Studio (9):
     - Exploring SAP Business AI Platform Architecture [Nivel Avanzado]
       https://badger.learning.sap.com/verify/xuhyb-fyvol-matam-tusid-fyhap
     - Guiding AI Driven Transformation as an SAP Enterprise Architect [Intermedio]
       https://badger.learning.sap.com/verify/xepop-tugun-kegug-ponil-merol
     - Building Finance AI Agents with Joule Studio (+ n8n Workflows)
       https://badger.learning.sap.com/verify/xidyk-dabov-tyfof-rapiv-totad
   • Clean Core, Cloud ERP, Migration & Cloud ALM (14):
     - Practicing Clean Core Extensibility for SAP S/4HANA Cloud
       https://badger.learning.sap.com/verify/xafih-bebov-bipal-likyp-tacyh
     - Managing Clean Core for SAP Cloud ERP
       https://badger.learning.sap.com/verify/xybav-pipyv-bohap-geluf-gudot
     - Mastering the Data Transition Validation Tool for SAP S/4HANA Transition
       https://badger.learning.sap.com/verify/xefoh-lomob-ricot-symop-modeb
     - Implementing with SAP Cloud ALM (+ Transforming for Success Journey)
       https://badger.learning.sap.com/verify/xehyg-safer-sibef-kuvas-byseg
   • FI/CO, Record-to-Report & Autonomous Finance (18 insignias Badger)
   • MM (Sourcing & Procurement), PS (Project Control) & QM (11 credenciales)

2. Anthropic Academy (11 insignias oficiales verificadas)
   • Model Context Protocol (Intro & Advanced topics), Building with the Claude API,
     Tool use with the Messages API, Claude Code 101 & in action, Evals,
     Claude Platform 101, AI Fluency y Human-Agent Teams.
     Ejemplo: https://academy.claude.com/badges/4205b6c1-9522-4cc6-8822-0908e2e889bd

3. Google Skills / Google Cloud (6 insignias públicas)
   • Build Your First Agent with Agent Development Kit (ADK), Manage Agent Memory
     and State, Optimize Agent Behavior, Responsible AI, LLMs y Generative AI.
     Perfil público: ${GOOGLE_SKILLS_PUBLIC_PROFILE}

4. Project Management Institute — PMI (1 certificado verificado)
   • M.O.R.E. Essentials: Maximizing Project Success (Evaluación: 93,33 % · dic. 2026)

-> Explora y verifica las 70 credenciales en la sección #credenciales del portafolio.`,

  cv: `${LINE}
CURRICULUM VITAE // EDWIN JUNIOR FLORES SANCHEZ
${LINE}
• Perfil: Consultor Funcional SAP S/4HANA (FI/CO · MM · PS) | Automatización con IA
• Experiencia: 2 años y 9 meses en SEIDOR · 17 intervenciones (Greenfield, Bluefield,
  rollouts y upgrades; Cloud Public, Cloud Private y On-Premise)
• Formación: Bachiller en Ingeniería de Sistemas de Información — USIL (Facultad de
  Ingeniería e Inteligencia Artificial · Tercio Superior · Diploma oct. 2026)
• Credenciales Digitales: 70 verificadas (52 SAP Learning, 11 Anthropic, 6 Google, 1 PMI)
• Hitos:
  - Migración de 4 millones de registros con Migration Cockpit (Clínica Internacional)
  - ETL con Python e IA: -80 % de tiempo del proceso (CSV UTF-8 + integridad SHA-256)
  - Primer lugar, Concurso Capstone USIL (Jul. 2025) con el proyecto RIA
  - Autoría de guía práctica de 50 flujos FI/CO en SAP Fiori (localización Perú)
• Idiomas: Español (nativo) · Inglés avanzado (Británico — Fase Avanzada AD1–AD6 culminada)
• Ubicación: Lima, Perú

-> WhatsApp: https://wa.me/51910193590
-> LinkedIn: https://www.linkedin.com/in/edwinflores19/
-> Correo: ejuniorfloress@gmail.com`,

  whoami: `${LINE}
EDWIN JUNIOR FLORES SANCHEZ
${LINE}
Rol: Consultor Funcional SAP S/4HANA (FI/CO · MM · PS) y Bachiller en Ingeniería de Sistemas
Empresa actual: SEIDOR (proyectos en paralelo)
Formación: USIL — Facultad de Ingeniería e IA (Tercio Superior) · BYU-Idaho (en curso)
Credenciales: 70 insignias y certificados verificados (SAP, Anthropic, Google Cloud, PMI)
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
• Localización fiscal: Perú (IGV, detracciones, libros y compensación) y México.
• Herramientas: Migration Cockpit, DTV, CBC, Fiori, Joule & Joule Studio, SAP Build Process
  Automation, SAP Business Data Cloud, SAP Cloud ALM, Solution Manager, Panaya,
  Extensibilidad Key User, ABAP Cloud, Eclipse ADT.
• Metodología: SAP Activate (Fit-to-Standard), Best Practices, Clean Core, Cutover, UAT, RICEF.`,

  ai: `${LINE}
AUTOMATIZACIÓN CON IA APLICADA A SAP
${LINE}
• ETL con Python e IA (Clínica Internacional): extracción por lotes sin tablas Z de mapeo,
  particionado CSV UTF-8 con integridad SHA-256 y preparación para Migration Cockpit
  — reducción del 80 % del tiempo del proceso ETL.
• Agentes de IA para SAP GUI y Fiori: automatizan pruebas y cargas de migración y
  documentan evidencias.
• Ecosistema acreditado (26 insignias específicas de IA empresarial):
  - SAP Business AI & Joule Studio (9): agentes financieros, n8n workflows y arquitectura BTP AI.
  - Anthropic Academy (11): MCP (Intro & Advanced), Claude API, Tool Use, Evals y Claude Code.
  - Google Cloud (6): Agent Development Kit (ADK), Agent Memory & State y Responsible AI.
• Formación interna en SEIDOR: SAP Joule, GROW y RISE with SAP, Clean Core e IA generativa.`,

  projects: `${LINE}
PROYECTOS DESTACADOS
${LINE}
1. RIA (Reactive Intelligent Agent) — Primer lugar, Concurso Capstone USIL (Jul. 2025)
   Arquitectura de agentes inteligentes reactivos para aprendizaje didáctico.

2. CapeSync — Sistema de gestión para voluntariado (Capellanía USIL)
   Plataforma en React y PostgreSQL para el control operativo de actividades.
   Demo: https://capellania-usil-voluntariado-2026.vercel.app/

3. Migración de datos y ETL con IA [código privado / SEIDOR]
   Pipeline para Clínica Internacional: 4 M de registros, -80 % de tiempo ETL, integridad SHA-256.

4. SportMatch Connect — https://github.com/jojiz29/sportmatch-connect
5. Puka Power E-Commerce — https://github.com/EdwinFlores19/puka-power-pagweb-ecommerce
6. Migración de MYPES con ETL de IA — https://github.com/danieliriartehub/ProyectoFinalDIAE-Grupo2
7. MVP PrediRent 2025 — https://github.com/EdwinFlores19/MVP-PREDIRENT-2025`,

  experience: `${LINE}
TRAYECTORIA PROFESIONAL
${LINE}
• SEIDOR (Feb. 2024 – Actualidad) — Consultor Funcional SAP S/4HANA
  - Actual: Universidad Andina del Cusco (PS, pruebas integrales) · Ambipar (PS & CO, rollout)
  - Cloud ALM / RISE: PRODAC · Migración de datos: Clínica Internacional (4 M registros)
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
                     CBC · Fiori · Joule & Joule Studio · Build Process Automation · Key User · ABAP Cloud
• SAP integración:   QM · PP · EWM · SD (básico) · Basis
• Gestión y pruebas: Cloud ALM · Solution Manager · Panaya · Test Management · MS Project · Bizagi · PMI
• Datos y código:    Python · SQL · ETL · JavaScript · React · .NET · C# · Java · agentes de IA
• Herramientas IA:   Claude Code · Codex · Antigravity · MCP · Google ADK · n8n · Eclipse ADT · Git/GitHub
• Metodologías:      SAP Activate · Best Practices · Clean Core · Cutover · UAT · RICEF · Scrum/Kanban`,

  education: `${LINE}
FORMACIÓN ACADÉMICA
${LINE}
• Bachiller en Ingeniería de Sistemas de Información — USIL · 2021–2026
  Facultad de Ingeniería e Inteligencia Artificial · Tercio Superior · Diploma oct. 2026
• Mención en Emprendimiento e Innovación Tecnológica — USIL · 2024–2026
• Applied Business Management (Bachelor's, en curso) — BYU-Idaho (EE. UU., en línea) · 2026–Actualidad
• Inglés Avanzado — Asociación Cultural Peruano Británica (Británico) · Fase Avanzada AD1–AD6 culminada (dic. 2026)
• Alumno de Excelencia USIL y delegado de todos los cursos`,

  cleancore: `${LINE}
CLEAN CORE — S/4HANA
${LINE}
"El mejor código Z es aquel que no hace falta escribir."

• Respaldado por las insignias oficiales SAP: 'Managing Clean Core for SAP Cloud ERP' y
  'Practicing Clean Core Extensibility for SAP S/4HANA Cloud'.
• Extensibilidad Key User y ABAP Cloud para mantener el core estándar.
• Menos deuda técnica: upgrades más simples (Talma 1809 → 2023, Antamina, ECOSAC).
• Herramientas estándar (Migration Cockpit, DTV, Best Practices, BC Sets) antes que desarrollos a medida.`,

  hire: `${LINE}
¿POR QUÉ CONTRATAR A EDWIN FLORES?
${LINE}
1. Perfil funcional + técnico verificado:
   FI/CO, MM y PS con Python, SQL y agentes de IA en un mismo consultor, respaldado por
   70 credenciales oficiales de SAP Learning, Anthropic Academy, Google Cloud y PMI.

2. Resultados medibles:
   - 4 M de registros migrados con Migration Cockpit
   - -80 % de tiempo en el proceso ETL con Python e IA

3. Experiencia en todo el ciclo:
   Greenfield, Bluefield, rollouts, upgrades, soporte productivo y capacitación,
   en 9 sectores (minería, salud, aviación, bolsa de valores, consumo masivo y más).

4. Liderazgo pedagógico y documentación:
   Formador interno en IA aplicada a SAP, autor de guías prácticas de 50 flujos FI/CO en Fiori
   y referencias de gerentes de proyecto en SEIDOR disponibles bajo solicitud.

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
  WRITE: / 'el futuro desacoplado: ABAP Cloud, Python, MCP y agentes de IA.'.
ENDIF.`,

  matrix: `${LINE}
[PÍLDORA AZUL O PÍLDORA ROJA]
${LINE}
Píldora azul: cargas manuales de Excel y el Go-Live con los dedos cruzados.
Píldora roja: ETL con Python e IA, integridad SHA-256, conciliaciones controladas y evidencia documentada.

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
• LinkedIn: https://www.linkedin.com/in/edwinflores19/
• GitHub: https://github.com/EdwinFlores19
• Ubicación: Lima, Perú (UTC-5)
• Referencias profesionales disponibles bajo solicitud.`
};
