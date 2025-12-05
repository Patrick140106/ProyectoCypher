
import cipher from './cipher.js';

// 2. SELECCIONAR ELEMENTOS DEL DOM (HTML)
// Buscamos los botones y cajas de texto por su ID para poder controlarlos
const btnCipher = document.getElementById('cipher-btn');
const btnDecipher = document.getElementById('decipher-btn');
const inputOffset = document.getElementById('offset');
const inputMessage = document.getElementById('message');
const outputResult = document.getElementById('result');

// 3. DEFINIR LOS EVENTOS 

// --- Evento para el botón BLOQUEAR (Cifrar) ---
btnCipher.addEventListener('click', function() {
    // a. Capturamos los valores actuales
    let texto = inputMessage.value;
    let desplazamiento = inputOffset.value;

    // b. Validamos que el usuario haya puesto datos
    if (texto === "" || desplazamiento === "") {
        alert("⚠️ ACCESO DENEGADO: Por favor ingrese una Clave de Seguridad y Datos Confidenciales.");
        return; // Detenemos la ejecución
    }

    // c. Convertimos a mayúsculas para cumplir el requisito estricto del sistema
    texto = texto.toUpperCase();

    // d. Llamamos a la lógica (cipher.encode)
    // El PDF pide offset y string
    const resultadoCifrado = cipher.encode(desplazamiento, texto);

    // e. Mostramos el resultado en la pantalla de la bóveda
    outputResult.value = resultadoCifrado;
});

// --- Evento para el botón DESBLOQUEAR (Descifrar) ---
btnDecipher.addEventListener('click', function() {
    let texto = inputMessage.value;
    let desplazamiento = inputOffset.value;

    if (texto === "" || desplazamiento === "") {
        alert("⚠️ ACCESO DENEGADO: Faltan credenciales para desbloquear.");
        return;
    }

    texto = texto.toUpperCase();

    // Llamamos a la lógica inversa (cipher.decode) [cite: 41]
    const resultadoDescifrado = cipher.decode(desplazamiento, texto);

    outputResult.value = resultadoDescifrado;
});

// 4. EXTRA: Evento para convertir a mayúsculas mientras escribes (UX Bancaria)
inputMessage.addEventListener('keyup', function() {
    inputMessage.value = inputMessage.value.toUpperCase();
});

console.log("Sistema SecureVault: INICIADO.");

// --- LÓGICA DEL MINI JUEGO ---

const btnOpenSafe = document.getElementById('btn-open-safe');
const inputGameCode = document.getElementById('game-code');
const safeDoor = document.getElementById('safe-door');
const gameFeedback = document.getElementById('game-feedback');
// Elementos visuales del panel táctil
const touchPanel = document.querySelector('.safe-touch-panel');
const statusText = document.querySelector('.status-text');
const lockIcon = document.querySelector('.lock-icon');

// CÁLCULO DE LA CONTRASEÑA:
// Frase: "nUnCa podRas aBrirME" -> Mayúsculas: UCRBME
// Offset: Triángulo -> 3
// Decode(UCRBME, 3) = "RZOYJB"
const PASSWORD_CORRECTO = "RZOYJB";

btnOpenSafe.addEventListener('click', function() {
    const intento = inputGameCode.value.toUpperCase().trim();

    if (intento === PASSWORD_CORRECTO) {
        // --- ÉXITO ---
        gameFeedback.style.color = "#00ff00";
        gameFeedback.innerText = "¡HUELLA CONFIRMADA! Abriendo...";
        
        // Efectos visuales en la caja
        safeDoor.classList.add('open');
        touchPanel.classList.add('unlocked');
        statusText.innerText = "OPEN";
        lockIcon.innerText = "🔓";
        
    } else {
        // --- ERROR ---
        gameFeedback.style.color = "#dc2626";
        gameFeedback.innerText = "ERROR: CÓDIGO INCORRECTO";
        
        // Temblor
        safeDoor.classList.add('shake');
        setTimeout(() => {
            safeDoor.classList.remove('shake');
        }, 500);
    }
});