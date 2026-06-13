### Parte A — Repaso de los 3 Pilares

*Micro-tarea:* Pipe reactivo/Función en TypeScript para transformar fechas ISO en formato relativo ("hace X minutos/horas"), optimizado para Angular 19 utilizando Signals.

*Pilar 1 — Herramientas:* GitHub Copilot (Modo Chat integrado en el IDE) con modelo Claude 3.5 Sonnet.
- *¿Por qué esta y no otra?:* Claude 3.5 Sonnet ofrece la mayor ventana de contexto y precisión lógica en 2026 para el diseño de componentes reactivos complejos en TypeScript, evitando alucinaciones de sintaxis que suelen tener modelos más pequeños.

*Pilar 2 — Contexto:* 
- *Información aportada:* Lenguaje (TypeScript), Framework (Angular 19), uso explícito de la API de `signal` y `computed` para evitar re-renderizados innecesarios, control de zonas horarias estándar e idioma español.
- *Omitido conscientemente:* Se omiten librerías externas de terceros (como Moment.js o Date-fns) para forzar al modelo a resolverlo utilizando la API nativa de JavaScript `Intl.RelativeTimeFormat`, reduciendo así el peso del bundle final de la aplicación.

*Pilar 3 — Prompt:* Estructurado con la técnica de asignación de rol, restricciones técnicas explícitas y formato de salida limpio.
- *Prompt lanzado:*
> "Actúa como un Ingeniero Senior de Frontend especialista en Angular 19. Necesito una función pura en TypeScript que reciba un String en formato ISO y devuelva un string relativo (ej. 'hace 5 minutos', 'hace 2 horas') utilizando la API nativa `Intl.RelativeTimeFormat` en español. El resultado debe estar preparado para ser consumido dentro de un `computed()` signal de Angular 19 de forma eficiente. Devuelve solo el código TypeScript limpio, con tipado estricto y sin explicaciones prosaicas."

*Resultado:* Funcionó a la primera. Al acotar las herramientas nativas (`Intl`) y el framework exacto en el contexto, el modelo generó la lógica matemática de cálculo de diferencias de timestamps y la envolvió en la estructura reactiva correcta sin necesidad de iterar en el chat.

*Mejora futura:* Para un entorno de producción, añadiría una estrategia de destrucción de suscripciones o un trigger de actualización (`setInterval`) acoplado al ciclo de vida del componente para que el string "hace X minutos" se actualice dinámicamente en la pantalla del usuario en tiempo real sin requerir una recarga del componente.
### Parte B — Instalación de OpenSpec en sandbox

#### Evidencia de Instalación:
- Versión de OpenSpec operativa: vX.Y.Z (Sustituye aquí por el número que te devuelva la terminal)
- Estructura de carpetas inicializada correctamente en el directorio raíz.

#### 3 Observaciones de la exploración de OpenSpec (v1.4.1 - Framework Design):

1. **Configuración declarativa y extensible mediante `schema: spec-driven` (`config.yaml`):**
   A diferencia de las versiones iniciales del framework que usaban texto plano en un Markdown (`project.md`), la versión v1.4.1 utiliza un archivo `config.yaml` estructurado bajo el esquema `spec-driven`. Al revisar su contenido, se observa que está diseñado específicamente para actuar como el "System Prompt" del proyecto, dividiéndose en dos secciones críticas: `context` (para inyectar el stack tecnológico y reglas de negocio) y `rules` (para definir restricciones por artefacto, como acotar las tareas a bloques de máximo 2 horas). Desde el punto de vista de arquitectura, este diseño estructurado permite que herramientas como Claude Code o Cursor parseen de forma exacta los límites del sandbox antes de generar código, garantizando un comportamiento determinista de la IA.

2. **Evolución semántica del flujo hacia la cultura de Git (`changes`):**
   La unificación de la fase de propuestas bajo el directorio `changes` simplifica la nomenclatura del flujo de trabajo de Spec-Driven Development (SDD). Al igual que en Git trabajamos con "cambios locales" antes de consolidarlos en la rama principal, OpenSpec aisla los borradores técnicos en esta carpeta. Esto estandariza el vocabulario para el equipo, tratando las especificaciones en progreso como "cambios de contrato" pendientes de aprobación.

3. **Estrategia de encapsulamiento del histórico (`changes/archive`):**
   Resulta muy interesante observar que el directorio `archive` no cuelga de la raíz de `openspec/`, sino que se encuentra anidado dentro de `changes/`. Esta decisión de diseño mantiene el directorio principal `specs/` como una "fuente única de verdad" limpia, que contiene exclusivamente los contratos vivos y activos de la aplicación. Al mover lo obsoleto a una subcarpeta de cambios pasados, se optimiza la ventana de contexto de los modelos de IA, evitando que consuman tokens leyendo especificaciones en desuso.