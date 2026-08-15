// Opciones secundarias que dependen del tipo de fotografía elegido
const opcionesIluminacion = {
    birds: [
        { value: "bright_sky", text: "Cielo abierto / Luz de sol brillante" },
        { value: "forest_shade", text: "Bosque / Sombra con poca luz" },
        { value: "flight_action", text: "En vuelo rápido (Requiere velocidad extrema)" }
    ],
    sports: [
        { value: "outdoor_day", text: "Al aire libre (Día soleado)" },
        { value: "outdoor_night_stadium", text: "Estadio / Cancha nocturna con luz artificial" },
        { value: "indoor_court", text: "Cancha bajo techo (Luz media/baja)" }
    ],
    portrait: [
        { value: "outdoor_soft", text: "Exteriores (Día nublado o sombra suave)" },
        { value: "golden_hour", text: "Atardecer / Hora dorada" },
        { value: "indoor_ambient", text: "Interiores (Luz de ventana)" }
    ],
    landscape: [
        { value: "sunny_day", text: "Día soleado / Gran nitidez" },
        { value: "blue_hour", text: "Hora azul / Amanecer o atardecer profundo" },
        { value: "night_stars", text: "Nocturna / Astrofotografía" }
    ],
    street: [
        { value: "day_urban", text: "Día urbano / Calles iluminadas" },
        { value: "night_neon", text: "Noche / Luces de ciudad y neones" }
    ]
};

function actualizarOpcionesIluminacion() {
    const scenario = document.getElementById('scenario').value;
    const lightingSelect = document.getElementById('lightingCondition');

    // Limpiar opciones anteriores
    lightingSelect.innerHTML = "";

    // Cargar las nuevas opciones según el escenario
    const choices = opcionesIluminacion[scenario] || [];
    choices.forEach(option => {
        const opt = document.createElement('option');
        opt.value = option.value;
        opt.text = option.text;
        lightingSelect.appendChild(opt);
    });
}

function calcularConfiguracion() {
    // Leer equipo
    const isoMin = parseInt(document.getElementById('isoMin').value) || 100;
    const isoMax = parseInt(document.getElementById('isoMax').value) || 6400;
    const fMin = parseFloat(document.getElementById('fMin').value) || 3.5;
    const fMax = parseFloat(document.getElementById('fMax').value) || 5.6;
    const mmMin = parseInt(document.getElementById('mmMin').value) || 16;
    const mmMax = parseInt(document.getElementById('mmMax').value) || 200;

    // Leer escena
    const scenario = document.getElementById('scenario').value;
    const lighting = document.getElementById('lightingCondition').value;

    // Actualizar etiquetas visuales de equipo
    document.getElementById('fSpecs').innerText = `Lente: f/${fMin.toFixed(1)} - f/${fMax.toFixed(1)}`;
    document.getElementById('mmSpecs').innerText = `Rango: ${mmMin}mm - ${mmMax}mm`;

    let aperture = `f/${fMin.toFixed(1)}`;
    let shutter = "1/500s";
    let iso = `ISO ${isoMin}`;
    let mode = "Prioridad Apertura (A)";
    let tip = "";

    // --- LÓGICA DE CÁLCULO INTELIGENTE ---

    if (scenario === 'birds') {
        mode = "Prioridad Velocidad (S)";
        shutter = "1/1600s";
        aperture = `f/${fMax.toFixed(1)}`;
        if (lighting === 'bright_sky') {
            iso = `ISO ${isoMin}`;
            tip = "Las aves exigen velocidades altísimas (1/1600s o más). Con sol brillante puedes mantener el ISO bajo y congelar las alas sin problema.";
        } else if (lighting === 'forest_shade') {
            iso = `ISO ${Math.min(3200, isoMax)}`;
            tip = "En bosques oscuros el ave se mueve rápido y hay poca luz. Usa ISO automático con límite alto y abre tu lente a f/" + fMin.toFixed(1) + ".";
        } else if (lighting === 'flight_action') {
            shutter = "1/2500s";
            iso = `ISO ${Math.min(6400, isoMax)}`;
            tip = "Para aves en vuelo despegando o cazando, sube la velocidad al máximo y usa enfoque continuo (AF-C) en ráfaga.";
        }
    }
    else if (scenario === 'sports') {
        mode = "Prioridad Velocidad (S)";
        shutter = "1/1250s";
        aperture = `f/${fMin.toFixed(1)}`;
        if (lighting === 'outdoor_day') {
            iso = `ISO ${isoMin}`;
            tip = "Deportes al aire libre: Con buena luz solar, una velocidad de 1/1250s congelará la pelota y los movimientos bruscos de los jugadores.";
        } else if (lighting === 'outdoor_night_stadium') {
            iso = `ISO ${Math.min(6400, isoMax)}`;
            tip = "Los estadios de noche engañan al ojo humano. Sube el ISO al límite seguro y mantén el lente en su apertura más abierta.";
        } else if (lighting === 'indoor_court') {
            shutter = "1/800s";
            iso = `ISO ${isoMax}`;
            tip = "Canchas bajo techo: La luz artificial suele provocar parpadeo. Baja un poco la velocidad a 1/800s si el gimnasio es muy oscuro.";
        }
    }
    else if (scenario === 'portrait') {
        mode = "Prioridad Apertura (A)";
        aperture = `f/${fMin.toFixed(1)}`;
        shutter = mmMax >= 100 ? "1/250s" : "1/125s";
        if (lighting === 'outdoor_soft') {
            iso = `ISO ${isoMin}`;
            tip = "Retrato con luz suave: Usa la distancia focal más larga y abre el diafragma al máximo (f/" + fMin.toFixed(1) + ") para difuminar el fondo.";
        } else if (lighting === 'golden_hour') {
            iso = `ISO ${isoMin}`;
            tip = "Hora dorada: Coloca al sujeto de espaldas al sol (contra luz) para un brillo hermoso en el cabello.";
        } else if (lighting === 'indoor_ambient') {
            iso = `ISO ${Math.min(1600, isoMax)}`;
            tip = "Interiores: Pon al sujeto cerca de una ventana grande para aprovechar la luz natural lateral.";
        }
    }
    else if (scenario === 'landscape') {
        mode = "Prioridad Apertura (A)";
        aperture = fMax >= 8.0 ? "f/8.0" : `f/${fMax.toFixed(1)}`;
        shutter = "1/125s";
        if (lighting === 'sunny_day') {
            iso = `ISO ${isoMin}`;
            tip = "Paisaje diurno: f/8 ofrece la mayor nitidez general. Usa el extremo más angular (" + mmMin + "mm).";
        } else if (lighting === 'blue_hour') {
            shutter = "2s";
            iso = `ISO ${isoMin}`;
            tip = "Hora azul: Trípode obligatorio. Baja la velocidad para capturar los tonos azules intensos antes de que oscurezca por completo.";
        } else if (lighting === 'night_stars') {
            shutter = "20s";
            iso = `ISO ${Math.min(3200, isoMax)}`;
            tip = "Astrofotografía: Trípode firme, enfoque manual al infinito (∞), apertura máxima y exposición de 15 a 25 segundos.";
        }
    }
    else if (scenario === 'street') {
        mode = "Prioridad Apertura (A)";
        aperture = "f/5.6";
        shutter = "1/400s";
        if (lighting === 'day_urban') {
            iso = `ISO ${isoMin}`;
            tip = "Callejeo diurno: Configura el ISO en Automático y usa una velocidad rápida (1/400s) para capturar personas caminando.";
        } else if (lighting === 'night_neon') {
            shutter = "1/80s";
            iso = `ISO ${Math.min(3200, isoMax)}`;
            tip = "Noche urbana: Cuidado con bajar de 1/60s si disparas a pulso. Apóyate en paredes o postes si la escena está muy oscura.";
        }
    }

    // Inyectar resultados al DOM
    document.getElementById('resAperture').innerText = aperture;
    document.getElementById('resShutter').innerText = shutter;
    document.getElementById('resIso').innerText = iso;
    document.getElementById('resMode').innerText = mode;
    document.getElementById('resTip').innerText = "💡 Consejo: " + tip;
}

// Inicializar al cargar la página
window.onload = function () {
    actualizarOpcionesIluminacion();
    calcularConfiguracion();
};