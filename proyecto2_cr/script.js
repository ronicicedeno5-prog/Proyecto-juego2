// version 1.0.0

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function getUserInput(question) {
    return new Promise((resolve) => {
        rl.question(question + " ", (answer) => {
            resolve(answer);
        });
    });
}
const CEDULA_PROGRAMADOR = "33003143"; // IMPORTANTE: Cambia este valor por tu cédula real.
let wins = 0;
let losses = 0;

// Array con 100 palabras en español, mayores de 6 caracteres y sin la letra 'ñ'.
// Las palabras no contienen tildes para evitar conflictos con la validación estricta de [A-Z].
const wordsDictionary = [
   "ABANDONADO", "ABANICAR", "ABASTECER", "ABATIMIENTO", "ABOMINABLE",
  "ABSORCION", "ABSTRACTO", "ABURRIDO", "ACADEMICO", "ACALORADO",
  "ACENTUAR", "ACEPTABLE", "ACERTADO", "ACLARACION", "ACOMODAR",
  "ACOMPAÑANTE", "ACORDEON", "ACREDITAR", "ACTIVIDAD", "ACTUALIDAD",
  "ACUARELA", "ACUMULAR", "ADAPTADOR", "ADELANTE", "ADHERENCIA",
  "ADIVINANZA", "ADJETIVO", "ADJUDICAR", "ADMIRABLE", "ADMISION",
  "ADVERTENCIA", "AEROPUERTO", "AFECTUOSO", "AFIRMACION", "AGRADABLE",
  "AGRESIVO", "AGRICULTOR", "ALCANTARILLA", "ALCOHOLICO", "ALFABETO",
  "ALFOMBRA", "ALIMENTACION", "ALMACENAJE", "ALMIRANTE", "ALQUILER",
  "ALREDEDOR", "ALTRAMUZ", "ALUCINANTE", "ALUMBRADO", "AMBIENTE",
  "AMBULANCIA", "AMISTOSO", "AMORTIGUAR", "AMPLIFICAR", "ANACONDA",
  "ANALISIS", "ANECDOTA", "ANFITEATRO", "ANGULOSO", "ANIMACION",
  "ANIVERSARIO", "ANTERIOR", "ANTIGUEDAD", "ANTIPATIA", "ANTORCHA",
  "APARECER", "APARIENCIA", "APELLIDO", "APETITOSO", "APLICACION",
  "APRENDIZAJE", "APROVECHAR", "ARBOLEDA", "ARQUITECTO", "ARTICULO",
  "ASCENSOR", "ASENTAMIENTO", "ASIGNATURA", "ASISTENCIA", "ASOCIACION",
  "ASPIRADORA", "ASTROLOGIA", "ASTRONAUTA", "ATARDECER", "ATERRIZAJE",
  "ATRACTIVO", "AUDITORIO", "AUTENTICO", "AUTOMOVIL", "AUTORIDAD",
  "AVANZADO", "AVENTURA", "AVERIGUAR", "AVESTRUZ", "AVISTAMIENTO",
  "BALONCESTO", "BARBACOA", "BARCOVELA", "BARRANCO", "BELLISIMO"
];


async function pauseExecution() {
    let input = await getUserInput("\nPresiona Enter para continuar...");
    if (input.trim() === CEDULA_PROGRAMADOR) {
        console.log("\nCédula detectada. Cerrando el sistema...");
        process.exit(0);
    }
    
}

startGame();

async function startGame() {
    username = await getUserInput("Inserta tu nombre para comenzar:");
    
    // Validar regla 2 desde el inicio
    if (username.trim() === CEDULA_PROGRAMADOR) {
        console.log("\nCédula del programador detectada. Terminando el juego...");
        return rl.close();
    }

    console.log(`\n¡Bienvenido al juego del Ahorcado, ${username}!`);
    await pauseExecution();

    let availableWords = [...wordsDictionary];

    // Bucle principal del juego mientras haya palabras disponibles
    while (availableWords.length > 0) {
        console.log(`Palabras restantes por adivinar en el repertorio: ${availableWords.length}`);
        await pauseExecution();

        // Elección aleatoria de la palabra (Regla 4)
        const randomIndex = Math.floor(Math.random() * availableWords.length);
        const currentWord = availableWords[randomIndex];
        availableWords.splice(randomIndex, 1); // Se elimina para no repetirla (Regla 5)

        let lives = 5;
        let usedLetters = [];
        let guessedLetters = new Array(currentWord.length).fill("_");
        let roundActive = true;

        // Bucle de la ronda actual
        while (roundActive && lives > 0) {
            console.log(`\nPalabra: ${guessedLetters.join(" ")}`);
            console.log(`Longitud: ${currentWord.length} letras`);
            console.log(`Vidas restantes: ${lives}`);
            console.log(`Victorias: ${wins} | Derrotas: ${losses}`);
            console.log(`Letras utilizadas: ${usedLetters.join(", ") || "Ninguna"}`);

            let input = await getUserInput("\nIngresa una letra:");
            input = input.trim().toUpperCase(); // Se manejan mayúsculas y minúsculas por igual (Regla 8)

            // Regla 2: El juego termina solo si se ingresa la CI
            if (input === CEDULA_PROGRAMADOR) {
                console.log("\nCédula del programador detectada en plena ronda. Terminando el juego...");
                return rl.close();
            }

            // Regla 9 y 10b: Validación de texto inválido (solo 1 carácter de A-Z, sin Ñ)
            if (input.length !== 1 || !/^[A-Z]$/.test(input)) {
                console.log("\nError: Texto inválido. Solo se permite 1 letra del abecedario (sin la 'Ñ'). Intenta de nuevo.");
                await pauseExecution();
                continue;
            }

            // Regla 10a: Letra ya utilizada
            if (usedLetters.includes(input)) {
                console.log(`\nYa utilizaste la letra '${input}'. Intenta con otra.`);
                await pauseExecution();
                continue;
            }

            usedLetters.push(input);

            // Regla 10c y 10d: Letra correcta o incorrecta
            if (currentWord.includes(input)) {
                console.log(`\n¡Correcto! La letra '${input}' SÍ está en la palabra.`);
                for (let i = 0; i < currentWord.length; i++) {
                    if (currentWord[i] === input) {
                        guessedLetters[i] = input;
                    }
                }
            } else {
                console.log(`\nIncorrecto. La letra '${input}' NO está en la palabra.`);
                lives--;
            }

            // Verificar si ganó la ronda
            if (!guessedLetters.includes("_")) {
                console.log(`\nPalabra final: ${guessedLetters.join(" ")}`);
                console.log(`\n¡Felicidades, ${username}! Has adivinado la palabra correcta.`);
                wins++;
                roundActive = false;
                await pauseExecution();
            }
        }

        // Si se pierden las 3 vidas (Regla 6)
        if (lives === 0) {
            console.log(`\nTe has quedado sin vidas. La palabra correcta era: ${currentWord}`);
            losses++;
            await pauseExecution();

            let decision = await getUserInput("¿Deseas empezar otra ronda o terminar el juego? (Escribe OTRA o TERMINAR):");
            decision = decision.trim().toUpperCase();

            if (decision === CEDULA_PROGRAMADOR) {
                console.log("\nCédula del programador detectada. Terminando el juego...");
                return rl.close();
            }

            if (decision === "TERMINAR") {
                console.log("\nAlerta: El juego no puede terminar de esta manera según las reglas.");
                let forceExit = await getUserInput("Debes ingresar la cédula del programador para confirmar la salida:");
                
                if (forceExit.trim() === CEDULA_PROGRAMADOR) {
                    console.log("\nCédula confirmada. Terminando el juego...");
                    return rl.close();
                } else {
                    console.log("\nCédula incorrecta. El sistema continuará automáticamente con la siguiente ronda.");
                    await pauseExecution();
                }
            }
        }
    }

    // Regla 12: No quedan más palabras
    console.log("\n¡Alerta! No quedan más palabras por adivinar en el array.");
    console.log(`Estadísticas finales - Victorias: ${wins} | Derrotas: ${losses}`);
    console.log("Terminando el juego limpiamente...");
    return rl.close();
}