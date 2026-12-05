/* ==================================
   MENSAJES PARA GUADA
================================== */

const messages = [

    `Hay personas que llegan a tu vida y, sin darte cuenta, terminan convirtiéndose en una parte enorme de ella. Vos sos una de esas personas, Guada. Y aunque a veces no sepa cómo explicar lo que significás para mí, espero que nunca tengas que dudar de cuánto te quiero.`,

    `Tenemos tantos sueños, tantos lugares a los que queremos ir y tantas cosas que todavía nos quedan por vivir. Espero que algún día podamos mirar atrás y darnos cuenta de que cumplimos todo eso que alguna vez imaginamos. Y que entre esos recuerdos siempre haya un pedacito de nosotros.`,

    `Sé que no siempre soy fácil de entender. Muchas veces me guardo cosas, me cierro y no encuentro la manera de explicar lo que me pasa. Y sé que vos también tenés tus formas de sentir, a veces un poquito más impulsivas que las mías. Pero quiero que sigamos aprendiendo a entendernos, incluso cuando ni nosotros mismos nos entendamos.`,

    `Hay algo que me parece muy lindo de nosotros: sabemos que podemos equivocarnos, enojarnos o hacer cosas que terminen lastimándonos. Pero también sabemos que ninguno quiere perder al otro. Por eso nos lo recordamos, por eso nos decimos que, pase lo que pase, podemos hablarlo. No quiero que un mal momento termine convirtiéndose en una despedida.`,

    `A veces nuestra propia cabeza nos juega en contra. Nos hace desconfiar, imaginar cosas y cuestionar lo que sabemos que sentimos. Y lo curioso es que cuando uno se anima a decirlo, el otro termina confesando que también le pasa. Supongo que no somos los únicos que tienen una cabeza bastante complicada JAJAJA. Pero incluso en esos momentos seguimos eligiéndonos y recordándonos cuánto nos queremos.`,

    `Me gustan nuestros momentos, nuestras charlas, nuestras risas y hasta esas pequeñas cosas que quizás para cualquiera serían insignificantes. Cada beso, cada abrazo y cada segundo que compartimos tienen algo especial. No necesito que siempre pase algo extraordinario para disfrutar de estar con vos.`,

    `También hay que reconocer que nos aguantamos bastante JAJAJA. Con nuestras maneras de ser, nuestras complicaciones, nuestros cambios de humor y nuestras miles de vueltas. Pero creo que parte de lo lindo está ahí: no necesitamos ser perfectos para querernos y acompañarnos.`,

    `Creo que estamos un poquito condenados a querernos, Guada. No sé qué nos espera, cuántas cosas van a cambiar ni dónde vamos a terminar. Pero sí sé que quiero verte cumplir tus sueños, acompañarte en tus días buenos y también en los que no lo sean tanto. Quiero que sigamos creciendo, viajando, riéndonos y construyendo recuerdos. Gracias por ser vos, por dejarme ser yo y por compartir conmigo algo que no quiero perder. Te quiero muchísimo, Guada. ♡`

];


/* ==================================
   ELEMENTOS HTML
================================== */

const introScreen = document.getElementById("introScreen");
const storyScreen = document.getElementById("storyScreen");
const universeScreen = document.getElementById("universeScreen");

const heartButton = document.getElementById("heartButton");
const evolutionHeart = document.getElementById("evolutionHeart");
const heartStageText = document.getElementById("heartStageText");

const messageNumber = document.getElementById("messageNumber");
const messageText = document.getElementById("messageText");
const typingHint = document.getElementById("typingHint");
const nextButton = document.getElementById("nextButton");

const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const constellationStars = document.querySelectorAll(".constellation-star");
const constellationLine = document.getElementById("constellationLine");
const starCounter = document.getElementById("starCounter");

const sky = document.getElementById("sky");
const particles = document.getElementById("particles");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const finalGalaxy = document.getElementById("finalGalaxy");
const revealButton = document.getElementById("revealButton");
const finalMessage = document.getElementById("finalMessage");


/* ==================================
   VARIABLES
================================== */

let currentMessage = 0;
let typingInterval = null;
let typingFinished = false;
let started = false;

let currentText = "";
let characterIndex = 0;


/* ==================================
   MUSICA
================================== */

async function playMusic() {

    try {

        await backgroundMusic.play();

        musicButton.textContent = "Ⅱ";

    } catch (error) {

        musicButton.textContent = "▶";

        console.log("No se pudo iniciar la música:", error);

    }

}

musicButton.addEventListener("click", () => {

    if (backgroundMusic.paused) {

        playMusic();

    } else {

        backgroundMusic.pause();

        musicButton.textContent = "▶";

    }

});


/* ==================================
   PARTICULAS
================================== */

function createParticles(x, y, amount = 12) {

    for (let i = 0; i < amount; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.textContent =
            Math.random() > 0.5 ? "✦" : "✧";

        particle.style.left =
            (x + (Math.random() - 0.5) * 100) + "px";

        particle.style.top =
            (y + (Math.random() - 0.5) * 50) + "px";

        particles.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 1600);

    }

}


/* ==================================
   INICIAR EXPERIENCIA
================================== */

heartButton.addEventListener("click", async () => {

    if (started) return;

    started = true;

    // La música comienza con este toque.
    await playMusic();

    // Efecto de partículas.
    const rect = heartButton.getBoundingClientRect();

    createParticles(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        25
    );

    setTimeout(() => {

        introScreen.classList.add("hidden");

        storyScreen.classList.remove("hidden");

        showMessage();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 600);

});


/* ==================================
   ESCRITURA ANIMADA
================================== */

function typeMessage() {

    clearInterval(typingInterval);

    currentText = messages[currentMessage];

    characterIndex = 0;

    typingFinished = false;

    messageText.textContent = "";

    messageText.classList.remove("done");

    typingHint.textContent =
        "Tocá el texto para revelar todo...";

    nextButton.disabled = true;

    nextButton.textContent = "Esperando...";

    typingInterval = setInterval(() => {

        messageText.textContent +=
            currentText.charAt(characterIndex);

        characterIndex++;

        if (characterIndex >= currentText.length) {

            finishTyping();

        }

    }, 32);

}


function finishTyping() {

    clearInterval(typingInterval);

    typingFinished = true;

    messageText.textContent = currentText;

    messageText.classList.add("done");

    typingHint.textContent = "Un recuerdo más para nosotros ♡";

    nextButton.disabled = false;

    if (currentMessage === messages.length - 1) {

        nextButton.textContent =
            "Descubrir nuestro universo →";

    } else {

        nextButton.textContent =
            "Siguiente recuerdo →";

    }

}


// Permitir revelar el texto completo tocándolo.

messageText.addEventListener("click", () => {

    if (!typingFinished) {

        finishTyping();

    }

});


/* ==================================
   MOSTRAR MENSAJE
================================== */

function showMessage() {

    const number = currentMessage + 1;

    const percentage = Math.round(
        (number / messages.length) * 100
    );

    messageNumber.textContent =
        `MENSAJE ${String(number).padStart(2, "0")}`;

    progressText.textContent =
        `RECUERDO ${number} / 8`;

    progressPercent.textContent =
        `${percentage}%`;

    progressFill.style.width =
        `${percentage}%`;

    typeMessage();

    updateHeart();

    updateSky();

    messageText.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* ==================================
   CORAZON EVOLUTIVO
================================== */

function updateHeart() {

    let stage;

    if (currentMessage <= 1) {

        stage = 1;

        heartStageText.textContent =
            "Todo comienza con algo pequeño...";

    } else if (currentMessage <= 3) {

        stage = 2;

        heartStageText.textContent =
            "Algunas personas empiezan a brillar...";

    } else if (currentMessage <= 5) {

        stage = 3;

        heartStageText.textContent =
            "Hay conexiones que se vuelven especiales...";

    } else {

        stage = 4;

        heartStageText.textContent =
            "Y algunas personas se vuelven parte de tu universo.";

    }

    evolutionHeart.className =
        `pixel-heart stage-${stage}`;

    createParticles(
        window.innerWidth / 2,
        window.innerHeight * 0.28,
        8
    );

}


/* ==================================
   CIELO CAMBIANTE
================================== */

function updateSky() {

    let mood;

    if (currentMessage <= 1) {

        mood = 1;

    } else if (currentMessage <= 3) {

        mood = 2;

    } else if (currentMessage <= 5) {

        mood = 3;

    } else {

        mood = 4;

    }

    sky.className = `sky mood-${mood}`;

}


/* ==================================
   CONSTELACION
================================== */

function unlockStar(index) {

    constellationStars[index].classList.add("unlocked");

    const unlocked = index + 1;

    starCounter.textContent =
        `${unlocked} de 8 estrellas descubiertas`;

    // Dibujar progresivamente las conexiones.

    const progress = unlocked / 8;

    constellationLine.style.strokeDashoffset =
        500 - (500 * progress);

    const rect =
        constellationStars[index].getBoundingClientRect();

    createParticles(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        12
    );

}


/* ==================================
   AVANZAR MENSAJES
================================== */

nextButton.addEventListener("click", () => {

    if (!typingFinished) return;

    unlockStar(currentMessage);

    if (currentMessage < messages.length - 1) {

        currentMessage++;

        showMessage();

    } else {

        finishStory();

    }

});


/* ==================================
   FINAL DE LOS MENSAJES
================================== */

function finishStory() {

    storyScreen.classList.add("hidden");

    universeScreen.classList.remove("hidden");

    sky.className = "sky mood-4";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Efecto de llegada al universo.

    setTimeout(() => {

        createParticles(
            window.innerWidth / 2,
            window.innerHeight / 2,
            40
        );

    }, 500);

}


/* ==================================
   GALAXIA INTERACTIVA
================================== */

let universeOpened = false;

function openUniverse() {

    if (universeOpened) return;

    universeOpened = true;

    finalGalaxy.classList.add("galaxy-open");

    revealButton.disabled = true;

    revealButton.textContent =
        "Nuestro universo ♡";

    // Lluvia de partículas.

    let count = 0;

    const burst = setInterval(() => {

        createParticles(
            window.innerWidth / 2,
            window.innerHeight * 0.38,
            12
        );

        count++;

        if (count >= 6) {

            clearInterval(burst);

            finalMessage.classList.remove("hidden");

            finalMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            revealButton.textContent =
                "Gracias por llegar hasta acá ♡";

        }

    }, 300);

}


// La galaxia también se puede tocar.

finalGalaxy.addEventListener("click", openUniverse);

revealButton.addEventListener("click", openUniverse);


/* ==================================
   EFECTO DE DESTELLOS
================================== */

document.addEventListener("click", (event) => {

    if (event.target.closest("button") ||
        event.target.closest(".final-galaxy")) {

        createParticles(
            event.clientX,
            event.clientY,
            5
        );

    }

});


/* ==================================
   FIN
================================== */

console.log(
    "El pequeño universo de Guada está listo ♡"
);