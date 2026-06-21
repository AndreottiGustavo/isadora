const frases = [
    "A Dra. Isadora já estudou mais do que imagina.",
    "Os pesquisadores recomendam menos ansiedade.",
    "A candidata encontra-se excessivamente linda hoje.",
    "A aprovação continua inevitável.",
    "O Gustavo acredita na paciente.",
    "A comissão avaliadora informa que a candidata já sabe mais do que imagina.",
    "A oração do Creio continua apresentando excelentes resultados em estudos preliminares.",
    "Os níveis de preparo observados permanecem incompatíveis com o discurso pessimista da candidata.",
    "A banca examinadora segue sem saber o quanto a candidata estudou."
];

const contatoGustavo = {
    whatsapp: "5548991609453"
};

function blocoCarinho() {

    return `
        <div class="resposta-carinho">
            💕 Se precisar sair para descansar, receber uma massagem e muito carinho — Chame-me.
        </div>
    `;
}

function linkWhatsApp(mensagem = "Preciso de você") {

    const url = `https://wa.me/${contatoGustavo.whatsapp}?text=${encodeURIComponent(mensagem)}`;

    return `
        <a href="${url}" class="btn-whatsapp" target="_blank" rel="noopener noreferrer">
            📹 Chamada de vídeo no WhatsApp
        </a>
    `;
}
const confettiColors = [
    "#00c853", "#00e676", "#69f0ae", "#b9f6ca",
    "#ffd700", "#ffeb3b", "#ff6b9d", "#ffffff"
];

let confettiCanvas = null;
let confettiCtx = null;
let confettiParticles = [];
let confettiAnimating = false;
let celebrationTriggered = false;

function initConfetti() {

    confettiCanvas = document.createElement("canvas");
    confettiCanvas.id = "confetti-canvas";
    confettiCanvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(confettiCanvas);
    confettiCtx = confettiCanvas.getContext("2d");
    resizeConfettiCanvas();
    window.addEventListener("resize", resizeConfettiCanvas);
}

function resizeConfettiCanvas() {

    if (!confettiCanvas) return;

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function spawnConfettiBurst(x, y, count = 80) {

    for (let i = 0; i < count; i++) {
        confettiParticles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 14,
            vy: Math.random() * -16 - 6,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            rotation: Math.random() * 360,
            spin: (Math.random() - 0.5) * 12,
            gravity: 0.25 + Math.random() * 0.15,
            opacity: 1
        });
    }

    if (!confettiAnimating) {
        confettiAnimating = true;
        requestAnimationFrame(updateConfetti);
    }
}

function updateConfetti() {

    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParticles = confettiParticles.filter((p) => {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;
        p.vx *= 0.99;

        if (p.y > confettiCanvas.height + 30) {
            p.opacity -= 0.05;
        }

        if (p.opacity <= 0) return false;

        confettiCtx.save();
        confettiCtx.globalAlpha = p.opacity;
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rotation * Math.PI) / 180);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        confettiCtx.restore();

        return true;
    });

    if (confettiParticles.length > 0) {
        requestAnimationFrame(updateConfetti);
    } else {
        confettiAnimating = false;
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
}

function launchConfettiShow(originX, originY) {

    const x = originX ?? window.innerWidth * 0.5;
    const y = originY ?? window.innerHeight * 0.5;

    spawnConfettiBurst(x, y, 100);

    setTimeout(() => spawnConfettiBurst(window.innerWidth * 0.2, window.innerHeight * 0.3, 60), 300);
    setTimeout(() => spawnConfettiBurst(window.innerWidth * 0.8, window.innerHeight * 0.3, 60), 500);
    setTimeout(() => spawnConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.2, 80), 800);
}

function maisConfetes() {

    launchConfettiShow();
}

function triggerCelebration() {

    if (celebrationTriggered) return;

    celebrationTriggered = true;

    const secao = document.getElementById("secao-resultado");
    const texto = document.getElementById("texto-aprovacao");

    secao.classList.add("celebrating");

    const rect = texto.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    launchConfettiShow(centerX, centerY);
}

function setupCelebrationObserver() {

    const secao = document.getElementById("secao-resultado");

    if (!secao) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    triggerCelebration();
                    observer.disconnect();
                }
            });
        },
        { threshold: 0.4 }
    );

    observer.observe(secao);
}

window.onload = () => {

    initConfetti();
    setupCelebrationObserver();

    const frase = frases[Math.floor(Math.random() * frases.length)];

    const banner = document.createElement("div");

    banner.innerHTML = `
        <div style="
            background:#fff7d6;
            padding:15px;
            border-radius:10px;
            margin-bottom:20px;
            text-align:center;
            font-weight:bold;
        ">
            Comunicado Oficial: ${frase}
        </div>
    `;

    document.querySelector(".container")
        .prepend(banner);
};

function mostrarResposta(tipo) {

    const div = document.getElementById("resultadoEmergencia");

    if (tipo === "calma") {
        div.innerHTML = `
            <div class="resposta-emergencia calma">
                <div class="resposta-icone">😌</div>
                <h3>Situação Normal</h3>
                <p class="resposta-texto">
                    Parabéns. Você está no modo ideal para mandar bem na prova.
                </p>
                <p class="resposta-detalhe">
                    Continue estudando e sendo a futura médica brilhante que você já é.
                </p>
                ${blocoCarinho()}
            </div>
        `;
    }

    if (tipo === "nervosa") {
        div.innerHTML = `
            <div class="resposta-emergencia nervosa">
                <div class="resposta-icone">😰</div>
                <h3>Nível Moderado de Ansiedade Detectado</h3>
                <p class="resposta-texto">
                    Respira. Isso é normal — e você já estudou o suficiente.
                </p>
                <ul class="resposta-passos">
                    <li><span class="passo-emoji">💧</span> Tomar água</li>
                    <li><span class="passo-emoji">🌬️</span> Respirar fundo, três vezes</li>
                    <li><span class="passo-emoji">📚</span> Lembrar que estudou muito</li>
                    <li><span class="passo-emoji">🪡</span> Fazer uma sutura imaginária</li>
                    <li><span class="passo-emoji">🧠</span> Parar de inventar cenários catastróficos</li>
                </ul>
                ${blocoCarinho()}
            </div>
        `;
    }

    if (tipo === "surtando") {
        div.innerHTML = `
            <div class="resposta-emergencia surtando">
                <div class="resposta-icone">🚨</div>
                <h3>Protocolo de Contingência Acionado</h3>
                <p class="resposta-alerta">
                    Nível de emergência: <strong>CRÍTICO</strong>
                </p>
                <p class="resposta-texto">
                    Calma. Segue o procedimento oficial, passo a passo:
                </p>
                <ol class="resposta-passos numerada">
                    <li><span class="passo-emoji">💧</span> Tomar água</li>
                    <li><span class="passo-emoji">🌬️</span> Respirar</li>
                    <li><span class="passo-emoji">🙏</span> Fazer a oração oficial</li>
                    <li><span class="passo-emoji">👣</span> Bater o pé três vezes</li>
                    <li><span class="passo-emoji">🛑</span> Parar de criar cenários hipotéticos</li>
                    <li><span class="passo-emoji">🪡</span> Voltar para as práticas cirúrgicas</li>
                </ol>
                <p class="resposta-texto">
                    Caso os sintomas persistam:
                </p>
                ${linkWhatsApp("Preciso de você, estou surtando pré-prova")}
                ${blocoCarinho()}
            </div>
        `;
    }
}
