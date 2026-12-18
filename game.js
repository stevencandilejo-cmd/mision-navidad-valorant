(function () {
  "use strict";

  const content = window.giftContent || {};
  const chapterIds = ["universe", "moments", "art", "duo", "wishes"];
  const storageKey = "estrella-polar-progress-v2";
  const settings = { snow: "estrella-polar-snow-v1", effects: "estrella-polar-effects-v1" };
  const agentNames = Object.assign({ chamber: "Misumi · Chamber", fade: "Radianita · Fade" }, content.playerNames || {});
  const chapters = [
    { id: "universe", number: "01", title: "Hay recuerdos", highlight: "escondidos por aquí.", desc: "Me traje cuatro fotos nuestras para jugar a encontrar sus parejas. Voltea las cartas y mira lo que aparece; si te confundes, no pasa nada, ¿sí?", goal: "ENCUENTRA LAS 4 PAREJAS", type: "memory", color: "rgba(147,220,207,.18)", label: "RASTRO DE RECUERDOS", memory: [0, 1, 2, 3, 0, 1, 2, 3], lines: [["fade", "Hay una señal escondida en cada carta. Ojo: algunas son recuerdos que quizá te hagan sonreír."], ["chamber", "Yo las revolví, así que si te equivocas, la culpa es mía jaja. A ver, encuentra las parejas."], ["fade", "Voltea dos cartas. Cuando coincidan, el recuerdo se queda contigo."]] },
    { id: "moments", number: "02", title: "La señal viene", highlight: "en movimiento.", desc: "Hay seis recuerdos perdidos en el sitio. Encuentra las tres señales; cada una trae dos videos que puedes reproducir aquí mismo.", goal: "RECUPERA 3 PAQUETES", type: "hunt", color: "rgba(242,205,135,.16)", label: "RASTREO DE SEÑALES", lines: [["chamber", "Mira el mapa, Radianita. Esos puntitos tienen recuerdos guardados; toca uno y vemos qué aparece."], ["fade", "Veo tres señales. No corras, Misumi; quiero verlos bien cuando los encontremos."], ["chamber", "Jaja, sí. Los abrimos acá mismo y seguimos rastreando juntos."]] },
    { id: "art", number: "03", title: "Tu arte dejó", highlight: "estrellas por el mapa.", desc: "Me quedé mirando tus pinturas y encontré tres destellitos escondidos entre esos cielos. Encuéntralos; yo sí me puedo quedar aquí viéndolas todo el día.", goal: "ENCUENTRA 3 DETALLES", type: "art", color: "rgba(195,157,248,.19)", label: "EL MAPA DE TUS PINTURAS", lines: [["fade", "Tus cuadros tienen un montón de detalles. Vamos a buscar los que se escondieron por aquí."], ["chamber", "No es por distraerme, pero ese gato quedó precioso. Bueno… sí me distraje un poquito jaja."], ["fade", "Toca los brillos sobre la pintura. No hay forma de equivocarse."]] },
    { id: "duo", number: "04", title: "Operación", highlight: "Michito MVP.", desc: "Radianita nos dejó una foto de su jefe en el mapa. Encuentra tres cositas escondidas y dile que estamos listos para entrar al squad.", goal: "BUSCA AL JEFE DEL SQUAD", type: "duo", color: "rgba(115,215,213,.17)", label: "RECLUTAMIENTO FELINO", lines: [["fade", "Le dibujé corazones arriba para que supiera cuánto lo queremos."], ["chamber", "Ese michi tiene mirada de quien ya decidió que esta es su casa. Me cae bien."], ["fade", "Busca tres señales en la foto. La última creo que la puso él, para negociar premios."]] },
    { id: "wishes", number: "05", title: "Antes de irnos…", highlight: "tres cosas bonitas.", desc: "Ya casi acaba la misión. Elige tres estrellas para guardar deseos para ti; este árbol se queda brillando por si vuelves.", goal: "ELIGE 3 ESTRELLAS", type: "wishes", color: "rgba(255,194,174,.17)", label: "ÁRBOL DE NAVIDAD · SOLO PARA TI", lines: [["fade", "Esta parte es suavecito. Nada de ganar o perder; solo piensa en lo que te gustaría para ti."], ["chamber", "Yo voy a pedir que tengas días tranquilos, ideas bonitas y gente que te cuide bien."], ["fade", "Elige tres lucecitas. La misión puede esperar un ratito."]] }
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
  let memoryDeal = null;
  let effectsActive = true;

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
    if (speaker === "fade") return agentNames.fade.toUpperCase();
    if (speaker === "chamber") return agentNames.chamber.toUpperCase();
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
    document.getElementById("speakerTag").textContent = speaker === "fade" ? "RADIANITA EN EL CANAL · FADE" : "MISUMI EN EL CANAL · CHAMBER";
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
    try { effectsActive = localStorage.getItem(settings.effects) !== "off"; } catch (error) { /* Los efectos quedan activos en esta visita. */ }
    const effectsButton = document.getElementById("effectsToggle");
    effectsButton.setAttribute("aria-pressed", String(effectsActive));
    effectsButton.setAttribute("aria-label", effectsActive ? "Apagar efectos de sonido" : "Activar efectos de sonido");
    effectsButton.classList.toggle("is-muted", !effectsActive);
  }

  function renderIntro() {
    currentSceneMode = "intro";
    hideDialogue();
    const percent = completed.size / chapters.length;
    sceneRoot.innerHTML = `
      <section class="scene scene--intro" id="inicio" aria-label="Inicio de la aventura">
        <div class="intro-copy">
          <p class="eyebrow"><i></i> REGALO DE NAVIDAD <em>·</em> 2026 <b class="eyebrow-live">● EN LÍNEA</b></p>
          <h1 class="intro-title">EY,<br><span>RADIANITA.</span></h1>
          <div class="intro-briefing"><div class="briefing-head"><span>MENSAJE DE TU DÚO</span><b>♥ RECIBIDO</b></div><p class="intro-deck">${escapeHtml(content.introLine || "Te preparé esta misión con cariño. Ponte cómoda y disfruta, agente.")}</p></div>
          <div class="intro-meta"><span><b>01</b> 5 RETOS CORTITOS</span><span><b>02</b> RECUERDOS Y ARTE</span><span><b>03</b> UNA CARTA AL FINAL</span></div>
          <div class="intro-actions"><button class="launch-button" id="startMission" type="button"><span>${percent ? "SEGUIR LA MISIÓN" : "ENTRAR A LA MISIÓN"}</span><b aria-hidden="true">↗</b></button></div>
          <p class="intro-foot"><span>MISUMI · CHAMBER · ORO 2</span><span>TODO LO QUE VAS A VER ESTÁ DENTRO DEL JUEGO ♡</span></p>
        </div>
        <div class="intro-constellation" aria-hidden="true">
          <div class="constellation-core"></div><div class="portal-sweep"></div><i class="orbit-gem orbit-gem--a"></i><i class="orbit-gem orbit-gem--b"></i><i class="orbit-gem orbit-gem--c"></i>
          <img class="portrait-hero portrait-hero--fade" src="assets/agents/fade.png" alt="">
          <img class="portrait-hero portrait-hero--chamber" src="assets/agents/chamber.png" alt="">
          <span class="intro-orbit-label">PARTIDA PERSONALIZADA · RADIANITA</span>
          <span class="agent-callout agent-callout--fade"><b>RADIANITA · FADE</b><small>VA CONTIGO</small></span><span class="agent-callout agent-callout--chamber"><b>MISUMI · CHAMBER</b><small>TE ECHA PORRAS</small></span>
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
    playSfx("warp");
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
    armAudio().then(() => playSfx("launch")).catch(() => {});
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
    return `<div class="board-orbit" aria-hidden="true"></div><div class="board-aura" aria-hidden="true"></div><section class="game-board" aria-label="Mini juego: ${escapeHtml(chapter.label)}"><div class="board-topline"><span class="board-channel"><i></i>${escapeHtml(chapter.label)}</span><b class="round-status" id="boardStep">RONDA ACTIVA</b></div><div class="board-body">${body}</div><div class="board-footer"><span>${footer}</span><span class="board-footer-seal">RADIANITA <i>×</i> MISUMI</span></div></section>`;
  }
  function renderChapter(index) {
    currentChapter = index;
    chapterReady = completed.has(chapters[index].id);
    currentSceneMode = "chapter";
    const chapter = chapters[index];
    showDialogue();
    document.getElementById("hudStatus").textContent = "CANAL PRIVADO · ABIERTO";
    document.getElementById("hudChapter").textContent = "MISIÓN " + chapter.number + " · 05";
    const body = `<div class="scene-number"><b>${chapter.number}</b><i></i> MISIÓN ${chapter.number} <em>/</em> 05</div><h1 class="scene-title">${chapter.title}<br><span>${chapter.highlight}</span></h1><p class="scene-description">${chapter.desc}</p><div class="objective-line"><b>✦</b><span>OBJETIVO</span><strong>${chapter.goal}</strong></div><div class="mission-loadout"><span><i>♧</i> RADIANITA <b>PLATA 3</b></span><span><i>◈</i> MISUMI <b>ORO 2</b></span></div><div class="mission-route"><span>RUTA DE LA MISIÓN</span><div>${chapters.map((item, routeIndex) => `<i class="${routeIndex < index ? "is-cleared" : routeIndex === index ? "is-current" : ""}" title="Misión ${routeIndex + 1}"></i>`).join("")}</div></div>`;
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
    else if (chapter.type === "hunt") renderSignalHunt(chapter);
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
      playSfx("victory");
      showOutcome("victory");
    } else {
      dialogueQueue = [];
      setMessage("chamber", "Esta ruta ya la jugamos, Radianita. Si quieres, la puedes recorrer otra vez desde el inicio.");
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
    screen.innerHTML = `<div class="outcome-scanlines" aria-hidden="true"></div><div class="outcome-grid" aria-hidden="true"></div><div class="outcome-burst" aria-hidden="true"></div><div class="outcome-content"><div class="outcome-agent"><img src="assets/agents/chamber.png" alt=""><span>${escapeHtml(agentNames.chamber.toUpperCase())} <i>·</i> ORO 2</span></div><p class="outcome-kicker">${victory ? "ESA RONDA ES TUYA" : "UY… ESA NO CONTABA"}</p><h2 id="outcomeTitle">${victory ? "¡VICTORIA!" : "DERROTA"}<i>${victory ? "✦" : "↻"}</i></h2><div class="outcome-message"><span>${escapeHtml(agentNames.chamber.toUpperCase())} <i>·</i> VOZ DE DÚO</span><p class="outcome-quote">${escapeHtml(quote)}</p></div><p class="outcome-subline">${victory ? "Plata 3, Oro te está esperando. Yo te hago barra desde Oro 2 jaja." : "Las estrellas que ya juntaste no se pierden. Respira, aquí sigo; le damos otra cuando quieras."}</p><button class="outcome-action" id="outcomeAction" type="button">${victory ? "¡VAMOS A LA SIGUIENTE!" : "VA, OTRA VEZ"}<span aria-hidden="true">↗</span></button><small class="outcome-foot">${victory ? "UNA MÁS PARA TU CONSTELACIÓN" : "NO SE BORRA NADA DE LO QUE YA GANASTE"}</small></div>`;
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
    const photos = Array.isArray(content.photos) ? content.photos : [];
    mountBoard(chapter, '<div class="memory-grid" id="memoryGrid">' + symbols.map((photoIndex, index) => {
      const photo = photos[photoIndex] || {};
      return '<button class="memory-card" type="button" data-symbol="' + photoIndex + '" data-index="' + index + '" aria-label="Recuerdo oculto ' + (index + 1) + '"><span aria-hidden="true">✦</span><img src="' + escapeHtml(photo.src || "") + '" alt="" loading="lazy"></button>';
    }).join("") + '</div><div class="board-status" id="boardStatus"><span>Recuerdos encontrados</span><strong id="memoryCount">0 / 4</strong></div><div class="memory-reveal" id="memoryReveal" aria-live="polite"><span>ARCHIVO PERSONAL · TOCA UNA CARTA</span><p>Hay recuerdos tuyos escondidos entre la nieve.</p></div>', "VOLTEA LAS CARTAS · CADA PAREJA GUARDA UNA HISTORIA");
    let first = null;
    let locked = false;
    let pairs = 0;
    let misses = 0;
    document.querySelectorAll(".memory-card").forEach((button) => button.addEventListener("click", () => {
      if (locked || button.classList.contains("is-open") || button.classList.contains("is-match")) return;
      button.classList.add("is-open");
      playSfx("flip");
      button.setAttribute("aria-label", "Recuerdo " + (Number(button.dataset.symbol) + 1));
      if (!first) { first = button; return; }
      if (first.dataset.symbol === button.dataset.symbol) {
        first.classList.add("is-match"); button.classList.add("is-match");
        const photoIndex = Number(button.dataset.symbol);
        const photo = photos[photoIndex] || {};
        const reaction = content.reactions && content.reactions.photos && content.reactions.photos[photoIndex] || photo.caption || "Este recuerdo se queda en la misión.";
        first.setAttribute("aria-label", "Pareja encontrada: " + (photo.alt || "recuerdo"));
        button.setAttribute("aria-label", "Pareja encontrada: " + (photo.alt || "recuerdo"));
        first.disabled = true; button.disabled = true; first = null; pairs += 1;
        playSfx("match");
        document.getElementById("memoryCount").textContent = pairs + " / 4";
        document.getElementById("memoryReveal").innerHTML = '<img src="' + escapeHtml(photo.src || "") + '" alt="' + escapeHtml(photo.alt || "Recuerdo encontrado") + '"><div><span>RECUERDO RECUPERADO · 0' + pairs + '</span><p>' + escapeHtml(photo.caption || "Un recuerdo bonito que se queda aquí.") + '</p></div>';
        setMessage("chamber", reaction);
        if (pairs === 4) { memoryDeal = null; finishChapter(false); }
      } else {
        locked = true;
        first = null;
        misses += 1;
        playSfx("miss");
        const lines = ["Uy, esas no eran. Yo las mezclé, así que cero culpa tuya jaja.", "Casi, Radianita. Si yo estuviera al lado te pasaba una pista… bueno, sí te la paso: mira las fotos con calma.", "Jajaja, ahora sí me hice bolas yo. Respira y en la revancha buscamos juntas las que faltan."];
        setMessage("chamber", lines[Math.min(misses - 1, lines.length - 1)]);
        if (misses >= 3) {
          window.setTimeout(() => showOutcome("defeat"), 620);
          window.setTimeout(() => {
            document.querySelectorAll('.memory-card:not(.is-match)').forEach((card) => card.classList.remove("is-open"));
          }, 540);
          return;
        }
        window.setTimeout(() => {
          document.querySelectorAll('.memory-card:not(.is-match)').forEach((card) => {
            if (card.classList.contains("is-open")) {
              card.classList.remove("is-open");
              card.setAttribute("aria-label", "Recuerdo oculto " + (Number(card.dataset.index) + 1));
            }
          });
          locked = false;
        }, 850);
      }
    }));
  }
  function renderSignalHunt(chapter) {
    const clips = Array.isArray(content.clips) ? content.clips : [];
    const points = [[18,31],[70,20],[45,70]];
    mountBoard(chapter, '<div class="signal-hunt"><div class="signal-map" id="signalMap"><div class="signal-map-readout"><span>MAPA DE SEÑAL</span><b id="signalReadout">3 PUNTOS ACTIVOS</b></div><i class="signal-map-route"></i>' + points.map((point, index) => '<button class="signal-beacon" type="button" data-signal="' + index + '" style="--signal-x:' + point[0] + '%;--signal-y:' + point[1] + '%" aria-label="Revisar señal ' + (index + 1) + '"><span>' + String(index + 1).padStart(2, "0") + '</span><i>✦</i></button>').join("") + '<div class="signal-map-coords">POLAR SITE · SECTOR ' + (Math.floor(Math.random() * 8) + 1) + '</div></div><div class="signal-packet" id="signalPacket" hidden></div></div><div class="board-status"><span>Paquetes recuperados</span><strong id="signalCount">0 / 3</strong></div>', "BUSCA LOS PULSOS · CADA UNO GUARDA DOS VIDEOS");
    let packetIndex = 0;
    let opening = false;
    const foundSignals = new Set();
    const map = document.getElementById("signalMap");
    const packet = document.getElementById("signalPacket");
    const count = document.getElementById("signalCount");
    const beacons = Array.from(document.querySelectorAll(".signal-beacon"));
    beacons.forEach((beacon) => beacon.addEventListener("click", () => {
      const signalIndex = Number(beacon.dataset.signal);
      if (opening || foundSignals.has(signalIndex)) return;
      opening = true;
      playSfx("ping");
      foundSignals.add(signalIndex);
      beacon.classList.add("is-found");
      beacon.disabled = true;
      map.hidden = true;
      const firstClipIndex = signalIndex * 2;
      const pair = clips.slice(firstClipIndex, firstClipIndex + 2);
      let visibleClip = 0;
      function drawPacket() {
        const clip = pair[visibleClip] || {};
        const clipIndex = firstClipIndex + visibleClip;
        const title = clip.title || "Recuerdo recuperado";
        packet.innerHTML = '<div class="packet-head"><span>ARCHIVO RECUPERADO · 0' + (packetIndex + 1) + '</span><b>SEÑAL LIMPIA ✦</b></div><div class="found-clip" id="foundClip"><div class="clip-hud"><span>MEMORIA <b>' + String(visibleClip + 1).padStart(2, "0") + '</b> / 02</span><span>ARCHIVO ' + String(clipIndex + 1).padStart(2, "0") + ' · PERSONAL</span></div><video src="' + escapeHtml(clip.src || "") + '" controls playsinline preload="metadata" aria-label="' + escapeHtml(title) + '" data-clip-index="' + clipIndex + '"></video><p><b>' + escapeHtml(title) + '</b><span>' + escapeHtml(clip.caption || "Un recuerdo que quería guardar contigo.") + '</span></p></div><div class="packet-actions">' + (pair.length > 1 ? '<button class="packet-watch-next" type="button" id="packetWatchNext">' + (visibleClip === 0 ? "VER EL OTRO RECUERDO" : "VOLVER AL PRIMERO") + '<i>↻</i></button>' : '') + '<button class="packet-next" type="button" id="packetNext">' + (packetIndex === 2 ? "YA ESTÁN A SALVO · TERMINAR" : "SEGUIR EL RASTRO · 0" + (packetIndex + 2)) + '<i>↗</i></button></div>';
        const video = packet.querySelector("video");
        video.addEventListener("play", () => {
          setMessage("chamber", clip.caption || "Este también lo quería guardar contigo.");
          playSfx("play");
        });
        document.getElementById("packetWatchNext")?.addEventListener("click", () => {
          video.pause();
          visibleClip = (visibleClip + 1) % pair.length;
          playSfx("flip");
          drawPacket();
        });
        document.getElementById("packetNext").addEventListener("click", () => {
          packet.querySelectorAll("video").forEach((item) => item.pause());
          packetIndex += 1;
          if (packetIndex >= 3) { finishChapter(false); return; }
          packet.hidden = true;
          map.hidden = false;
          opening = false;
          document.getElementById("signalReadout").textContent = (3 - foundSignals.size) + " PUNTOS ACTIVOS";
          setMessage("fade", ["Una señal menos. Queda otra guardada por ahí.", "El último pulso está en el mapa. Yo te sigo, Misumi."][packetIndex - 1]);
          playSfx("ping");
        });
      }
      drawPacket();
      packet.hidden = false;
      packet.classList.remove("is-revealing"); void packet.offsetWidth; packet.classList.add("is-revealing");
      setMessage("chamber", ["Ya apareció el primero. ¿Ves? Todo este tiempo guardando videos como si fuera un agente secreto jaja.", "Otro paquete recuperado. Este también lo quería dejar aquí para ti.", "Última señal. Mira nomás todo lo que hemos ido guardando sin darnos cuenta."][packetIndex]);
      playSfx("reveal");
      count.textContent = foundSignals.size + " / 3";
    }));
  }
  function renderArtGame(chapter) {
    const art = Array.isArray(content.artworks) ? content.artworks : [];
    const primary = art[0] || {};
    const secondary = art[1] || {};
    const targets = [
      { x: 36, y: 72, clue: "la mariposa que se coló en el atardecer", line: "Hasta la mariposa quiso salir en tu cuadro. Te quedó precioso, Radianita." },
      { x: 26, y: 83, clue: "el gatito negro mirando el cielo", line: "Ese gatito viendo el cielo… no sé, tiene algo que dan ganas de quedarse un rato ahí." },
      { x: 75, y: 83, clue: "el gatito blanco bajo la luna", line: "Los dos cielos y los dos gatitos. Se nota todo el cariño que le pusiste a estas pinturas." }
    ];
    mountBoard(chapter, '<div class="art-hunt"><div class="art-hunt-gallery"><figure class="art-piece art-piece--main"><img src="' + escapeHtml(primary.src || "") + '" alt="' + escapeHtml(primary.alt || "Pintura de gatitos al atardecer") + '"><figcaption><span>LIENZO 01</span> · TU UNIVERSO</figcaption>' + targets.map((target, index) => '<button class="art-spark" type="button" data-art-detail="' + index + '" style="--hot-x:' + target.x + '%;--hot-y:' + target.y + '%" aria-label="Encontrar detalle: ' + escapeHtml(target.clue) + '"><i>✦</i></button>').join("") + '</figure><figure class="art-piece art-piece--side"><img src="' + escapeHtml(secondary.src || "") + '" alt="' + escapeHtml(secondary.alt || "Pintura de un gato bajo las estrellas") + '"><figcaption><span>LIENZO 02</span> · OTRO MUNDO TUYO</figcaption></figure></div><div class="art-hunt-log"><div class="hunt-log-head"><span>DETALLES ENCONTRADOS</span><b id="artCount">00 / 03</b></div><p id="artHint">Busca los destellos escondidos dentro de tus pinturas.</p><div class="art-clues">' + targets.map((target, index) => '<span id="artClue' + index + '">◇ ' + (index + 1) + ' · ???</span>').join("") + '</div></div></div><div class="board-status"><span>Tu arte, en primera fila</span><strong id="boardStatusCount">✦ ✦ ✦</strong></div>', "EXPLORA TUS LIENZOS · TOCA LOS DESTELLOS");
    let found = 0;
    document.querySelectorAll(".art-spark").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.artDetail);
      if (button.disabled) return;
      button.disabled = true; button.classList.add("is-found"); found += 1;
      document.getElementById("artCount").textContent = String(found).padStart(2, "0") + " / 03";
      document.getElementById("artClue" + index).textContent = "✦ " + (index + 1) + " · " + targets[index].clue;
      document.getElementById("artClue" + index).classList.add("is-found");
      document.getElementById("artHint").textContent = targets[index].line;
      document.getElementById("boardStatusCount").textContent = found + " / 3";
      setMessage(index === 2 ? "fade" : "chamber", targets[index].line);
      playSfx("reveal");
      if (found === 3) {
        document.getElementById("artHint").textContent = (primary.note || "Qué bonito lo que haces. Sigue pintando.") + " Esta parte tenía que estar en tu misión.";
        finishChapter(false);
      }
    }));
  }
  function renderDuoGame(chapter) {
    const photo = (Array.isArray(content.photos) ? content.photos[3] : {}) || {};
    const finds = [
      { x: 50, y: 12, clue: "dos corazoncitos" , line: "Esos corazoncitos ya lo dicen todo. El michi sabe que aquí lo quieren un montón." },
      { x: 48, y: 29, clue: "la mirada del jefe", line: "Esa mirada es de capitán. No sé si nos está aprobando o esperando que le sirvamos algo jaja." },
      { x: 55, y: 93, clue: "su sello oficial", line: "Listo, queda reclutado. Aunque creo que él nos reclutó primero." }
    ];
    mountBoard(chapter, '<div class="cat-hunt"><div class="cat-photo-wrap"><img src="' + escapeHtml(photo.src || "") + '" alt="' + escapeHtml(photo.alt || "El gato negro del squad") + '">' + finds.map((find, index) => '<button class="cat-find" type="button" data-cat-find="' + index + '" style="--hot-x:' + find.x + '%;--hot-y:' + find.y + '%" aria-label="Buscar ' + escapeHtml(find.clue) + '"><i>✦</i></button>').join("") + '</div><div class="cat-mission-panel"><span>OBJETIVO DE DÚO · SQUAD FELINO</span><h3 id="catHint">¿Dónde dejó las pistas el capitán?</h3><div class="cat-find-list">' + finds.map((find, index) => '<b id="catClue' + index + '">◇ ' + (index + 1) + ' · POR ENCONTRAR</b>').join("") + '</div><p><strong id="catCount">00 / 03</strong> señales encontradas</p></div></div><div class="board-status"><span>Estado del reclutamiento</span><strong id="catStatus">PENDIENTE</strong></div>', "BUSCA LOS TRES SELLOS DEL GATO · SIN PRISA");
    let found = 0;
    document.querySelectorAll(".cat-find").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.catFind);
      if (button.disabled) return;
      button.disabled = true; button.classList.add("is-found"); found += 1;
      document.getElementById("catCount").textContent = String(found).padStart(2, "0") + " / 03";
      document.getElementById("catClue" + index).textContent = "✦ " + (index + 1) + " · " + finds[index].clue.toUpperCase();
      document.getElementById("catClue" + index).classList.add("is-found");
      document.getElementById("catHint").textContent = finds[index].line;
      document.getElementById("catStatus").textContent = found === 3 ? "RECLUTADO ✦" : "BUSCANDO…";
      setMessage(index === 1 ? "fade" : "chamber", finds[index].line);
      playSfx("match");
      if (found === 3) finishChapter(false);
    }));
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
      playSfx("wish");
      document.getElementById("wishText").textContent = wishes[indices[index] % wishes.length];
      document.getElementById("wishCount").textContent = "DESEOS ELEGIDOS · " + selected.size + " / 3";
      const tree = document.querySelector(".wish-tree-art");
      tree.animate([{ filter: "brightness(1) drop-shadow(0 0 18px rgba(125,236,203,.23))" }, { filter: "brightness(1.35) drop-shadow(0 0 38px rgba(255,225,165,.7))" }, { filter: "brightness(1) drop-shadow(0 0 18px rgba(125,236,203,.23))" }], { duration: 800 });
      setMessage(index === 1 ? "chamber" : "fade", ["Un deseo luminoso para tu camino.", "Sí. Que este año te acerque a lo que te hace feliz.", "Y que nunca te falten motivos para creer en todas tus ideas."][selected.size - 1]);
      if (selected.size === 3) finishChapter(false);
    }));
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
    sceneRoot.innerHTML = `<section class="scene scene--final" aria-label="Carta de Navidad"><div class="letter-scene"><div class="letter-snow-glow" aria-hidden="true">✧</div><p class="letter-overline">MENSAJE DESCIFRADO <i>·</i> SOLO PARA TI</p><article class="letter-card" id="letterCard" role="button" tabindex="0" aria-pressed="false" aria-label="Abrir la carta de Navidad"><div class="letter-card-inner"><div class="letter-face letter-front"><img src="assets/art/portada-carta.png" alt="Dibujo en blanco y negro de Fade y Chamber abrazándose, portada de la carta"><span class="letter-front-shade" aria-hidden="true"></span><span class="letter-front-label"><small>UNA CARTA · UN DESEO</small><b>Para ti, Radianita</b></span><span class="letter-front-seal" aria-hidden="true">♡</span></div><div class="letter-face letter-back"><div class="letter-back-scroll"><p class="eyebrow"><i></i> MENSAJE DESCIFRADO <em>·</em> SOLO PARA TI</p><h1 class="letter-title">${title},<br><span>${recipient}.</span></h1><div class="final-message">${paragraphs.map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join("")}</div><div class="final-signature"><span>Con mucho cariño,</span><strong>${sender}</strong></div><span class="letter-back-mark">✧</span></div></div></div></article><p class="letter-hint" id="letterHint">TOCA LA PORTADA PARA ABRIR LA CARTA</p><button class="final-replay" id="replayMission" type="button">↺ &nbsp; VOLVER A RECORRER LA MISIÓN</button></div></section>`;
    const letter = document.getElementById("letterCard");
    const flipLetter = () => {
      const opened = letter.classList.toggle("is-flipped");
      letter.setAttribute("aria-pressed", String(opened));
      letter.setAttribute("aria-label", opened ? "Cerrar la carta de Navidad" : "Abrir la carta de Navidad");
      document.getElementById("letterHint").textContent = opened ? "TOCA DE NUEVO PARA VOLVER A LA PORTADA" : "TOCA LA PORTADA PARA ABRIR LA CARTA";
      playSfx("letter");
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
  const soundCues = {
    launch: [523.25, 659.25, 783.99], warp: [392, 523.25, 784], flip: [783.99], match: [659.25, 987.77],
    miss: [392, 349.23], ping: [987.77, 1318.51], reveal: [523.25, 783.99, 1046.5],
    play: [587.33], wish: [659.25, 880], victory: [523.25, 659.25, 783.99, 1046.5], letter: [523.25, 392, 659.25], toggle: [783.99]
  };
  async function armAudio() {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) throw new Error("Audio no disponible");
    if (!audioContext) audioContext = new AudioContextType();
    if (audioContext.state !== "running") await audioContext.resume();
    return audioContext;
  }
  function playSfx(kind) {
    if (!effectsActive || !audioContext) return;
    const emit = () => {
      if (!effectsActive || !audioContext || audioContext.state !== "running") return;
      const cue = soundCues[kind] || soundCues.ping;
      const startAt = audioContext.currentTime + .015;
      cue.forEach((frequency, index) => {
        const when = startAt + index * .075;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const duration = kind === "victory" || kind === "launch" ? .23 : .14;
        osc.type = kind === "miss" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(frequency, when);
        gain.gain.setValueAtTime(.0001, when);
        gain.gain.exponentialRampToValueAtTime(kind === "victory" ? .048 : .027, when + .018);
        gain.gain.exponentialRampToValueAtTime(.0001, when + duration);
        osc.connect(gain); gain.connect(audioContext.destination);
        osc.start(when); osc.stop(when + duration + .02);
      });
    };
    if (audioContext.state === "running") emit();
    else audioContext.resume().then(emit).catch(() => {});
  }
  function toggleEffects() {
    effectsActive = !effectsActive;
    const button = document.getElementById("effectsToggle");
    button.setAttribute("aria-pressed", String(effectsActive));
    button.setAttribute("aria-label", effectsActive ? "Apagar efectos de sonido" : "Activar efectos de sonido");
    button.classList.toggle("is-muted", !effectsActive);
    try { localStorage.setItem(settings.effects, effectsActive ? "on" : "off"); } catch (error) { /* El control se mantiene durante esta visita. */ }
    if (effectsActive) armAudio().then(() => playSfx("toggle")).catch(() => toastMessage("Este navegador no permite activar los efectos."));
    else if (!musicActive && audioContext) audioContext.suspend();
  }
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
      if (!effectsActive && audioContext) await audioContext.suspend();
      return;
    }
    try {
      await armAudio(); musicActive = true; noteCursor = 0; melodyLoop();
      document.body.classList.add("music-active"); button.setAttribute("aria-pressed", "true"); button.setAttribute("aria-label", "Apagar música");
    } catch (error) { toastMessage("Este navegador no permite activar la melodía."); }
  }

  function initialize() {
    createWorld(); updateProgress(); renderIntro();
    document.getElementById("snowToggle").addEventListener("click", toggleSnow);
    document.getElementById("musicToggle").addEventListener("click", toggleMusic);
    document.getElementById("effectsToggle").addEventListener("click", toggleEffects);
    nextButton.addEventListener("click", advanceDialogue);
    document.getElementById("brandLink").addEventListener("click", (event) => { event.preventDefault(); showIntro(); });
  }
  initialize();
})();
