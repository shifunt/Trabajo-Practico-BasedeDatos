// Variable global para controlar el parpadeo del reloj militar
let intervaloReloj;

// =========================================================================
// --- BASE DE DATOS DE CONTENIDO (Centralizada y Dinámica) ---
// =========================================================================
const secciones = {
    portada: `
<div class="seccion-noticias">
    <h2 style="color: #ff0000; text-shadow: 0 0 10px #ff0000; margin-bottom: 5px;">📰 PARANORMAL PRESS: ARCHIVOS DE ACTUALIDAD</h2>
    <p style="color: #666; margin-bottom: 25px;">Despachos de prensa, crónicas locales y reportes oficiales interceptados.</p>

    <div class="tarjeta-misterio" style="border-left: 4px solid var(--rojo-sangre);">
        <span style="color: #666; font-size: 0.8rem; display: block; margin-bottom: 5px;">📅 CRÓNICA POLICIAL - LOCAL | MAYO 2026</span>
        <h3 style="margin: 5px 0 10px 0; color: var(--blanco-hueso);">🚨 EXTRAÑOS FENÓMENOS LUMÍNICOS EN LA ZONA RURAL</h3>
        <p style="font-size: 0.95rem; color: #aaa; line-height: 1.5;">Pobladores rurales reportaron un apagón generalizado acompañado por el sobrevuelo silencioso de un objeto destellante. Autoridades locales atribuyeron el hecho a un fallo en el tendido de alta tensión, pero los vecinos afirman haber visto marcas circulares sobre la vegetación de la zona.</p>
    </div>

    <div class="tarjeta-misterio" style="border-left: 4px solid var(--rojo-neon);">
        <span style="color: #666; font-size: 0.8rem; display: block; margin-bottom: 5px;">🛸 BOLETÍN UFOLÓGICO INTERNACIONAL</span>
        <h3 style="margin: 5px 0 10px 0; color: var(--blanco-hueso);">📡 RADARES MILITARES DETECTAN ANOMALÍAS EN EL ESPACIO AÉREO</h3>
        <p style="font-size: 0.95rem; color: #aaa; line-height: 1.5;">Un informe filtrado revela que sistemas de navegación aérea interceptaron ecos no identificados desplazándose a velocidades hipersónicas imposibles para la tecnología aeronáutica actual. No se emitieron comunicados oficiales al respecto.</p>
    </div>

    <div class="tarjeta-misterio" style="border-left: 4px solid var(--rojo-sangre);">
        <span style="color: #666; font-size: 0.8rem; display: block; margin-bottom: 5px;">📜 ARCHIVOS CLASIFICADOS - EXPEDIENTES</span>
        <h3 style="margin: 5px 0 10px 0; color: var(--blanco-hueso);">🏚️ ALERTA POR ACTIVIDAD EN EDIFICIOS ABANDONADOS</h3>
        <p style="font-size: 0.95rem; color: #aaa; line-height: 1.5;">Exploradores urbanos compartieron registros fílmicos donde se aprecian anomalías térmicas y variaciones electromagnéticas severas dentro del antiguo complejo hospitalario de la periferia. Expertos recomiendan no ingresar a la estructura durante la noche.</p>
    </div>
</div>
`,
    
    mitos: `
        <div class="tarjeta-misterio">
            <h2>📜 LA LEYENDA DEL MIKILO: EL DUEÑO DE LA SIESTA</h2>
            <p><strong>Clasificación:</strong> Criptología Regional | <strong>Estado:</strong> Bajo Monitoreo</p>
            <p>Un ser de baja estatura que acecha a quienes caminan en las horas más calurosas del día. Los relatos de los lugareños coinciden en ruidos extraños en los techos.</p>
        </div>
        <div class="tarjeta-misterio">
            <h2>📁 ARCHIVO: LA LUZ MALA EN LOS CERROS</h2>
            <p>Fenómeno luminoso recurrente reportado por baqueanos en las zonas montañosas. Los testigos aseguran que persigue a los viajeros.</p>
        </div>
    `,

    ufologia: `
        <div class="tarjeta-misterio">
            <h2>🛸 OBJETO NO IDENTIFICADO SOBRE EL DIQUE SNELLI</h2>
            <p><strong>Categoría:</strong> Encuentro Cercano Tipo I | <strong>Registro:</strong> #OVNI-2026</p>
            <p>Varios testigos presenciales lograron fotografiar un objeto discoidal flotando estáticamente en completo silencio antes de acelerar a una velocidad imposible hacia el oeste.</p>
        </div>
        <div class="tarjeta-misterio">
            <h2>👽 EL ENIGMA DEL CERRO: INTERFERENCIA DE RADAR</h2>
            <p>Sistemas de aeronavegación civil reportaron ecos de radar fantasmas que aparecían y desaparecían en un patrón geométrico sobre las zonas serranas altas.</p>
        </div>
    `,
    
    videos: `
        <div class="tarjeta-misterio" onclick="abrirVideo('https://www.youtube.com/embed/9_ueZNObIZ0?si=epXl3c7HFrC5qAhw')">
            <div class="video-thumbnail" style="background-image: url('https://img.youtube.com/vi/9_ueZNObIZ0/hqdefault.jpg');">
                <span class="play-btn">▶</span>
            </div>
            <h2>📹 LILITH VINO POR MI | RELATO DE TERROR</h2>
            <p>En esta ocasión traemos un relato de terror en donde involucra a LILITH, quien supuestamente fue la primera mujer de Adán.</p>
        </div>

        <div class="tarjeta-misterio" onclick="abrirVideo('https://www.youtube.com/embed/bjTjCHu0kBY?si=V9uU3VAEiRziZRJM')">
            <div class="video-thumbnail" style="background-image: url('https://img.youtube.com/vi/bjTjCHu0kBY/hqdefault.jpg');">
                <span class="play-btn">▶</span>
            </div>
            <h2>📹 INVESTIGACION PARANORMAL EN CERRO EL MORRO</h2>
            <p>En este caso nos salió mal la exploración, por el ataque de una supuesta bruja por las voces que salen en el video. Gracias a lo sucedido NO nos dejo terminar el video.</p>
        </div>

    `,
    
    audios: `
        <div class="tarjeta-misterio">
            <h2>🎧 PSICOFONÍA CAPTADA EN EL CEMENTERIO</h2>
            <p><strong>Frecuencia:</strong> 14.2 Hz | <strong>Duración:</strong> 0:45</p>
            <audio controls style="width: 100%; margin-top: 10px; filter: invert(1);">
                <source src="audio1.mp3" type="audio/mpeg">
            </audio>
        </div>
    `,
    
    testimonios: `
        <div style="text-align: center; margin-bottom: 25px;">
            <button onclick="abrirFormulario()" 
                    style="background: #8b0000; border: 1px solid #ff0000; color: #e0e0e0; padding: 15px 30px; cursor: pointer; font-family: 'Courier New', monospace; font-weight: bold; width: 100%; font-size: 1.1rem; transition: 0.3s;"
                    onmouseover="this.style.background='#ff0000'; this.style.color='#000';"
                    onmouseout="this.style.background='#8b0000'; this.style.color='#e0e0e0';">
                [ + ] ENVIAR NUEVO REPORTE PARANORMAL
            </button>
        </div>
        <div id="lista-testimonios">
            <div style="color: gray; font-family: monospace; text-align: center; padding: 20px;">CONECTANDO AL NODO CENTRAL DE MONGO DB...</div>
        </div>
    `
};

// --- FUNCIÓN DE NAVEGACIÓN DINÁMICA ---
function cargarSeccion(seccion) {
    const contenedor = document.getElementById('contenido-dinamico');
    if (secciones[seccion]) {
        contenedor.innerHTML = secciones[seccion];
        
        // CORREGIDO: Si el usuario entra a testimonios, disparamos la lectura a MongoDB Atlas al instante
        if (seccion === 'testimonios') {
            cargarTestimoniosDeMongo();
        }
    } else {
        contenedor.innerHTML = `
            <div class="mensaje-bienvenida">
                <h2>Sección en mantenimiento...</h2>
                <p>El archivo temporal no se encuentra sincronizado con el nodo.</p>
            </div>
        `;
    }
}

// Cargar portada por defecto apenas abre la web
window.onload = function() {
    cargarSeccion('portada');
};

// --- LÓGICA DE LOS MODALES FLOTANTES ---
function abrirFormulario() {
    const modal = document.getElementById('modal-testimonio');
    if (modal) modal.style.display = 'flex';
}

function cerrarFormulario() {
    const modal = document.getElementById('modal-testimonio');
    if (modal) modal.style.display = 'none';
}

function abrirVideo(urlEmbed) {
    const modal = document.getElementById('modal-video');
    const contenedorFrame = document.getElementById('contenedor-frame');
    
    contenedorFrame.innerHTML = `<iframe src="${urlEmbed}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    modal.style.display = 'flex';
    iniciarRelojTerror(); 
}

function cerrarVideo() {
    document.getElementById('modal-video').style.display = 'none';
    document.getElementById('contenedor-frame').innerHTML = ''; 
    clearInterval(intervaloReloj); 
}

function cerrarExpediente() {
    document.getElementById('modal-expediente').style.display = 'none';
}

// --- RELOJ TIPO CÁMARA DE SEGURIDAD (REC) ---
function iniciarRelojTerror() {
    const reloj = document.getElementById('reloj-terror');
    
    intervaloReloj = setInterval(() => {
        const ahora = new Date();
        const horas = String(ahora.getHours()).padStart(2, '0');
        const minutos = String(ahora.getMinutes()).padStart(2, '0');
        const segundos = String(ahora.getSeconds()).padStart(2, '0');
        
        if (reloj) {
            reloj.textContent = `${horas}:${minutos}:${segundos}`;
        }
    }, 1000);
}

// --- ENVIAR REPORTE PARANORMAL ---
document.addEventListener('submit', async function(e) {
    if (e.target && e.target.id === 'form-testimonio') {
        e.preventDefault();
        
        const inputs = e.target.querySelectorAll('input, textarea');
        const nombre = inputs[0].value || "Anónimo";
        const lugar = inputs[1].value || "Desconocido";
        const relato = inputs[2].value || "Sin descripción.";
        
        try {
            await fetch('/api/guardar-testimonio', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, lugar, relato })
            });
        } catch (error) {
            console.error("Error al guardar en la nube:", error);
        }

        const lista = document.getElementById('lista-testimonios');
        if (lista) {
            // Remueve el cartel de carga si quedó colgado por ahí
            if (lista.innerText.includes("CONECTANDO")) lista.innerHTML = "";
            
            const nuevoTestimonio = document.createElement('div');
            nuevoTestimonio.className = 'tarjeta-misterio';
            nuevoTestimonio.style.borderColor = 'var(--rojo-neon)';
            nuevoTestimonio.innerHTML = `
                <h2>👤 TESTIMONIO DE: "${nombre.toUpperCase()}"</h2>
                <p><strong>Zona:</strong> ${lugar} | <strong>Estado:</strong> EN REVISIÓN</p>
                <p>"${relato}"</p>
            `;
            lista.insertBefore(nuevoTestimonio, lista.firstChild);
        }
        
        alert('REPORTE PARANORMAL ENTREGADO CON ÉXITO. PROCESANDO EVIDENCIA EN EL NODO...');
        e.target.reset();
        cerrarFormulario();
    }
});

// --- FUNCIÓN ASÍNCRONA CORREGIDA PARA LEER DE MONGO DB ---
async function cargarTestimoniosDeMongo() {
    const lista = document.getElementById('lista-testimonios');
    if (!lista) return;

    try {
        const respuesta = await fetch('/api/obtener-testimonios');
        const testimonios = await respuesta.json();

        // Limpiamos el mensaje temporal de "Conectando..." antes de dibujar
        lista.innerHTML = "";

        if (testimonios && testimonios.length > 0) {
            testimonios.forEach(t => {
                const tarjeta = document.createElement('div');
                tarjeta.className = 'tarjeta-misterio';
                tarjeta.style.borderColor = 'var(--rojo-neon)';
                
                // Mapeo exacto con los nombres de variables que tenés en Compass
                tarjeta.innerHTML = `
                    <h2>👤 TESTIMONIO DE: "${t.nombre.toUpperCase()}"</h2>
                    <p><strong>Zona:</strong> ${t.lugar || 'Desconocido'} | <strong>Estado:</strong> PUBLICADO</p>
                    <p>"${t.relato}"</p>
                `;
                lista.appendChild(tarjeta);
            });
        } else {
            lista.innerHTML = `<div style="color: gray; font-family: monospace; text-align: center; padding: 20px;">NO HAY REPORTES PREVIOS REGISTRADOS EN ESTE NODO.</div>`;
        }
    } catch (error) {
        console.error("Error al cargar el historial paranormal:", error);
        lista.innerHTML = `<div style="color: var(--rojo-sangre); font-family: monospace; text-align: center; padding: 20px;">ERROR: CONTROLADOR DE DATOS INALCANZABLE.</div>`;
    }
}