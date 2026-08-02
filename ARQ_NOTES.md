# Notas de Arquitectura - Proxecto OrientIA

Este documento recompila as ideas e decisións arquitectónicas discutidas entre o Director e a Tríade (ARQ/SUP/CUR) que están pendentes de execución ou en fase de deseño.

## 1. Integración con ALE (Asistente Legal Educativo)
**O Problema**: OrientIA manexa datos sensibles (LOPDGDD). ALE usa Gemini na nube. Non se poden mesturar expedientes reais con consultas directas á API sen risco de fuxida de datos.

**A Solución Acordada (Vía Pragmática / Externa)**:
- OrientIA manterase como unha aplicación estrita, local e blindada. 
- ALE manterase como unha ferramenta externa (WebApp independente).
- **Pendente de implementar**: Substituír a caixa de chat simulada na sección de "Protocolos" de OrientIA por un **botón visible que abra ALE nunha nova pestana/ventá**, creando unha barreira física e psicolóxica para o orientador (consulta abstracta legal vs. expediente do alumno).

## 2. Xestión e Actualización de Protocolos
**A Estratexia**:
- Os protocolos da Xunta (Acoso, Suicidio, Absentismo, etc.) estarán integrados de xeito **nativo e determinista (hardcoded)** na interface de OrientIA. Isto garante un acceso instantáneo, offline e 100% libre de alucinacións da IA.
- **Mantemento en fase Servidor (botx0)**: Ao estar servido vía Docker no porto 8080 de `botx0`, unha actualización do código en GitHub e un `git pull` actualizará o protocolo para todos os orientadores á vez.
- **Mantemento en fase App de Escritorio (Futuro)**: Se se converte nun `.exe` (Electron/Tauri), o programa lerá un `protocolos.json` que se intentará sincronizar de xeito silencioso en segundo plano dende o servidor central `botx0` cada vez que haxa conexión a internet.
