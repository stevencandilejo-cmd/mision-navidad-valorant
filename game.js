(function () {
  "use strict";

  const content = window.giftContent || {};
  const chapterIds = ["universe", "moments", "art", "duo", "wishes"];
  const storageKey = "estrella-polar-progress-v1";
  const settings = { snow: "estrella-polar-snow-v1" };
  const chapters = [
    { id: "universe", number: "01", title: "A ver, agente…", highlight: "¿encuentras las parejas?", desc: "Le escondí unas cositas a la nieve. Voltea las cartas y busca las tres parejas; si te confundes, yo me hago el que no vio jaja.", goal: "ENCUENTRA 3 PAREJAS", type: "memory", color: "rgba(147,220,207,.18)", label: "RECUERDOS ENCONTRADOS", memory: ["☾", "♡", "✿", "☾", "♡", "✿"], lines: [["fade", "Mira bien las cartas. Si no sale a la primera, aquí seguimos."], ["chamber", "Yo confío en ti. Y si nos equivocamos, le damos otra vez, ¿va?"], ["fade", "Toca dos y busca las que van juntas."]] },
    { id: "moments", number: "02", title: "Ahora sí…", highlight: "a por la ronda.", desc: "Te toca la práctica de tiro. Dale a las lucecitas cuando aparezcan y yo me encargo de presumir tu puntería después.", goal: "DALE A 3 DESTELLOS", type: "aim", color: "rgba(242,205,135,.16)", label: "CAMPO DE PRÁCTICA", lines: [["chamber", "A ver, quiero presumir tu puntería. Ve por las lucecitas."], ["fade", "No hay reloj ni presión. Si se escapa una, le damos revancha."], ["chamber", "Tres y ya está. Fácil… creo. Jaja."]] },
    { id: "art", number: "03", title: "Tu cielo,", highlight: "tus colores.", desc: "Esta parte es tuya. Elige los colores que más te gusten y pinta la constelación como se te antoje.", goal: "ELIGE 3 COLORES", type: "art", color: "rgba(195,157,248,.19)", label: "TU TALLER · SIN REGLAS", lines: [["fade", "Aquí no hay colores incorrectos. Haz la combinación que te guste."], ["chamber", "Con lo bien que pintas, este cielo ya está en buenas manos."], ["fade", "Toca tres tonos para ver cómo queda. Confío en tu ojo de artista."]] },
    { id: "duo", number: "04", title: "¿Te acuerdas?", highlight: "Vamos en equipo.", desc: "Mira los destellos y repite el mismo orden. Si te haces bolas, toca “muéstrame otra vez”; no te voy a cobrar la pista jaja.", goal: "MIRA · RECUERDA · REPITE", type: "duo", color: "rgba(115,215,213,.17)", label: "RETO DE MEMORIA · MODO DÚO", lines: [["chamber", "Va un reto de memoria. Si te enredas no te juzgo; a mí también se me va la onda jaja."], ["fade", "Mira primero los destellos. Luego repite el orden en los botones."], ["chamber", "Y si hace falta, te lo vuelvo a mostrar. Para eso está el dúo."]] },
    { id: "wishes", number: "05", title: "Pide algo bonito", highlight: "para ti.", desc: "Aquí no hay respuestas correctas; solo deseos. Elige tres estrellitas y yo me encargo de cruzar los dedos por ti.", goal: "ELIGE 3 DESEOS", type: "wishes", color: "rgba(255,194,174,.17)", label: "ÁRBOL DE NAVIDAD · TUS DESEOS", lines: [["fade", "Esta última parte no se gana ni se pierde."], ["chamber", "Solo quiero que el año que viene te traiga cosas muy bonitas."], ["fade", "Elige tres estrellitas. Yo también voy a pedir que estés muy feliz."]] }
  ];
  const sceneRoot = document.getElementById("sceneRoot");
  const dialogueDock = document.getElementById("dialogueDock");
  const lineElement = document.getElementById("dialogueLine");
  const speakerName = document.getElementById("speakerName");
  const nextButton = document.getElementById("dialogueNext");
  const nextLabel = document.getElementById("dialogueNextLabel");
  const transition = document.getElementById("transitionScreen");
  const transitionFill = document.getElementById("transitionFill");
  const transitionPercent = document.getElementById("transitionPercent");
  const transitionLabel = document.getElementById("transitionLabel");
  const progressLabel = document.getElementById("progressLabel");
  const progressPips = document.getElementById("progressPips");
  const toast = document.getElementById("toast");
  const completed = loadProgress();
  let currentChapter = -1;
  let chapterReady = false;
  let dialogueQueue = [];
  let typeTimer = 0;
  let toastTimer = 0;
  let musicActive = false;
  let audioContext = null;
  let musicTimer = 0;
  let noteCursor = 0;
  let currentSceneMode = "intro";
  let duoKeyHandler = null;
  let memoryDeal = null;

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadProgress() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return new Set(Array.isArray(value) ? value.filter((id) => chapterIds.includes(id)) : []);
    } catch (error) { return new Set(); }
  }
  function saveProgress() {
    try { localStorage.setItem(storageKey, JSON.stringify(Array.from(completed))); } catch (error) { toastMessage("El avance se conserva durante esta visita."); }
  }
  function toastMessage(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2500);
  }
  function updateProgress() {
    progressLabel.textContent = String(completed.size).padStart(2, "0") + " / 05";
    progressPips.innerHTML = chapters.map((chapter) => '<i class="progress-pip ' + (completed.has(chapter.id) ? "is-lit" : "") + '"></i>').join("");
  }
  function speakerLabel(speaker) {
    if (speaker === "fade") return "FADE";
    if (speaker === "chamber") return "CHAMBER";
    return "PROTOCOLO";
  }
  function typeMessage(text) {
    window.clearInterval(typeTimer);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lineElement.textContent = "";
    lineElement.classList.add("is-typing");
    if (reduced) {
      lineElement.textContent = text;
      lineElement.classList.remove("is-typing");
      return;
    }
    let index = 0;
    typeTimer = window.setInterval(() => {
      index += 2;
      lineElement.textContent = text.slice(0, index);
      if (index >= text.length) {
        lineElement.classList.remove("is-typing");
        window.clearInterval(typeTimer);
      }
    }, 17);
  }
  function setMessage(speaker, text) {
    dialogueDock.dataset.speaker = speaker;
    speakerName.textContent = speakerLabel(speaker);
    document.getElementById("speakerTag").textContent = speaker === "fade" ? "CANAL DE FADE · ESCUCHA" : "CANAL DE CHAMBER · EN LÍNEA";
    typeMessage(text);
  }
  function setupConversation(lines) {
    dialogueQueue = lines.slice(1);
    if (lines.length) setMessage(lines[0][0], lines[0][1]);
    updateDialogueButton();
  }
  function updateDialogueButton() {
    if (currentSceneMode === "chapter" && chapterReady) {
      nextLabel.textContent = currentChapter === chapters.length - 1 ? "FINAL" : "CONTINUAR";
      nextButton.disabled = false;
      nextButton.setAttribute("aria-label", currentChapter === chapters.length - 1 ? "Ver el final" : "Continuar a la siguiente escena");
      return;
    }
    if (currentSceneMode === "final") {
      nextLabel.textContent = dialogueQueue.length ? "SIGUIENTE" : "INICIO";
      nextButton.disabled = false;
      nextButton.setAttribute("aria-label", dialogueQueue.length ? "Siguiente diálogo" : "Volver al inicio");
      return;
    }
    if (dialogueQueue.length) {
      nextLabel.textContent = "SIGUIENTE";
      nextButton.disabled = false;
      nextButton.setAttribute("aria-label", "Siguiente diálogo");
    } else {
      nextLabel.textContent = "EN CURSO";
      nextButton.disabled = true;
      nextButton.setAttribute("aria-label", "Completa el desafío para continuar");
    }
  }
  function advanceDialogue() {
    if (currentSceneMode === "chapter" && chapterReady) {
      if (currentChapter === chapters.length - 1) showFinal();
      else goToNextChapter();
      return;
    }
    if (currentSceneMode === "final" && !dialogueQueue.length) {
      showIntro();
      return;
    }
    const message = dialogueQueue.shift();
    if (message) setMessage(message[0], message[1]);
    updateDialogueButton();
  }
  function showDialogue() { dialogueDock.hidden = false; }
  function hideDialogue() { dialogueDock.hidden = true; }

  function createWorld() {
    const stars = document.getElementById("starfield");
    for (let i = 0; i < 104; i += 1) {
      const star = document.createElement("i");
      star.className = "world-star";
      star.style.setProperty("--x", (Math.random() * 100) + "%");
      star.style.setProperty("--y", (Math.random() * 100) + "%");
      star.style.setProperty("--size", (1 + Math.random() * 2.2) + "px");
      star.style.setProperty("--alpha", (.2 + Math.random() * .65).toFixed(2));
      star.style.setProperty("--duration", (2.4 + Math.random() * 4.5) + "s");
      star.style.setProperty("--delay", (-Math.random() * 5) + "s");
      stars.appendChild(star);
    }
    const snow = document.getElementById("snowfield");
    const count = window.matchMedia("(max-width: 600px)").matches ? 30 : 58;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement("i");
      dot.className = "snow-dot";
      dot.style.setProperty("--x", (Math.random() * 100) + "%");
      dot.style.setProperty("--size", (2 + Math.random() * 3) + "px");
      dot.style.setProperty("--alpha", (.2 + Math.random() * .62).toFixed(2));
      dot.style.setProperty("--duration", (12 + Math.random() * 16) + "s");
      dot.style.setProperty("--delay", (-Math.random() * 24) + "s");
      dot.style.setProperty("--drift", ((Math.random() * 90) - 45) + "px");
      snow.appendChild(dot);
    }
    let snowOn = true;
    try { snowOn = localStorage.getItem(settings.snow) !== "off"; } catch (error) { /* La nieve queda activa si el navegador bloquea el almacenamiento. */ }
    document.body.classList.toggle("snow-off", !snowOn);
    const snowButton = document.getElementById("snowToggle");
    snowButton.setAttribute("aria-pressed", String(snowOn));
    snowButton.setAttribute("aria-label", snowOn ? "Apagar nieve" : "Encender nieve");
  }

  function renderIntro() {
    currentSceneMode = "intro";
    hideDialogue();
    const percent = completed.size / chapters.length;
    sceneRoot.innerHTML = `
      <section class="scene scene--intro" id="inicio" aria-label="Inicio de la aventura">
        <div class="intro-copy">
          <p class="eyebrow"><i></i> REGALO DE NAVIDAD <em>·</em> 2026 <b class="eyebrow-live">● EN LÍNEA</b></p>
          <h1 class="intro-title">EY,<br><span>ESTEFANI.</span></h1>
          <div class="intro-briefing"><div class="briefing-head"><span>MENSAJE DE TU DÚO</span><b>♥ RECIBIDO</b></div><p class="intro-deck">${escapeHtml(content.introLine || "Te preparé esta misión con cariño. Ponte cómoda y disfruta, agente.")}</p></div>
          <div class="intro-meta"><span><b>01</b> 5 RETOS CORTITOS</span><span><b>02</b> RECUERDOS Y ARTE</span><span><b>03</b> UNA CARTA AL FINAL</span></div>
          <div class="intro-actions"><button class="launch-button" id="startMission" type="button"><span>${percent ? "SEGUIR DONDE TE QUEDASTE" : "ENTRAR A LA MISIÓN"}</span><b aria-hidden="true">↗</b></button><button class="archive-open-button" type="button" data-open-gallery="photos"><span class="archive-open-icon" aria-hidden="true">▣</span> VER FOTOS Y VIDEOS</button></div>
          <p class="intro-foot"><span>CREADO POR TU DÚO · ORO 2</span><span>UN REGALITO PARA TI, CON CARIÑO ♡</span></p>
        </div>
        <div class="intro-constellation" aria-hidden="true">
          <div class="constellation-core"></div><div class="portal-sweep"></div><i class="orbit-gem orbit-gem--a"></i><i class="orbit-gem orbit-gem--b"></i><i class="orbit-gem orbit-gem--c"></i>
          <img class="portrait-hero portrait-hero--fade" src="assets/agents/fade.png" alt="">
          <img class="portrait-hero portrait-hero--chamber" src="assets/agents/chamber.png" alt="">
          <span class="intro-orbit-label">PARTIDA PERSONALIZADA · ESTEFANI</span>
          <span class="agent-callout agent-callout--fade"><b>FADE</b><small>TE CUBRE</small></span><span class="agent-callout agent-callout--chamber"><b>CHAMBER</b><small>TE ECHA PORRAS</small></span>
          <span class="portrait-label"><b>✧</b> TU SQUAD YA ESTÁ LISTO <b>✦</b></span>
          <span class="intro-coordinate intro-coordinate--a">38° 15' · DÚO</span><span class="intro-coordinate intro-coordinate--b">SEÑAL 01 / 05</span>
        </div>
      </section>`;
    document.getElementById("startMission").addEventListener("click", startMission);
    document.getElementById("hudStatus").textContent = "SEÑAL ESTABLE";
    document.getElementById("hudChapter").textContent = "INVIERNO · 2026";
  }
  function showIntro() { renderIntro(); }

  function runTransition(label, callback, duration) {
    const shell = document.getElementById("gameShell");
    shell.classList.add("is-transitioning");
    transitionLabel.textContent = label;
    transition.classList.add("is-active");
    transition.setAttribute("aria-hidden", "false");
    transitionFill.style.width = "0%";
    transitionPercent.textContent = "00%";
    const total = duration || 1050;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / total);
      const ease = 1 - Math.pow(1 - progress, 2.2);
      transitionFill.style.width = Math.round(ease * 100) + "%";
      transitionPercent.textContent = String(Math.round(ease * 100)).padStart(2, "0") + "%";
      if (progress < 1) requestAnimationFrame(tick);
      else window.setTimeout(() => {
        callback();
        transition.classList.remove("is-active");
        transition.setAttribute("aria-hidden", "true");
        shell.classList.remove("is-transitioning");
      }, 180);
    }
    requestAnimationFrame(tick);
  }
  function nextUnfinishedIndex(fromIndex) {
    for (let offset = 0; offset < chapters.length; offset += 1) {
      const index = (fromIndex + offset) % chapters.length;
      if (!completed.has(chapters[index].id)) return index;
    }
    return -1;
  }
  function startMission() {
    const first = nextUnfinishedIndex(0);
    runTransition("CARGANDO RECUERDOS", () => {
      if (first === -1) showFinal();
      else renderChapter(first);
    }, 1250);
  }
  function goToNextChapter() {
    const next = nextUnfinishedIndex((currentChapter + 1) % chapters.length);
    runTransition(next === -1 ? "PREPARANDO MENSAJE" : "SINCRONIZANDO SEÑAL", () => {
      if (next === -1) showFinal();
      else renderChapter(next);
    }, 900);
  }

  function boardShell(chapter, body, footer) {
    const archiveTab = chapter.type === "art" ? "art" : chapter.id === "moments" ? "clips" : chapter.id === "universe" ? "photos" : "favorites";
    return `<div class="board-orbit" aria-hidden="true"></div><div class="board-aura" aria-hidden="true"></div><section class="game-board" aria-label="Mini juego: ${escapeHtml(chapter.label)}"><div class="board-topline"><span class="board-channel"><i></i>${escapeHtml(chapter.label)}</span><button class="archive-button" type="button" data-open-gallery="${archiveTab}"><span aria-hidden="true">▧</span> RECUERDOS</button><b id="boardStep">RONDA ACTIVA</b></div><div class="board-body">${body}</div><div class="board-footer"><span>${footer}</span><span class="board-footer-seal">ESTEFANI <i>×</i> ORO 2</span></div></section>`;
  }
  function renderChapter(index) {
    currentChapter = index;
    chapterReady = completed.has(chapters[index].id);
    currentSceneMode = "chapter";
    const chapter = chapters[index];
    showDialogue();
    document.getElementById("hudStatus").textContent = "CANAL PRIVADO · ABIERTO";
    document.getElementById("hudChapter").textContent = "MISIÓN " + chapter.number + " · 05";
    const body = `<div class="scene-number"><b>${chapter.number}</b><i></i> MISIÓN ${chapter.number} <em>/</em> 05</div><h1 class="scene-title">${chapter.title}<br><span>${chapter.highlight}</span></h1><p class="scene-description">${chapter.desc}</p><div class="objective-line"><b>✦</b><span>OBJETIVO</span><strong>${chapter.goal}</strong></div><div class="mission-loadout"><span><i>♧</i> ESTEFANI <b>PLATA 3</b></span><span><i>◈</i> TU DÚO <b>ORO 2</b></span></div><div class="mission-route"><span>RUTA DE LA MISIÓN</span><div>${chapters.map((item, routeIndex) => `<i class="${routeIndex < index ? "is-cleared" : routeIndex === index ? "is-current" : ""}" title="Misión ${routeIndex + 1}"></i>`).join("")}</div></div>`;
    sceneRoot.innerHTML = `<section class="scene scene--mission" data-mission="${chapter.type}" style="--scene-glow:${chapter.color}" aria-label="Misión ${chapter.number}"><div class="mission-copy-panel"><div class="scene-copy">${body}</div></div><div class="board-wrap"><div class="board-coordinate board-coordinate--one">ROUND ${chapter.number} <i>·</i> CO-OP</div><div class="board-coordinate board-coordinate--two">POLAR SITE <i>●</i> ONLINE</div><div id="boardMount"></div></div><div class="mission-crosshair" aria-hidden="true"><i></i><b></b><em></em></div></section>`;
    renderMiniGame(chapter);
    if (chapterReady) {
      finishChapter(true);
    } else {
      setupConversation(chapter.lines);
      updateDialogueButton();
    }
  }
  function renderMiniGame(chapter) {
    if (chapter.type === "memory") renderMemoryGame(chapter);
    else if (chapter.type === "aim") renderAimGame(chapter);
    else if (chapter.type === "art") renderArtGame(chapter);
    else if (chapter.type === "duo") renderDuoGame(chapter);
    else renderWishesGame(chapter);
  }
  function mountBoard(chapter, body, footer) {
    document.getElementById("boardMount").innerHTML = boardShell(chapter, body, footer);
  }
  function updateBoardStatus(text, detail) {
    const status = document.getElementById("boardStatus");
    if (status) status.innerHTML = '<span>' + escapeHtml(text) + '</span><strong>' + escapeHtml(detail) + '</strong>';
  }
  function finishChapter(wasAlreadyDone) {
    if (!wasAlreadyDone && currentChapter >= 0) {
      completed.add(chapters[currentChapter].id);
      saveProgress();
    }
    updateProgress();
    chapterReady = true;
    const step = document.getElementById("boardStep");
    if (step) step.textContent = "ESTRELLA REUNIDA ✦";
    updateDialogueButton();
    if (!wasAlreadyDone) {
      dialogueQueue = [];
      toastMessage("Una estrella más se unió a tu constelación.");
      createSparkles();
      showOutcome("victory");
    } else {
      dialogueQueue = [];
      setMessage("chamber", "Ya conocías este recuerdo. Cuando quieras, seguimos con la siguiente señal.");
    }
    updateDialogueButton();
  }
  function showOutcome(result) {
    document.getElementById("outcomeScreen")?.remove();
    const victory = result === "victory";
    const shell = document.getElementById("gameShell");
    shell.dataset.round = result;
    const flash = document.getElementById("cinematicFlash");
    flash.className = "cinematic-flash is-active " + (victory ? "is-victory" : "is-defeat");
    window.setTimeout(() => flash.classList.remove("is-active", "is-victory", "is-defeat"), 620);
    const quotes = victory ? (content.wins || []) : (content.losses || []);
    const quote = quotes.length ? quotes[Math.floor(Math.random() * quotes.length)] : (victory ? "Estrella reunida. Qué gran equipo." : "No pasa nada. Respiramos y probamos otra vez.");
    const screen = document.createElement("section");
    screen.className = "outcome-screen outcome-screen--" + result;
    screen.id = "outcomeScreen";
    screen.setAttribute("role", "dialog");
    screen.setAttribute("aria-modal", "true");
    screen.setAttribute("aria-labelledby", "outcomeTitle");
    screen.innerHTML = `<div class="outcome-scanlines" aria-hidden="true"></div><div class="outcome-grid" aria-hidden="true"></div><div class="outcome-burst" aria-hidden="true"></div><div class="outcome-content"><div class="outcome-agent"><img src="assets/agents/chamber.png" alt=""><span>CHAMBER <i>·</i> TU DÚO ORO 2</span></div><p class="outcome-kicker">${victory ? "ESA RONDA ES TUYA" : "UY… ESA NO CONTABA"}</p><h2 id="outcomeTitle">${victory ? "¡VICTORIA!" : "DERROTA"}<i>${victory ? "✦" : "↻"}</i></h2><div class="outcome-message"><span>CHAMBER <i>·</i> VOZ DE DÚO</span><p class="outcome-quote">${escapeHtml(quote)}</p></div><p class="outcome-subline">${victory ? "Plata 3, Oro te está esperando. Yo te hago barra desde Oro 2 jaja." : "Las estrellas que ya juntaste no se pierden. Respira, me quedo contigo; le damos otra cuando quieras."}</p><button class="outcome-action" id="outcomeAction" type="button">${victory ? "¡VAMOS A LA SIGUIENTE!" : "VA, OTRA VEZ"}<span aria-hidden="true">↗</span></button><small class="outcome-foot">${victory ? "UNA MÁS PARA TU CONSTELACIÓN" : "NO SE BORRA NADA DE LO QUE YA GANASTE"}</small></div>`;
    shell.appendChild(screen);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let i = 0; i < 28; i += 1) {
        const particle = document.createElement("i");
        particle.className = "outcome-particle";
        particle.style.setProperty("--particle-x", Math.round(Math.random() * 100) + "%");
        particle.style.setProperty("--particle-delay", Math.round(Math.random() * 420) + "ms");
        particle.style.setProperty("--particle-spin", Math.round(Math.random() * 280 - 140) + "deg");
        screen.appendChild(particle);
      }
    }
    const action = document.getElementById("outcomeAction");
    action.focus();
    action.addEventListener("click", () => {
      screen.remove();
      delete shell.dataset.round;
      if (victory) {
        if (currentChapter === chapters.length - 1) showFinal();
        else goToNextChapter();
      } else {
        runTransition("VA DE NUEVO, SIN PRISA", () => renderChapter(currentChapter), 1050);
      }
    });
  }
  function createSparkles() {
    const host = document.querySelector(".scene");
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 15; i += 1) {
      const sparkle = document.createElement("i");
      sparkle.className = "reward-sparkle";
      sparkle.textContent = ["✦", "✧", "·"][i % 3];
      sparkle.style.setProperty("--x", (Math.random() * 90 + 5) + "%");
      sparkle.style.setProperty("--y", (Math.random() * 72 + 8) + "%");
      sparkle.style.setProperty("--delay", (Math.random() * 250) + "ms");
      host.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 1500);
    }
  }

  function renderMemoryGame(chapter) {
    const symbols = memoryDeal ? memoryDeal.slice() : chapter.memory.slice().sort(() => Math.random() - .5);
    memoryDeal = symbols.slice();
    mountBoard(chapter, '<div class="memory-grid" id="memoryGrid">' + symbols.map((symbol, index) => '<button class="memory-card" type="button" data-symbol="' + symbol + '" data-index="' + index + '" aria-label="Carta oculta ' + (index + 1) + '"><span aria-hidden="true">✧</span></button>').join("") + '</div><div class="board-status" id="boardStatus"><span>Parejas encontradas</span><strong id="memoryCount">0 / 3</strong></div>', "SI TE CONFUNDES, CHAMBER TE DA REVANCHA");
    let first = null;
    let locked = false;
    let pairs = 0;
    document.querySelectorAll(".memory-card").forEach((button) => button.addEventListener("click", () => {
      if (locked || button.classList.contains("is-open") || button.classList.contains("is-match")) return;
      button.classList.add("is-open");
      button.querySelector("span").textContent = button.dataset.symbol;
      button.setAttribute("aria-label", "Carta " + button.dataset.symbol);
      if (!first) { first = button; return; }
      if (first.dataset.symbol === button.dataset.symbol) {
        first.classList.add("is-match"); button.classList.add("is-match");
        first.setAttribute("aria-label", "Pareja encontrada: " + first.dataset.symbol);
        button.setAttribute("aria-label", "Pareja encontrada: " + button.dataset.symbol);
        first.disabled = true; button.disabled = true; first = null; pairs += 1;
        document.getElementById("memoryCount").textContent = pairs + " / 3";
        setMessage("fade", ["¡Sí! Ese recuerdo encontró su pareja.", "Esa combinación se siente como encontrar un secreto entre las estrellas.", "Una pareja más y tendremos el mapa completo."][pairs - 1]);
        if (pairs === 3) { memoryDeal = null; finishChapter(false); }
      } else {
        locked = true;
        first = null;
        showOutcome("defeat");
      }
    }));
  }
  function renderAimGame(chapter) {
    mountBoard(chapter, '<div class="aim-range" id="aimRange"><i class="aim-axis"></i><i class="aim-axis aim-axis--vertical"></i><button class="target-button" id="aimTarget" type="button" aria-label="Tocar destello para acertar" style="--target-x:24%;--target-y:31%">✦</button></div><div class="board-status" id="boardStatus"><span>Destellos recuperados</span><strong id="aimCount">0 / 3</strong></div>', "SIN CRONÓMETRO · CADA DESTELLO ESPERA TU TOQUE");
    const coords = [[24,31],[73,27],[56,70]];
    let hits = 0;
    const target = document.getElementById("aimTarget");
    target.addEventListener("click", () => {
      const ring = document.createElement("i");
      ring.className = "aim-hit-ring";
      ring.style.setProperty("--target-x", coords[hits][0] + "%");
      ring.style.setProperty("--target-y", coords[hits][1] + "%");
      document.getElementById("aimRange").appendChild(ring);
      window.setTimeout(() => ring.remove(), 600);
      hits += 1;
      document.getElementById("aimCount").textContent = hits + " / 3";
      setMessage(hits === 2 ? "chamber" : "fade", hits === 3 ? "Tres aciertos. Este recuerdo ya vuelve a casa contigo." : ["Un destello, directo al centro.", "Qué buena puntería. La siguiente señal se acerca."][hits - 1]);
      if (hits === 3) { target.remove(); finishChapter(false); return; }
      const next = coords[hits];
      target.style.setProperty("--target-x", next[0] + "%");
      target.style.setProperty("--target-y", next[1] + "%");
      target.animate([{ transform: "translate(-50%,-50%) scale(.2)", opacity: 0 }, { transform: "translate(-50%,-50%) scale(1)", opacity: 1 }], { duration: 360, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    document.getElementById("aimRange").addEventListener("click", (event) => {
      if (event.target !== target && !target.contains(event.target)) showOutcome("defeat");
    });
  }
  function renderArtGame(chapter) {
    const colors = [{ name: "Aurora", color: "#9df1df" }, { name: "Navidad", color: "#f4d99a" }, { name: "Sueño", color: "#d2a8ff" }, { name: "Cariño", color: "#ff91a2" }];
    mountBoard(chapter, '<div class="art-studio"><div class="canvas-dream" id="paintCanvas" aria-label="Lienzo de constelación"><span class="paint-star">✦</span><span class="paint-star">✧</span><span class="paint-star">✦</span><i class="paint-trail" id="paintTrail"></i></div><div class="palette-wrap"><span class="palette-label">ELIGE UN COLOR</span><div class="palette-options">' + colors.map((color, index) => '<button type="button" class="palette-choice" data-color="' + color.color + '" data-name="' + color.name + '" style="--swatch:' + color.color + '" aria-label="Elegir color ' + color.name + '" title="' + color.name + '"></button>').join("") + '</div><p class="palette-note" id="paletteNote">Tu paleta, tus reglas. Pinta tres estrellas.</p><div class="board-status" id="boardStatus"><span>Colores elegidos</span><strong id="paintCount">0 / 3</strong></div></div></div>', "MINI TALLER · CADA TONO ES UNA ELECCIÓN TUYA");
    let paints = 0;
    document.querySelectorAll(".palette-choice").forEach((button) => button.addEventListener("click", () => {
      if (paints >= 3) return;
      button.classList.add("is-picked");
      const star = document.querySelectorAll(".paint-star")[paints];
      star.style.setProperty("--paint-color", button.dataset.color);
      star.classList.add("is-painted");
      const trail = document.getElementById("paintTrail");
      trail.classList.remove("is-visible"); void trail.offsetWidth; trail.classList.add("is-visible");
      paints += 1;
      document.getElementById("paintCount").textContent = paints + " / 3";
      document.getElementById("paletteNote").textContent = ["Un tono suave para empezar.", "Esa combinación ya tiene algo especial.", "Mira lo que creaste. Este cielo ya es tuyo."][paints - 1];
      setMessage("fade", ["Ese color le queda perfecto a esta noche.", "Va tomando forma, como las ideas que nacen de ti.", "Qué bonita constelación. Solo tú podías imaginarla así."][paints - 1]);
      if (paints === 3) finishChapter(false);
    }));
  }
  function renderDuoGame(chapter) {
    const icons = ["✦", "☾", "♡", "✿"];
    const sequence = [2, 0, 3, 1];
    mountBoard(chapter, '<div class="duo-game"><div class="sequence-display" id="sequenceDisplay" aria-label="Destellos de la clave">' + icons.map((icon, index) => '<span class="sequence-orb" data-orb="' + index + '">' + icon + '</span>').join("") + '</div><div class="sequence-pad">' + icons.map((icon, index) => '<button type="button" class="sequence-key" data-key="' + index + '" style="--key-color:' + ["#9df1df","#d2a8ff","#ff91a2","#f4d99a"][index] + '" aria-label="Símbolo ' + (index + 1) + '">' + icon + '</button>').join("") + '</div><div class="sequence-tools"><span class="sequence-help" id="sequenceHelp">Pulsa mostrar para ver la clave.</span><button class="small-pill" id="showSequence" type="button">MOSTRAR CLAVE</button></div><div class="board-status" id="boardStatus"><span>Sincronía</span><strong id="sequenceCount">0 / 4</strong></div></div>', "UNA PISTA SIEMPRE DISPONIBLE · NO HAY PRISA");
    let inputIndex = 0;
    let showing = false;
    const keys = Array.from(document.querySelectorAll(".sequence-key"));
    const orbs = Array.from(document.querySelectorAll(".sequence-orb"));
    function setKeysDisabled(disabled) { keys.forEach((key) => { key.disabled = disabled; }); }
    function showSequence() {
      if (showing) return;
      showing = true;
      inputIndex = 0;
      setKeysDisabled(true);
      document.getElementById("sequenceCount").textContent = "0 / 4";
      document.getElementById("sequenceHelp").textContent = "Observa con calma…";
      let n = 0;
      function lightNext() {
        orbs.forEach((orb) => orb.classList.remove("is-lit"));
        if (n >= sequence.length) {
          showing = false; setKeysDisabled(false);
          document.getElementById("sequenceHelp").textContent = "Ahora repite el orden con los cuatro símbolos.";
          return;
        }
        const orb = orbs[sequence[n]];
        orb.classList.add("is-lit");
        window.setTimeout(() => { orb.classList.remove("is-lit"); n += 1; window.setTimeout(lightNext, 260); }, 510);
      }
      window.setTimeout(lightNext, 280);
    }
    function pressKey(keyIndex) {
      if (showing || keys[keyIndex].disabled) return;
      keys[keyIndex].classList.add("is-pressed");
      window.setTimeout(() => keys[keyIndex].classList.remove("is-pressed"), 180);
      if (sequence[inputIndex] !== keyIndex) {
        document.getElementById("sequenceHelp").textContent = "La señal se desvió. Chamber te guarda la revancha.";
        setKeysDisabled(true);
        showOutcome("defeat");
        return;
      }
      inputIndex += 1;
      document.getElementById("sequenceCount").textContent = inputIndex + " / 4";
      if (inputIndex === 4) {
        document.getElementById("sequenceHelp").textContent = "Canal sincronizado. Somos un gran equipo.";
        finishChapter(false);
      }
    }
    document.getElementById("showSequence").addEventListener("click", showSequence);
    keys.forEach((key) => key.addEventListener("click", () => pressKey(Number(key.dataset.key))));
    if (duoKeyHandler) window.removeEventListener("keydown", duoKeyHandler);
    duoKeyHandler = (event) => {
      if (currentSceneMode !== "chapter" || chapters[currentChapter].type !== "duo") return;
      if (/^[1-4]$/.test(event.key)) pressKey(Number(event.key) - 1);
    };
    window.addEventListener("keydown", duoKeyHandler);
  }
  function renderWishesGame(chapter) {
    const wishes = Array.isArray(content.wishes) && content.wishes.length ? content.wishes : ["Que el año nuevo traiga momentos bonitos."];
    const selected = new Set();
    const indices = [0, 1, 2].map((offset) => (offset * 2) % wishes.length);
    mountBoard(chapter, '<div class="wish-scene"><div class="wish-tree-art" aria-hidden="true">🎄<span class="wish-tree-star">★</span></div><div class="wish-copy"><div class="wish-count" id="wishCount">DESEOS ELEGIDOS · 0 / 3</div><p class="wish-text" id="wishText">Toca una estrella para revelar un deseo guardado para ti.</p><div class="wish-stars">' + indices.map((wishIndex, index) => '<button type="button" class="wish-star" data-wish="' + index + '" aria-label="Revelar deseo ' + (index + 1) + '">✦</button>').join("") + '</div></div></div><div class="board-status" id="boardStatus"><span>Tres cosas buenas para el año nuevo</span><strong>✦ ✦ ✦</strong></div>', "ESTRELLAS DESEOSAS · TOCA PARA DESCUBRIR");
    document.querySelectorAll(".wish-star").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.wish);
      if (selected.has(index)) return;
      selected.add(index);
      button.classList.add("is-lit"); button.disabled = true;
      document.getElementById("wishText").textContent = wishes[indices[index] % wishes.length];
      document.getElementById("wishCount").textContent = "DESEOS ELEGIDOS · " + selected.size + " / 3";
      const tree = document.querySelector(".wish-tree-art");
      tree.animate([{ filter: "brightness(1) drop-shadow(0 0 18px rgba(125,236,203,.23))" }, { filter: "brightness(1.35) drop-shadow(0 0 38px rgba(255,225,165,.7))" }, { filter: "brightness(1) drop-shadow(0 0 18px rgba(125,236,203,.23))" }], { duration: 800 });
      setMessage(index === 1 ? "chamber" : "fade", ["Un deseo luminoso para tu camino.", "Sí. Que este año te acerque a lo que te hace feliz.", "Y que nunca te falten motivos para creer en todas tus ideas."][selected.size - 1]);
      if (selected.size === 3) finishChapter(false);
    }));
  }

  function galleryItems(category) {
    if (category === "photos") return Array.isArray(content.photos) ? content.photos : [];
    if (category === "clips") return Array.isArray(content.clips) ? content.clips : [];
    if (category === "art") return Array.isArray(content.artworks) ? content.artworks : [];
    return Array.isArray(content.favorites) ? content.favorites : [];
  }
  function showGalleryReaction(category, index) {
    const item = galleryItems(category)[index] || {};
    const lines = content.reactions && Array.isArray(content.reactions[category]) ? content.reactions[category] : [];
    const personalLine = category === "art" ? item.note : "";
    const text = personalLine || (lines.length ? lines[index % lines.length] : "Este recuerdo merece un lugar en la misión.");
    const speaker = category === "art" && index === 1 ? "fade" : "chamber";
    const avatar = document.getElementById("galleryReactionAvatar");
    const name = document.getElementById("galleryReactionName");
    const line = document.getElementById("galleryReactionLine");
    if (avatar) avatar.src = speaker === "fade" ? "assets/agents/fade.png" : "assets/agents/chamber.png";
    if (avatar) avatar.alt = "";
    if (name) name.textContent = speaker === "fade" ? "FADE" : "CHAMBER";
    if (line) line.textContent = text;
    const reaction = document.getElementById("galleryReaction");
    if (reaction) {
      reaction.classList.remove("is-speaking");
      void reaction.offsetWidth;
      reaction.classList.add("is-speaking");
    }
    setMessage(speaker, text);
  }
  function galleryMarkup(category) {
    const items = galleryItems(category);
    if (!items.length) return '<p class="gallery-empty">Este espacio espera un recuerdo nuevo.</p>';
    if (category === "photos" || category === "art") {
      return '<div class="gallery-grid gallery-grid--images">' + items.map((item, index) => `<button type="button" class="gallery-image-card" data-gallery-image="${index}" aria-label="Ampliar ${escapeHtml(item.alt || item.title || "recuerdo")}"><img src="${escapeHtml(item.src || "")}" alt="${escapeHtml(item.alt || item.title || "Recuerdo")}" loading="lazy"><span class="gallery-card-caption"><b>${escapeHtml(item.caption || item.title || "Un recuerdo bonito")}</b><small>${category === "art" ? "ARTE · TOCA PARA VER" : "FOTO · TOCA PARA AMPLIAR"}</small></span><i aria-hidden="true">↗</i></button>`).join("") + '</div>';
    }
    if (category === "clips") {
      return '<div class="gallery-grid gallery-grid--videos">' + items.map((item, index) => `<article class="gallery-video-card"><video src="${escapeHtml(item.src || "")}" controls playsinline preload="metadata" aria-label="${escapeHtml(item.title || "Recuerdo en video")}" data-video-index="${index}"></video><div class="gallery-video-copy"><p class="gallery-video-label">RECUERDO · ${String(index + 1).padStart(2, "0")}</p><h3>${escapeHtml(item.title || "Un recuerdo en movimiento")}</h3><p>${escapeHtml(item.caption || "Un pequeño recuerdo para volver a ver.")}</p></div></article>`).join("") + '</div>';
    }
    return '<div class="gallery-grid gallery-grid--favorites">' + items.map((item, index) => `<button type="button" class="favorite-card" data-favorite-index="${index}"><span class="favorite-icon" aria-hidden="true">${escapeHtml(item.icon || "✦")}</span><span><small>${escapeHtml(item.label || "Algo especial")}</small><b>${escapeHtml(item.value || "Un detalle que hace bonito tu universo.")}</b></span><i aria-hidden="true">✦</i></button>`).join("") + '</div>';
  }
  function showGallery(initialCategory) {
    document.getElementById("galleryOverlay")?.remove();
    const opener = document.activeElement;
    const categories = [
      ["favorites", "GUSTOS"], ["photos", "FOTOS"], ["clips", "VIDEOS"], ["art", "ARTE"]
    ];
    const overlay = document.createElement("section");
    overlay.className = "gallery-overlay";
    overlay.id = "galleryOverlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "galleryTitle");
    overlay.dataset.category = categories.some(([key]) => key === initialCategory) ? initialCategory : "photos";
    overlay.innerHTML = `<div class="gallery-panel"><header class="gallery-header"><div><p class="gallery-eyebrow">ARCHIVO DE INVIERNO · ACCESO DE DÚO</p><h2 id="galleryTitle">Pequeñas cosas <span>que brillan.</span></h2></div><button type="button" class="gallery-close" id="closeGallery" aria-label="Cerrar archivo">×</button></header><nav class="gallery-tabs" aria-label="Categorías de recuerdos">${categories.map(([key, label]) => `<button type="button" class="gallery-tab" data-gallery-tab="${key}" aria-pressed="${key === overlay.dataset.category}">${label}</button>`).join("")}</nav><p class="gallery-description" id="galleryDescription"></p><div class="gallery-content" id="galleryContent"></div><aside class="gallery-reaction" id="galleryReaction" aria-live="polite"><img id="galleryReactionAvatar" src="assets/agents/chamber.png" alt=""><div><span id="galleryReactionName">CHAMBER</span><p id="galleryReactionLine"></p></div><i aria-hidden="true">✦</i></aside></div>`;
    document.getElementById("gameShell").appendChild(overlay);
    const descriptions = {
      favorites: "Un mapa rápido de las cosas que hacen especial tu universo.",
      photos: "Fotos y momentos guardados. Toca una imagen para verla de cerca.",
      clips: "Seis recuerdos en video, cada uno en su propia pequeña cápsula.",
      art: "Tus pinturas y tus ideas, con todo el espacio que merecen."
    };
    let lightbox = null;
    function closeLightbox() { if (lightbox) { lightbox.remove(); lightbox = null; } }
    function openLightbox(category, index) {
      const items = galleryItems(category);
      if (!items[index]) return;
      closeLightbox();
      let activeIndex = index;
      lightbox = document.createElement("div");
      lightbox.className = "gallery-lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.setAttribute("aria-label", "Imagen ampliada");
      lightbox.innerHTML = '<button type="button" class="lightbox-close" aria-label="Cerrar imagen">×</button><button type="button" class="lightbox-arrow lightbox-arrow--prev" aria-label="Imagen anterior">‹</button><figure><img class="lightbox-image" alt=""><figcaption></figcaption></figure><button type="button" class="lightbox-arrow lightbox-arrow--next" aria-label="Imagen siguiente">›</button>';
      overlay.appendChild(lightbox);
      const img = lightbox.querySelector(".lightbox-image");
      const caption = lightbox.querySelector("figcaption");
      const draw = () => {
        const item = items[activeIndex];
        img.src = item.src;
        img.alt = item.alt || item.title || "Recuerdo";
        caption.textContent = item.caption || item.title || "Un recuerdo bonito";
        lightbox.querySelector(".lightbox-arrow--prev").disabled = items.length < 2;
        lightbox.querySelector(".lightbox-arrow--next").disabled = items.length < 2;
        showGalleryReaction(category, activeIndex);
      };
      lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
      lightbox.querySelector(".lightbox-arrow--prev").addEventListener("click", () => { activeIndex = (activeIndex - 1 + items.length) % items.length; draw(); });
      lightbox.querySelector(".lightbox-arrow--next").addEventListener("click", () => { activeIndex = (activeIndex + 1) % items.length; draw(); });
      lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
      draw();
      lightbox.querySelector(".lightbox-close").focus();
    }
    function setCategory(category) {
      overlay.dataset.category = category;
      overlay.querySelectorAll("[data-gallery-tab]").forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.galleryTab === category)));
      document.getElementById("galleryDescription").textContent = descriptions[category];
      document.getElementById("galleryContent").innerHTML = galleryMarkup(category);
      showGalleryReaction(category, 0);
      overlay.querySelector(".gallery-content").scrollTop = 0;
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        if (lightbox) closeLightbox();
        else closeGallery();
        event.stopPropagation();
      } else if (lightbox && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        lightbox.querySelector(event.key === "ArrowLeft" ? ".lightbox-arrow--prev" : ".lightbox-arrow--next").click();
        event.stopPropagation();
      }
    }
    function closeGallery() {
      closeLightbox();
      overlay.remove();
      document.removeEventListener("keydown", onKeyDown, true);
      if (opener && typeof opener.focus === "function") opener.focus();
    }
    overlay.querySelector("#closeGallery").addEventListener("click", closeGallery);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) closeGallery(); });
    overlay.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-gallery-tab]");
      if (tab) { setCategory(tab.dataset.galleryTab); return; }
      const image = event.target.closest("[data-gallery-image]");
      if (image) { openLightbox(overlay.dataset.category, Number(image.dataset.galleryImage)); return; }
      const favorite = event.target.closest("[data-favorite-index]");
      if (favorite) showGalleryReaction("favorites", Number(favorite.dataset.favoriteIndex));
    });
    overlay.addEventListener("play", (event) => {
      if (event.target.matches("video[data-video-index]")) showGalleryReaction("clips", Number(event.target.dataset.videoIndex));
    }, true);
    document.addEventListener("keydown", onKeyDown, true);
    setCategory(overlay.dataset.category);
    overlay.querySelector("#closeGallery").focus();
  }

  function showFinal() {
    currentSceneMode = "final";
    chapterReady = false;
    showDialogue();
    document.getElementById("hudStatus").textContent = "MISIÓN COMPLETADA · GRACIAS, DÚO";
    document.getElementById("hudChapter").textContent = "MENSAJE DESCIFRADO";
    const paragraphs = Array.isArray(content.letterParagraphs) ? content.letterParagraphs : ["Que tengas una Navidad llena de momentos bonitos y un año nuevo con muchos motivos para sonreír."];
    const recipient = escapeHtml(content.recipient || "Agente especial");
    const title = escapeHtml(content.letterTitle || "Feliz Navidad");
    const sender = escapeHtml(content.sender || "Tu compañero de dúo");
    sceneRoot.innerHTML = `<section class="scene scene--final" aria-label="Carta de Navidad"><div class="letter-scene"><div class="letter-snow-glow" aria-hidden="true">✧</div><p class="letter-overline">MENSAJE DESCIFRADO <i>·</i> SOLO PARA TI</p><article class="letter-card" id="letterCard" role="button" tabindex="0" aria-pressed="false" aria-label="Abrir la carta de Navidad"><div class="letter-card-inner"><div class="letter-face letter-front"><img src="assets/art/portada-carta.png" alt="Dibujo en blanco y negro de Fade y Chamber abrazándose, portada de la carta"><span class="letter-front-shade" aria-hidden="true"></span><span class="letter-front-label"><small>UNA CARTA · UN DESEO</small><b>Para ti, agente especial</b></span><span class="letter-front-seal" aria-hidden="true">♡</span></div><div class="letter-face letter-back"><div class="letter-back-scroll"><p class="eyebrow"><i></i> MENSAJE DESCIFRADO <em>·</em> SOLO PARA TI</p><h1 class="letter-title">${title},<br><span>${recipient}.</span></h1><div class="final-message">${paragraphs.map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join("")}</div><div class="final-signature"><span>Con mucho cariño,</span><strong>${sender}</strong></div><span class="letter-back-mark">✧</span></div></div></div></article><p class="letter-hint" id="letterHint">TOCA LA PORTADA PARA ABRIR LA CARTA</p><button class="final-replay" id="replayMission" type="button">↺ &nbsp; VOLVER A RECORRER LA MISIÓN</button></div></section>`;
    const letter = document.getElementById("letterCard");
    const flipLetter = () => {
      const opened = letter.classList.toggle("is-flipped");
      letter.setAttribute("aria-pressed", String(opened));
      letter.setAttribute("aria-label", opened ? "Cerrar la carta de Navidad" : "Abrir la carta de Navidad");
      document.getElementById("letterHint").textContent = opened ? "TOCA DE NUEVO PARA VOLVER A LA PORTADA" : "TOCA LA PORTADA PARA ABRIR LA CARTA";
      setMessage("chamber", opened ? "Carta abierta. Léela a tu ritmo, agente; la escribí con mucho cariño." : "La portada es nuestra misión favorita. Tócala cuando estés lista para leer el mensaje.");
    };
    letter.addEventListener("click", flipLetter);
    letter.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); flipLetter(); }
    });
    document.getElementById("replayMission").addEventListener("click", () => {
      completed.clear(); memoryDeal = null; saveProgress(); updateProgress();
      runTransition("REINICIANDO AVENTURA", renderIntro, 850);
    });
    dialogueQueue = [["fade", "Que este pequeño viaje te acompañe con una sonrisa, cuando quieras volver."], ["chamber", "Feliz Navidad. Me alegra compartir esta aventura contigo."]];
    setMessage("chamber", "Cinco estrellas, una constelación y un deseo sencillo: que el próximo año te trate tan bonito como tú mereces.");
    updateDialogueButton();
  }

  function toggleSnow() {
    const enabled = !document.body.classList.contains("snow-off");
    document.body.classList.toggle("snow-off", enabled);
    const button = document.getElementById("snowToggle");
    button.setAttribute("aria-pressed", String(!enabled));
    button.setAttribute("aria-label", enabled ? "Encender nieve" : "Apagar nieve");
    try { localStorage.setItem(settings.snow, enabled ? "off" : "on"); } catch (error) { /* La vista sigue funcionando sin almacenamiento. */ }
  }
  const notes = [659.25, 783.99, 987.77, 783.99, 698.46, 587.33, 523.25, 587.33];
  function playNote(frequency, time, duration) {
    if (!audioContext) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, time);
    gain.gain.setValueAtTime(.0001, time);
    gain.gain.exponentialRampToValueAtTime(.035, time + .035);
    gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    osc.connect(gain); gain.connect(audioContext.destination);
    osc.start(time); osc.stop(time + duration + .04);
  }
  function melodyLoop() {
    if (!musicActive || !audioContext) return;
    const now = audioContext.currentTime + .04;
    notes.forEach((note, index) => playNote(notes[(noteCursor + index) % notes.length], now + index * .52, .5));
    noteCursor = (noteCursor + notes.length) % notes.length;
    musicTimer = window.setTimeout(melodyLoop, notes.length * 520);
  }
  async function toggleMusic() {
    const button = document.getElementById("musicToggle");
    if (musicActive) {
      musicActive = false; window.clearTimeout(musicTimer); document.body.classList.remove("music-active");
      button.setAttribute("aria-pressed", "false"); button.setAttribute("aria-label", "Activar música");
      if (audioContext) await audioContext.suspend();
      return;
    }
    try {
      const AudioContextType = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextType) throw new Error("Audio no disponible");
      if (!audioContext) audioContext = new AudioContextType();
      await audioContext.resume(); musicActive = true; noteCursor = 0; melodyLoop();
      document.body.classList.add("music-active"); button.setAttribute("aria-pressed", "true"); button.setAttribute("aria-label", "Apagar música");
    } catch (error) { toastMessage("Este navegador no permite activar la melodía."); }
  }

  function initialize() {
    createWorld(); updateProgress(); renderIntro();
    document.getElementById("gameShell").addEventListener("click", (event) => {
      const opener = event.target.closest("[data-open-gallery]");
      if (opener) showGallery(opener.dataset.openGallery);
    });
    document.getElementById("snowToggle").addEventListener("click", toggleSnow);
    document.getElementById("musicToggle").addEventListener("click", toggleMusic);
    nextButton.addEventListener("click", advanceDialogue);
    document.getElementById("brandLink").addEventListener("click", (event) => { event.preventDefault(); showIntro(); });
  }
  initialize();
})();
