(function () {
  "use strict";

  const content = window.giftContent || {};
  const chapterIds = ["universe", "moments", "art", "duo", "wishes", "tactical", "constellation", "secret"];
  const MAIN_CHAPTER_COUNT = 7;
  const storageKey = "estrella-polar-progress-v3";
  const patternStorageKey = "estrella-polar-pattern-history-v1";
  const outcomeStorageKey = "estrella-polar-outcome-history-v1";
  const settings = { snow: "estrella-polar-snow-v1", effects: "estrella-polar-effects-v1" };
  const agentNames = Object.assign({ chamber: "Misumi · Chamber", fade: "Radianita · Fade" }, content.playerNames || {});
  const chapters = [
    { id: "universe", number: "01", title: "Hay recuerdos", highlight: "escondidos por aquí.", desc: "Primero recupera cuatro fotos entre ocho cartas; después memoriza una ruta de seis señales hecha con esos mismos recuerdos. Sin cronómetro, pero la memoria sí juega.", goal: "RECUPERA 4 FOTOS Y SUPERA LA RUTA", type: "memory", color: "rgba(147,220,207,.18)", label: "RASTRO DE RECUERDOS", reward: { icon: "♡", title: "La primera constelación", text: "Tus fotos ya tienen un lugarcito seguro en nuestro mapa." }, memory: [0, 1, 2, 3, 0, 1, 2, 3], lines: [["fade", "Una memoria está partida en dos etapas. Primero arma las parejas y luego sigue el orden que te voy a enseñar."], ["chamber", "Yo mezclé las cartas, así que si te haces bolas me toca asumir la culpa jaja. Dale, tú puedes."], ["fade", "Cuando termine la primera ronda, mira bien las fotos. La segunda prueba es de memoria, pero sin cronómetro."]] },
    { id: "moments", number: "02", title: "La señal viene", highlight: "en movimiento.", desc: "Seis videos forman una secuencia escondida en el mapa. Recupéralos en orden y cada acierto abrirá el archivo ahí mismo, como parte de la misión.", goal: "MEMORIZA Y RECUPERA LOS 6 VIDEOS", type: "hunt", color: "rgba(242,205,135,.16)", label: "RASTREO DE SEÑALES", reward: { icon: "▶", title: "Seis recuerdos en movimiento", text: "Cada clip se descubre al resolver la ruta; todos viven dentro de esta misión." }, lines: [["chamber", "Mira bien cómo parpadea el mapa, Radianita. Luego sí quiero verte presumir esa memoria jaja."], ["fade", "Cada señal abre un video aquí mismo. Repite el pulso y recuperamos los seis archivos."], ["chamber", "No hay que correr. Prefiero volver a verlos contigo que terminar rápido, la verdad."]] },
    { id: "art", number: "03", title: "Tu arte dejó", highlight: "estrellas por el mapa.", desc: "Tus dos pinturas esconden seis destellos. Memoriza dónde aparecen y recupéralos sobre los lienzos; yo ya me distraje mirando esos cielos otra vez.", goal: "ENCUENTRA 6 DETALLES EN TUS LIENZOS", type: "art", color: "rgba(195,157,248,.19)", label: "EL MAPA DE TUS PINTURAS", reward: { icon: "✎", title: "Un museo solo tuyo", text: "Tus cielos y gatitos son el escenario y las pistas de la misión." }, lines: [["fade", "Hay seis destellos repartidos en tus dos obras. Mira cómo aparecen y repite la ruta."], ["chamber", "No es por distraerme, pero tus pinturas tienen algo que hace que uno se quede viéndolas. Ya me pasó otra vez jaja."], ["fade", "Cada destello está sobre tu arte. Toca el detalle indicado y lo celebramos en equipo."]] },
    { id: "duo", number: "04", title: "Operación", highlight: "Michito MVP.", desc: "El capitán felino dejó cinco señales en su foto. Mira la ruta, recuérdala y síguela para que nos deje entrar al squad; yo llevo la ofrenda, por si acaso.", goal: "RECLUTA AL JEFE DEL SQUAD", type: "duo", color: "rgba(115,215,213,.17)", label: "RECLUTAMIENTO FELINO", reward: { icon: "♧", title: "Michito, agente honorario", text: "El gato queda oficialmente en el equipo. La última palabra igual la tiene él." }, lines: [["fade", "No hay manera de apurar a un gato. Mira la ruta y luego seguimos las señales."], ["chamber", "Ese michi tiene mirada de quien ya decidió que esta casa es suya. Respeto al líder."], ["fade", "Cinco señales sobre la foto del capitán. Si te equivocas, la revancha trae otra ruta."]] },
    { id: "wishes", number: "05", title: "Antes de irnos…", highlight: "tres cosas bonitas.", desc: "Este árbol guarda deseos para ti. Escoge los que más te gusten y déjalos brillando; aquí no existe una respuesta incorrecta.", goal: "ELIGE 3 DESEOS PARA TU AÑO", type: "wishes", color: "rgba(255,194,174,.17)", label: "ÁRBOL DE NAVIDAD · SOLO PARA TI", reward: { icon: "★", title: "Tres buenos deseos", text: "Calma, inspiración y un año con muchas razones para sonreír." }, lines: [["fade", "Esta misión es distinta: elige lo que tú quieras, no hay nada que adivinar ni perder."], ["chamber", "Yo voy a pedirte días tranquilos, ideas bonitas y gente que te cuide bien. Sí, ya aparté mi estrella jaja."], ["fade", "Toca las luces que te hagan ilusión. La misión puede esperar un ratito."]] },
    { id: "tactical", number: "06", title: "Una jugada", highlight: "de pura confianza.", desc: "Ahora toca coordinar como dúo. Tres patrones distintos de cuatro, cinco y seis señales; cada ronda aprieta un poquito más. Plata 3 y Oro 2, a ver ese teamplay.", goal: "SUPERA 3 RONDAS · 15 SEÑALES EN TOTAL", type: "tactical", color: "rgba(115,215,213,.17)", label: "PROTOCOLO DE DÚO", reward: { icon: "◈", title: "La mejor dupla del lobby", text: "Plata 3 con una ruta hacia Oro; yo hago barra desde Oro 2." }, lines: [["chamber", "Esta prueba es de coordinación, no de quién tiene más kills. Aunque si haces clutch, yo lo voy a presumir toda la semana jaja."], ["fade", "Observa las tres rutas: empiezan con cuatro señales y terminan con seis. Sin reloj, pero bien atenta."], ["chamber", "Respira, mírame un segundo y listo. Yo sigo tu ritmo."]] },
    { id: "constellation", number: "07", title: "Todo lo que juntamos", highlight: "apunta a una carta.", desc: "Ya tienes seis recuerdos. Observa el orden nuevo de la constelación y reármala para abrir la última señal de la campaña.", goal: "REARMA LA CONSTELACIÓN DE RECUERDOS", type: "constellation", color: "rgba(242,205,135,.18)", reward: { icon: "✉", title: "La carta que faltaba", text: "La portada ya está lista. El mensaje del reverso espera a que la abras." }, lines: [["fade", "Cada recuerdo encontró su sitio. Ahora hay que mirar la secuencia y reconstruirla."], ["chamber", "Foto, video, arte, michi, deseos y nuestra jugada de dúo. Esta sí la armamos juntos."], ["fade", "Observa los destellos; al final, todo el mapa va a señalar la carta."]] },
    { id: "secret", number: "08", title: "Una última señal", highlight: "para quien llegó hasta aquí.", desc: "Hay una bóveda extra escondida detrás de la carta. Mezcla los recuerdos de la aventura y cambia su código si hace falta revancha.", goal: "ABRE LA BÓVEDA SECRETA", type: "secret", optional: true, color: "rgba(195,157,248,.2)", reward: { icon: "☾", title: "Final secreto · Luz de invierno", text: "Una escena bonus para celebrar todo lo que compartimos en esta misión." }, lines: [["fade", "Este reto es opcional y un poquito más difícil. No hay prisa; puedes volver a intentarlo cuando quieras."], ["chamber", "Llegaste hasta acá. Ya con eso me tienes sonriendo, pero a ver si desciframos la bóveda juntos jaja."], ["fade", "Mira el código de recuerdos; las estrellas anteriores no se mueven."]] }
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
  let artResizeHandler = null;
  let effectsActive = true;
  const patternHistory = loadStoredObject(patternStorageKey);
  const outcomeHistory = loadStoredObject(outcomeStorageKey);

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadProgress() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return new Set(Array.isArray(value) ? value.filter((id) => chapterIds.includes(id)) : []);
    } catch (error) { return new Set(); }
  }
  function loadStoredObject(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "{}");
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch (error) { return {}; }
  }
  function saveStoredObject(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* El reto sigue funcionando durante esta visita. */ }
  }
  function shuffleItems(items) {
    const shuffled = items.slice();
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
    }
    return shuffled;
  }
  function freshPattern(key, values, length, allowRepeats) {
    const size = length == null ? values.length : length;
    let result = allowRepeats
      ? Array.from({ length: size }, (_, index) => values[Math.floor(Math.random() * values.length)])
      : shuffleItems(values).slice(0, size);
    const previous = Array.isArray(patternHistory[key]) ? patternHistory[key] : null;
    if (previous && JSON.stringify(previous) === JSON.stringify(result) && result.length > 1) {
      if (allowRepeats) {
        const first = result[0];
        result = result.slice(1).concat(first);
        if (JSON.stringify(previous) === JSON.stringify(result)) result[result.length - 1] = values[(values.indexOf(result[result.length - 1]) + 1) % values.length];
      } else result = result.slice(1).concat(result[0]);
    }
    patternHistory[key] = result.slice();
    saveStoredObject(patternStorageKey, patternHistory);
    return result;
  }
  function nextOutcomeLine(chapterId, result) {
    const lines = content.outcomes && content.outcomes[chapterId] && content.outcomes[chapterId][result]
      || (result === "victory" ? content.wins : content.losses)
      || [];
    if (!lines.length) return result === "victory" ? "¡Eso, Radianita! Yo sabía que lo sacábamos juntos jaja." : "Uy, nos ganó esta. No pasa nada, yo sigo aquí para la revancha.";
    const key = chapterId + ":" + result;
    const history = outcomeHistory[key] && typeof outcomeHistory[key] === "object" ? outcomeHistory[key] : { used: [], last: -1 };
    if (!Array.isArray(history.used)) history.used = [];
    let available = lines.map((_, index) => index).filter((index) => !history.used.includes(index));
    if (!available.length) available = lines.map((_, index) => index).filter((index) => index !== history.last);
    if (!available.length) available = lines.map((_, index) => index);
    const chosen = available[Math.floor(Math.random() * available.length)];
    history.used = history.used.includes(chosen) ? [chosen] : history.used.concat(chosen);
    history.last = chosen;
    outcomeHistory[key] = history;
    saveStoredObject(outcomeStorageKey, outcomeHistory);
    return lines[chosen];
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
    const campaignComplete = chapters.every((chapter) => completed.has(chapter.id));
    sceneRoot.innerHTML = `
      <section class="scene scene--intro" id="inicio" aria-label="Inicio de la aventura">
        <div class="intro-copy">
          <p class="eyebrow"><i></i> REGALO DE NAVIDAD <em>·</em> 2026 <b class="eyebrow-live">● EN LÍNEA</b></p>
          <h1 class="intro-title">EY,<br><span>RADIANITA.</span></h1>
          <div class="intro-briefing"><div class="briefing-head"><span>MENSAJE DE TU DÚO</span><b>♥ RECIBIDO</b></div><p class="intro-deck">${escapeHtml(content.introLine || "Te preparé esta misión con cariño. Ponte cómoda y disfruta, agente.")}</p></div>
          <div class="intro-meta"><span><b>01</b> 7 MISIONES EN DÚO</span><span><b>02</b> RECUERDOS, ARTE Y RETOS</span><span><b>03</b> CARTA + MISIÓN SECRETA</span></div>
          <div class="intro-actions"><button class="launch-button" id="startMission" type="button"><span>${campaignComplete ? "JUGAR OTRA VEZ" : percent ? "SEGUIR LA MISIÓN" : "ENTRAR A LA MISIÓN"}</span><b aria-hidden="true">↗</b></button></div>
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
    if (chapters.every((chapter) => completed.has(chapter.id))) {
      completed.clear();
      saveProgress();
      updateProgress();
      memoryDeal = null;
    }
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
    if (artResizeHandler) { window.removeEventListener("resize", artResizeHandler); artResizeHandler = null; }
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
    const quote = nextOutcomeLine(chapter.id, result);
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
        memoryDeal = null;
        runTransition("NUEVA RUTA · REORGANIZANDO RECUERDOS", () => renderChapter(currentChapter), 1050);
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
    const sequence = typeof config.sequence === "function" ? config.sequence() : (config.sequence || []);
    const choicesMarkup = choices.map((choice) => `<button class="puzzle-choice" type="button" data-choice="${escapeHtml(choice.key)}"><span class="puzzle-choice-icon">${choice.image ? `<img src="${escapeHtml(choice.image)}" alt="">` : escapeHtml(choice.icon || "✦")}</span><strong>${escapeHtml(choice.label || "Recuerdo")}</strong>${choice.note ? `<small>${escapeHtml(choice.note)}</small>` : ""}</button>`).join("");
    mountBoard(chapter, `<div class="ordered-puzzle"><div class="puzzle-brief"><span>${escapeHtml(config.kicker || "PISTA DEL DÚO")}</span><h3>${escapeHtml(config.prompt || "Mira la secuencia y repítela en orden.")}</h3><p>${escapeHtml(config.detail || "No hay cronómetro. Puedes volver a ver la ruta cuando quieras.")}</p></div><div class="sequence-echo" aria-live="polite"><span id="sequenceEchoLabel">PREPARANDO SECUENCIA</span><strong id="sequenceEcho">✦</strong><button class="pattern-replay" id="sequenceReplay" type="button">↻ &nbsp; VER DE NUEVO</button></div><div class="puzzle-slots" id="puzzleSlots" aria-label="Progreso del orden">${sequence.map((_, index) => `<i data-slot="${index}"><span>${String(index + 1).padStart(2, "0")}</span><b>◇</b></i>`).join("")}</div><div class="puzzle-choices">${choicesMarkup}</div><div class="puzzle-readout"><span id="puzzleHint">RUTA · SIGUE LAS PISTAS</span><strong id="puzzleCount">00 / ${String(sequence.length).padStart(2, "0")}</strong></div></div><div class="board-status" id="boardStatus"><span>Señales correctas</span><strong>00 / ${String(sequence.length).padStart(2, "0")}</strong></div>`, config.footer || "RESUELVE EL ORDEN · SIN PRISA");
    let cursor = 0;
    let mistakes = 0;
    let locked = true;
    let previewTimer = 0;
    const slots = Array.from(document.querySelectorAll("#puzzleSlots [data-slot]"));
    const choiceButtons = Array.from(document.querySelectorAll(".puzzle-choice"));
    function previewSequence() {
      if (previewTimer) return;
      locked = true;
      document.querySelectorAll(".puzzle-choice").forEach((button) => button.classList.remove("is-preview"));
      const echo = document.getElementById("sequenceEcho");
      const echoLabel = document.getElementById("sequenceEchoLabel");
      let step = 0;
      function pulse() {
        choiceButtons.forEach((button) => button.classList.remove("is-preview"));
        if (step >= sequence.length) {
          echo.textContent = "¿LISTA?";
          echoLabel.textContent = "TU TURNO · REPÍTELA";
          previewTimer = window.setTimeout(() => { previewTimer = 0; locked = false; }, 480);
          return;
        }
        const choice = choices.find((item) => String(item.key) === String(sequence[step]));
        const button = choiceButtons.find((item) => item.dataset.choice === String(sequence[step]));
        if (button) button.classList.add("is-preview");
        echo.textContent = choice ? (choice.label || choice.icon || "✦") : String(sequence[step]);
        echoLabel.textContent = "SEÑAL " + String(step + 1).padStart(2, "0") + " / " + String(sequence.length).padStart(2, "0");
        playSfx("ping");
        step += 1;
        previewTimer = window.setTimeout(() => { previewTimer = 0; pulse(); }, 680);
      }
      pulse();
    }
    document.getElementById("sequenceReplay").addEventListener("click", previewSequence);
    choiceButtons.forEach((button) => button.addEventListener("click", () => {
      if (locked || button.disabled) return;
      const key = button.dataset.choice;
      if (key !== String(sequence[cursor])) {
        mistakes += 1;
        playSfx("miss");
        const remaining = 3 - mistakes;
        document.getElementById("puzzleHint").textContent = mistakes === 1 ? "ESA SEÑAL NO ERA; PUEDES REPETIR EL PATRÓN" : `SEÑAL EQUIVOCADA · ${remaining} ${remaining === 1 ? "INTENTO" : "INTENTOS"} ANTES DE LA REVANCHA`;
        updateBoardStatus("La ruta nos hizo un amague", `${mistakes} / 3`);
        const lines = config.mistakeLines || ["Uy, esa no era jaja. No te preocupes, vamos otra vez.", "Casi, mira bien la pista. Yo sigo aquí contigo.", "Esta ruta se puso terca. Si nos da derrota, la repetimos juntos."];
        setMessage("chamber", lines[Math.min(mistakes - 1, lines.length - 1)]);
        if (mistakes >= 3) { locked = true; window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
      cursor += 1;
      if (!config.allowRepeatedItems) button.disabled = true;
      button.classList.add("is-correct");
      slots[cursor - 1].classList.add("is-filled");
      slots[cursor - 1].querySelector("b").textContent = button.querySelector(".puzzle-choice-icon").textContent.trim() || "✦";
      document.getElementById("puzzleCount").textContent = String(cursor).padStart(2, "0") + " / " + String(sequence.length).padStart(2, "0");
      updateBoardStatus(config.progressLabel || "Señales correctas", String(cursor).padStart(2, "0") + " / " + String(sequence.length).padStart(2, "0"));
      playSfx("match");
      const correctLine = config.correctLineByChoice && config.correctLineByChoice[key] || (config.correctLines && config.correctLines[cursor - 1]);
      if (correctLine) setMessage(config.speakers && config.speakers[cursor - 1] || "chamber", correctLine);
      if (cursor === sequence.length) {
        locked = true;
        document.getElementById("puzzleHint").textContent = config.completedText || "RUTA COMPLETA · RECUERDO RECUPERADO";
        window.setTimeout(() => config.onComplete ? config.onComplete() : finishChapter(false), 520);
      }
    }));
    previewSequence();
  }

  function renderMemoryGame(chapter) {
    const symbols = memoryDeal ? memoryDeal.slice() : freshPattern("universe-memory-deal", chapter.memory);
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
            prompt: "Mira los destellos sobre las fotos y guarda el orden en la cabeza. Luego reconstruye la ruta; algunos recuerdos pueden volver a aparecer.",
            detail: "Son seis señales mezcladas. Puedes volver a ver la secuencia, pero cada intento fallido reinicia solo este reto con otra ruta.",
            choices: photos.slice(0, 4).map((item, index) => ({ key: index, label: ["Selfie sorpresa", "Esos ojitos", "Luz violeta", "Jefe felino"][index], image: item.src })),
            sequence: () => freshPattern("universe-photo-route", [0, 1, 2, 3], 6, true),
            allowRepeatedItems: true,
            footer: "REARMA SEIS SEÑALES DE NUESTRAS FOTOS · SIN CRONÓMETRO",
            completedText: "MEMORIA COMPLETA · PRIMERA ESTRELLA RECUPERADA",
            correctLineByChoice: {
              0: "Ese selfie volvió a aparecer. No me quejo; me gusta este recuerdo contigo jaja.",
              1: "Otra vez esos ojitos… sí, ya sé que me distraen. Déjame fingir que apuntaba bien.",
              2: "La luz violeta le queda perfecta a este recuerdo. Qué bonito se ve aquí.",
              3: "El jefe felino salió otra vez. Ya está pidiendo regalías por tanto protagonismo jaja."
            }
          });
        }
      } else {
        locked = true;
        first = null;
        misses += 1;
        playSfx("miss");
        const lines = ["Uy, esas no eran. Yo las mezclé, así que cero culpa tuya jaja.", "Casi, Radianita. Si yo estuviera al lado te pasaba una pista… bueno, sí te la paso: mira las fotos con calma.", "Jajaja, ahora sí me hice bolas yo. Respira y en la revancha buscamos en equipo las que faltan."];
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
    const route = freshPattern("moments-video-route", clips.map((_, index) => index));
    const points = [[16,37],[43,24],[73,34],[26,72],[56,61],[82,75]];
    const mapMarkup = clips.map((clip, index) => '<button class="signal-beacon" type="button" data-signal="' + index + '" style="--signal-x:' + points[index % points.length][0] + '%;--signal-y:' + points[index % points.length][1] + '%" aria-label="Señal de video ' + String(index + 1).padStart(2, "0") + '"><span>' + String(index + 1).padStart(2, "0") + '</span><i>▶</i></button>').join("");
    mountBoard(chapter, '<div class="signal-hunt"><div class="signal-order-brief"><span>ARCHIVOS ENCRIPTADOS · OBSERVA LA RUTA</span><p>Seis recuerdos en movimiento se mezclaron por el mapa. Memoriza el pulso, toca cada señal en su orden y abre el video aquí mismo para recuperar la pista.</p><small>3 errores = nueva ruta y revancha · no hay cronómetro</small></div><div class="signal-map" id="signalMap"><div class="signal-map-readout"><span>RECUERDOS EN MOVIMIENTO</span><b id="signalReadout">RUTA · 00 / 06</b></div><i class="signal-map-route"></i>' + mapMarkup + '<div class="signal-map-coords">ARCHIVO AUDIOVISUAL · SOLO PERSONAL</div></div><button class="pattern-replay" id="signalReplay" type="button">↻ &nbsp; VOLVER A VER LA RUTA</button><div class="signal-packet" id="signalPacket" hidden></div></div><div class="board-status"><span>Videos recuperados dentro de la misión</span><strong id="signalCount">0 / ' + String(clips.length).padStart(2, "0") + '</strong></div>', "LEE EL PATRÓN · RECUPERA CADA VIDEO · SIGUE LA SEÑAL");
    let cursor = 0;
    let opening = false;
    let mistakes = 0;
    const map = document.getElementById("signalMap");
    const packet = document.getElementById("signalPacket");
    const count = document.getElementById("signalCount");
    const beacons = Array.from(document.querySelectorAll(".signal-beacon"));
    beacons.forEach((beacon) => beacon.addEventListener("click", () => {
      if (opening || previewLocked || previewTimer || beacon.disabled) return;
      const clipIndex = Number(beacon.dataset.signal);
      if (clipIndex !== route[cursor]) {
        mistakes += 1;
        playSfx("miss");
        setMessage("chamber", ["Uy, me fui por el video equivocado jaja. Va otra vez, fíjate en el pulso.", "Ese archivo iba después. Ya casi lo tenemos, no me sueltes el dúo todavía.", "Se me cruzaron las señales. Si cae Derrota, reorganizo los videos y nos damos revancha."][Math.min(mistakes - 1, 2)]);
        document.getElementById("signalReadout").textContent = "RUTA · ERROR " + mistakes + " / 03";
        updateBoardStatus("La ruta nos hizo un amague", mistakes + " / 3 errores");
        if (mistakes >= 3) { opening = true; window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
      opening = true;
      const clip = clips[clipIndex] || {};
      const title = clip.title || "Recuerdo recuperado";
      beacon.classList.add("is-found");
      beacon.disabled = true;
      cursor += 1;
      map.hidden = true;
      packet.innerHTML = '<div class="packet-head"><span>SEÑAL LIMPIA · ' + String(cursor).padStart(2, "0") + ' / ' + String(clips.length).padStart(2, "0") + '</span><b>RECUERDO RECUPERADO ✦</b></div><div class="found-clip"><div class="clip-hud"><span>ARCHIVO PERSONAL <b>' + String(clipIndex + 1).padStart(2, "0") + '</b></span><span>PISTA ' + String(cursor).padStart(2, "0") + ' · VALORANT DUO</span></div><video src="' + escapeHtml(clip.src || "") + '" controls playsinline preload="metadata" aria-label="' + escapeHtml(title) + '"></video><p><b>' + escapeHtml(title) + '</b><span>' + escapeHtml(clip.caption || "Un recuerdo que quería guardar contigo.") + '</span></p></div><div class="packet-actions"><button class="packet-next" type="button" id="packetNext">' + (cursor === clips.length ? "TODOS LOS RECUERDOS A SALVO · TERMINAR" : "VOLVER AL MAPA · SEÑAL " + String(cursor + 1).padStart(2, "0")) + '<i>↗</i></button></div>';
      packet.hidden = false;
      document.getElementById("signalReplay").hidden = true;
      packet.classList.remove("is-revealing"); void packet.offsetWidth; packet.classList.add("is-revealing");
      const video = packet.querySelector("video");
      video.addEventListener("play", () => { setMessage("chamber", clip.caption || "Este recuerdo sí lo quería ver contigo."); playSfx("play"); });
      setMessage("chamber", ["¡Salió el primer archivo! Y sí, lo guardé porque me gusta compartir estos ratitos contigo.", "Ese video quedó en su lugar. Ya me dio gusto volverlo a ver aquí contigo jaja.", "Vamos bien, agente. Me encanta que cada señal nos deje un recuerdo para ver contigo.", "Otra memoria recuperada. Yo le habría puesto replay, pero te dejo elegir a ti jaja.", "Ya casi completamos la ruta. Este dúo sí sabe cuidar sus recuerdos.", "¡Último archivo! No era una galería aparte: cada video era parte de nuestra misión."][cursor - 1] || clip.caption || "Me gusta volver a este recuerdo contigo.");
      count.textContent = cursor + " / " + String(clips.length).padStart(2, "0");
      document.getElementById("signalReadout").textContent = "RUTA · " + String(cursor).padStart(2, "0") + " / " + String(clips.length).padStart(2, "0");
      updateBoardStatus("Video recuperado", cursor + " / " + String(clips.length).padStart(2, "0"));
      playSfx("reveal");
      document.getElementById("packetNext").addEventListener("click", () => {
        video.pause();
        if (cursor >= clips.length) { finishChapter(false); return; }
        packet.hidden = true;
        map.hidden = false;
        document.getElementById("signalReplay").hidden = false;
        opening = false;
        setMessage("fade", "Esa señal ya está a salvo. Ahora mira las que quedan; yo te voy marcando el ritmo.");
        playSfx("ping");
      });
    }));
    let previewTimer = 0;
    let previewLocked = true;
    function previewRoute() {
      if (previewTimer || opening) return;
      previewLocked = true;
      let index = 0;
      function pulse() {
        beacons.forEach((beacon) => beacon.classList.remove("is-current"));
        if (index >= route.length) {
          document.getElementById("signalReadout").textContent = "TU TURNO · " + String(cursor).padStart(2, "0") + " / " + String(route.length).padStart(2, "0");
          previewTimer = window.setTimeout(() => { previewTimer = 0; previewLocked = false; }, 400);
          return;
        }
        beacons[route[index]]?.classList.add("is-current");
        document.getElementById("signalReadout").textContent = "PULSO · " + String(index + 1).padStart(2, "0") + " / " + String(route.length).padStart(2, "0");
        playSfx("ping");
        index += 1;
        previewTimer = window.setTimeout(() => { previewTimer = 0; pulse(); }, 520);
      }
      pulse();
    }
    document.getElementById("signalReplay").addEventListener("click", previewRoute);
    previewRoute();
  }
  function renderArtGame(chapter) {
    const art = Array.isArray(content.artworks) ? content.artworks : [];
    const primary = art[0] || {};
    const secondary = art[1] || {};
    const targets = [
      { piece: 0, x: 48, y: 29, clue: "la mariposa que se coló en el atardecer", line: "Hasta la mariposa quiso salir en tu cuadro. Te quedó preciosa esa escena, Radianita." },
      { piece: 0, x: 27, y: 33, clue: "el gatito negro mirando el cielo", line: "Ese gatito viendo el cielo tiene algo que hace que uno quiera quedarse ahí un rato." },
      { piece: 0, x: 78, y: 34, clue: "el gatito blanco bajo la luna", line: "Ese gatito bajo la luna te quedó precioso. Tus cielos sí tienen magia, ¿sabías?" },
      { piece: 1, x: 23, y: 35, clue: "las flores del cielo violeta", line: "Ese campo de flores y luces se siente como entrar a uno de tus sueños." },
      { piece: 1, x: 74, y: 39, clue: "el michi entre las flores", line: "El gatito entre las flores parece cuidar todo tu mundo pintado. Qué bonito lo hiciste." },
      { piece: 1, x: 25, y: 76, clue: "las pequeñas luces entre la hierba", line: "Las flores chiquitas también tienen su encanto. Se nota el cariño en cada rincón." }
    ];
    const makeMarkers = (pieceIndex) => targets.map((target, index) => target.piece === pieceIndex ? '<button class="art-spark" type="button" data-art-detail="' + index + '" style="--hot-x:' + target.x + '%;--hot-y:' + target.y + '%" aria-label="Encontrar detalle del cuadro: ' + escapeHtml(target.clue) + '"><i>✦</i></button>' : '').join('');
    mountBoard(chapter, '<div class="art-hunt"><div class="art-hunt-gallery"><figure class="art-piece art-piece--main"><img src="' + escapeHtml(primary.src || "") + '" alt="' + escapeHtml(primary.alt || "Pintura de gatitos al atardecer") + '"><figcaption><span>LIENZO 01</span> · TU UNIVERSO</figcaption>' + makeMarkers(0) + '</figure><figure class="art-piece art-piece--side"><img src="' + escapeHtml(secondary.src || "") + '" alt="' + escapeHtml(secondary.alt || "Pintura de un gato bajo las estrellas") + '"><figcaption><span>LIENZO 02</span> · OTRO MUNDO TUYO</figcaption>' + makeMarkers(1) + '</figure></div><div class="art-hunt-log"><div class="hunt-log-head"><span>DESTELLOS DEL LIENZO · SIGUE LA SECUENCIA</span><b id="artCount">00 / 06</b></div><p id="artHint">Memoriza los seis destellos sobre tus obras; luego encuentra cada detalle en el mismo orden.</p><button class="pattern-replay" id="artReplay" type="button">↻ &nbsp; VOLVER A VER LA RUTA</button><div class="art-clues">' + targets.map((target, index) => '<span id="artClue' + index + '">◇ ' + (index + 1) + ' · POR DESCUBRIR</span>').join("") + '</div></div></div><div class="board-status"><span>Tu arte guía la misión</span><strong id="boardStatusCount">00 / 06</strong></div>', "RECUERDA LOS DESTELLOS · ENCUÉNTRALOS EN TUS DOS PINTURAS");
    const route = freshPattern("artwork-detail-route", targets.map((_, index) => index));
    let found = 0;
    let mistakes = 0;
    let previewTimer = 0;
    let previewLocked = true;
    const markers = Array.from(document.querySelectorAll(".art-spark"));
    function positionMarkers() {
      document.querySelectorAll(".art-piece").forEach((piece) => {
        const image = piece.querySelector("img");
        if (!image || !image.naturalWidth || !piece.clientWidth || !piece.clientHeight) return;
        const scale = Math.min(piece.clientWidth / image.naturalWidth, piece.clientHeight / image.naturalHeight);
        const renderedWidth = image.naturalWidth * scale;
        const renderedHeight = image.naturalHeight * scale;
        const offsetX = (piece.clientWidth - renderedWidth) / 2;
        const offsetY = (piece.clientHeight - renderedHeight) / 2;
        piece.querySelectorAll(".art-spark").forEach((marker) => {
          const target = targets[Number(marker.dataset.artDetail)];
          marker.style.setProperty("--hot-x", ((offsetX + renderedWidth * target.x / 100) / piece.clientWidth * 100) + "%");
          marker.style.setProperty("--hot-y", ((offsetY + renderedHeight * target.y / 100) / piece.clientHeight * 100) + "%");
        });
      });
    }
    document.querySelectorAll(".art-piece img").forEach((image) => image.addEventListener("load", positionMarkers, { once: true }));
    artResizeHandler = positionMarkers;
    window.addEventListener("resize", artResizeHandler, { passive: true });
    window.requestAnimationFrame(positionMarkers);
    function previewRoute() {
      if (previewTimer) return;
      previewLocked = true;
      let step = 0;
      function pulse() {
        markers.forEach((marker) => marker.classList.remove("is-preview"));
        if (step >= route.length) { document.getElementById("artHint").textContent = "TU TURNO · PRIMER DESTELLO: " + targets[route[0]].clue + "."; previewTimer = window.setTimeout(() => { previewTimer = 0; previewLocked = false; }, 400); return; }
        markers.find((marker) => Number(marker.dataset.artDetail) === route[step])?.classList.add("is-preview");
        document.getElementById("artHint").textContent = "DESTELLO " + String(step + 1).padStart(2, "0") + " / 06 · MÍRALO BIEN";
        playSfx("ping"); step += 1;
        previewTimer = window.setTimeout(() => { previewTimer = 0; pulse(); }, 560);
      }
      pulse();
    }
    document.getElementById("artReplay").addEventListener("click", previewRoute);
    markers.forEach((button) => button.addEventListener("click", () => {
      if (previewLocked || previewTimer) return;
      const index = Number(button.dataset.artDetail);
      if (button.disabled) return;
      if (index !== route[found]) {
        mistakes += 1;
        playSfx("miss");
        setMessage("chamber", ["Uy, piqué otro destello jaja. Te vuelvo a mostrar la ruta, mira conmigo.", "Casi, agente. Ya salió esa pista; buscamos el siguiente detalle en equipo.", "Ese cielo nos está haciendo trabajar. Si aparece Derrota, la próxima ruta cambia completa."][Math.min(mistakes - 1, 2)]);
        document.getElementById("artHint").textContent = "Pista actual: busca " + targets[route[found]].clue + ".";
        if (mistakes >= 3) { markers.forEach((target) => { target.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
      button.disabled = true; button.classList.add("is-found"); found += 1;
      document.getElementById("artCount").textContent = String(found).padStart(2, "0") + " / 06";
      document.getElementById("artClue" + index).textContent = "✦ " + (index + 1) + " · " + targets[index].clue;
      document.getElementById("artClue" + index).classList.add("is-found");
      document.getElementById("artHint").textContent = found < route.length ? targets[index].line + " Ahora sigue: " + targets[route[found]].clue + "." : targets[index].line;
      document.getElementById("boardStatusCount").textContent = found + " / 6";
      setMessage(index === 2 ? "fade" : "chamber", targets[index].line);
      playSfx("reveal");
      if (found === 6) {
        document.getElementById("artHint").textContent = (secondary.note || primary.note || "Qué bonito lo que haces. Sigue pintando.") + " Esta parte tenía que estar dentro de tu misión.";
        finishChapter(false);
      }
    }));
    previewRoute();
  }
  function renderDuoGame(chapter) {
    const photo = (Array.isArray(content.photos) ? content.photos[3] : {}) || {};
    const finds = [
      { x: 50, y: 12, clue: "dos corazoncitos" , line: "Esos corazoncitos ya lo dicen todo. El michi sabe que aquí lo quieren un montón." },
      { x: 48, y: 29, clue: "la mirada del jefe", line: "Esa mirada es de capitán. No sé si nos está aprobando o esperando que le sirvamos algo jaja." },
      { x: 55, y: 93, clue: "su sello oficial", line: "Listo, queda reclutado. Aunque creo que él nos reclutó primero." }
    ];
    mountBoard(chapter, '<div class="cat-hunt"><div class="cat-photo-wrap"><img src="' + escapeHtml(photo.src || "") + '" alt="' + escapeHtml(photo.alt || "El gato negro del squad") + '">' + finds.map((find, index) => '<button class="cat-find" type="button" data-cat-find="' + index + '" style="--hot-x:' + find.x + '%;--hot-y:' + find.y + '%" aria-label="Buscar ' + escapeHtml(find.clue) + '"><i>✦</i></button>').join("") + '</div><div class="cat-mission-panel"><span>OBJETIVO DE DÚO · SQUAD FELINO</span><h3 id="catHint">Memoriza cinco señales sobre la foto del capitán.</h3><div class="cat-find-list">' + finds.map((find, index) => '<b id="catClue' + index + '">◇ ' + (index + 1) + ' · POR ENCONTRAR</b>').join("") + '</div><p><strong id="catCount">00 / 05</strong> señales encontradas</p></div></div><div class="board-status"><span>Estado del reclutamiento</span><strong id="catStatus">PENDIENTE</strong></div>', "BUSCA LAS CINCO SEÑALES DEL GATO · SIN PRISA");
    const route = freshPattern("duo-cat-route", [0, 1, 2], 5, true);
    let found = 0;
    let mistakes = 0;
    let previewTimer = 0;
    let previewLocked = true;
    const markers = Array.from(document.querySelectorAll(".cat-find"));
    function positionCatMarkers() {
      const frame = document.querySelector(".cat-photo-wrap");
      const image = frame && frame.querySelector("img");
      if (!frame || !image || !image.naturalWidth || !frame.clientWidth || !frame.clientHeight) return;
      const scale = Math.min(frame.clientWidth / image.naturalWidth, frame.clientHeight / image.naturalHeight);
      const renderedWidth = image.naturalWidth * scale;
      const renderedHeight = image.naturalHeight * scale;
      const offsetX = (frame.clientWidth - renderedWidth) / 2;
      const offsetY = (frame.clientHeight - renderedHeight) / 2;
      markers.forEach((marker) => {
        const target = finds[Number(marker.dataset.catFind)];
        marker.style.setProperty("--hot-x", ((offsetX + renderedWidth * target.x / 100) / frame.clientWidth * 100) + "%");
        marker.style.setProperty("--hot-y", ((offsetY + renderedHeight * target.y / 100) / frame.clientHeight * 100) + "%");
      });
    }
    const catImage = document.querySelector(".cat-photo-wrap img");
    catImage.addEventListener("load", positionCatMarkers, { once: true });
    artResizeHandler = positionCatMarkers;
    window.addEventListener("resize", artResizeHandler, { passive: true });
    window.requestAnimationFrame(positionCatMarkers);
    function previewRoute() {
      if (previewTimer) return;
      previewLocked = true;
      let step = 0;
      function pulse() {
        markers.forEach((marker) => marker.classList.remove("is-preview"));
        if (step >= route.length) { document.getElementById("catHint").textContent = "TU TURNO · EMPIEZA POR " + finds[route[0]].clue + "."; previewTimer = window.setTimeout(() => { previewTimer = 0; previewLocked = false; }, 400); return; }
        markers.find((marker) => Number(marker.dataset.catFind) === route[step])?.classList.add("is-preview");
        document.getElementById("catHint").textContent = "SEÑAL " + String(step + 1).padStart(2, "0") + " / 05 · RECUERDA EL ORDEN";
        playSfx("ping"); step += 1;
        previewTimer = window.setTimeout(() => { previewTimer = 0; pulse(); }, 590);
      }
      pulse();
    }
    const replay = document.createElement("button");
    replay.className = "pattern-replay";
    replay.type = "button";
    replay.textContent = "↻  VOLVER A VER LA RUTA";
    document.querySelector(".cat-mission-panel").appendChild(replay);
    replay.addEventListener("click", previewRoute);
    markers.forEach((button) => button.addEventListener("click", () => {
      if (previewLocked || previewTimer) return;
      const index = Number(button.dataset.catFind);
      if (button.disabled) return;
      if (index !== route[found]) {
        mistakes += 1;
        playSfx("miss");
        setMessage("chamber", ["Jaja, el jefe nos está midiendo. Te enseño otra vez las señales, mira.", "Ese sello va después. El capitán felino no acepta sobornos todavía.", "Nos ganó la pata… digo, la ronda jaja. En la revancha cambia la ruta."][Math.min(mistakes - 1, 2)]);
        document.getElementById("catHint").textContent = "Pista actual: " + finds[route[found]].clue + ".";
        if (mistakes >= 3) { markers.forEach((target) => { target.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 430); }
        return;
      }
      button.classList.add("is-found"); found += 1;
      document.getElementById("catCount").textContent = String(found).padStart(2, "0") + " / 05";
      document.getElementById("catClue" + index).textContent = "✦ " + (index + 1) + " · " + finds[index].clue.toUpperCase();
      document.getElementById("catClue" + index).classList.add("is-found");
      document.getElementById("catHint").textContent = found < route.length ? finds[index].line + " Ahora busca " + finds[route[found]].clue + "." : finds[index].line;
      document.getElementById("catStatus").textContent = found === 5 ? "RECLUTADO ✦" : "BUSCANDO… · " + found + " / 05";
      setMessage(index === 1 ? "fade" : "chamber", finds[index].line);
      playSfx("match");
      if (found === 5) finishChapter(false);
    }));
    previewRoute();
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
    const patterns = [
      freshPattern("tactical-route-1", [0, 1, 2, 3], 4, true),
      freshPattern("tactical-route-2", [0, 1, 2, 3], 5, true),
      freshPattern("tactical-route-3", [0, 1, 2, 3], 6, true)
    ];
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
      prompt: "Cada destello te muestra un recuerdo de la aventura. Guarda los seis en la memoria y luego arma la constelación en ese orden.",
      detail: "La secuencia puede cambiar en cada intento. Tienes una repetición visual y tres errores antes de la revancha.",
      choices: [
        { key: "photo", image: content.photos && content.photos[0] && content.photos[0].src, label: "Fotos", note: "el primer recuerdo" },
        { key: "clips", icon: "▶", label: "Videos", note: "momentos en movimiento" },
        { key: "art", image: content.artworks && content.artworks[0] && content.artworks[0].src, label: "Pinturas", note: "tu mundo en color" },
        { key: "cat", icon: "♧", label: "Michito", note: "capitán del squad" },
        { key: "wishes", icon: "★", label: "Deseos", note: "para el año nuevo" },
        { key: "duo", icon: "◈", label: "Nuestra dupla", note: "Plata 3 × Oro 2" }
      ],
      sequence: () => freshPattern("constellation-memory-route", ["photo", "clips", "art", "cat", "wishes", "duo"]),
      footer: "ORDENA LOS FRAGMENTOS · EL ÚLTIMO ABRE LA CARTA",
      completedText: "CONSTELACIÓN COMPLETA · LA CARTA YA ESTÁ LISTA",
      correctLineByChoice: {
        photo: "Ahí está esa foto. Me sigue gustando tenerla en el mapa contigo jaja.",
        clips: "Sí, esos videos también son parte de esta historia. Me gusta verlos a tu lado.",
        art: "Tus pinturas tenían que estar en el centro, obvio. Son muy tú.",
        cat: "El jefe felino puso su sello; ahora sí se siente completo el squad.",
        wishes: "Esos deseos son para ti. Ojalá el año te traiga cada cosa bonita que elegiste.",
        duo: "Y aquí estamos nosotros. Ya quedó, agente: la carta es tuya."
      }
    });
  }

  function renderSecretGame(chapter) {
    renderOrderedPuzzle(chapter, {
      kicker: "BÓVEDA POLAR · CÓDIGO BONUS",
      prompt: "La bóveda mezcló seis recuerdos distintos. Observa su orden, arma la ruta de nuevo y descubre qué dejó escondido el mapa.",
      detail: "El patrón cambia si hay revancha. Mira con atención: son seis fragmentos, tres errores como máximo y cero cronómetro.",
      choices: [
        { key: "photos", image: content.photos && content.photos[1] && content.photos[1].src, label: "Esa mirada", note: "recuerdo personal" },
        { key: "art", image: content.artworks && content.artworks[1] && content.artworks[1].src, label: "Tus pinturas", note: "cielos y gatitos" },
        { key: "clips", icon: "▶", label: "Los momentos", note: "seis archivos" },
        { key: "duo", icon: "◈", label: "La señal de dúo", note: "Misumi + Radianita" },
        { key: "wishes", icon: "★", label: "Lo que te deseo", note: "calma y cosas lindas" },
        { key: "cat", image: content.photos && content.photos[3] && content.photos[3].src, label: "El jefe felino", note: "MVP del squad" }
      ],
      sequence: () => freshPattern("secret-memory-route", ["photos", "art", "clips", "duo", "wishes", "cat"]),
      footer: "RETO BONUS · SEIS SEÑALES · SIN LÍMITE DE TIEMPO",
      completedText: "BÓVEDA ABIERTA · FINAL SECRETO DESBLOQUEADO",
      correctLineByChoice: {
        photos: "Esa mirada todavía me distrae; ya ni modo, así no hay quien apunte jaja.",
        art: "Lo que haces con tus pinturas es de las cosas que más admiro de ti.",
        clips: "Un archivo más de los que quería compartir contigo. Esta misión me está gustando mucho.",
        duo: "Nuestra señal de dúo; me encanta que sigamos armando cosas juntos.",
        wishes: "Que tengas días tranquilos. Ese deseo siempre va primero para mí.",
        cat: "El capitán felino confirma que el código va bien. Por fin nos aprobó jaja."
      }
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
    sceneRoot.innerHTML = `<section class="scene scene--final" aria-label="Carta de Navidad"><div class="letter-scene"><div class="letter-snow-glow" aria-hidden="true">✧</div><p class="letter-overline">MENSAJE DESCIFRADO <i>·</i> SOLO PARA TI</p><article class="letter-card" id="letterCard" role="button" tabindex="0" aria-pressed="false" aria-label="Abrir la carta de Navidad"><div class="letter-card-inner"><div class="letter-face letter-front"><img src="assets/art/portada-carta.png" alt="Dibujo en blanco y negro de Fade y Chamber abrazándose, portada de la carta"><span class="letter-front-shade" aria-hidden="true"></span><span class="letter-front-label"><small>UNA CARTA · UN DESEO</small><b>Para ti, Radianita</b></span><span class="letter-front-seal" aria-hidden="true">♡</span></div><div class="letter-face letter-back"><div class="letter-back-scroll"><p class="eyebrow"><i></i> MENSAJE DESCIFRADO <em>·</em> SOLO PARA TI</p><h1 class="letter-title">${title},<br><span>${recipient}.</span></h1><div class="final-message">${paragraphs.map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join("")}</div><div class="final-signature"><span>Con mucho cariño,</span><strong>${sender}</strong></div><span class="letter-back-mark">✧</span></div></div></div></article><p class="letter-hint" id="letterHint">TOCA LA PORTADA PARA ABRIR LA CARTA</p>${completed.has("secret") ? '<p class="secret-cleared-note">✦ BÓVEDA SECRETA ABIERTA · FINAL BONUS CONSEGUIDO</p>' : '<button class="final-secret" id="startSecret" type="button">✦ &nbsp; DESCUBRIR MISIÓN SECRETA</button>'}<button class="final-replay" id="replayMission" type="button">↻ &nbsp; JUGAR OTRA VEZ · REINICIAR ESTRELLAS</button></div></section>`;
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
    document.getElementById("replayMission").addEventListener("click", () => runTransition("PREPARANDO UNA NUEVA PARTIDA", () => {
      completed.clear();
      saveProgress();
      updateProgress();
      memoryDeal = null;
      renderChapter(0);
    }, 1100));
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
