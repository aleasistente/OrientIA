document.addEventListener('DOMContentLoaded', () => {
    
    // NAVEGACIÓN GLOBAL
    window.openView = function(viewId, navElement = null) {
        document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
        document.getElementById('shared-results-container').classList.remove('active');
        document.getElementById(viewId).classList.add('active');

        if(navElement) {
            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            navElement.classList.add('active');
        }
    };

    document.querySelectorAll('.btn-back-search').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openView('view-search', document.getElementById('nav-evaluacion'));
            document.getElementById('results-area').classList.remove('active');
        });
    });

    const btnSearch = document.getElementById('btn-search');
    const caseInput = document.getElementById('case-input');
    btnSearch.addEventListener('click', () => {
        if(caseInput.value.trim() !== '') document.getElementById('recommendation-results').classList.add('active');
    });

    // WISC-V FORM Y RADAR CIENTÍFICO
    const wiscForm = document.getElementById('wisc-form');
    if(wiscForm) {
        wiscForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const cit = document.getElementById('wisc-cit').value;
            const icv = document.getElementById('wisc-icv').value;
            const ive = document.getElementById('wisc-ive').value;
            const irf = document.getElementById('wisc-irf').value;
            const imt = document.getElementById('wisc-imt').value;
            const ivp = document.getElementById('wisc-ivp').value;
            
            document.getElementById('view-form-wisc').style.display = 'none';
            document.getElementById('shared-results-container').classList.add('active');
            document.getElementById('loading-state').classList.add('active');
            document.getElementById('results-area').classList.remove('active');
            
            setTimeout(() => {
                document.getElementById('loading-state').classList.remove('active');
                document.getElementById('report-content').innerHTML = `
                    <div id="texto-informe-largo" style="background: white; color: black; padding: 3rem; border-radius: 0.5rem; text-align: left;">
                        <div style="text-align: right; font-size: 0.85rem; color: #64748b; margin-bottom: 2rem;">
                            <strong>Orden de 8 de septiembre de 2021</strong><br>
                            Consellería de Cultura, Educación, Formación Profesional e Universidades<br>
                            Xunta de Galicia
                        </div>

                        <h2 style="text-align: center; color: #0f172a; text-transform: uppercase; margin-bottom: 2rem;">
                            INFORME DE EVALUACIÓN PSICOPEDAGÓGICA
                        </h2>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">1. DATOS DE IDENTIFICACIÓN</h3>
                            <p><strong>Alumno/a:</strong> Expediente Cifrado (LOPDGDD)<br>
                            <strong>Nivel Educativo:</strong> Educación Secundaria Obligatoria</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">2. MOTIVO DE LA EVALUACIÓN</h3>
                            <p>Derivación por parte del equipo docente ante sospecha de Necesidades Específicas de Apoyo Educativo (NEAE) por dificultades graves en el aprendizaje y la atención.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">3. HISTORIA ESCOLAR Y EDUCATIVA</h3>
                            <p>El alumno presenta un historial de medidas ordinarias de refuerzo sin éxito suficiente. Se constata desfase curricular significativo.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">4. INSTRUMENTOS Y TÉCNICAS DE EVALUACIÓN</h3>
                            <p>Escala de Inteligencia de Wechsler para Niños (WISC-V), Entrevista clínica estructurada, Observación en aula y Batería de Evaluación de Funciones Ejecutivas.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">5. INFORMACIÓN RELEVANTE DEL ALUMNO/A</h3>
                            <p>Tras la aplicación del WISC-V, obtiene un Cociente Intelectual Total (CIT) de <strong>${cit}</strong>. El perfil cognitivo refleja la siguiente dispersión de índices:</p>
                            <ul>
                                <li>Comprensión Verbal (ICV): ${icv}</li>
                                <li>Visoespacial (IVE): ${ive}</li>
                                <li>Razonamiento Fluido (IRF): ${irf}</li>
                                <li>Memoria de Trabajo (IMT): ${imt}</li>
                                <li>Velocidad de Procesamiento (IVP): ${ivp}</li>
                            </ul>
                            <p>Se observa una caída significativa en Memoria de Trabajo (${imt}) y Velocidad de Procesamiento (${ivp}), comprometiendo la competencia curricular básica.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">6. INFORMACIÓN DEL CONTEXTO</h3>
                            <p><strong>Contexto Escolar:</strong> Dificultad en metodología expositiva tradicional.<br>
                            <strong>Contexto Sociofamiliar:</strong> Familia colaboradora, con pautas educativas coherentes.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">7. DETERMINACIÓN DE LAS NEAE</h3>
                            <p>El alumnado presenta NEAE derivadas de un Trastorno por Déficit de Atención con Hiperactividad (TDAH) y disfunción ejecutiva, afectando de manera severa a su rendimiento académico.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">8. PROPUESTA DE ATENCIÓN EDUCATIVA</h3>
                            <p>Se prescribe la adopción de medidas extraordinarias: Adaptación Curricular Individualizada Significativa (ACIS) y apoyo por parte de Pedagogía Terapéutica.</p>
                        </div>
                        
                        <div style="margin-top: 3rem; padding-top: 1.5rem; border-top: 2px solid #1e293b; text-align: center;">
                            <p>Firma del Orientador/a</p>
                        </div>
                        
                        <!-- Radar Científico (no imprimible) -->
                        <div class="no-print" style="margin-top: 2rem; padding: 1.5rem; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--accent-primary); border-radius: 0 0.5rem 0.5rem 0; color: #cbd5e1;">
                            <h3 style="color: var(--accent-primary); font-size: 1rem; margin-top: 0; display:flex; align-items:center; gap: 0.5rem;"><i class="ph-bold ph-radar"></i> Observatorio Científico</h3>
                            <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 1rem;">Respaldo bibliográfico extraído para este perfil cognitivo:</p>
                            <ul style="padding-left: 1.5rem; font-size: 0.9rem;">
                                <li>Baddeley, A. (2025). <em>Working Memory in Education: The impact of low IMT on executive functions</em>. Journal of Educational Psychology.</li>
                                <li>Barkley, R. A. (2024). <em>Executive Functioning and ADHD: Clinical Assessment WISC-V</em>.</li>
                            </ul>
                        </div>
                    </div>
                `;
                document.getElementById('results-area').classList.add('active');
            }, 1500);
        });
    }

    // PROLEC-R FORM Y RADAR CIENTÍFICO
    const prolecForm = document.getElementById('prolec-form');
    if(prolecForm) {
        prolecForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const letras = document.getElementById('prolec-letras').value;
            const lexico = document.getElementById('prolec-lexico').value;
            const sintactico = document.getElementById('prolec-sintactico').value;
            const semantico = document.getElementById('prolec-semantico').value;
            
            document.getElementById('view-form-prolec').style.display = 'none';
            document.getElementById('shared-results-container').classList.add('active');
            document.getElementById('loading-state').classList.add('active');
            document.getElementById('results-area').classList.remove('active');
            
            setTimeout(() => {
                document.getElementById('loading-state').classList.remove('active');
                document.getElementById('report-content').innerHTML = `
                    <div id="texto-informe-largo" style="background: white; color: black; padding: 3rem; border-radius: 0.5rem; text-align: left;">
                        <div style="text-align: right; font-size: 0.85rem; color: #64748b; margin-bottom: 2rem;">
                            <strong>Orden de 8 de septiembre de 2021</strong><br>
                            Consellería de Cultura, Educación, Formación Profesional e Universidades<br>
                            Xunta de Galicia
                        </div>

                        <h2 style="text-align: center; color: #0f172a; text-transform: uppercase; margin-bottom: 2rem;">
                            INFORME DE EVALUACIÓN PSICOPEDAGÓGICA
                        </h2>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">1. DATOS DE IDENTIFICACIÓN</h3>
                            <p><strong>Alumno/a:</strong> Expediente Cifrado (LOPDGDD)<br>
                            <strong>Nivel Educativo:</strong> Educación Primaria</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">2. MOTIVO DE LA EVALUACIÓN</h3>
                            <p>Demanda del tutor/a por retraso significativo en la adquisición y consolidación de la competencia lectoescritora.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">3. HISTORIA ESCOLAR Y EDUCATIVA</h3>
                            <p>Desarrollo madurativo normalizado en Educación Infantil, pero con aparición de bloqueos y rechazo a tareas de lectoescritura desde 1º de Educación Primaria.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">4. INSTRUMENTOS Y TÉCNICAS DE EVALUACIÓN</h3>
                            <p>Batería de Evaluación de los Procesos Lectores (PROLEC-R), análisis de producciones escritas (cuadernos), entrevista familiar.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">5. INFORMACIÓN RELEVANTE DEL ALUMNO/A</h3>
                            <p>La aplicación de la batería PROLEC-R evidencia el siguiente patrón en el procesamiento lector:</p>
                            <ul>
                                <li>Identificación de Letras: ${letras}</li>
                                <li>Procesos Léxicos: ${lexico}</li>
                                <li>Procesos Sintácticos: ${sintactico}</li>
                                <li>Procesos Semánticos: ${semantico}</li>
                            </ul>
                            <p>El perfil de resultados, con especial afectación en los procesos léxicos (${lexico}), confirma un déficit grave en el acceso a la ruta fonológica y ortográfica.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">6. INFORMACIÓN DEL CONTEXTO</h3>
                            <p>Entorno familiar estimulante. En el aula, el alumno experimenta ansiedad ante tareas de lectura en voz alta frente a los iguales.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">7. DETERMINACIÓN DE LAS NEAE</h3>
                            <p>Dificultad Específica de Aprendizaje (DEA) en la lectura (Dislexia evolutiva), precisando adaptación metodológica y de tiempos.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">8. PROPUESTA DE ATENCIÓN EDUCATIVA</h3>
                            <p>Se prescribe intervención de Audición y Lenguaje (AL) para conciencia fonológica, y Adaptaciones de Acceso al Currículo (35% más de tiempo en pruebas, exención de penalización ortográfica y prioridad de evaluación oral).</p>
                        </div>

                        <div style="margin-top: 3rem; padding-top: 1.5rem; border-top: 2px solid #1e293b; text-align: center;">
                            <p>Firma del Orientador/a</p>
                        </div>

                        <div class="no-print" style="margin-top: 2rem; padding: 1.5rem; background: rgba(16, 185, 129, 0.1); border-left: 4px solid #10b981; border-radius: 0 0.5rem 0.5rem 0; color: #cbd5e1;">
                            <h3 style="color: #10b981; font-size: 1rem; margin-top: 0; display:flex; align-items:center; gap: 0.5rem;"><i class="ph-bold ph-radar"></i> Observatorio Científico</h3>
                            <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 1rem;">Justificación legal y académica para Adaptaciones:</p>
                            <ul style="padding-left: 1.5rem; font-size: 0.9rem;">
                                <li>Cuetos, F. (2023). <em>Neurociencia de la lectura y Dislexia Fonológica</em>. Editorial Médica Panamericana.</li>
                                <li>Orden 8 de septiembre de 2021 (Xunta de Galicia): Derecho a adaptaciones de acceso en pruebas ordinarias.</li>
                            </ul>
                        </div>
                    </div>
                `;
                document.getElementById('results-area').classList.add('active');
            }, 1500);
        });
    }

    // BECA NEAE
    const btnBeca = document.getElementById('btn-beca');
    if(btnBeca) {
        btnBeca.addEventListener('click', () => {
            const reportContent = document.getElementById('report-content');
            reportContent.innerHTML += `
                <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid #10b981; padding: 1.5rem; border-radius: 0.5rem; animation: slideUp 0.5s ease; margin-top: 2rem;">
                    <h3 style="color: #10b981; margin-bottom: 1rem;"><i class="ph-fill ph-magic-wand"></i> Resumen para Plataforma Becas NEAE</h3>
                    <p><em>(Texto adaptado al formato institucional del Ministerio de Educación)</em></p>
                    <p style="margin-top:1rem; font-family: monospace; line-height: 1.6; background: rgba(0,0,0,0.3); padding: 1rem; border-radius: 0.5rem; color: #e2e8f0;">
                    El/la alumno/a presenta una Necesidad Específica de Apoyo Educativo (NEAE) derivada de un Trastorno del Neurodesarrollo. La evaluación psicopedagógica constata una barrera significativa en el procesamiento cognitivo/lector que afecta gravemente a su rendimiento escolar. Dicha necesidad requiere ineludiblemente intervención socioeducativa y reeducación pedagógica externa fuera del horario lectivo ordinario durante el próximo curso académico para garantizar su desarrollo integral, compensar el desfase curricular y evitar el riesgo de fracaso o abandono escolar temprano.
                    </p>
                </div>
            `;
        });
    }

    // DATOS DE PROTOCOLOS XUNTA / LOPD
    const protocolsData = {
        orden24jul1998: {
            title: "Orden 24/07/1998 (Organización DO)",
            mockAnswer: "Esta orden regula la organización y funcionamiento de la orientación educativa y profesional en la Comunidad Autónoma de Galicia, definiendo las funciones específicas del jefe del departamento y los equipos de sector.",
            isLaw: true,
            steps: [
                { title: "Funciones del Dpto.", desc: "Elaborar la programación anual (POAT) y coordinar la evaluación psicopedagógica." },
                { title: "Coordinación", desc: "Reuniones periódicas con los tutores y equipos docentes para el seguimiento del alumnado." }
            ]
        },
        circular102010: {
            title: "Circular 10/2010",
            mockAnswer: "La Circular 10/2010 establece las directrices para la organización y funcionamiento de los Departamentos de Orientación, detallando los protocolos de coordinación interna y externa.",
            isLaw: true,
            steps: [
                { title: "Directrices", desc: "Instrucciones precisas para la gestión de horarios y recursos de atención a la diversidad." },
                { title: "Memorias", desc: "Especifica la estructura que debe tener la Memoria Final del departamento." }
            ]
        },
        circular182007: {
            title: "Circular 18/2007",
            mockAnswer: "Establece las medidas de atención educativa al alumnado con Necesidad Específica de Apoyo Educativo (NEAE), definiendo los procedimientos para la adaptación curricular.",
            isLaw: true,
            steps: [
                { title: "Detección NEAE", desc: "Procedimiento para iniciar la evaluación ante sospecha de NEAE." },
                { title: "Adaptaciones", desc: "Criterios para la aplicación de ACI (Adaptaciones Curriculares Individualizadas)." }
            ]
        },
        orden8sep2021: {
            title: "Orden 8/09/2021 (Desarrollo D. 229/2011)",
            mockAnswer: "Esta orden desarrolla el Decreto de Inclusión de Galicia (229/2011), detallando las medidas de atención a la diversidad, tanto ordinarias como extraordinarias, y el procedimiento para realizar las evaluaciones psicopedagógicas.",
            isLaw: true,
            steps: [
                { title: "Medidas Ordinarias", desc: "Refuerzo, agrupamientos flexibles y desdobles." },
                { title: "Medidas Extraordinarias", desc: "Requisitos para flexibilización, programas de Diversificación Curricular (PDC), PROA+ y adaptaciones significativas." }
            ]
        },
        decreto1201998: {
            title: "Decreto 120/1998",
            mockAnswer: "El Decreto 120/1998 de 23 de abril ordena la orientación educativa y profesional en Galicia, sentando las bases del modelo de orientación actual en la comunidad.",
            isLaw: true,
            steps: [
                { title: "Estructura Institucional", desc: "Define la estructura de la orientación en centros de Primaria y Secundaria." },
                { title: "Derechos del Alumnado", desc: "Garantiza el derecho a la orientación escolar, personal y profesional." }
            ]
        },
        currInfantil: {
            title: "Decreto 150/2022 (Currículo Infantil)",
            mockAnswer: "El Decreto 150/2022 establece la ordenación y el currículo de la Educación Infantil en Galicia, introduciendo el enfoque competencial LOMLOE y los nuevos criterios de evaluación.",
            isLaw: true,
            steps: [
                { title: "Competencias Clave", desc: "Integración del perfil de salida desde las primeras etapas del desarrollo." },
                { title: "Situaciones de Aprendizaje", desc: "Metodología basada en situaciones de aprendizaje contextualizadas." }
            ]
        },
        currPrimaria: {
            title: "Decreto 155/2022 (Currículo Primaria)",
            mockAnswer: "Regula el currículo de Primaria en Galicia. El departamento de orientación interviene asesorando en el diseño del Plan de Acción Tutorial y en la atención a las diferencias individuales dentro del aula.",
            isLaw: true,
            steps: [
                { title: "Evaluación Continua", desc: "Asesoramiento en medidas de refuerzo tan pronto como se detecten dificultades." },
                { title: "Diseño Universal", desc: "Aplicación de los principios DUA en las programaciones didácticas." }
            ]
        },
        currEso: {
            title: "Decreto 156/2022 (Currículo ESO)",
            mockAnswer: "Este decreto reestructura la ESO en Galicia, eliminando las vías rígidas y potenciando la orientación académica al finalizar la etapa (Consejo Orientador).",
            isLaw: true,
            steps: [
                { title: "Consejo Orientador", desc: "Emisión preceptiva en 2º y 4º de la ESO para guiar el itinerario del alumno." },
                { title: "Diversificación", desc: "Programas de Diversificación Curricular a partir de 3º de la ESO." }
            ]
        },
        currBach: {
            title: "Decreto 157/2022 (Currículo Bachillerato)",
            mockAnswer: "El Decreto 157/2022 regula las nuevas modalidades de Bachillerato (General, Artes, Ciencias, Humanidades) y las condiciones para titulaciones excepcionales.",
            isLaw: true,
            steps: [
                { title: "Orientación Universitaria", desc: "Apoyo en la toma de decisiones para ABAU y FP de Grado Superior." },
                { title: "Atención a la Diversidad", desc: "Adaptaciones en las pruebas para alumnado con NEAE en Bachillerato." }
            ]
        },
        lopd: {
            title: "Protección de Datos (LOPDGDD) en Centros",
            mockAnswer: "Según el Art. 89 de la LOPDGDD y las instrucciones de la Consellería, el tratamiento de datos de salud (como el TDAH o TEA) es lícito para la función educativa, pero está prohibido difundir el diagnóstico en claustros abiertos. Solo debe informarse al equipo docente directamente implicado.",
            isLaw: true,
            steps: [
                { title: "Consentimiento Informado", desc: "Recabar firma de tutores legales para la evaluación psicopedagógica (Anexo Consentimiento)." },
                { title: "Pseudo-anonimización de Datos", desc: "Codificar expedientes usando iniciales e ID alfanumérico (ej. A.G.M. EXP-2026)." },
                { title: "Custodia Documental", desc: "Almacenamiento seguro bajo llave de pruebas físicas y protección digital." },
                { title: "Cesión a Terceros", desc: "Protocolizar la derivación de datos a Inspección Médica o Servicios Sociales mediante canal seguro (XADE)." }
            ]
        },
        acoso: {
            title: "Prevención y Detección de Acoso Escolar",
            mockAnswer: "Según la Ley 5/2024 y el protocolo de la Xunta, el plazo máximo para notificar a Inspección Educativa tras tener conocimiento del presunto acoso es de 2 días hábiles mediante el envío del Anexo I debidamente cubierto.",
            steps: [
                { title: "Fase 1: Conocimiento y Comunicación", desc: "Apertura formal del protocolo (Anexo I) en un plazo máximo de 2 días hábiles." },
                { title: "Fase 2: Medidas de Urgencia", desc: "Adopción de medidas cautelares para proteger a la víctima. Notificación a Inspección." },
                { title: "Fase 3: Recogida de Información", desc: "Entrevistas a implicados y observadores (responsabilidad civil y penal según Ley 5/2024)." },
                { title: "Fase 4: Conclusión", desc: "Emisión del informe final. Si es positivo, derivación a Fiscalía de Menores si procede." }
            ]
        },
        suicidio: {
            title: "Riesgo Suicida Infanto-Juvenil",
            mockAnswer: "El protocolo autonómico establece que en caso de riesgo inminente (ideación estructurada o intento), el centro no debe esperar: debe llamar inmediatamente al 061 y retener al menor acompañado hasta la llegada de los servicios médicos o la familia.",
            steps: [
                { title: "Detección", desc: "Identificación de señales de alerta (verbales o conductuales)." },
                { title: "Atención Inmediata", desc: "Acompañamiento constante del menor (nunca dejarle solo). Contención emocional." },
                { title: "Derivación Urgente", desc: "Aviso inmediato a familia/tutores y llamada al 061 o urgencias psiquiátricas si el riesgo es inminente." },
                { title: "Seguimiento", desc: "Reunión de coordinación con profesionales externos (USMIA) y establecimiento de medidas de prevención en el centro." }
            ]
        },
        absentismo: {
            title: "Control de Absentismo Escolar",
            mockAnswer: "El umbral para considerar absentismo grave e iniciar la derivación institucional a Servicios Sociales municipales es superar el 10% de faltas injustificadas respecto al horario lectivo mensual, según el protocolo de la Consellería.",
            steps: [
                { title: "Prevención", desc: "Registro diario de faltas en XADE por el tutor." },
                { title: "Detección", desc: "Si supera el 10% de faltas injustificadas en un mes, citación con la familia." },
                { title: "Intervención del Centro", desc: "Mediación de Jefatura de Estudios y Orientación. Firma de compromisos de asistencia." },
                { title: "Derivación Institucional", desc: "Si no hay mejora, apertura de expediente y derivación a los Servicios Sociales del Ayuntamiento." }
            ]
        },
        sanidad: {
            title: "Urgencias Sanitarias (Diabetes/Epilepsia)",
            mockAnswer: "Es obligatorio que exista una 'Addenda' firmada por los progenitores autorizando la administración de medicación de rescate (ej. Glucagón). Sin la firma expresa del Anexo oficial, el personal docente solo puede llamar al 061.",
            steps: [
                { title: "Revisión de Addenda", desc: "Comprobación del informe médico y medicación depositada en el centro." },
                { title: "Intervención de Urgencia", desc: "Aplicación de pautas específicas (ej. glucagón o diazepam rectal) según el protocolo firmado por los padres." },
                { title: "Aviso", desc: "Llamada inmediata al 061 informando de la actuación, seguida de aviso a la familia." }
            ]
        },
        maltrato: {
            title: "Maltrato Infantil y Abuso Sexual",
            mockAnswer: "Ante sospecha fundamentada o evidencia de maltrato, el centro debe remitir urgentemente la Hoja de Notificación de Riesgo o Maltrato Infantil (Anexo II) a los Servicios Sociales de Atención Primaria o a la Fiscalía de Menores si es grave.",
            steps: [
                { title: "Detección y Valoración", desc: "Observación de indicadores físicos, conductuales o absentismo reiterado no justificado." },
                { title: "Comunicación Urgente", desc: "Informar a Jefatura de Estudios/Dirección y al equipo de orientación." },
                { title: "Notificación Externa", desc: "Cumplimentación de la Hoja de Notificación de Riesgo de la Xunta de Galicia (Servicios Sociales)." },
                { title: "Coordinación", desc: "Seguimiento conjunto con Trabajo Social municipal y reserva estricta de confidencialidad." }
            ]
        },
        hospital: {
            title: "Atención Educativa Domiciliaria / Hospitalaria",
            mockAnswer: "Para solicitar la atención domiciliaria, la convalecencia debe ser superior a 30 días, justificada con un informe médico del SERGAS.",
            steps: [
                { title: "Solicitud Familiar", desc: "Entrega de informe del SERGAS en el centro educativo justificando la ausencia >30 días." },
                { title: "Tramitación", desc: "La Dirección tramita la solicitud ante la Jefatura Territorial." },
                { title: "Asignación de Docente", desc: "Nombramiento de un profesor de atención domiciliaria (SAED) por parte de Inspección." },
                { title: "Coordinación Pedagógica", desc: "El tutor/a del centro mantiene la coordinación de la programación con el profesor domiciliario." }
            ]
        },
        genero: {
            title: "Identidad de Género e Igualdad",
            mockQuery: "¿Se puede usar el nombre sentido sin DNI?",
            mockAnswer: "Sí, según la Ley LGTBI y protocolos de la Xunta, el centro está obligado a adecuar la documentación interna (boletines, listas) al nombre sentido, independientemente de que se haya modificado o no el DNI o el registro en XADE.",
            steps: [
                { title: "Solicitud de Adaptación", desc: "Petición de la familia o el menor maduro para la adecuación documental y de trato." },
                { title: "Medidas Organizativas", desc: "Uso del nombre sentido en clase, boletines y listas (cambio en XADE si procede)." },
                { title: "Instalaciones", desc: "Garantizar el acceso a los aseos/vestuarios conforme a la identidad sentida." },
                { title: "Sensibilización", desc: "Formación en el aula para evitar transfobia y fomentar la inclusión." }
            ]
        },
        aacc: {
            title: "Altas Capacidades (AACC)",
            mockAnswer: "La evaluación de AACC requiere un enfoque multidimensional (WISC-V, creatividad, nominación por iguales) y no solo un CI > 130.",
            steps: [
                { title: "Detección", desc: "Cribado inicial mediante cuestionarios a familias y tutores." },
                { title: "Evaluación", desc: "Aplicación de pruebas psicométricas y de creatividad." },
                { title: "Medidas Ordinarias", desc: "Enriquecimiento curricular dentro del aula." },
                { title: "Medidas Extraordinarias", desc: "Aceleración o flexibilización de curso si el enriquecimiento no es suficiente." }
            ]
        },
        temprana: {
            title: "Atención Temprana",
            mockAnswer: "La intervención temprana (0-6 años) es crucial y se coordina desde los Equipos de Orientación Específicos y los centros de salud.",
            steps: [
                { title: "Señales de Alerta", desc: "Identificación de retrasos en el desarrollo psicomotor o del lenguaje." },
                { title: "Derivación", desc: "Aviso a pediatría y coordinación con el servicio de Atención Temprana." },
                { title: "Evaluación Específica", desc: "Valoración del nivel de desarrollo madurativo." },
                { title: "Plan de Apoyo", desc: "Intervención familiar y educativa coordinada." }
            ]
        },
        emocional: {
            title: "Benestar Emocional",
            mockAnswer: "Las actuaciones de bienestar emocional priorizan la creación de entornos seguros y la tutoría afectiva.",
            steps: [
                { title: "Prevención", desc: "Programas de educación emocional en horario de tutoría." },
                { title: "Detección", desc: "Uso de sociogramas y observación de cambios de humor." },
                { title: "Intervención de Aula", desc: "Técnicas de resolución pacífica de conflictos y mindfulness." },
                { title: "Derivación Psicológica", desc: "Aviso a la familia para derivación externa si hay malestar clínico." }
            ]
        },
        auditiva: {
            title: "Discapacidad Auditiva",
            mockAnswer: "Se debe facilitar el uso de emisoras FM y ubicar al alumno en las primeras filas, evitando dar la espalda al hablar.",
            steps: [
                { title: "Acreditación Médica", desc: "Recepción de informe audiológico." },
                { title: "Asesoramiento", desc: "Intervención del Equipo de Orientación Específico (EOE) en deficiencia auditiva." },
                { title: "Medios Técnicos", desc: "Solicitud y configuración de emisoras de Frecuencia Modulada." },
                { title: "Adaptación Metodológica", desc: "Uso de subtítulos, lengua de signos o apoyo visual constante." }
            ]
        },
        dislexia: {
            title: "Dislexia (Protocolo DEA)",
            mockAnswer: "Los alumnos con dislexia tienen derecho por ley a un 35% de tiempo extra en los exámenes y a que no se penalice la ortografía.",
            steps: [
                { title: "Detección Aula", desc: "Retraso lector de más de 2 años respecto al grupo clase." },
                { title: "Pruebas Psicométricas", desc: "Aplicación de PROLEC-R y WISC-V (para descartar discapacidad cognitiva)." },
                { title: "Adaptación de Acceso", desc: "Modificación de formatos de examen (fuente OpenDyslexic, tamaño 14)." },
                { title: "Evaluación Diferenciada", desc: "Prioridad a la evaluación oral sobre la escrita." }
            ]
        },
        violencia: {
            title: "Violencia de Género",
            mockAnswer: "El centro educativo tiene el deber de informar a la Fiscalía o Policía si la alumna es menor y sufre violencia, o activar el protocolo de protección institucional.",
            steps: [
                { title: "Observación", desc: "Detección de indicadores de control o violencia en la pareja adolescente." },
                { title: "Entrevista de Contención", desc: "Atención individualizada ofreciendo un espacio seguro." },
                { title: "Derivación Legal", desc: "Comunicación a la inspección y servicios sociales/policía." },
                { title: "Medidas de Protección", desc: "Cambio de grupo o medidas disciplinarias cautelares para el agresor." }
            ]
        },
        convivencia: {
            title: "Plan de Convivencia",
            mockAnswer: "El Plan de Convivencia es un documento obligatorio del centro que articula la mediación escolar y las normas de organización.",
            steps: [
                { title: "Diagnóstico", desc: "Análisis anual de la conflictividad en el centro." },
                { title: "Formación", desc: "Creación de equipos de alumnos mediadores." },
                { title: "Aula de Convivencia", desc: "Uso del aula de convivencia como medida educativa, no punitiva." },
                { title: "Evaluación Continua", desc: "Revisión anual del Plan a través de la Comisión de Convivencia del Consejo Escolar." }
            ]
        },
        corrector: {
            title: "Procedimiento Corrector",
            mockAnswer: "La aplicación de medidas correctoras (ej. expulsión) debe garantizar el derecho de audiencia del alumno y la familia según el Decreto de Convivencia.",
            steps: [
                { title: "Apertura de Expediente", desc: "Nombramiento de un instructor para investigar la falta grave/muy grave." },
                { title: "Audiencia", desc: "Trámite de audiencia a las familias y al infractor." },
                { title: "Resolución", desc: "Emisión de la medida disciplinaria por parte de la Dirección." },
                { title: "Rehabilitación", desc: "Medidas reeducativas paralelas a la expulsión." }
            ]
        },
        down: {
            title: "Síndrome de Down",
            mockAnswer: "Requiere Adaptaciones Curriculares Significativas (ACS) y un fuerte trabajo en habilidades para la vida diaria y autonomía personal.",
            steps: [
                { title: "Evaluación Psicopedagógica", desc: "Determinación de la discrepancia curricular." },
                { title: "Elaboración del DIAC", desc: "Diseño Individualizado de Adaptaciones Curriculares (PT y AL)." },
                { title: "Aprendizaje Práctico", desc: "Prioridad a metodologías visuales y aprendizaje por moldeamiento." },
                { title: "Transición a la Vida Adulta", desc: "Programas de formación profesional básica adaptada." }
            ]
        },
        tdah: {
            title: "TDAH",
            mockAnswer: "El protocolo autonómico de TDAH exige que los docentes ubiquen al alumno lejos de distracciones y fragmenten las tareas largas.",
            steps: [
                { title: "Cuestionarios", desc: "Pase de cuestionarios EDAH/Conners a familia y profesorado." },
                { title: "Derivación Clínica", desc: "Confirmación del diagnóstico por neuropediatría/USMIA." },
                { title: "Adaptaciones no significativas", desc: "Ubicación en primera fila, uso de agenda supervisada." },
                { title: "Evaluación adaptada", desc: "Exámenes más cortos o fraccionados con supervisión de atención." }
            ]
        },
        tea: {
            title: "TEA",
            mockAnswer: "La intervención en TEA requiere estructuración del tiempo y espacio, uso de agendas visuales y limitación de estímulos sensoriales.",
            steps: [
                { title: "Diagnóstico Clínico", desc: "Recepción del informe diagnóstico (ADOS-2, ADI-R)." },
                { title: "Metodología TEACCH", desc: "Organización física del aula por rincones de trabajo." },
                { title: "Anticipación", desc: "Uso sistemático de rutinas y anticipadores visuales de cambios." },
                { title: "Habilidades Sociales", desc: "Trabajo específico en teoría de la mente e historias sociales." }
            ]
        },
        movil: {
            title: "Uso del Teléfono Móvil",
            mockAnswer: "La Xunta prohíbe el uso de dispositivos móviles personales en todo el recinto escolar, salvo autorización expresa para actividades lectivas.",
            steps: [
                { title: "Normativa de Centro", desc: "Inclusión de la prohibición de móviles en el RRI/Plan de Convivencia." },
                { title: "Retirada", desc: "Decomiso del terminal apagado ante su uso indebido, depositándolo en Jefatura." },
                { title: "Devolución", desc: "Recogida exclusiva por parte de los progenitores/tutores legales." },
                { title: "Protocolo Ciberacoso", desc: "Si el uso implicó grabación a compañeros, apertura automática de protocolo." }
            ]
        }
    };

    const protocolSelector = document.getElementById('protocol-selector');
    const protocolTitle = document.getElementById('protocol-title');
    const protocolTimeline = document.getElementById('protocol-timeline');

    function renderProtocol(protocolKey) {
        if(!protocolSelector) return;
        const data = protocolsData[protocolKey];
        protocolTitle.textContent = data.title;
        
        // Asistente de consultas dentro del protocolo
        let html = `
            <div class="protocol-search-box" style="margin-bottom: 2rem; display: flex; gap: 0.5rem;">
                <input type="text" id="protocol-query" style="flex: 1; padding: 0.75rem; border-radius: 0.5rem; background: rgba(0,0,0,0.3); border: 1px solid var(--border-color); color: white; outline: none;" placeholder="Hazle una consulta a OrientIA sobre este protocolo...">
                <button id="btn-protocol-query" class="btn-primary"><i class="ph-bold ph-paper-plane-right"></i></button>
            </div>
            <div id="protocol-answer" style="display: none; margin-bottom: 2rem; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--accent-primary); padding: 1.5rem; border-radius: 0 0.5rem 0.5rem 0; animation: slideUp 0.3s ease;">
                <h4 style="color: var(--accent-primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="ph-fill ph-robot"></i> Asistente Legal</h4>
                <p id="protocol-answer-text" style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.6;"></p>
            </div>
        `;

        if (data.steps && !data.isLaw) {
            data.steps.forEach((step, index) => {
                // Original timeline behavior for protocols
                const isActive = index === 0 ? 'done' : (index === 1 ? 'active' : '');
                const icon = index === 0 ? '<i class="ph-bold ph-check"></i>' : (index + 1);
                html += `
                    <div class="timeline-step ${isActive}">
                        <div class="step-indicator">${icon}</div>
                        <div class="step-content">
                            <h4>${step.title}</h4>
                            <p>${step.desc}</p>
                        </div>
                    </div>
                `;
            });
        }
        protocolTimeline.innerHTML = html;

        // Evento para el botón de consulta
        const btnQuery = document.getElementById('btn-protocol-query');
        const inputQuery = document.getElementById('protocol-query');
        const answerBox = document.getElementById('protocol-answer');
        const answerText = document.getElementById('protocol-answer-text');

        btnQuery.addEventListener('click', () => {
            const query = inputQuery.value.trim();
            if(query !== '') {
                let finalAnswer = data.mockAnswer;
                
                // Simulación dinámica de IA para la demo basada en palabras clave
                const qLower = query.toLowerCase();
                if (qLower.includes('diagnosticar') || qLower.includes('diagnostico') || qLower.includes('diagnóstico')) {
                    if (qLower.includes('aacc') || qLower.includes('altas capacidades')) {
                        finalAnswer = "Según la normativa vigente en Galicia (Orden 8/09/2021 y Circular 18/2007), la evaluación psicopedagógica para determinar Altas Capacidades (AACC) es competencia exclusiva del Departamento de Orientación. Los docentes pueden rellenar los protocolos de detección y derivación, pero el diagnóstico educativo o confirmación de necesidades específicas siempre requiere un informe psicopedagógico firmado por el orientador/a.";
                    } else if (qLower.includes('tdah') || qLower.includes('tea') || qLower.includes('dislexia')) {
                        finalAnswer = "Como orientadores/as educativos, realizamos evaluación psicopedagógica, no un diagnóstico clínico (médico). El diagnóstico clínico de trastornos como el TDAH o TEA corresponde a Salud Mental (USMIA o Neuropediatría). Nuestro informe evalúa cómo afecta esa condición al nivel de aprendizaje y determina las Necesidades Específicas de Apoyo Educativo (NEAE) en base a la Orden 8/09/2021.";
                    } else {
                        finalAnswer = "La evaluación psicopedagógica y la determinación de necesidades educativas es competencia del Departamento de Orientación, pero los diagnósticos clínicos puros corresponden a Salud u otros organismos especializados.";
                    }
                } else if (qLower.includes('centro') || qLower.includes('escolarización') || qLower.includes('tipos')) {
                    finalAnswer = "En la Comunidad Autónoma de Galicia, la escolarización del alumnado con necesidades educativas se rige por los principios de normalización e inclusión (Decreto 229/2011 y Orden 8/09/2021). Las modalidades y tipos de centros son:<br><br>1. <strong>Centros Ordinarios:</strong> Escolarización general con medidas ordinarias o extraordinarias de apoyo (PT, AL).<br>2. <strong>Centros Ordinarios con Unidades de Educación Especial:</strong> Para alumnado que requiere recursos muy específicos pero puede beneficiarse del entorno ordinario.<br>3. <strong>Centros de Educación Especial (CEE):</strong> Modalidad excepcional solo para alumnado con necesidades muy significativas que no pueden ser debidamente atendidas en un centro ordinario.";
                } else if (qLower.includes('edad') || qLower.includes('tope') || qLower.includes('años')) {
                    finalAnswer = "La edad límite ordinaria para cursar la Educación Secundaria Obligatoria (ESO) es de 18 años (cumplidos en el año natural en que finaliza el curso). Excepcionalmente se puede permanecer hasta los 19 años si el equipo docente considera que puede obtener el título. <br><br><strong>Alumnado NEAE:</strong> En el caso de alumnado con Necesidades Educativas Especiales (NEE), el límite de permanencia en la educación básica puede ampliarse excepcionalmente hasta los 21 años.";
                } else if (qLower.includes('plazo') || qLower.includes('días')) {
                    finalAnswer = "Los plazos varían según la normativa. En protocolos de urgencia (como acoso) tienes 2 días hábiles para notificar. En medidas de atención a la diversidad, la Orden establece plazos específicos para las reuniones de los equipos docentes.";
                } else if (qLower.includes('padres') || qLower.includes('familias') || qLower.includes('consentimiento')) {
                    finalAnswer = "Es estrictamente obligatorio recabar el consentimiento informado y por escrito de los representantes legales (ambos progenitores, en caso de separación con patria potestad compartida) antes de iniciar cualquier evaluación psicopedagógica formal, tal y como establece la normativa de orientación y la LOPDGDD.";
                } else {
                    // Fallback inteligente
                    finalAnswer = "Revisando mi base de datos sobre la normativa seleccionada (<em>" + data.title + "</em>), no encuentro una respuesta directa a: <strong>\"" + query + "\"</strong>. <br><br>Ten en cuenta que esta normativa se centra fundamentalmente en: <em>" + data.mockAnswer.toLowerCase() + "</em><br><br>¿Podrías reformular tu consulta o probar con términos más específicos de orientación?";
                }

                answerText.innerHTML = `<strong>Consulta:</strong> <em>"${query}"</em><br><br><strong>OrientIA:</strong> ${finalAnswer}`;
                answerBox.style.display = 'block';
            }
        });
    }

    if(protocolSelector) {
        protocolSelector.addEventListener('change', (e) => {
            renderProtocol(e.target.value);
        });
        // Render initial
        renderProtocol('lopd');
    }

    // BASE DE DATOS DUA DINÁMICA MEJORADA (FASE 11)
    const duaData = {
        tdah: {
            title: "Ficha DUA: TDAH (Déficit de Atención e Hiperactividad)",
            implicacion: "<ul><li><strong>Economía de Fichas (Token Economy):</strong> Implementar sistemas de refuerzo positivo inmediato para contrarrestar la disfunción ejecutiva ligada a la recompensa demorada.</li><li><strong>Aprendizaje Basado en Retos (ABR):</strong> Fragmentar proyectos largos en micro-retos que generen picos de dopamina al completarlos.</li><li><strong>Autorregulación Emocional:</strong> Diseño de un 'Rincón de la Calma' autogestionado (Time-Out positivo) para picos de frustración.</li></ul>",
            representacion: "<ul><li><strong>Flipped Classroom (Aula Invertida):</strong> Visualización de la carga teórica en vídeo interactivo (EdPuzzle) a su propio ritmo cognitivo.</li><li><strong>Apoyos Visuales Multimodales:</strong> Sustituir instrucciones exclusivamente orales por organizadores gráficos, infografías y mapas mentales estandarizados.</li><li><strong>Señalización Visual:</strong> Uso de códigos de color consistentes para resaltar conceptos clave en textos densos.</li></ul>",
            accion: "<ul><li><strong>Estructuración Cooperativa:</strong> Asignación de roles con componente motor y de supervisión (ej. 'Coordinador de Materiales') para canalizar la hiperactividad funcional.</li><li><strong>Evaluación Flexible Criterial:</strong> Fraccionar las pruebas escritas en sesiones de 20 minutos o priorizar la evaluación mediante portfolios y presentaciones orales.</li><li><strong>Andamiaje Ejecutivo:</strong> Uso sistemático de rúbricas visuales y listas de cotejo (Checklists) previas a la entrega de la tarea.</li></ul>"
        },
        tea: {
            title: "Ficha DUA: TEA (Trastorno del Espectro Autista)",
            implicacion: "<ul><li><strong>Anticipación Cognitiva:</strong> Uso de agendas visuales (PictoTraductor, ARASAAC) al inicio de la jornada para reducir la ansiedad ante lo impredecible.</li><li><strong>Gestión de Transiciones:</strong> Evitar cambios bruscos de actividad sin avisar previamente con un temporizador visual (Time-Timer).</li><li><strong>Centros de Interés:</strong> Vehiculizar los contenidos curriculares a través de sus intereses restringidos o fascinaciones.</li></ul>",
            representacion: "<ul><li><strong>Metodología TEACCH:</strong> Estructuración física del espacio y tareas por rincones de trabajo claramente delimitados (cajas de tareas independientes).</li><li><strong>Lenguaje Pragmático y Literal:</strong> Evitar ironías, sarcasmos, metáforas o dobles sentidos en la presentación de instrucciones académicas.</li><li><strong>Apoyo Multisensorial Controlado:</strong> Presentación de estímulos de uno en uno, evitando la sobrecarga visual o acústica del material.</li></ul>",
            accion: "<ul><li><strong>Herramientas TIC Alternativas:</strong> Permitir responder a evaluaciones usando procesador de textos si existe dispraxia o barreras severas en la grafomotricidad.</li><li><strong>Dietas Sensoriales (Sensory Breaks):</strong> Permitir salidas controladas del aula o uso de auriculares insonorizadores ante episodios de sobrecarga (Meltdown/Shutdown).</li><li><strong>Historias Sociales (Carol Gray):</strong> Uso de guiones sociales para entrenar respuestas predecibles ante conflictos o tareas nuevas.</li></ul>"
        },
        dislexia: {
            title: "Ficha DUA: DEA (Dislexia y Disgrafía)",
            implicacion: "<ul><li><strong>Metas a Corto Plazo:</strong> Dividir lecturas obligatorias largas en párrafos cortos recompensando el progreso y asegurando la comprensión paulatina.</li><li><strong>Clima de Seguridad Emocional:</strong> Prohibición estricta de forzar la lectura en voz alta frente a la clase sin preparación o voluntad previa.</li><li><strong>Valoración del Esfuerzo:</strong> Fomentar una cultura de aula donde se evalúe el contenido ideológico, separándolo de la ejecución ortográfica.</li></ul>",
            representacion: "<ul><li><strong>Multisensorialidad Orton-Gillingham:</strong> Asociar fonemas/grafemas a gestos motores, texturas, sonidos o colores (aprendizaje quinestésico-auditivo).</li><li><strong>Adaptación Tipográfica Severa:</strong> Empleo de fuentes como 'OpenDyslexic', 'Arial' o 'Comic Sans' a tamaño 14, interlineado 1.5 y texto sin justificar.</li><li><strong>Tecnología Text-to-Speech:</strong> Fomentar el uso de lectores de pantalla inmersivos y audiolibros como vehículo principal de acceso a la literatura.</li></ul>",
            accion: "<ul><li><strong>Evaluación Predominantemente Oral:</strong> Priorizar el formato oral, debates o podcasts sobre el escrito para evaluar competencias de área.</li><li><strong>Adaptaciones de Acceso en Pruebas:</strong> Concesión legal de un 35% de tiempo adicional en pruebas escritas y exención penalizadora de faltas de ortografía.</li><li><strong>Uso de Software Específico:</strong> Permitir correctores ortográficos fonéticos y conversores de voz a texto (Speech-to-Text) para la redacción de trabajos.</li></ul>"
        },
        aacc: {
            title: "Ficha DUA: Altas Capacidades Intelectuales (AACC)",
            implicacion: "<ul><li><strong>Aprendizaje Basado en Proyectos (ABP) y Retos:</strong> Proponer desafíos de investigación abiertos, interdisciplinares y vinculados a problemas reales del mundo.</li><li><strong>Autonomía Cognitiva:</strong> Permitir la libre elección en el formato final de entrega de un producto (vídeo, ensayo, programación, maqueta).</li><li><strong>Evitar la 'Sobrecarga de lo Mismo':</strong> Sustituir la repetición mecánica por tareas de mayor profundidad taxonómica (análisis, evaluación, creación).</li></ul>",
            representacion: "<ul><li><strong>Compactación Curricular:</strong> Diagnóstico previo del tema y exención de aquellas lecciones o unidades donde el alumno ya demuestre dominio (Pre-testing).</li><li><strong>Mentorado y Enriquecimiento Vertical:</strong> Facilitar acceso a bibliografía, simuladores o expertos de niveles educativos superiores (Universidad/Empresa).</li><li><strong>Pensamiento Divergente:</strong> Modelar la información a través de debates socráticos, paradojas y dilemas éticos complejos.</li></ul>",
            accion: "<ul><li><strong>Tutoría Entre Iguales Controlada:</strong> Fomentar el liderazgo positivo y la empatía al explicar conceptos, pero sin convertirle en el 'profesor auxiliar' constante.</li><li><strong>Portfolio de Talentos:</strong> Evaluación cualitativa basada en la demostración práctica de competencias (Mastery Learning).</li><li><strong>Proyectos de Aprendizaje y Servicio (ApS):</strong> Conectar sus altas capacidades con una labor social o comunitaria que mejore su entorno escolar.</li></ul>"
        },
        down: {
            title: "Ficha DUA: Discapacidad Intelectual (Síndrome de Down)",
            implicacion: "<ul><li><strong>Clima Afectivo Positivo:</strong> Asegurar rutinas altamente estables y un refuerzo social constante para evitar el bloqueo por indefensión aprendida.</li><li><strong>Aprendizaje Funcional Ecológico:</strong> Relacionar siempre el aprendizaje con habilidades instrumentales, autonomía personal y uso en la vida real.</li><li><strong>Participación Plena Inclusiva:</strong> Garantizar que sus tareas dentro del aula ordinaria estén conectadas temáticamente con las del resto del grupo, aunque con objetivos ACS.</li></ul>",
            representacion: "<ul><li><strong>Material Altamente Manipulativo y Tangible:</strong> Priorizar regletas, ábacos, monedas reales y material táctil 3D antes que fichas 2D o conceptos abstractos.</li><li><strong>Método Lector Global/Sintético:</strong> Introducción temprana a la lectura mediante emparejamiento directo palabra-imagen (método global).</li><li><strong>Eliminación de Elementos Distractores:</strong> Presentación de fichas o pantallas con mucho espacio en blanco, una sola tarea por página y apoyos pictográficos.</li></ul>",
            accion: "<ul><li><strong>Micro-instrucciones por Modelado:</strong> Dividir órdenes complejas en pasos sencillos, modelar la acción (hacerlo el docente primero) y pedir al alumno que repita el paso.</li><li><strong>Evaluación Criterial por Observación Continua:</strong> Evaluar el logro de las competencias mediante rúbricas de desempeño directo de la tarea.</li><li><strong>Expresión Multimodal:</strong> Permitir la respuesta mediante selección de tarjetas, comunicación bimodal, gestos o dramatización de conceptos.</li></ul>"
        }
    };

    const duaSelector = document.getElementById('dua-selector');
    const duaTitle = document.getElementById('dua-title');
    const duaContent = document.getElementById('dua-content');

    function renderDua(profileKey) {
        if(!duaSelector) return;
        const data = duaData[profileKey];
        duaTitle.innerHTML = `<i class="ph-fill ph-student"></i> ${data.title}`;
        
        const html = `
            <div style="margin-bottom: 2rem; animation: slideUp 0.3s ease;">
                <h3 style="color: var(--accent-secondary); margin-bottom: 0.5rem;">1. Implicación (El PORQUÉ del aprendizaje)</h3>
                <div style="color: #cbd5e1; line-height: 1.8; padding-left: 1rem; border-left: 2px solid var(--accent-secondary);">
                    ${data.implicacion}
                </div>
            </div>

            <div style="margin-bottom: 2rem; animation: slideUp 0.4s ease;">
                <h3 style="color: var(--accent-primary); margin-bottom: 0.5rem;">2. Representación (El QUÉ del aprendizaje)</h3>
                <div style="color: #cbd5e1; line-height: 1.8; padding-left: 1rem; border-left: 2px solid var(--accent-primary);">
                    ${data.representacion}
                </div>
            </div>

            <div style="animation: slideUp 0.5s ease;">
                <h3 style="color: #10b981; margin-bottom: 0.5rem;">3. Acción y Expresión (El CÓMO del aprendizaje)</h3>
                <div style="color: #cbd5e1; line-height: 1.8; padding-left: 1rem; border-left: 2px solid #10b981;">
                    ${data.accion}
                </div>
            </div>
        `;
        duaContent.innerHTML = html;
    }

    if(duaSelector) {
        duaSelector.addEventListener('change', (e) => {
            renderDua(e.target.value);
        });
        renderDua('tdah'); // Initial load
    }

    // SISTEMA DE ALERTAS / TOAST (FASE 11)
    window.showToast = function(title, message, linkText = null, linkUrl = '#') {
        const container = document.getElementById('toast-container');
        if(!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        
        let linkHTML = '';
        if(linkText) {
            linkHTML = `<a href="${linkUrl}" target="_blank"><i class="ph-bold ph-arrow-circle-right"></i> ${linkText}</a>`;
        }

        toast.innerHTML = `
            <button class="toast-close"><i class="ph-bold ph-x"></i></button>
            <h4><i class="ph-fill ph-bell-ringing"></i> ${title}</h4>
            <p>${message}</p>
            ${linkHTML}
        `;

        container.appendChild(toast);

        // Funcionalidad de cerrar
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            toast.classList.add('fade-out');
            setTimeout(() => { toast.remove(); }, 500);
        });

        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            if(document.body.contains(toast)) {
                toast.classList.add('fade-out');
                setTimeout(() => { toast.remove(); }, 300);
            }
        }, 5000);
    };

    // Disparar la novedad a los 3 segundos de cargar la app
    setTimeout(() => {
        showToast(
            'Actualización Pedagógica', 
            'Se ha añadido al Banco DUA la nueva guía europea sobre "Diseño Universal de Aprendizaje Inmersivo" para alumnado con Discalculia Severa.',
            'Ver actualización en el Banco DUA',
            '#'
        );
    }, 3000);

});

// FUNCIONES GLOBALES PARA EL DOSSIER
window.openDossier = function(expId, profile, test, neae) {
    document.getElementById('dossier-title').textContent = expId;
    document.getElementById('dossier-subtitle').textContent = `Perfil: ${profile} | ${test || ''} | ${neae || ''}`;
    document.getElementById('dossier-panel').classList.add('active');
};

window.closeDossier = function() {
    document.getElementById('dossier-panel').classList.remove('active');
};

// FUNCIONES PARA ACI/DIAC (Fase 9)
window.generateACI = function() {
    if(window.logSystemAction) window.logSystemAction("Generado Documento ACI / DIAC para alumnado NEAE.");
    const modal = document.getElementById('aci-modal');
    const content = document.getElementById('aci-modal-content');
    
    if(!modal || !content) return;

    content.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
            <i class="ph-bold ph-spinner" style="font-size: 3rem; color: #10b981; animation: spin 1s linear infinite;"></i>
            <h3 style="margin-top: 1rem; color: #334155;">Analizando expediente para generación de ACI...</h3>
            <p style="color: #64748b; font-size: 0.9rem;">Consultando niveles de competencia curricular y diseñando adaptaciones significativas.</p>
        </div>
    `;
    modal.classList.add('active');

    setTimeout(() => {
        const studentName = document.getElementById('dossier-name') ? document.getElementById('dossier-name').innerText : "A.G.M.";
        const date = new Date().toLocaleDateString('es-ES');
        
        content.innerHTML = `
            <div style="background: white; color: black; padding: 3rem; border-radius: 0.5rem; text-align: left;">
                <div style="text-align: right; font-size: 0.85rem; color: #64748b; margin-bottom: 2rem;">
                    <strong>Orden de 8 de septiembre de 2021</strong><br>
                    Consellería de Cultura, Educación, Formación Profesional e Universidades<br>
                    Xunta de Galicia<br>
                    Fecha de emisión: ${date}
                </div>

                <h2 style="text-align: center; color: #0f172a; text-transform: uppercase;">
                    DOCUMENTO INDIVIDUAL DE ADAPTACIÓN CURRICULAR (DIAC)
                </h2>
                
                <div style="background: rgba(59, 130, 246, 0.05); padding: 1.5rem; border-radius: 0.5rem; margin-bottom: 2rem; border-left: 4px solid #3b82f6;">
                    <strong>Datos de Identificación (LOPDGDD):</strong> ${studentName}<br>
                    <strong>Nivel Actual:</strong> 1º ESO<br>
                    <strong>Nivel de Competencia Curricular Referencia:</strong> 4º Educación Primaria<br>
                    <strong>Diagnóstico Principal:</strong> Discapacidad Intelectual Leve / TDAH<br>
                    <strong>Desfase Curricular:</strong> Superior a 2 años académicos.
                </div>

                <h3 style="color: #1d4ed8; border-bottom: 1px solid #bfdbfe; padding-bottom: 0.5rem;">
                    1. ADAPTACIÓN DE COMPETENCIAS CLAVE Y OBJETIVOS
                </h3>
                <ul style="color: #334155; line-height: 1.8;">
                    <li><strong>Matemáticas:</strong> Se suprime el objetivo de "resolución de ecuaciones de 1º grado". Se sustituye por "resolución de problemas aritméticos básicos enfocados al manejo del euro y la economía doméstica".</li>
                    <li><strong>Lengua Castellana:</strong> Se suprime la "sintaxis compleja". Se prioriza la "comprensión lectora de textos instructivos (recetas, manuales, noticias cortas) y expresión oral funcional".</li>
                </ul>

                <h3 style="color: #10b981; border-bottom: 1px solid #a7f3d0; padding-bottom: 0.5rem; margin-top: 2rem;">
                    2. MODALIDAD DE APOYO Y RECURSOS PERSONALES
                </h3>
                <p style="color: #334155;">En base al desfase significativo, se requiere intervención directa del especialista en Pedagogía Terapéutica (PT):</p>
                <ul style="color: #334155; line-height: 1.8;">
                    <li><strong>PT dentro del aula ordinaria:</strong> 2 sesiones semanales (Área de Matemáticas).</li>
                    <li><strong>PT en aula de apoyo (grupos reducidos):</strong> 3 sesiones semanales (Área de Lengua y función ejecutiva).</li>
                </ul>

                <h3 style="color: #8b5cf6; border-bottom: 1px solid #ddd6fe; padding-bottom: 0.5rem; margin-top: 2rem;">
                    3. CRITERIOS DE EVALUACIÓN Y PROMOCIÓN MODIFICADOS
                </h3>
                <p style="color: #334155;">
                    La evaluación será criterial, tomando como referencia <strong>únicamente los objetivos modificados en este documento</strong>, al amparo de la Orden de 8 de septiembre de 2021. La calificación final se expresará en los mismos términos que el resto del alumnado pero con un asterisco (*) indicando que corresponde a una ACIS.
                </p>

                <button onclick="window.print()" class="no-print" style="margin-top: 2rem; width: 100%; padding: 1rem; background: #0f172a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem; transition: background 0.2s ease;">
                    <i class="ph-bold ph-printer"></i> Imprimir DIAC Oficial
                </button>
            </div>
        `;
    }, 1500);
};

window.closeACI = function() {
    const modal = document.getElementById('aci-modal');
    if(modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            const content = document.getElementById('aci-modal-content');
            if(content) content.innerHTML = '';
        }, 300);
    }
};

window.generatePOAT = function() {
    if(window.logSystemAction) window.logSystemAction("Generado POAT (Plan de Orientación y Acción Tutorial) Base Oficial.");
    const modal = document.getElementById('aci-modal');
    const content = document.getElementById('aci-modal-content');
    
    if(!modal || !content) return;

    content.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
            <i class="ph-bold ph-spinner" style="font-size: 3rem; color: #10b981; animation: spin 1s linear infinite;"></i>
            <h3 style="margin-top: 1rem; color: #334155;">Xerando Plan de Orientación Educativa (POE) / POAT...</h3>
            <p style="color: #64748b; font-size: 0.9rem;">Estructurando actuacións prioritarias segundo modelo IES Lagoa de Antela e normativa vixente.</p>
        </div>
    `;
    modal.classList.add('active');

    setTimeout(() => {
        const date = new Date().getFullYear();
        const nextYear = date + 1;
        
        content.innerHTML = `
            <div style="background: white; color: black; padding: 3rem; border-radius: 0.5rem; text-align: left; max-width: 900px; margin: 0 auto; font-family: 'Inter', sans-serif;">
                <div style="text-align: right; font-size: 0.85rem; color: #64748b; margin-bottom: 2rem;">
                    <strong>Documento Autoxerado por OrientIA</strong><br>
                    Curso Académico: ${date}-${nextYear}<br>
                    Contexto: Cronograma de Actuacións Prioritarias do D.O.
                </div>

                <h2 style="text-align: center; color: #0f172a; text-transform: uppercase; margin-bottom: 0.5rem;">
                    PLAN DE ORIENTACIÓN EDUCATIVA E ACCIÓN TITORIAL
                </h2>
                <h3 style="text-align: center; color: #475569; margin-bottom: 2rem;">Cronograma Anual de Actuacións do Departamento</h3>

                <div style="background: rgba(59, 130, 246, 0.05); padding: 1.5rem; border-radius: 0.5rem; margin-bottom: 2rem; border-left: 4px solid #3b82f6;">
                    <strong>Obxectivo:</strong> Servir de guía para o desenvolvemento das funcións do Departamento de Orientación ó longo do curso escolar, distribuíndo as tarefas nos tres trimestres lectivos para garantir o apoio ó proceso de ensinanza-aprendizaxe e a acción titorial.
                </div>

                <h3 style="color: #1d4ed8; border-bottom: 1px solid #bfdbfe; padding-bottom: 0.5rem; margin-top: 2rem;">
                    <i class="ph-fill ph-calendar"></i> 1º TRIMESTRE (Acollida e Avaliación Inicial)
                </h3>
                <ul style="color: #334155; line-height: 1.8; margin-bottom: 1.5rem;">
                    <li><strong>Coordinación:</strong> Presentación á C.C.P do calendario do Plan de Traballo para a revisión e/ou actualización do PAT e o PXAD.</li>
                    <li><strong>Acollida:</strong> Presentación do D.O. nos grupos de alumnos/as a través das titorías (incidindo en 1º ESO, 1º FPB e alumnado de nova incorporación).</li>
                    <li><strong>Atención á Diversidade:</strong> Información aos titores do alumnado obxecto de medidas (adaptación do currículo, reforzo PT) durante o curso anterior. Revisión e actualización do Plan de Atención á Diversidade.</li>
                    <li><strong>Avaliacións:</strong> Avaliacións psicopedagóxicas previa demanda e avaliación inicial, con redacción do correspondente informe e información ás familias.</li>
                </ul>

                <h3 style="color: #f59e0b; border-bottom: 1px solid #fde68a; padding-bottom: 0.5rem; margin-top: 2rem;">
                    <i class="ph-fill ph-calendar"></i> 2º TRIMESTRE (Seguimento e Desenvolvemento)
                </h3>
                <ul style="color: #334155; line-height: 1.8; margin-bottom: 1.5rem;">
                    <li><strong>Proxecto Educativo:</strong> Achega de propostas para a revisión do P.E. nos apartados de Atención á Diversidade, Plan de Acción Titorial e Plan xeral de Acollida de alumnado estranxeiro.</li>
                    <li><strong>Seguimento:</strong> Seguimento do alumnado con dificultades de aprendizaxe, deficiente motivación ou problemas de integración.</li>
                    <li><strong>Axustes:</strong> Despois da avaliación inicial, deseño de actuacións individuais/grupais. Revisión das medidas de atención á diversidade máis idóneas e dos apoios/reforzos educativos.</li>
                    <li><strong>Asesoramento:</strong> Charlas de orientación académica (1º e 2º Bacharelato) e preparación de obradoiros (ex: Educación Afectivo-Sexual, Prevención de adiccións).</li>
                </ul>

                <h3 style="color: #10b981; border-bottom: 1px solid #a7f3d0; padding-bottom: 0.5rem; margin-top: 2rem;">
                    <i class="ph-fill ph-calendar"></i> 3º TRIMESTRE (Tránsito, Memoria e Avaliación)
                </h3>
                <ul style="color: #334155; line-height: 1.8; margin-bottom: 1.5rem;">
                    <li><strong>Transición:</strong> Reunión perceptiva cos orientadores dos centros adscritos. Colaboración co Plan de Acollida ás familias do alumnado de nova incorporación para o vindeiro curso.</li>
                    <li><strong>Medidas Extraordinarias:</strong> Propostas de medidas de atención á diversidade extraordinarias para o curso seguinte (ACIS, PDC, FP Básica).</li>
                    <li><strong>Actualización:</strong> Actualización do PAT e o PXAD segundo as directrices marcadas pola CCP e proposta final ao Claustro.</li>
                    <li><strong>Memoria:</strong> Avaliación das actuacións do departamento e elaboración da Memoria Final do Departamento de Orientación.</li>
                </ul>

                <button onclick="window.print()" class="no-print" style="margin-top: 3rem; width: 100%; padding: 1rem; background: #0f172a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem; font-weight: bold; transition: background 0.2s ease;">
                    <i class="ph-bold ph-printer"></i> Imprimir / Gardar POE en PDF
                </button>
            </div>
        `;
    }, 1500);
};

window.generateDictamen = function() {
    if(window.logSystemAction) window.logSystemAction("Redactada Propuesta de Dictamen de Escolarización.");
    const modal = document.getElementById('aci-modal');
    const content = document.getElementById('aci-modal-content');
    
    if(!modal || !content) return;

    content.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
            <i class="ph-bold ph-spinner" style="font-size: 3rem; color: #8b5cf6; animation: spin 1s linear infinite;"></i>
            <h3 style="margin-top: 1rem; color: #334155;">Redactando Dictamen de Escolarización...</h3>
            <p style="color: #64748b; font-size: 0.9rem;">Procesando diagnóstico y proponiendo modalidad educativa según Decreto 229/2011.</p>
        </div>
    `;
    modal.classList.add('active');

    setTimeout(() => {
        const studentName = document.getElementById('dossier-name') ? document.getElementById('dossier-name').innerText : "L.R.F.";
        const date = new Date().toLocaleDateString('es-ES');
        
        content.innerHTML = `
            <div style="background: white; color: black; padding: 3rem; border-radius: 0.5rem; text-align: left;">
                <div style="text-align: right; font-size: 0.85rem; color: #64748b; margin-bottom: 2rem;">
                    <strong>Orden de 8 de septiembre de 2021</strong><br>
                    Consellería de Cultura, Educación, Formación Profesional e Universidades<br>
                    Fecha de emisión: ${date}<br>
                    Expediente: ${studentName}
                </div>

                <h2 style="text-align: center; color: #0f172a; text-transform: uppercase; margin-bottom: 2rem;">
                    DICTAMEN DE ESCOLARIZACIÓN
                </h2>
                
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">1. DATOS PERSONALES DEL ALUMNO/A</h3>
                    <p>Identificación codificada del alumno/a (LOPDGDD): ${studentName}</p>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">2. MOTIVO DEL DICTAMEN</h3>
                    <p>Trámite preceptivo para la determinación de la modalidad de escolarización al inicio de la etapa de Educación Secundaria Obligatoria.</p>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">3. DETERMINACIÓN DE LAS NECESIDADES EDUCATIVAS ESPECIALES (NEE)</h3>
                    <p>Según consta en el Informe de Evaluación Psicopedagógica, el alumno/a presenta NEE derivadas de un Trastorno del Espectro Autista (TEA) Nivel 1. Existe una severa afectación en la función ejecutiva y la cognición social que requiere medidas extraordinarias.</p>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">4. PROPUESTA DE ATENCIÓN ESPECÍFICA (RECURSOS)</h3>
                    <ul style="margin-left: 1.5rem;">
                        <li>Intervención de <strong>Pedagogía Terapéutica (PT)</strong>: 3 sesiones semanales.</li>
                        <li>Intervención de <strong>Audición y Lenguaje (AL)</strong>: 1 sesión quincenal para pragmática del lenguaje.</li>
                        <li>Aplicación de medidas metodológicas DUA (Diseño Universal para el Aprendizaje).</li>
                    </ul>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">5. PROPUESTA DE MODALIDAD DE ESCOLARIZACIÓN</h3>
                    <p>Se propone como modalidad de escolarización idónea la <strong>Modalidad Ordinaria con Apoyos Específicos</strong>. Se descarta la escolarización combinada o en centro de educación especial al poseer potencial suficiente para un entorno inclusivo.</p>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="color: #1e293b; font-size: 1.1rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 0.3rem;">6. OPINIÓN DE LA FAMILIA / TUTORES LEGALES</h3>
                    <p>Se ha realizado el trámite de audiencia, mostrando los tutores legales su <strong>CONFORMIDAD</strong> con esta propuesta, constando firma en anexo.</p>
                </div>

                <button onclick="window.print()" class="no-print" style="margin-top: 2rem; width: 100%; padding: 1rem; background: #0f172a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem; transition: background 0.2s ease;">
                    <i class="ph-bold ph-printer"></i> Imprimir Dictamen de Escolarización Oficial
                </button>
            </div>
        `;
    }, 1500);
};

// FUNCIONES PARA MEMORIA ANUAL Y RORIENTA (Fase 10)
window.generateMemoria = function() {
    if(window.logSystemAction) window.logSystemAction("Elaborada Memoria Anual del Departamento.");
    const modal = document.getElementById('memoria-modal');
    const content = document.getElementById('memoria-modal-content');
    
    if(!modal || !content) return;

    content.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
            <i class="ph-bold ph-spinner" style="font-size: 3rem; color: #8b5cf6; animation: spin 1s linear infinite;"></i>
            <h3 style="margin-top: 1rem; color: #334155;">Conectando con la base de datos...</h3>
            <p style="color: #64748b; font-size: 0.9rem;">Estructurando estadísticas para volcado en la aplicación ROrienta de la Xunta.</p>
        </div>
    `;
    modal.classList.add('active');

    setTimeout(() => {
        const date = new Date().toLocaleDateString('es-ES');
        
        content.innerHTML = `
            <div style="text-align: right; font-size: 0.85rem; color: #64748b; margin-bottom: 2rem;">
                <strong>Documento autogenerado por OrientIA</strong><br>
                Fecha de emisión: ${date}<br>
                Destinatario: Jefatura de Inspección Educativa (Xunta de Galicia)<br>
                <span style="color: #10b981; font-weight: bold;"><i class="ph-bold ph-check-circle"></i> Formato validado para volcado directo en ROrienta</span>
            </div>

            <h2 style="text-align: center; color: #0f172a; text-transform: uppercase;">
                Memoria Final del Departamento de Orientación
            </h2>
            <h4 style="text-align: center; color: #64748b; margin-bottom: 2rem;">Curso Académico 2026/2027</h4>
            
            <h3 style="color: #3b82f6; border-bottom: 1px solid #bfdbfe; padding-bottom: 0.5rem;">
                <i class="ph-fill ph-files"></i> 1. Resumen de Evaluaciones Psicopedagógicas
            </h3>
            <p style="color: #334155; line-height: 1.6;">Durante el presente curso escolar, se han realizado un total de <strong>42 evaluaciones psicopedagógicas completas</strong>, desglosadas en las siguientes Necesidades Específicas de Apoyo Educativo (NEAE):</p>
            <ul style="color: #334155; line-height: 1.8;">
                <li><strong>12 Informes</strong> relativos a Dificultades Específicas de Aprendizaje (Dislexia/Discalculia).</li>
                <li><strong>10 Informes</strong> relativos a TDAH.</li>
                <li><strong>8 Informes</strong> relativos a Trastorno del Espectro Autista (TEA).</li>
                <li><strong>12 Informes</strong> correspondientes a Otras Necesidades (Altas Capacidades, Discapacidad Intelectual, etc.).</li>
            </ul>

            <h3 style="color: #ef4444; border-bottom: 1px solid #fecaca; padding-bottom: 0.5rem; margin-top: 2rem;">
                <i class="ph-fill ph-shield-warning"></i> 2. Protocolos Oficiales Activados
            </h3>
            <p style="color: #334155; line-height: 1.6;">El Departamento ha coordinado la apertura y seguimiento de <strong>8 protocolos de la Consellería de Educación</strong>:</p>
            <ul style="color: #334155; line-height: 1.8;">
                <li><strong>3 Protocolos</strong> de Prevención y Detección de Acoso Escolar (1 derivado a Fiscalía de Menores).</li>
                <li><strong>2 Protocolos</strong> de Absentismo Escolar Grave (derivados a Servicios Sociales del Ayuntamiento).</li>
                <li><strong>2 Protocolos</strong> de Riesgo Suicida Infanto-Juvenil (derivados a USMIA).</li>
                <li><strong>1 Protocolo</strong> de Identidad de Género (adecuación documental).</li>
            </ul>

            <h3 style="color: #10b981; border-bottom: 1px solid #a7f3d0; padding-bottom: 0.5rem; margin-top: 2rem;">
                <i class="ph-fill ph-users-three"></i> 3. Intervención: DUA y Adaptaciones (ACIs)
            </h3>
            <p style="color: #334155; line-height: 1.6;">A nivel metodológico, el centro ha integrado pautas DUA (Implicación, Representación y Acción) en el 100% de las programaciones. Respecto a medidas extraordinarias:</p>
            <ul style="color: #334155; line-height: 1.8;">
                <li>Elaboración y actualización de <strong>14 Documentos Individuales de Adaptación Curricular (DIAC)</strong> significativos.</li>
                <li>El especialista en PT ha atendido a un total de 22 alumnos/as.</li>
                <li>El especialista en AL ha atendido a un total de 18 alumnos/as.</li>
            </ul>

            <button onclick="window.print()" style="margin-top: 2rem; width: 100%; padding: 1rem; background: #0f172a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem; transition: background 0.2s ease;">
                <i class="ph-bold ph-export"></i> Simular Volcado en la Plataforma ROrienta (PDF Oficial)
            </button>
        `;
    }, 2000);
};

window.closeMemoria = function() {
    const modal = document.getElementById('memoria-modal');
    if(modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            const content = document.getElementById('memoria-modal-content');
            if(content) content.innerHTML = '';
        }, 300);
    }
};

// FUNCIONES PARA SEGURIDAD Y CUSTODIA LOPD (Fase 12)
window.downloadVault = function() {
    const statusText = document.getElementById('vault-status');
    if(!statusText) return;

    statusText.style.display = 'block';
    statusText.innerHTML = '<i class="ph-bold ph-spinner" style="animation: spin 1s linear infinite; margin-right: 0.5rem;"></i> Empaquetando y cifrando base de datos local (AES-256)...';

    setTimeout(() => {
        statusText.innerHTML = '<i class="ph-bold ph-spinner" style="animation: spin 1s linear infinite; margin-right: 0.5rem;"></i> Generando firmas de seguridad LOPDGDD...';
        
        setTimeout(() => {
            // Simulamos la creación de un archivo encriptado y forzamos su descarga real en el navegador
            const dummyData = JSON.stringify({
                metadata: { timestamp: new Date().toISOString(), school_id: "CENTRO_001", version: "1.0.0" },
                encrypted_payload: "U2FsdGVkX19qX4P1aBcD123..."
            }, null, 2);

            const blob = new Blob([dummyData], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            const dateStr = new Date().toISOString().split('T')[0];
            
            a.href = url;
            a.download = `orientia_backup_${dateStr}.vault`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            statusText.style.color = '#10b981';
            statusText.innerHTML = '<i class="ph-bold ph-check-circle" style="margin-right: 0.5rem;"></i> ¡Extracción completada! Custodia el archivo .vault de forma segura.';
            
            setTimeout(() => {
                statusText.style.display = 'none';
            }, 5000);

        }, 1500);
    }, 1500);
};

// AUTO-GUARDADO PAT (Fase 13)
document.addEventListener('DOMContentLoaded', () => {
    const patFields = ['pat-actividad', 'pat-grupos', 'pat-entidad', 'pat-objetivos', 'pat-resultados'];
    const saveStatus = document.getElementById('pat-save-status');

    // Cargar datos previos al iniciar
    patFields.forEach(id => {
        const el = document.getElementById(id);
        if(el) {
            const savedValue = localStorage.getItem(id);
            if(savedValue) {
                el.value = savedValue;
            }

            // Guardar al escribir (con debounce simulado)
            el.addEventListener('input', () => {
                localStorage.setItem(id, el.value);
                
                if(saveStatus) {
                    saveStatus.style.color = '#3b82f6';
                    saveStatus.innerHTML = '<i class="ph-bold ph-spinner" style="animation: spin 1s linear infinite;"></i> Guardando...';
                    
                    // Restaurar texto verde tras 1 segundo
                    clearTimeout(el.saveTimeout);
                    el.saveTimeout = setTimeout(() => {
                        const date = new Date();
                        const time = date.getHours().toString().padStart(2, '0') + ':' + date.getMinutes().toString().padStart(2, '0') + ':' + date.getSeconds().toString().padStart(2, '0');
                        saveStatus.style.color = '#10b981';
                        saveStatus.innerHTML = `<i class="ph-bold ph-cloud-check"></i> Guardado a las ${time}`;
                    }, 800);
                }
            });
        }
    });
});

// SISTEMA DE NOTIFICACIONES EMERGENTES (TOASTS) - Novedades, Becas, Pruebas
function showToast(title, message, linkText = "", linkHref = "#", icon = "ph-bell-ringing", color = "#10b981") {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = color;
    
    let linkHTML = '';
    if (linkText) {
        linkHTML = `<a href="${linkHref}" style="color: ${color};"><i class="ph-bold ph-link"></i> ${linkText}</a>`;
    }

    toast.innerHTML = `
        <button class="toast-close" onclick="this.parentElement.classList.add('fade-out'); setTimeout(() => this.parentElement.remove(), 500)"><i class="ph-bold ph-x"></i></button>
        <h4 style="color: ${color};"><i class="ph-fill ${icon}"></i> ${title}</h4>
        <p>${message}</p>
        ${linkHTML}
    `;

    container.appendChild(toast);

    // Auto eliminar después de 12 segundos
    setTimeout(() => {
        if(toast.parentElement) {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 500);
        }
    }, 12000);
}

// Simular la llegada de novedades desde la Consellería/Ministerio al abrir la app
document.addEventListener('DOMContentLoaded', () => {
    // Novedad 1: Metodología DUA (A los 3 segundos) -> VERDE
    setTimeout(() => {
        showToast(
            "Nueva Metodología DUA", 
            "Se ha publicado un nuevo artículo sobre 'Gamificación adaptada para TEA en Secundaria'.", 
            "Leer Artículo Científico", 
            "#", 
            "ph-strategy", 
            "#10b981" // Verde
        );
    }, 3000);

    // Novedad 2: Plazos de Becas NEAE (A los 7 segundos) -> ROJO
    setTimeout(() => {
        showToast(
            "Alerta de Plazos: Becas MEC", 
            "¡Atención! Mañana finaliza el plazo para la solicitud de Becas NEAE del Ministerio de Educación.", 
            "Ir a Sede Electrónica", 
            "#", 
            "ph-graduation-cap", 
            "#ef4444" // Rojo urgente
        );
    }, 7000);

    // Novedad 3: Pruebas de Acceso ABAU / FP (A los 12 segundos) -> ROJO
    setTimeout(() => {
        showToast(
            "Actualización: Pruebas de Acceso", 
            "La CIUG acaba de publicar las directrices y ponderaciones oficiales para la ABAU de este año.", 
            "Descargar PDF Oficial", 
            "#", 
            "ph-exam", 
            "#ef4444" // Rojo urgente
        );
    }, 12000);
});

// LÓGICA DEL PAT (Ejes Dinámicos - Fase 14)
const patData = {
    convivencia: {
        agenda: `
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; border-left: 3px solid #3b82f6;">
                <h4 style="color: white; margin-bottom: 0.3rem;">Policía Local (Plan Director)</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Ciberacoso, Peligros de Internet y Acoso Escolar.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-envelope-simple"></i> plandirector@interior.gob.es</span>
            </div>
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; border-left: 3px solid #8b5cf6;">
                <h4 style="color: white; margin-bottom: 0.3rem;">Servicios Sociales</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Absentismo grave, mediación familiar y exclusión social.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-phone"></i> 981 654 321</span>
            </div>
        `,
        placeholders: {
            actividad: "Ej. Taller Prevención Ciberacoso y Uso Seguro de RRSS",
            grupos: "Ej. 1º y 2º de la ESO",
            entidad: "Ej. Agente Tutor de la Policía Local",
            objetivos: "Dotar al alumnado de estrategias para identificar situaciones de acoso en redes sociales y conocer los canales de denuncia seguros."
        }
    },
    academica: {
        agenda: `
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; border-left: 3px solid #10b981;">
                <h4 style="color: white; margin-bottom: 0.3rem;">Orientación Universitaria (USC/UDC/UVigo)</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Charlas sobre ponderaciones ABAU y Grados Universitarios.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-globe"></i> ciug.gal</span>
            </div>
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; border-left: 3px solid #f59e0b;">
                <h4 style="color: white; margin-bottom: 0.3rem;">Centros Integrados de FP (CIFP)</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Visitas a talleres de Formación Profesional y salidas.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-map-pin"></i> Directorio FP Galicia</span>
            </div>
        `,
        placeholders: {
            actividad: "Ej. Feria de Universidades y Mesa Redonda FP",
            grupos: "Ej. 4º ESO y 1º-2º Bachillerato",
            entidad: "Ej. Orientadores Universitarios (CIUG)",
            objetivos: "Ayudar al alumnado a tomar decisiones vocacionales informadas, analizando las notas de corte y las perspectivas del mercado laboral."
        }
    },
    aprender: {
        agenda: `
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; border-left: 3px solid #ef4444;">
                <h4 style="color: white; margin-bottom: 0.3rem;">Asociaciones TEA / TDAH Locales</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Pautas de estructuración del estudio para alumnado NEAE.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-users"></i> Tercer Sector Galicia</span>
            </div>
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; border-left: 3px solid #6366f1;">
                <h4 style="color: white; margin-bottom: 0.3rem;">Red de Bibliotecas Municipales</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Técnicas de búsqueda de información y clubes de lectura.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-book"></i> bpcm.gal</span>
            </div>
        `,
        placeholders: {
            actividad: "Ej. Taller 'Aprender a Aprender': Mapas Mentales",
            grupos: "Ej. 1º de la ESO",
            entidad: "Ej. Departamento de Orientación y Tutor",
            objetivos: "Fomentar el hábito de estudio diario, la planificación eficaz de la agenda escolar y el uso de técnicas activas de memorización comprensiva."
        }
    },
    salud: {
        agenda: `
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; border-left: 3px solid #ec4899;">
                <h4 style="color: white; margin-bottom: 0.3rem;">Centro de Salud (Enfermería Pediátrica)</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Educación afectivo-sexual, nutrición y prevención ETS.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-heartbeat"></i> PAC Local</span>
            </div>
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 0.5rem; border-left: 3px solid #14b8a6;">
                <h4 style="color: white; margin-bottom: 0.3rem;">USMIA (Salud Mental Infanto-Juvenil)</h4>
                <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.5rem;">Charlas de prevención del suicidio y manejo de ansiedad.</p>
                <span style="color: #94a3b8; font-size: 0.8rem;"><i class="ph-bold ph-brain"></i> SERGAS</span>
            </div>
        `,
        placeholders: {
            actividad: "Ej. Taller de Educación Afectivo-Sexual",
            grupos: "Ej. 3º de la ESO",
            entidad: "Ej. Enfermera Especialista del Centro de Salud",
            objetivos: "Promover relaciones sanas e igualitarias, derribar mitos y prevenir enfermedades de transmisión sexual y embarazos no deseados."
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const ejeSelector = document.getElementById('pat-eje-selector');
    if(ejeSelector) {
        const updatePAT = () => {
            const eje = ejeSelector.value;
            const data = patData[eje];
            
            // Actualizar agenda externa dinámica
            const agendaContainer = document.getElementById('pat-agenda-container');
            if(agendaContainer) {
                agendaContainer.style.opacity = 0;
                setTimeout(() => {
                    agendaContainer.innerHTML = data.agenda;
                    agendaContainer.style.opacity = 1;
                }, 200);
                agendaContainer.style.transition = 'opacity 0.2s ease';
            }
            
            // Actualizar placeholders del formulario para guiar la actividad
            document.getElementById('pat-actividad').placeholder = data.placeholders.actividad;
            document.getElementById('pat-grupos').placeholder = data.placeholders.grupos;
            document.getElementById('pat-entidad').placeholder = data.placeholders.entidad;
            document.getElementById('pat-objetivos').placeholder = data.placeholders.objetivos;
        };

        ejeSelector.addEventListener('change', updatePAT);
        // Inicializar
        updatePAT();
    }
});

// LÓGICA DE LA AGENDA DIARIA (Fase 15 y 16)
let agendaTasks = JSON.parse(localStorage.getItem('orientia_agenda')) || [];

// Eventos Institucionales (Fijos por defecto)
const institutionalEvents = [
    { id: 'inst_1', title: 'Inicio Plazo Becas MEC', type: 'institucional', datetime: '2026-03-15T09:00', done: false },
    { id: 'inst_2', title: 'Fin Plazo Becas MEC', type: 'institucional', datetime: '2026-05-15T23:59', done: false },
    { id: 'inst_3', title: 'PAU 2026 (Selectividad) - Día 1', type: 'institucional', datetime: '2026-06-03T09:00', done: false },
    { id: 'inst_4', title: 'PAU 2026 (Selectividad) - Día 2', type: 'institucional', datetime: '2026-06-04T09:00', done: false },
    { id: 'inst_5', title: 'PAU 2026 (Selectividad) - Día 3', type: 'institucional', datetime: '2026-06-05T09:00', done: false },
    { id: 'inst_6', title: 'PAU Extraordinaria - Día 1', type: 'institucional', datetime: '2026-07-02T09:00', done: false },
    { id: 'inst_7', title: 'PAU Extraordinaria - Día 2', type: 'institucional', datetime: '2026-07-03T09:00', done: false },
    { id: 'inst_8', title: 'PAU Extraordinaria - Día 3', type: 'institucional', datetime: '2026-07-04T09:00', done: false },
    { id: 'inst_9', title: 'Inicio Curso Escolar 2026/2027', type: 'institucional', datetime: '2026-09-09T08:30', done: false },
    { id: 'inst_10', title: 'Pruebas Libres FP (Grado Medio)', type: 'institucional', datetime: '2026-05-20T10:00', done: false },
    { id: 'inst_11', title: 'Pruebas Acceso FP (Grado Superior)', type: 'institucional', datetime: '2026-05-22T10:00', done: false }
];

function getAllAgendaTasks() {
    return [...institutionalEvents, ...agendaTasks];
}

function saveAgenda() {
    localStorage.setItem('orientia_agenda', JSON.stringify(agendaTasks));
    renderAgenda();
    if(typeof renderCalendar === 'function') {
        renderCalendar();
    }
}

function renderAgenda() {
    const listContainer = document.getElementById('agenda-list');
    const emptyState = document.getElementById('agenda-empty');
    if (!listContainer || !emptyState) return;

    listContainer.innerHTML = '';
    
    const allTasks = getAllAgendaTasks();

    if (allTasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        
        // Ordenar: primero no completadas, luego por fecha
        const sortedTasks = [...allTasks].sort((a, b) => {
            if (a.done === b.done) {
                return new Date(a.datetime) - new Date(b.datetime);
            }
            return a.done ? 1 : -1;
        });

        sortedTasks.forEach(task => {
            const dateObj = new Date(task.datetime);
            const timeStr = dateObj.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
            const dateStr = dateObj.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
            
            let iconClass = 'ph-calendar';
            if(task.type === 'llamada') iconClass = 'ph-phone-call';
            if(task.type === 'reunion') iconClass = 'ph-users';
            if(task.type === 'revision') iconClass = 'ph-brain';
            if(task.type === 'burocracia') iconClass = 'ph-folder';

            const item = document.createElement('div');
            item.className = `agenda-item ${task.done ? 'done' : ''}`;
            
            item.innerHTML = `
                <div class="agenda-checkbox" onclick="toggleAgendaTask('${task.id}')">
                    <i class="ph-bold ph-check"></i>
                </div>
                <div class="agenda-content">
                    <div class="agenda-title">${task.title}</div>
                    <div class="agenda-meta">
                        <span class="agenda-type-badge type-${task.type}"><i class="ph-bold ${iconClass}"></i> ${task.type}</span>
                        <span><i class="ph-bold ph-clock"></i> ${dateStr} - ${timeStr}</span>
                    </div>
                </div>
                ${task.type === 'institucional' ? '' : `
                <button class="agenda-delete" onclick="deleteAgendaTask('${task.id}')" title="Eliminar tarea">
                    <i class="ph-bold ph-trash" style="font-size: 1.2rem;"></i>
                </button>
                `}
            `;
            listContainer.appendChild(item);
        });
    }
}

function addAgendaTask(event) {
    event.preventDefault();
    const title = document.getElementById('agenda-title').value;
    const type = document.getElementById('agenda-type').value;
    const datetime = document.getElementById('agenda-datetime').value;

    if (!title || !datetime) return;

    const newTask = {
        id: 'task_' + Date.now(),
        title: title,
        type: type,
        datetime: datetime,
        done: false
    };

    agendaTasks.push(newTask);
    saveAgenda();
    
    // Reset form
    event.target.reset();
    showToast("Tarea Añadida", "La tarea se ha guardado correctamente en tu agenda local.", "", "#", "ph-calendar-check", "#10b981");
}

function toggleAgendaTask(id) {
    const task = agendaTasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveAgenda();
    }
}

function deleteAgendaTask(id) {
    agendaTasks = agendaTasks.filter(t => t.id !== id);
    saveAgenda();
}

function exportAgendaToEmail() {
    const allTasks = getAllAgendaTasks();
    if (allTasks.length === 0) {
        alert("No hay tareas en la agenda para exportar.");
        return;
    }

    const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    let body = `Resumen de Agenda Diaria - OrientIA\nFecha: ${today}\n\n`;
    
    const pending = allTasks.filter(t => !t.done);
    const completed = allTasks.filter(t => t.done);

    body += `--- TAREAS PENDIENTES (${pending.length}) ---\n`;
    pending.forEach(t => {
        const d = new Date(t.datetime);
        body += `- [${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}] ${t.title} (${t.type.toUpperCase()})\n`;
    });

    if (completed.length > 0) {
        body += `\n--- TAREAS COMPLETADAS (${completed.length}) ---\n`;
        completed.forEach(t => {
            const d = new Date(t.datetime);
            body += `- [X] ${t.title}\n`;
        });
    }

    body += `\n\nGenerado automáticamente y de forma segura desde OrientIA (Local-First).`;

    const subject = encodeURIComponent(`Mi Agenda Diaria OrientIA - ${today}`);
    const encodedBody = encodeURIComponent(body);
    
    // Abre el cliente de correo predeterminado (Outlook, Mail de Apple, Gmail...)
    window.location.href = `mailto:?subject=${subject}&body=${encodedBody}`;
    
    showToast("Exportación Iniciada", "Se está abriendo tu gestor de correo con la agenda preparada.", "", "#", "ph-envelope-simple-open", "#3b82f6");
}

// Inicializar agenda al cargar
document.addEventListener('DOMContentLoaded', () => {
    renderAgenda();
    renderCalendar();
});

// CALENDARIO MENSUAL (Fase 16)
let currentCalendarDate = new Date();

function switchAgendaView(view) {
    const listView = document.getElementById('agenda-list-view');
    const calView = document.getElementById('agenda-cal-view');
    const btnList = document.getElementById('btn-view-list');
    const btnCal = document.getElementById('btn-view-cal');

    if (view === 'list') {
        listView.style.display = 'block';
        calView.style.display = 'none';
        
        btnList.style.background = 'rgba(16, 185, 129, 0.2)';
        btnList.style.color = '#34d399';
        btnList.style.borderColor = '#10b981';
        
        btnCal.style.background = 'transparent';
        btnCal.style.color = '#94a3b8';
        btnCal.style.borderColor = 'transparent';
    } else {
        listView.style.display = 'none';
        calView.style.display = 'block';
        
        btnCal.style.background = 'rgba(59, 130, 246, 0.2)';
        btnCal.style.color = '#60a5fa';
        btnCal.style.borderColor = '#3b82f6';
        
        btnList.style.background = 'transparent';
        btnList.style.color = '#94a3b8';
        btnList.style.borderColor = 'transparent';
        
        renderCalendar();
    }
}

function changeMonth(dir) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + dir);
    renderCalendar();
}

function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const monthYearText = document.getElementById('calendar-month-year');
    if (!grid || !monthYearText) return;

    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // Nombres de los meses
    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    monthYearText.innerText = `${monthNames[month]} ${year}`;

    grid.innerHTML = '';

    // Día de la semana del día 1 (0 es domingo en JS, lo pasamos a formato europeo: Lunes=1, Dom=7)
    let startDayOfWeek = firstDay.getDay();
    if (startDayOfWeek === 0) startDayOfWeek = 7;

    // Celdas vacías iniciales
    for (let i = 1; i < startDayOfWeek; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar-day empty';
        grid.appendChild(emptyCell);
    }

    // Días del mes
    const today = new Date();
    
    for (let day = 1; day <= lastDay.getDate(); day++) {
        const cell = document.createElement('div');
        cell.className = 'calendar-day';
        
        // Es hoy?
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            cell.classList.add('today');
        }

        let dotsHtml = '';
        // Buscar tareas para este día
        const allTasks = getAllAgendaTasks();
        const tasksForDay = allTasks.filter(t => {
            const d = new Date(t.datetime);
            return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year;
        });

        tasksForDay.forEach(t => {
            let color = '#cbd5e1'; // Por defecto
            if (t.type === 'llamada') color = '#3b82f6';
            if (t.type === 'reunion') color = '#10b981';
            if (t.type === 'revision') color = '#8b5cf6';
            if (t.type === 'burocracia') color = '#f59e0b';
            if (t.type === 'institucional') color = '#ef4444'; // ROJO para fechas importantes
            
            // Si está completada, la mostramos en gris y tachada
            const bgColor = t.done ? 'rgba(255, 255, 255, 0.1)' : color;
            const textColor = t.done ? '#64748b' : 'white';
            const textDeco = t.done ? 'line-through' : 'none';
            
            dotsHtml += `<div class="cal-task-pill" style="background-color: ${bgColor}; color: ${textColor}; text-decoration: ${textDeco};" title="${t.title}">${t.title}</div>`;
        });

        cell.innerHTML = `
            <div class="calendar-day-number">${day}</div>
            <div class="calendar-dots">${dotsHtml}</div>
        `;
        
        grid.appendChild(cell);
    }
}

// LÓGICA DE GESTIÓN DE FAMILIAS (Fase 17)
const famScripts = {
    rendimiento: `
        <h4 style="color: white; margin-bottom: 1rem;"><i class="ph-bold ph-trend-down" style="color: #ef4444;"></i> Guion: Bajo Rendimiento Académico</h4>
        <ul style="list-style-position: inside; display: flex; flex-direction: column; gap: 0.8rem; line-height: 1.5; color: #cbd5e1;">
            <li><strong>Hábitos en casa:</strong> ¿Cuántas horas dedica al estudio diario? ¿Dónde estudia? ¿Hay distracciones?</li>
            <li><strong>Descanso:</strong> ¿Cuántas horas duerme? ¿Usa pantallas antes de dormir?</li>
            <li><strong>Motivación:</strong> ¿Cómo ven su actitud hacia el instituto? ¿Habla de alguna asignatura o profesor en particular?</li>
            <li><strong>Historial:</strong> ¿Hubo algún cambio reciente en la dinámica familiar que pueda estar afectándole?</li>
        </ul>
    `,
    tdah: `
        <h4 style="color: white; margin-bottom: 1rem;"><i class="ph-bold ph-brain" style="color: #a78bfa;"></i> Guion: Sospecha Clínica (TDAH / TEA)</h4>
        <ul style="list-style-position: inside; display: flex; flex-direction: column; gap: 0.8rem; line-height: 1.5; color: #cbd5e1;">
            <li><strong>Hitos del desarrollo:</strong> ¿A qué edad empezó a hablar/caminar? ¿Notaron algún retraso motor o del lenguaje?</li>
            <li><strong>Atención:</strong> ¿Le cuesta terminar tareas largas? ¿Pierde sus cosas a menudo?</li>
            <li><strong>Impulsividad:</strong> ¿Interrumpe conversaciones? ¿Le cuesta esperar su turno?</li>
            <li><strong>Socialización:</strong> ¿Tiene amigos íntimos? ¿Entiende las bromas y dobles sentidos?</li>
            <li><strong>Antecedentes:</strong> ¿Hay algún familiar diagnosticado previamente?</li>
        </ul>
    `,
    conducta: `
        <h4 style="color: white; margin-bottom: 1rem;"><i class="ph-bold ph-warning" style="color: #f59e0b;"></i> Guion: Problemas de Conducta</h4>
        <ul style="list-style-position: inside; display: flex; flex-direction: column; gap: 0.8rem; line-height: 1.5; color: #cbd5e1;">
            <li><strong>Normas y Límites:</strong> ¿Cómo reacciona en casa ante un "no" o una frustración?</li>
            <li><strong>Castigos/Premios:</strong> ¿Qué consecuencias aplican cuando se porta mal? ¿Son efectivas?</li>
            <li><strong>Referentes:</strong> ¿Con quién pasa más tiempo fuera del horario escolar?</li>
            <li><strong>Episodio Reciente:</strong> Preguntar su versión sobre el último parte de incidencias.</li>
        </ul>
    `,
    absentismo: `
        <h4 style="color: white; margin-bottom: 1rem;"><i class="ph-bold ph-clock-user" style="color: #3b82f6;"></i> Guion: Absentismo Escolar</h4>
        <ul style="list-style-position: inside; display: flex; flex-direction: column; gap: 0.8rem; line-height: 1.5; color: #cbd5e1;">
            <li><strong>Rutinas de mañana:</strong> ¿A qué hora se levanta? ¿Desayuna en casa? ¿Quién le despierta?</li>
            <li><strong>Justificaciones:</strong> Explorar por qué las faltas no están justificadas médicamente.</li>
            <li><strong>Relaciones:</strong> ¿Sufre algún tipo de rechazo o acoso por parte de compañeros?</li>
            <li><strong>Consecuencias Legales:</strong> Informar sobre el Protocolo de Absentismo de la Consellería y derivación a Servicios Sociales.</li>
        </ul>
    `
};

function updateFamiliasScript() {
    const reason = document.getElementById('fam-reason').value;
    const container = document.getElementById('fam-script-container');
    
    if (reason === 'none') {
        container.innerHTML = `
            <i class="ph-thin ph-magic-wand" style="font-size: 2rem; margin-bottom: 1rem; display: block; opacity: 0.5;"></i>
            Selecciona un motivo en el panel izquierdo para que la IA genere el protocolo de preguntas clave...
        `;
        container.style.border = '1px solid rgba(255,255,255,0.1)';
        container.style.background = 'rgba(0,0,0,0.3)';
    } else {
        container.innerHTML = famScripts[reason];
        // Resaltar visualmente que la IA actuó
        container.style.border = '1px solid #f472b6';
        container.style.background = 'rgba(219, 39, 119, 0.1)';
        showToast("Guion Generado", "El asistente ha cargado el protocolo de preguntas adecuado.", "", "#", "ph-check-circle", "#f472b6");
    }
}

function generateFamiliasPDF() {
    const studentSelect = document.getElementById('fam-student');
    const student = studentSelect.options[studentSelect.selectedIndex].text;
    const reasonSelect = document.getElementById('fam-reason');
    const reason = reasonSelect.options[reasonSelect.selectedIndex].text;
    const notes = document.getElementById('fam-notes').value;

    if(reasonSelect.value === 'none' || notes.trim() === '') {
        alert("Por favor, selecciona un motivo de reunión y escribe alguna conclusión o acuerdo.");
        return;
    }

    const btn = event.currentTarget;
    const originalText = btn.innerHTML;
    
    btn.innerHTML = `<i class="ph-bold ph-spinner ph-spin"></i> Generando Acta...`;
    
    setTimeout(() => {
        // Rellenar Modal
        const today = new Date().toLocaleDateString('es-ES');
        document.getElementById('acta-fecha').innerText = today;
        document.getElementById('acta-student-id').innerText = student;
        document.getElementById('acta-motivo').innerText = reason;
        document.getElementById('acta-contenido').innerText = notes;

        // Mostrar Modal
        document.getElementById('acta-modal').style.display = 'flex';
        
        showToast("Acta Generada", "Ya puedes imprimirla o guardarla como PDF.", "", "#", "ph-file-pdf", "#db2777");
        btn.innerHTML = originalText;
    }, 800);
}

const legalTemplates = {
    evaluacion: {
        title: "Consentimiento Informado para Evaluación Psicopedagógica",
        motivo: "Autorización de inicio de evaluación por parte del Departamento de Orientación.",
        content: `En cumplimiento de la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD) y la normativa vigente de la Consellería de Cultura, Educación, FP e Universidades de la Xunta de Galicia.

D./Dña. ________________________________________________________, con DNI ______________________, en calidad de padre/madre/tutor legal del alumno/a indicado en este documento.

EXPONE:
Que ha sido informado/a por el Departamento de Orientación del centro educativo sobre la conveniencia de realizar una Evaluación Psicopedagógica a su hijo/a, con el fin de determinar sus necesidades educativas y proponer las medidas de atención a la diversidad pertinentes.

AUTORIZA:
Al Departamento de Orientación a realizar las pruebas estandarizadas (psicométricas, proyectivas o pedagógicas) y entrevistas necesarias, así como a recabar información del equipo docente. Consiente el tratamiento de estos datos con fines exclusivamente educativos.

En _______________________, a ____ de ________________ de 202__`
    },
    salud_mental: {
        title: "Autorización de Coordinación Externa (USMIJ / Sergas)",
        motivo: "Derivación y trasvase de información con Unidades de Salud Mental u otros especialistas clínicos.",
        content: `En cumplimiento de la Ley Orgánica 3/2018 (LOPDGDD) relativa al tratamiento de datos de salud (categoría especial).

D./Dña. ________________________________________________________, con DNI ______________________, en calidad de padre/madre/tutor legal del alumno/a.

AUTORIZA EXPRESAMENTE:
Al Departamento de Orientación del centro educativo a intercambiar información de carácter psicopedagógico, académico y conductual con los profesionales de:
[ ] USMIJ (Unidad de Salud Mental Infanto-Juvenil)
[ ] Neuropediatría (Sergas)
[ ] Gabinete Privado: ___________________________________

El objetivo de esta coordinación es consensuar pautas de intervención conjuntas para mejorar el desarrollo integral del alumno/a. Esta autorización tiene validez durante el presente curso escolar, pudiendo ser revocada por escrito en cualquier momento.

En _______________________, a ____ de ________________ de 202__`
    },
    aci: {
        title: "Conformidad Familiar - Adaptación Curricular Individualizada (ACI)",
        motivo: "Conocimiento y conformidad con las medidas extraordinarias de atención a la diversidad aplicadas.",
        content: `Según lo dispuesto en el Decreto 229/2011, de 7 de diciembre, por el que se regula la atención a la diversidad del alumnado de los centros docentes de la Comunidad Autónoma de Galicia.

D./Dña. ________________________________________________________, con DNI ______________________, en calidad de padre/madre/tutor legal.

DECLARA:
Haber mantenido entrevista con el/la Orientador/a y el/la Tutor/a del grupo, donde se le ha informado detalladamente del Informe Psicopedagógico y de la propuesta de aplicar una Adaptación Curricular Individualizada Significativa (ACIS) a su hijo/a en las materias especificadas en el documento DIAC adjunto.

ACUERDA:
Mostrar su CONFORMIDAD con la adopción de dichas medidas extraordinarias, entendiendo que implican la modificación de los criterios de evaluación y promoción de su nivel de referencia, y comprometiéndose a colaborar desde el ámbito familiar en la consecución de los objetivos propuestos.

En _______________________, a ____ de ________________ de 202__`
    },
    pdc: {
        title: "Conformidad Familiar - Programa de Diversificación / FP Básica",
        motivo: "Derivación a vías formativas alternativas según LOMLOE y normativa autonómica.",
        content: `D./Dña. ________________________________________________________, con DNI ______________________, en calidad de padre/madre/tutor legal.

DECLARA:
Que tras recibir el Consejo Orientador emitido por el equipo docente, y previa entrevista con el Departamento de Orientación, ha sido debidamente informado/a de las características, requisitos y salidas académicas y profesionales de:

[ ] Programa de Diversificación Curricular (PDC)
[ ] Ciclo Formativo de Grado Básico (FP Básica)

ACUERDA:
Estar CONFORME con la propuesta de incorporación de su hijo/a a dicho programa para el próximo curso académico, entendiendo que es la medida más adecuada para favorecer la obtención del Título de Graduado en ESO o la acreditación equivalente, y autorizando el inicio de los trámites de preinscripción.

En _______________________, a ____ de ________________ de 202__`
    },
    dictamen: {
        title: "Propuesta de Dictamen de Escolarización",
        motivo: "Trámite preceptivo para la determinación de la modalidad de escolarización del alumnado con NEE.",
        content: `Conforme a la normativa vigente de la Consellería de Educación sobre la evaluación y escolarización del alumnado con Necesidades Educativas Especiales (NEE).

D./Dña. ________________________________________________________, con DNI ______________________, en calidad de padre/madre/tutor legal del alumno/a.

DECLARA:
Haber sido informado/a por el Departamento de Orientación sobre las conclusiones de la Evaluación Psicopedagógica y la subsiguiente Propuesta de Dictamen de Escolarización, en la que se propone como modalidad educativa más adecuada para su hijo/a:

[ ] Modalidad Ordinaria (con apoyos PT/AL)
[ ] Escolarización Combinada (Centro Ordinario / Centro E.E.)
[ ] Centro de Educación Especial

ACUERDA:
Haber sido escuchado/a en este trámite de audiencia previa, tal como exige la legislación, mostrando su CONFORMIDAD / DISCONFORMIDAD (táchese lo que no proceda) con dicha propuesta, la cual será remitida a la Inspección Educativa para su resolución definitiva.

En _______________________, a ____ de ________________ de 202__`
    }
};

function generateLegalDoc(type) {
    if(window.logSystemAction) window.logSystemAction(`Generado documento legal tipo: ${type} (Consentimiento/Información Familias).`);
    const studentSelect = document.getElementById('fam-student');
    const student = studentSelect.options[studentSelect.selectedIndex].text;
    
    const template = legalTemplates[type];
    if(!template) return;

    // Rellenar Modal del Acta con la plantilla legal
    const today = new Date().toLocaleDateString('es-ES');
    document.getElementById('acta-fecha').innerText = today;
    document.getElementById('acta-student-id').innerText = student;
    document.getElementById('acta-motivo').innerText = template.motivo;
    document.getElementById('acta-contenido').innerText = template.content;

    // Mostrar Modal
    document.getElementById('acta-modal').style.display = 'flex';
    
    showToast("Documento Generado", "Plantilla legal cargada con éxito.", "", "#", "ph-check-circle", "#3b82f6");
}

// FUNCIONES PARA LA BITÁCORA / DIARIO DIARIO
let bitacoraEntries = JSON.parse(localStorage.getItem('orientia_bitacora')) || [];

window.logSystemAction = function(text) {
    const now = new Date();
    const dateStr = now.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    const newEntry = {
        id: Date.now().toString() + Math.random(),
        text: "🤖 " + text,
        date: dateStr,
        time: timeStr,
        timestamp: now.getTime()
    };

    bitacoraEntries.unshift(newEntry);
    localStorage.setItem('orientia_bitacora', JSON.stringify(bitacoraEntries));
    if (window.renderBitacora) window.renderBitacora();
};

window.addBitacoraEntry = function() {
    const input = document.getElementById('bitacora-input');
    const text = input.value.trim();
    
    if (!text) {
        showToast("Error", "La entrada del diario no puede estar vacía.");
        return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    const newEntry = {
        id: Date.now().toString(),
        text: text,
        date: dateStr,
        time: timeStr,
        timestamp: now.getTime()
    };

    bitacoraEntries.unshift(newEntry);
    localStorage.setItem('orientia_bitacora', JSON.stringify(bitacoraEntries));
    
    input.value = '';
    renderBitacora();
    showToast("Guardado", "Actuación registrada en el diario.");
};

window.deleteBitacoraEntry = function(id) {
    if(confirm("¿Seguro que deseas eliminar este registro?")) {
        bitacoraEntries = bitacoraEntries.filter(e => e.id !== id);
        localStorage.setItem('orientia_bitacora', JSON.stringify(bitacoraEntries));
        renderBitacora();
    }
};

window.renderBitacora = function() {
    const list = document.getElementById('bitacora-list');
    if (!list) return;

    if (bitacoraEntries.length === 0) {
        list.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No hay actuaciones registradas todavía. ¡Escribe la primera!</p>';
        return;
    }

    // Agrupar por fechas
    const grouped = {};
    bitacoraEntries.forEach(e => {
        if (!grouped[e.date]) grouped[e.date] = [];
        grouped[e.date].push(e);
    });

    let html = '';
    for (const [date, entries] of Object.entries(grouped)) {
        html += `
            <div style="margin-bottom: 1.5rem;">
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem; text-transform: capitalize; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 0.2rem;">${date}</div>
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        `;
        
        entries.forEach(entry => {
            html += `
                    <div style="background: rgba(15, 23, 42, 0.6); padding: 1rem; border-radius: 0.5rem; display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; border-left: 3px solid var(--accent-primary);">
                        <div>
                            <span style="font-size: 0.75rem; color: var(--accent-secondary); font-weight: bold; margin-bottom: 0.3rem; display: block;">${entry.time}</span>
                            <div style="color: #cbd5e1; font-size: 0.9rem; white-space: pre-wrap; line-height: 1.5;">${entry.text}</div>
                        </div>
                        <button onclick="deleteBitacoraEntry('${entry.id}')" style="background: transparent; border: none; color: #ef4444; cursor: pointer; padding: 0.2rem;" title="Eliminar"><i class="ph-bold ph-trash"></i></button>
                    </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
    }

    list.innerHTML = html;
};

// Renderizar al arrancar
document.addEventListener('DOMContentLoaded', () => {
    window.renderBitacora();
    window.renderRepo();
});

// FUNCIONES PARA EL REPOSITORIO DOCUMENTAL
let repoFiles = JSON.parse(localStorage.getItem('orientia_repo')) || [
    { id: '1', name: 'Protocolo_Acoso_Xunta.pdf', date: '01/09/2026', size: '1.2 MB' },
    { id: '2', name: 'Plantilla_DIAC_V2.docx', date: '05/09/2026', size: '45 KB' }
];

window.handleFileUpload = function(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Calculamos tamaño
    let sizeStr = '';
    if (file.size < 1024 * 1024) {
        sizeStr = (file.size / 1024).toFixed(1) + ' KB';
    } else {
        sizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('es-ES');

    const newFile = {
        id: Date.now().toString(),
        name: file.name,
        date: dateStr,
        size: sizeStr
    };

    repoFiles.unshift(newFile);
    localStorage.setItem('orientia_repo', JSON.stringify(repoFiles));
    
    // Auto-registrar en bitácora
    if(window.logSystemAction) {
        window.logSystemAction(`Subido nuevo documento al repositorio: ${file.name}`);
    }

    renderRepo();
    showToast("Documento Subido", `El archivo ${file.name} ha sido registrado localmente.`, "", "#", "ph-check-circle", "#10b981");
    
    // Resetear input
    event.target.value = '';
};

window.deleteRepoFile = function(id) {
    if(confirm("¿Seguro que deseas eliminar el registro de este documento? (No se borrará de tu pendrive, solo de esta lista)")) {
        repoFiles = repoFiles.filter(f => f.id !== id);
        localStorage.setItem('orientia_repo', JSON.stringify(repoFiles));
        renderRepo();
    }
};

window.renderRepo = function() {
    const list = document.getElementById('repo-list');
    if (!list) return;

    if (repoFiles.length === 0) {
        list.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 2rem;">No hay documentos registrados. Sube el primero.</p>';
        return;
    }

    let html = '';
    repoFiles.forEach(file => {
        let icon = 'ph-file-text';
        if(file.name.endsWith('.pdf')) icon = 'ph-file-pdf';
        if(file.name.endsWith('.docx') || file.name.endsWith('.doc')) icon = 'ph-file-doc';
        if(file.name.endsWith('.xlsx')) icon = 'ph-file-xls';

        html += `
            <div style="background: rgba(15, 23, 42, 0.4); padding: 0.6rem 0.8rem; border-radius: 0.3rem; display: flex; justify-content: space-between; align-items: center; border-left: 2px solid #3b82f6; margin-bottom: 0.5rem;">
                <div style="display: flex; align-items: center; gap: 0.6rem;">
                    <i class="ph-fill ${icon}" style="font-size: 1.2rem; color: #94a3b8;"></i>
                    <div>
                        <div style="color: #e2e8f0; font-weight: 500; font-size: 0.85rem;">${file.name}</div>
                        <div style="color: var(--text-muted); font-size: 0.7rem;">${file.date} • ${file.size}</div>
                    </div>
                </div>
                <div style="display: flex; gap: 0.3rem;">
                    <button style="background: transparent; border: none; color: #3b82f6; cursor: pointer; padding: 0.2rem;" title="Descargar"><i class="ph-bold ph-download-simple"></i></button>
                    <button onclick="deleteRepoFile('${file.id}')" style="background: transparent; border: none; color: #ef4444; cursor: pointer; padding: 0.2rem;" title="Eliminar registro"><i class="ph-bold ph-trash"></i></button>
                </div>
            </div>
        `;
    });

    list.innerHTML = html;
};
