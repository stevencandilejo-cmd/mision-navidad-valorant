(function () {
  "use strict";

  const content = window.giftContent || {};
  const chapterIds = ["universe", "moments", "art", "duo", "wishes", "tactical", "constellation", "secret"];
  const MAIN_CHAPTER_COUNT = 7;
  const storageKey = "estrella-polar-progress-v3";
  const settings = { snow: "estrella-polar-snow-v1", effects: "estrella-polar-effects-v1" };
  const agentNames = Object.assign({ chamber: "Misumi · Chamber", fade: "Radianita · Fade" }, content.playerNames || {});
  const chapters = [
    { id: "universe", number: "01", title: "Hay recuerdos", highlight: "escondidos por aquí.", desc: "Primero toca recuperar cuatro fotos. Cuando las encuentres, ponlas en el orden en que te fueron apareciendo; esta parte sí necesita memoria, Radianita.", goal: "RECUPERA Y ORDENA 4 RECUERDOS", type: "memory", color: "rgba(147,220,207,.18)", label: "RASTRO DE RECUERDOS", reward: { icon: "♡", title: "La primera constelación", text: "Tus fotos ya tienen un lugarcito seguro en nuestro mapa." }, memory: [0, 1, 2, 3, 0, 1, 2, 3], lines: [["fade", "Una memoria está partida en dos etapas. Primero arma las parejas y luego sigue el orden que te voy a enseñar."], ["chamber", "Yo mezclé las cartas, así que si te haces bolas me toca asumir la culpa jaja. Dale, tú puedes."], ["fade", "Cuando termine la primera ronda, mira bien las fotos. La segunda prueba es de memoria, pero sin cronómetro."]] },
    { id: "moments", number: "02", title: "La señal viene", highlight: "en movimiento.", desc: "Seis videos quedaron dentro de tres paquetes. Antes de abrirlos, repite la ruta de señales que dejó el mapa; cada acierto nos acerca a otro pedacito de esta historia.", goal: "RECUERDA LA RUTA Y RECUPERA 3 PAQUETES", type: "hunt", color: "rgba(242,205,135,.16)", label: "RASTREO DE SEÑALES", reward: { icon: "▶", title: "Seis recuerdos en movimiento", text: "Los clips se quedan aquí dentro de la misión, listos para verlos juntas." }, lines: [["chamber", "Mira bien cómo parpadea el mapa, Radianita. Luego sí quiero verte presumir esa memoria jaja."], ["fade", "Las señales guardan dos videos cada una. Repite la ruta y los abrimos aquí mismo."], ["chamber", "Y no hay que correr. Prefiero verlos contigo que terminar rápido, la verdad."]] },
    { id: "art", number: "03", title: "Tu arte dejó", highlight: "estrellas por el mapa.", desc: "Tus dos pinturas esconden detalles, pero cada lienzo tiene su orden. Sigue las pistas con calma; yo ya me distraje mirando esos cielos otra vez.", goal: "DESCIFRA LA SECUENCIA DE TUS LIENZOS", type: "art", color: "rgba(195,157,248,.19)", label: "EL MAPA DE TUS PINTURAS", reward: { icon: "✎", title: "Un museo solo tuyo", text: "Tus cielos y gatitos se quedan como la obra central de la misión." }, lines: [["fade", "Voy a darte una pista por cada destello. Hay que encontrar los tres en el orden correcto."], ["chamber", "No es por distraerme, pero tus pinturas tienen algo que hace que uno se quede viéndolas. Ya me pasó otra vez jaja."], ["fade", "Toca el detalle indicado. Si fallas, respiramos y seguimos; aquí no hay reloj."]] },
    { id: "duo", number: "04", title: "Operación", highlight: "Michito MVP.", desc: "El capitán felino dejó tres señales en su foto. Sigue el orden de sus pistas para que nos deje entrar al squad; yo llevo la ofrenda, por si acaso.", goal: "RECLUTA AL JEFE DEL SQUAD", type: "duo", color: "rgba(115,215,213,.17)", label: "RECLUTAMIENTO FELINO", reward: { icon: "♧", title: "Michito, agente honorario", text: "El gato queda oficialmente en el equipo. La última palabra igual la tiene él." }, lines: [["fade", "No hay manera de apurar a un gato. Mejor vamos pista por pista."], ["chamber", "Ese michi tiene mirada de quien ya decidió que esta casa es suya. Respeto al líder."], ["fade", "Corazones, mirada y sello: sigue la secuencia y queda reclutado."]] },
    { id: "wishes", number: "05", title: "Antes de irnos…", highlight: "tres cosas bonitas.", desc: "Este árbol guarda deseos para ti. Escoge los que más te gusten y déjalos brillando; aquí no existe una respuesta incorrecta.", goal: "ELIGE 3 DESEOS PARA TU AÑO", type: "wishes", color: "rgba(255,194,174,.17)", label: "ÁRBOL DE NAVIDAD · SOLO PARA TI", reward: { icon: "★", title: "Tres buenos deseos", text: "Calma, inspiración y un año con muchas razones para sonreír." }, lines: [["fade", "Esta misión es distinta: elige lo que tú quieras, no hay nada que adivinar ni perder."], ["chamber", "Yo voy a pedirte días tranquilos, ideas bonitas y gente que te cuide bien. Sí, ya aparté mi estrella jaja."], ["fade", "Toca las luces que te hagan ilusión. La misión puede esperar un ratito."]] },
    { id: "tactical", number: "06", title: "Una jugada", highlight: "de pura confianza.", desc: "Ahora toca coordinar como dúo. Mira tres patrones cada vez y repítelos; cada ronda suma una señal nueva. Plata 3 y Oro 2, vamos a ver ese teamplay.", goal: "SUPERA 3 RONDAS DE COMUNICACIÓN", type: "tactical", color: "rgba(115,215,213,.17)", label: "PROTOCOLO DE DÚO", reward: { icon: "◈", title: "La mejor dupla del lobby", text: "Plata 3 con una ruta hacia Oro; yo hago barra desde Oro 2." }, lines: [["chamber", "Esta prueba es de coordinación, no de quién tiene más kills. Aunque si haces clutch, yo lo voy a presumir toda la semana jaja."], ["fade", "Observa los destellos y repite cada patrón. En la última ronda ya serán cinco señales."], ["chamber", "Respira, mírame un segundo y listo. Yo sigo tu ritmo."]] },
    { id: "constellation", number: "07", title: "Todo lo que juntamos", highlight: "apunta a una carta.", desc: "Ya tienes seis recuerdos. Ordénalos como fueron apareciendo en nuestra aventura y se abrirá la última señal de la campaña.", goal: "REARMA LA CONSTELACIÓN DE RECUERDOS", type: "constellation", color: "rgba(242,205,135,.18)", reward: { icon: "✉", title: "La carta que faltaba", text: "La portada ya está lista. El mensaje del reverso espera a que la abras." }, lines: [["fade", "Cada recuerdo encontró su sitio. Ahora hay que reconstruir la ruta que recorrimos."], ["chamber", "Foto, video, arte, michi, deseos y nuestra jugada de dúo. Esta sí la armamos juntos."], ["fade", "Ordena las seis piezas. Al final, todo el mapa va a señalar la carta."]] },
    { id: "secret", number: "08", title: "Una última señal", highlight: "para quien llegó hasta aquí.", desc: "Hay una bóveda extra escondida detrás de la carta. Sus pistas son más discretas: piensa en lo que te calma, en lo que creas y en las cosas que guardamos juntas.", goal: "ABRE LA BÓVEDA SECRETA", type: "secret", optional: true, color: "rgba(195,157,248,.2)", reward: { icon: "☾", title: "Final secreto · Luz de invierno", text: "Una escena bonus para celebrar todo lo que compartimos en esta misión." }, lines: [["fade", "Este reto es opcional y un poquito más difícil. No hay prisa; puedes volver a intentarlo cuando quieras."], ["chamber", "Llegaste hasta acá. Ya con eso me tienes sonriendo, pero a ver si desciframos la bóveda juntos jaja."], ["fade", "Lee las pistas y elige el recuerdo que encaja. Las estrellas anteriores no se mueven."]] }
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
  const lossCounts = new Map();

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
    const mainDone = chapters.slice(0, MAIN_CHAPTER_COUNT).filter((chapter) => completed.has(chapter.id)).length;
    progressLabel.textContent = String(mainDone).padStart(2, "0") + " / 07" + (completed.has("secret") ? " + ✦" : "");
    progressPips.innerHTML = chapters.map((chapter) => '<i class="progress-pip ' + (completed.has(chapter.id) ? "is-lit" : "") + (chapter.optional ? " is-secret" : "") + '"></i>').join("");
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
      nextLabel.textContent = currentChapter >= MAIN_CHAPTER_COUNT - 1 ? "FINAL" : "CONTINUAR";
      nextButton.disabled = false;
      nextButton.setAttribute("aria-label", currentChapter >= MAIN_CHAPTER_COUNT - 1 ? "Ver el final" : "Continuar a la siguiente escena");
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
      if (currentChapter >= MAIN_CHAPTER_COUNT - 1) showFinal();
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
          <div class="intro-meta"><span><b>01</b> 7 MISIONES EN DÚO</span><span><b>02</b> RECUERDOS, ARTE Y RETOS</span><span><b>03</b> CARTA + MISIÓN SECRETA</span></div>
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
          <span class="intro-coordinate intro-coordinate--a">38° 15' · DÚO</span><span class="intro-coordinate intro-coordinate--b">SEÑAL 01 / 07</span>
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
    const start = Math.max(0, Math.min(MAIN_CHAPTER_COUNT - 1, fromIndex || 0));
    for (let index = start; index < MAIN_CHAPTER_COUNT; index += 1) if (!completed.has(chapters[index].id)) return index;
    for (let index = 0; index < start; index += 1) if (!completed.has(chapters[index].id)) return index;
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
    const next = nextUnfinishedIndex(currentChapter + 1);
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
    document.getElementById("hudStatus").textContent = "CANAL DE DÚO · ABIERTO";
    const missionLabel = chapter.optional ? "RETO SECRETO" : "MISIÓN " + chapter.number + " · 07";
    document.getElementById("hudChapter").textContent = missionLabel;
    const body = `<div class="scene-number"><b>${chapter.number}</b><i></i> ${chapter.optional ? "BONUS" : "MISIÓN " + chapter.number} <em>/</em> ${chapter.optional ? "✦" : "07"}</div><h1 class="scene-title">${chapter.title}<br><span>${chapter.highlight}</span></h1><p class="scene-description">${chapter.desc}</p><div class="objective-line"><b>✦</b><span>OBJETIVO</span><strong>${chapter.goal}</strong></div><div class="mission-loadout"><span><i>♧</i> RADIANITA <b>PLATA 3</b></span><span><i>◈</i> MISUMI <b>ORO 2</b></span></div><div class="mission-route"><span>RUTA DE LA MISIÓN · ✦ BONUS</span><div>${chapters.map((item, routeIndex) => `<i class="${completed.has(item.id) ? "is-cleared" : routeIndex === index ? "is-current" : ""}${item.optional ? " is-secret" : ""}" title="${item.optional ? "Misión secreta" : "Misión " + item.number}"></i>`).join("")}</div></div>`;
    sceneRoot.innerHTML = `<section class="scene scene--mission" data-mission="${chapter.type}" style="--scene-glow:${chapter.color}" aria-label="${chapter.optional ? "Reto secreto" : "Misión " + chapter.number}"><div class="mission-copy-panel"><div class="scene-copy">${body}</div></div><div class="board-wrap"><div class="board-coordinate board-coordinate--one">ROUND ${chapter.number} <i>·</i> CO-OP</div><div class="board-coordinate board-coordinate--two">POLAR SITE <i>●</i> ONLINE</div><div id="boardMount"></div></div><div class="mission-crosshair" aria-hidden="true"><i></i><b></b><em></em></div></section>`;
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
    else if (chapter.type === "wishes") renderWishesGame(chapter);
    else if (chapter.type === "tactical") renderTacticalGame(chapter);
    else if (chapter.type === "constellation") renderConstellationGame(chapter);
    else renderSecretGame(chapter);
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
      const reward = chapters[currentChapter].reward;
      toastMessage((reward ? reward.icon + " " + reward.title : "Una estrella más") + " · desbloqueado");
      createSparkles();
      playSfx("victory");
      showOutcome("victory");
    } else {
      dialogueQueue = [];
      setMessage("chamber", "Esta estrella ya es nuestra, Radianita. Si quieres volver a jugar el reto, te acompaño otra vez jaja.");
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
    const chapter = chapters[currentChapter] || {};
    const quotes = victory ? (content.wins || []) : (content.losses || []);
    const attempt = (lossCounts.get(chapter.id) || 0) + 1;
    if (!victory) lossCounts.set(chapter.id, attempt);
    const quote = quotes.length ? quotes[victory ? currentChapter % quotes.length : (currentChapter + attempt - 1) % quotes.length] : (victory ? "Estrella reunida. Qué gran equipo." : "No pasa nada. Respiramos y probamos otra vez.");
    const reward = chapter.reward || {};
    const rewardMarkup = victory && reward.title ? `<div class="outcome-reward"><span>${escapeHtml(reward.icon || "✦")}</span><div><small>RECUERDO DESBLOQUEADO</small><strong>${escapeHtml(reward.title)}</strong><p>${escapeHtml(reward.text || "Una nueva pieza se queda contigo en la misión.")}</p></div></div>` : "";
    const subline = victory ? (reward.text || "La misión sigue brillando en nuestra constelación.") : "Las estrellas que ya juntaste siguen ahí. Respira; reiniciamos este reto y lo sacamos juntos.";
    const screen = document.createElement("section");
    screen.className = "outcome-screen outcome-screen--" + result;
    screen.id = "outcomeScreen";
    screen.setAttribute("role", "dialog");
    screen.setAttribute("aria-modal", "true");
    screen.setAttribute("aria-labelledby", "outcomeTitle");
    screen.innerHTML = `<div class="outcome-scanlines" aria-hidden="true"></div><div class="outcome-grid" aria-hidden="true"></div><div class="outcome-burst" aria-hidden="true"></div><div class="outcome-content"><div class="outcome-agent"><img src="assets/agents/chamber.png" alt=""><span>${escapeHtml(agentNames.chamber.toUpperCase())} <i>·</i> ORO 2</span></div><p class="outcome-kicker">${victory ? "ESA RONDA ES TUYA" : "UY… ESA NO CONTABA"}</p><h2 id="outcomeTitle">${victory ? "¡VICTORIA!" : "DERROTA"}<i>${victory ? "✦" : "↻"}</i></h2><div class="outcome-message"><span>${escapeHtml(agentNames.chamber.toUpperCase())} <i>·</i> TE HABLA MISUMI</span><p class="outcome-quote">${escapeHtml(quote)}</p></div>${rewardMarkup}<p class="outcome-subline">${escapeHtml(subline)}</p><button class="outcome-action" id="outcomeAction" type="button">${victory ? (currentChapter >= MAIN_CHAPTER_COUNT - 1 ? "VOLVER A LA CARTA" : "¡VAMOS A LA SIGUIENTE!") : "VA, OTRA VEZ"}<span aria-hidden="true">↗</span></button><small class="outcome-foot">${victory ? "UN RECUERDO MÁS PARA NUESTRA CONSTELACIÓN" : "TU AVANCE ANTERIOR SIGUE A SALVO"}</small></div>`;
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
        if (currentChapter >= MAIN_CHAPTER_COUNT - 1) showFinal();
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

  function renderOrderedPuzzle(chapter, config) {
    const choices = config.choices || [];
    const sequence = config.sequence || [];
    const choicesMarkup = choices.map((choice) => `<button class="puzzle-choice" type="button" data-choice="${escapeHtml(choice.key)}"><span class="puzzle-choice-icon">${choice.image ? `<img src="${escapeHtml(choice.image)}" alt="">` : escapeHtml(choice.icon || "✦")}</span><strong>${escapeHtml(choice.label || "Recuerdo")}</strong>${choice.note ? `<small>${escapeHtml(choice.note)}</small>` : ""}</button>`).join("");
    mountBoard(chapter, `<div class="ordered-puzzle"><div class="puzzle-brief"><span>${escapeHtml(config.kicker || "PISTA DEL DÚO")}</span><h3>${escapeHtml(config.prompt || "Sigue las pistas en orden.")}</h3><p>${escapeHtml(config.detail || "No hay cronómetro. Mira bien las señales.")}</p></div><div class="puzzle-slots" id="puzzleSlots" aria-label="Progreso del orden">${sequence.map((_, index) => `<i data-slot="${index}"><span>${String(index + 1).padStart(2, "0")}</span><b>◇</b></i>`).join("")}</div><div class="puzzle-choices">${choicesMarkup}</div><div class="puzzle-readout"><span id="puzzleHint">RUTA · SIGUE LAS PISTAS</span><strong id="puzzleCount">00 / ${String(sequence.length).padStart(2, "0")}</strong></div></div><div class="board-status" id="boardStatus"><span>Señales correctas</span><strong>00 / ${String(sequence.length).padStart(2, "0")}</strong></div>`, config.footer || "RESUELVE EL ORDEN · SIN PRISA");
    let cursor = 0;
    let mistakes = 0;
    let locked = false;
    const slots = Array.from(document.querySelectorAll("#puzzleSlots [data-slot]"));
    document.querySelectorAll(".puzzle-choice").forEach((button) => button.addEventListener("click", () => {
      if (locked || button.disabled) return;
      const key = button.dataset.choice;
      if (key !== String(sequence[cursor])) {
        mistakes += 1;
        playSfx("miss");
        const remaining = 3 - mistakes;
        document.getElementById("puzzleHint").textContent = mistakes === 1 ? "ESA PISTA NO ERA; MIRA LA RUTA CON CALMA" : `PISTA EQUIVOCADA · ${remaining} ${remaining === 1 ? "INTENTO" : "INTENTOS"} ANTES DE LA REVANCHA`;
        updateBoardStatus("La ruta nos hizo un amague", `${mistakes} / 3`);
        const lines = config.mistakeLines || ["Uy, esa no era jaja. No te preocupes, vamos otra vez.", "Casi, mira bien la pista. Yo sigo aquí contigo.", "Esta ruta se puso terca. Si nos da derrota, la repetimos juntos."];
        setMessage("chamber", lines[Math.min(mistakes - 1, lines.length - 1)]);
        if (mistakes >= 3) { locked = true; window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
      cursor += 1;
      button.disabled = true;
      button.classList.add("is-correct");
      slots[cursor - 1].classList.add("is-filled");
      slots[cursor - 1].querySelector("b").textContent = button.querySelector(".puzzle-choice-icon").textContent.trim() || "✦";
      document.getElementById("puzzleCount").textContent = String(cursor).padStart(2, "0") + " / " + String(sequence.length).padStart(2, "0");
      updateBoardStatus(config.progressLabel || "Señales correctas", String(cursor).padStart(2, "0") + " / " + String(sequence.length).padStart(2, "0"));
      playSfx("match");
      if (config.correctLines && config.correctLines[cursor - 1]) setMessage(config.speakers && config.speakers[cursor - 1] || "chamber", config.correctLines[cursor - 1]);
      if (cursor === sequence.length) {
        locked = true;
        document.getElementById("puzzleHint").textContent = config.completedText || "RUTA COMPLETA · RECUERDO RECUPERADO";
        window.setTimeout(() => config.onComplete ? config.onComplete() : finishChapter(false), 520);
      }
    }));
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
        if (pairs === 4) {
          memoryDeal = null;
          setMessage("chamber", "Va, encontraste todas. Ahora viene mi parte favorita: ponlas en el orden en que aparecieron, a ver qué tanto te acuerdas jaja.");
          renderOrderedPuzzle(chapter, {
            kicker: "ARCHIVO DE RECUERDOS · FASE 2",
            prompt: "El selfie espontáneo abre la ruta; luego vienen esos ojos que paran cualquier plan, la luz violeta y, al final, el jefe de la casa.",
            detail: "Toca cada recuerdo una sola vez en el orden de la pista.",
            choices: photos.slice(0, 4).map((item, index) => ({ key: index, label: ["Selfie sorpresa", "Esos ojitos", "Luz violeta", "Jefe felino"][index], image: item.src })),
            sequence: [0, 1, 2, 3],
            footer: "REARMA EL ORDEN DE LA HISTORIA · SIN CRONÓMETRO",
            completedText: "MEMORIA COMPLETA · PRIMERA ESTRELLA RECUPERADA",
            correctLines: ["Sí, ese selfie abrió la misión. Yo lo habría puesto primero también jaja.", "Luego esos ojos… ahí ya se me había olvidado qué estaba diciendo.", "La luz violeta quedó bien bonita, y ustedes dos también.", "Y el jefe felino cierra la ruta. Era obvio que él tenía la última palabra."]
          });
        }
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
    const route = [1, 2, 0];
    const pointNames = ["entrada norte", "mirador alto", "ladera nevada"];
    mountBoard(chapter, '<div class="signal-hunt"><div class="signal-order-brief"><span>RUTA DETECTADA · MEMORIZA</span><p>El pulso baja desde el <b>mirador alto</b>, sigue por la <b>ladera nevada</b> y termina en la <b>entrada norte</b>.</p><small>3 errores = revancha de esta misión · sin cronómetro</small></div><div class="signal-map" id="signalMap"><div class="signal-map-readout"><span>MAPA DE SEÑAL</span><b id="signalReadout">RUTA · 03 / 01</b></div><i class="signal-map-route"></i>' + points.map((point, index) => '<button class="signal-beacon" type="button" data-signal="' + index + '" style="--signal-x:' + point[0] + '%;--signal-y:' + point[1] + '%" aria-label="Revisar señal ' + (index + 1) + ' · ' + pointNames[index] + '"><span>' + String(index + 1).padStart(2, "0") + '</span><i>✦</i></button>').join("") + '<div class="signal-map-coords">POLAR SITE · SECTOR 07</div></div><div class="signal-packet" id="signalPacket" hidden></div></div><div class="board-status"><span>Paquetes recuperados</span><strong id="signalCount">0 / 3</strong></div>', "MEMORIZA LA RUTA · CADA SEÑAL GUARDA DOS VIDEOS");
    let packetIndex = 0;
    let opening = false;
    let mistakes = 0;
    const foundSignals = new Set();
    const map = document.getElementById("signalMap");
    const packet = document.getElementById("signalPacket");
    const count = document.getElementById("signalCount");
    const beacons = Array.from(document.querySelectorAll(".signal-beacon"));
    beacons.forEach((beacon) => beacon.addEventListener("click", () => {
      const signalIndex = Number(beacon.dataset.signal);
      if (opening || foundSignals.has(signalIndex)) return;
      if (signalIndex !== route[packetIndex]) {
        mistakes += 1;
        playSfx("miss");
        const losses = ["Uy, ese pulso no era. Yo vi el mapa al revés jaja.", "Mira la ruta desde el mirador; todavía nos quedan intentos, tranqui.", "Esta señal se hizo la difícil. Si aparece Derrota, reiniciamos y la sacamos juntos."];
        setMessage("chamber", losses[Math.min(mistakes - 1, losses.length - 1)]);
        document.getElementById("signalReadout").textContent = "RUTA · ERROR " + mistakes + " / 03";
        if (mistakes >= 3) { opening = true; window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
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
          document.getElementById("signalReadout").textContent = packetIndex === 1 ? "RUTA · 02 / 01" : "ÚLTIMO PULSO · 01";
          setMessage("fade", ["Una señal menos. Sigue la ruta desde la ladera; yo te sigo.", "El último pulso está en la entrada norte. Ya casi reunimos todos esos recuerdos."][packetIndex - 1]);
          playSfx("ping");
        });
      }
      drawPacket();
      packet.hidden = false;
      packet.classList.remove("is-revealing"); void packet.offsetWidth; packet.classList.add("is-revealing");
      setMessage("chamber", ["¡Esa! Video desbloqueado. Yo digo que lo veamos bien, agente; este recuerdo se lo ganó.", "Otra ruta correcta, Radianita. Ya sabía que mi dúo sí sabe leer el mapa jaja.", "¡Último paquete! Todo esto lo guardé porque me gusta compartir estos ratitos contigo."][packetIndex]);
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
    mountBoard(chapter, '<div class="art-hunt"><div class="art-hunt-gallery"><figure class="art-piece art-piece--main"><img src="' + escapeHtml(primary.src || "") + '" alt="' + escapeHtml(primary.alt || "Pintura de gatitos al atardecer") + '"><figcaption><span>LIENZO 01</span> · TU UNIVERSO</figcaption>' + targets.map((target, index) => '<button class="art-spark" type="button" data-art-detail="' + index + '" style="--hot-x:' + target.x + '%;--hot-y:' + target.y + '%" aria-label="Encontrar detalle: ' + escapeHtml(target.clue) + '"><i>✦</i></button>').join("") + '</figure><figure class="art-piece art-piece--side"><img src="' + escapeHtml(secondary.src || "") + '" alt="' + escapeHtml(secondary.alt || "Pintura de un gato bajo las estrellas") + '"><figcaption><span>LIENZO 02</span> · OTRO MUNDO TUYO</figcaption></figure></div><div class="art-hunt-log"><div class="hunt-log-head"><span>DETALLES ENCONTRADOS</span><b id="artCount">00 / 03</b></div><p id="artHint">Empieza por el gato negro que mira el atardecer.</p><div class="art-clues">' + targets.map((target, index) => '<span id="artClue' + index + '">◇ ' + (index + 1) + ' · ???</span>').join("") + '</div></div></div><div class="board-status"><span>Tu arte, en primera fila</span><strong id="boardStatusCount">✦ ✦ ✦</strong></div>', "SIGUE LAS PISTAS · ENCUENTRA LOS DESTELLOS EN ORDEN");
    const route = [1, 0, 2];
    let found = 0;
    let mistakes = 0;
    document.querySelectorAll(".art-spark").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.artDetail);
      if (button.disabled) return;
      if (index !== route[found]) {
        mistakes += 1;
        playSfx("miss");
        setMessage("chamber", ["Casi, esa es la mariposa. Primero va el gatito negro jaja.", "No era ese destello todavía. Vamos por el gato del atardecer y luego te digo el siguiente.", "Uy, este lienzo nos está haciendo practicar. Si nos gana, revancha y listo."][Math.min(mistakes - 1, 2)]);
        document.getElementById("artHint").textContent = "Pista: " + targets[route[found]].clue + ".";
        if (mistakes >= 3) { document.querySelectorAll(".art-spark").forEach((target) => { target.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
      button.disabled = true; button.classList.add("is-found"); found += 1;
      document.getElementById("artCount").textContent = String(found).padStart(2, "0") + " / 03";
      document.getElementById("artClue" + index).textContent = "✦ " + (index + 1) + " · " + targets[index].clue;
      document.getElementById("artClue" + index).classList.add("is-found");
      document.getElementById("artHint").textContent = found < route.length ? targets[index].line + " Ahora sigue: " + targets[route[found]].clue + "." : targets[index].line;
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
    mountBoard(chapter, '<div class="cat-hunt"><div class="cat-photo-wrap"><img src="' + escapeHtml(photo.src || "") + '" alt="' + escapeHtml(photo.alt || "El gato negro del squad") + '">' + finds.map((find, index) => '<button class="cat-find" type="button" data-cat-find="' + index + '" style="--hot-x:' + find.x + '%;--hot-y:' + find.y + '%" aria-label="Buscar ' + escapeHtml(find.clue) + '"><i>✦</i></button>').join("") + '</div><div class="cat-mission-panel"><span>OBJETIVO DE DÚO · SQUAD FELINO</span><h3 id="catHint">Primero su mirada, luego los corazones y termina con su sello.</h3><div class="cat-find-list">' + finds.map((find, index) => '<b id="catClue' + index + '">◇ ' + (index + 1) + ' · POR ENCONTRAR</b>').join("") + '</div><p><strong id="catCount">00 / 03</strong> señales encontradas</p></div></div><div class="board-status"><span>Estado del reclutamiento</span><strong id="catStatus">PENDIENTE</strong></div>', "BUSCA LOS TRES SELLOS DEL GATO · SIN PRISA");
    const route = [1, 0, 2];
    let found = 0;
    let mistakes = 0;
    document.querySelectorAll(".cat-find").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.catFind);
      if (button.disabled) return;
      if (index !== route[found]) {
        mistakes += 1;
        playSfx("miss");
        setMessage("chamber", ["Jaja, el michi nos está probando. Primero va su mirada de jefe.", "Ese sello va después; mira bien la pista que dejó el capitán.", "El jefe nos ganó esta ronda. Tranquila, pedimos revancha con croquetas."][Math.min(mistakes - 1, 2)]);
        document.getElementById("catHint").textContent = "Pista: " + finds[route[found]].clue + ".";
        if (mistakes >= 3) { document.querySelectorAll(".cat-find").forEach((target) => { target.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
      button.disabled = true; button.classList.add("is-found"); found += 1;
      document.getElementById("catCount").textContent = String(found).padStart(2, "0") + " / 03";
      document.getElementById("catClue" + index).textContent = "✦ " + (index + 1) + " · " + finds[index].clue.toUpperCase();
      document.getElementById("catClue" + index).classList.add("is-found");
      document.getElementById("catHint").textContent = found < route.length ? finds[index].line + " Ahora busca " + finds[route[found]].clue + "." : finds[index].line;
      document.getElementById("catStatus").textContent = found === 3 ? "RECLUTADO ✦" : "BUSCANDO…";
      setMessage(index === 1 ? "fade" : "chamber", finds[index].line);
      playSfx("match");
      if (found === 3) finishChapter(false);
    }));
  }
  function renderWishesGame(chapter) {
    const wishes = Array.isArray(content.wishes) && content.wishes.length ? content.wishes : ["Que el año nuevo traiga momentos bonitos."];
    const selected = new Set();
    const labels = ["CALMA", "ARTE", "RISAS", "VALOR", "SUEÑOS", "PARTIDAS"];
    mountBoard(chapter, '<div class="wish-scene"><div class="wish-tree-art" aria-hidden="true">🎄<span class="wish-tree-star">★</span></div><div class="wish-copy"><div class="wish-count" id="wishCount">DESEOS ELEGIDOS · 0 / 3</div><p class="wish-text" id="wishText">Elige tres luces para tu año. No hay respuestas incorrectas, solo cosas bonitas para desearte.</p><div class="wish-stars">' + labels.map((label, index) => '<button type="button" class="wish-star" data-wish="' + index + '" aria-label="Elegir deseo de ' + label.toLowerCase() + '"><span>✦</span><small>' + label + '</small></button>').join("") + '</div></div></div><div class="board-status" id="boardStatus"><span>Tres cosas buenas para el año nuevo</span><strong>✦ ✦ ✦</strong></div>', "ELIGE TRES LUCES · CADA DESEO CUENTA");
    document.querySelectorAll(".wish-star").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.wish);
      if (selected.has(index)) return;
      selected.add(index);
      button.classList.add("is-lit"); button.disabled = true;
      playSfx("wish");
      document.getElementById("wishText").textContent = wishes[index % wishes.length];
      document.getElementById("wishCount").textContent = "DESEOS ELEGIDOS · " + selected.size + " / 3";
      const tree = document.querySelector(".wish-tree-art");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) tree.animate([{ filter: "brightness(1) drop-shadow(0 0 18px rgba(125,236,203,.23))" }, { filter: "brightness(1.35) drop-shadow(0 0 38px rgba(255,225,165,.7))" }, { filter: "brightness(1) drop-shadow(0 0 18px rgba(125,236,203,.23))" }], { duration: 800 });
      const reactions = [
        "Yo también te deseo calma, Radianita. Y que siempre tengas alguien que te recuerde que no tienes que poder con todo sola.",
        "Tu arte merece todo el tiempo que le quieras dar. Yo me quedo aquí de espectador, bien orgulloso y medio distraído jaja.",
        "Que te sobren momentos de reírte así bonito. A mí ya me alegraste varias partidas solo con estar ahí.",
        "Tú puedes con más de lo que crees. Yo voy a estar echándote porras desde mi Oro 2, eso seguro.",
        "Que se te cumplan esos planes que te emocionan. Si hace falta un dúo para celebrarlos, ya sabes dónde encontrarme.",
        "Y yo sí quiero muchas partidas más contigo. Aunque perdamos, igual me quedo con el mejor ratito del día jaja."
      ];
      setMessage(selected.size === 2 ? "fade" : "chamber", reactions[index]);
      if (selected.size === 3) finishChapter(false);
    }));
  }

  function renderTacticalGame(chapter) {
    const patterns = [[0, 2, 1], [3, 0, 2, 1], [1, 3, 0, 2, 1]];
    const keys = [
      { icon: "◇", label: "APUNTAR", color: "#9fd7ed" },
      { icon: "✦", label: "MARCAR", color: "#f7c66d" },
      { icon: "♡", label: "CUBRIR", color: "#ff9dad" },
      { icon: "❄", label: "AVANZAR", color: "#a7f0e3" }
    ];
    let round = 0;
    let inputIndex = 0;
    let mistakes = 0;
    let locked = true;
    let previewTimer = 0;
    mountBoard(chapter, '<div class="tactical-game"><div class="tactical-head"><span>RONDA <b id="tacticalRound">01 / 03</b></span><strong id="tacticalState">OBSERVA LA SEÑAL</strong></div><div class="tactical-progress" id="tacticalProgress" aria-label="Progreso del patrón"></div><div class="sequence-pad">' + keys.map((key, index) => '<button class="sequence-key" type="button" data-sequence-key="' + index + '" style="--key-color:' + key.color + '" aria-label="' + key.label + '"><span>' + key.icon + '</span><small>' + key.label + '</small></button>').join("") + '</div><button class="pattern-replay" id="patternReplay" type="button">↻ &nbsp; VOLVER A VER EL PATRÓN</button><div class="tactical-footnote">SIN CRONÓMETRO · CADA RONDA AÑADE UNA SEÑAL</div></div>', "OBSERVA EL PATRÓN · REPÍTELO EN ORDEN · SON 3 RONDAS");
    const state = document.getElementById("tacticalState");
    const progress = document.getElementById("tacticalProgress");
    const roundLabel = document.getElementById("tacticalRound");
    const replay = document.getElementById("patternReplay");
    const keyButtons = Array.from(document.querySelectorAll(".sequence-key"));
    function buildRound() {
      window.clearTimeout(previewTimer);
      inputIndex = 0;
      locked = true;
      roundLabel.textContent = String(round + 1).padStart(2, "0") + " / 03";
      state.textContent = "RONDA " + (round + 1) + " · MIRA BIEN";
      progress.innerHTML = patterns[round].map((_, index) => '<i class="' + (index < inputIndex ? "is-complete" : "") + '">' + String(index + 1).padStart(2, "0") + '</i>').join("");
      previewPattern();
    }
    function previewPattern() {
      if (previewTimer || (locked && inputIndex >= patterns[round].length)) return;
      locked = true;
      state.textContent = "SEÑAL EN CURSO · OBSERVA";
      const pattern = patterns[round];
      let cursor = 0;
      function pulse() {
        keyButtons.forEach((button) => button.classList.remove("is-pressed"));
        if (cursor >= pattern.length) {
          previewTimer = window.setTimeout(() => {
            previewTimer = 0;
            locked = false;
            state.textContent = "TE TOCA · RONDA " + (round + 1);
          }, 360);
          return;
        }
        const active = keyButtons[pattern[cursor]];
        active.classList.add("is-pressed");
        playSfx("ping");
        cursor += 1;
        previewTimer = window.setTimeout(() => { previewTimer = 0; pulse(); }, 650);
      }
      pulse();
    }
    replay.addEventListener("click", previewPattern);
    keyButtons.forEach((button) => button.addEventListener("click", () => {
      if (locked || button.disabled) return;
      const choice = Number(button.dataset.sequenceKey);
      if (choice !== patterns[round][inputIndex]) {
        mistakes += 1;
        inputIndex = 0;
        progress.querySelectorAll("i").forEach((slot) => slot.classList.remove("is-complete"));
        playSfx("miss");
        state.textContent = "ESA SEÑAL NO ERA · " + (3 - mistakes) + " INTENTOS";
        setMessage("chamber", ["Uy, me adelanté al patrón jaja. Repítelo conmigo, todavía no hay presión.", "Casi, el último pulso cambió de lado. Yo también me confundí la primera vez.", "Esta ronda se puso intensa. Si sale Derrota, nos damos revancha y ya."][Math.min(mistakes - 1, 2)]);
        if (mistakes >= 3) { locked = true; previewTimer = window.setTimeout(() => { previewTimer = 0; showOutcome("defeat"); }, 400); }
        return;
      }
      button.classList.add("is-pressed");
      window.setTimeout(() => button.classList.remove("is-pressed"), 180);
      progress.children[inputIndex].classList.add("is-complete");
      inputIndex += 1;
      playSfx("match");
      if (inputIndex < patterns[round].length) return;
      locked = true;
      if (round === patterns.length - 1) {
        state.textContent = "COORDINACIÓN PERFECTA · TEAMPLAY";
        setMessage("chamber", "¡Eso fue un clutch de dúo! Plata 3, Oro ya te queda más cerca. Yo me quedo de tu compañero oficial jaja.");
        window.setTimeout(() => finishChapter(false), 650);
      } else {
        setMessage("fade", ["Primera ronda lista. La siguiente suma un pulso más.", "Dos rondas limpias; queda la última secuencia."][round]);
        round += 1;
        previewTimer = window.setTimeout(() => { previewTimer = 0; buildRound(); }, 850);
      }
    }));
    buildRound();
  }

  function renderConstellationGame(chapter) {
    renderOrderedPuzzle(chapter, {
      kicker: "CÓDIGO DE LA CAMPAÑA · 6 FRAGMENTOS",
      prompt: "Reconstruye la ruta: empieza con nuestras fotos, sigue con lo que guardé en movimiento, luego tus lienzos, el michi, los deseos y al final nuestra jugada de dúo.",
      detail: "Cada pieza se desbloqueó en una misión distinta. Tócalas en el orden de la aventura.",
      choices: [
        { key: "photo", icon: "♡", label: "Fotos", note: "el primer recuerdo" },
        { key: "clips", icon: "▶", label: "Videos", note: "momentos en movimiento" },
        { key: "art", icon: "✎", label: "Pinturas", note: "tu mundo en color" },
        { key: "cat", icon: "♧", label: "Michito", note: "capitán del squad" },
        { key: "wishes", icon: "★", label: "Deseos", note: "para el año nuevo" },
        { key: "duo", icon: "◈", label: "Nuestra dupla", note: "Plata 3 × Oro 2" }
      ],
      sequence: ["photo", "clips", "art", "cat", "wishes", "duo"],
      footer: "ORDENA LOS FRAGMENTOS · EL ÚLTIMO ABRE LA CARTA",
      completedText: "CONSTELACIÓN COMPLETA · LA CARTA YA ESTÁ LISTA",
      correctLines: ["Las fotos fueron el primer pedacito. Ahí empezó todo este mapa.", "Luego los videos que guardé; sí, los quería tener aquí contigo jaja.", "Tus pinturas tenían que estar en el centro, obvio.", "El jefe felino también dejó su sello en nuestra ruta.", "Los deseos que te guardé van brillando con los demás.", "Y al final nuestra dupla. Ya quedó, agente: la carta es tuya."]
    });
  }

  function renderSecretGame(chapter) {
    renderOrderedPuzzle(chapter, {
      kicker: "BÓVEDA POLAR · CÓDIGO BONUS",
      prompt: "Primero elige lo que te deseo para tus días; después lo que creas, esa mirada que me distrae, el jefe felino, nuestra señal de dúo y, al final, los momentos que guardé en movimiento.",
      detail: "La bóveda opcional mezcla todas las señales. Si te equivocas tres veces, reiniciamos solo este reto.",
      choices: [
        { key: "photos", icon: "♡", label: "Esa mirada", note: "recuerdo personal" },
        { key: "art", icon: "✎", label: "Tus pinturas", note: "cielos y gatitos" },
        { key: "clips", icon: "▶", label: "Los momentos", note: "seis archivos" },
        { key: "duo", icon: "◈", label: "La señal de dúo", note: "Misumi + Radianita" },
        { key: "wishes", icon: "★", label: "Lo que te deseo", note: "calma y cosas lindas" },
        { key: "cat", icon: "♧", label: "El jefe felino", note: "MVP del squad" }
      ],
      sequence: ["wishes", "art", "photos", "cat", "duo", "clips"],
      footer: "RETO BONUS · SEIS SEÑALES · SIN LÍMITE DE TIEMPO",
      completedText: "BÓVEDA ABIERTA · FINAL SECRETO DESBLOQUEADO",
      correctLines: ["Que tengas días tranquilos. Ese deseo siempre va primero para mí.", "Lo que haces con tus pinturas es de las cosas que más admiro de ti.", "Y sí, esa mirada todavía me distrae. Ya ni modo jaja.", "El capitán felino vigila que este código esté bien armado.", "Nuestra señal de dúo ya quedó en su lugar; me gusta jugar contigo.", "Último archivo abierto. Me estoy divirtiendo demasiado en esta misión contigo."]
    });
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
    sceneRoot.innerHTML = `<section class="scene scene--final" aria-label="Carta de Navidad"><div class="letter-scene"><div class="letter-snow-glow" aria-hidden="true">✧</div><p class="letter-overline">MENSAJE DESCIFRADO <i>·</i> SOLO PARA TI</p><article class="letter-card" id="letterCard" role="button" tabindex="0" aria-pressed="false" aria-label="Abrir la carta de Navidad"><div class="letter-card-inner"><div class="letter-face letter-front"><img src="assets/art/portada-carta.png" alt="Dibujo en blanco y negro de Fade y Chamber abrazándose, portada de la carta"><span class="letter-front-shade" aria-hidden="true"></span><span class="letter-front-label"><small>UNA CARTA · UN DESEO</small><b>Para ti, Radianita</b></span><span class="letter-front-seal" aria-hidden="true">♡</span></div><div class="letter-face letter-back"><div class="letter-back-scroll"><p class="eyebrow"><i></i> MENSAJE DESCIFRADO <em>·</em> SOLO PARA TI</p><h1 class="letter-title">${title},<br><span>${recipient}.</span></h1><div class="final-message">${paragraphs.map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join("")}</div><div class="final-signature"><span>Con mucho cariño,</span><strong>${sender}</strong></div><span class="letter-back-mark">✧</span></div></div></div></article><p class="letter-hint" id="letterHint">TOCA LA PORTADA PARA ABRIR LA CARTA</p>${completed.has("secret") ? '<p class="secret-cleared-note">✦ BÓVEDA SECRETA ABIERTA · FINAL BONUS CONSEGUIDO</p>' : '<button class="final-secret" id="startSecret" type="button">✦ &nbsp; DESCUBRIR MISIÓN SECRETA</button>'}<button class="final-replay" id="replayMission" type="button">↺ &nbsp; VOLVER AL INICIO · CONSERVAR ESTRELLAS</button></div></section>`;
    if (completed.has("secret")) {
      document.querySelector(".letter-scene")?.classList.add("has-secret-cinematic");
      const bonus = document.createElement("div");
      bonus.className = "secret-cinema-banner";
      bonus.innerHTML = '<span>ESCENA BONUS · BÓVEDA ABIERTA</span><p>Todo lo que guardamos brilló un poquito más porque lo recorrimos juntos.</p>';
      document.querySelector(".letter-overline")?.after(bonus);
      const frontLabel = document.querySelector(".letter-front-label small");
      if (frontLabel) frontLabel.textContent = "FINAL SECRETO · UNA CARTA PARA TI";
    }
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
    document.getElementById("startSecret")?.addEventListener("click", () => runTransition("ABRIENDO LA BÓVEDA BONUS", () => renderChapter(chapters.findIndex((chapter) => chapter.id === "secret")), 1100));
    document.getElementById("replayMission").addEventListener("click", () => runTransition("VOLVIENDO AL PUNTO DE PARTIDA", renderIntro, 850));
    dialogueQueue = [["fade", "Que este pequeño viaje te acompañe con una sonrisa, cuando quieras volver."], ["chamber", completed.has("secret") ? "Y además abriste la bóveda secreta. Me la pasé demasiado bien armando esto contigo, Radianita." : "Feliz Navidad, Radianita. Si te quedaste con ganas de otra ronda, hay una bóveda secreta escondida por aquí jaja."]];
    setMessage("chamber", completed.has("secret") ? "Siete misiones, una bóveda secreta y un montón de recuerdos. Me encantó jugar esta aventura contigo." : "Siete misiones y una carta para ti. Y si todavía quieres jugar, dejé un reto secreto esperándote jaja.");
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
