(function () {
  "use strict";

  const content = window.giftContent || {};
  const chapterIds = ["universe", "moments", "art", "duo", "wishes", "tactical", "constellation", "secret"];
  const MAIN_CHAPTER_COUNT = 7;
  const storageKey = "estrella-polar-progress-v3";
  const patternStorageKey = "estrella-polar-pattern-history-v1";
  const outcomeStorageKey = "estrella-polar-outcome-history-v1";
  const settings = { snow: "estrella-polar-snow-v1", effects: "estrella-polar-effects-v1", voices: "estrella-polar-voices-v1" };
  const agentNames = Object.assign({ chamber: "Misumi · Chamber", fade: "Radianita · Fade" }, content.playerNames || {});
  function photoReward(index, title, voice) { const item = (content.photos || [])[index] || {}; return { kind: "image", src: item.src, alt: item.alt, title, voice }; }
  function videoReward(index, title, voice) { const item = (content.clips || [])[index] || {}; return { kind: "video", src: item.src, alt: title, title, voice }; }
  function artworkReward(index, title, voice) { const item = (content.artworks || [])[index] || {}; return { kind: "image", src: item.src, alt: item.alt, title, voice }; }
  const chapters = [
    { id: "universe", number: "01", title: "Ecos en la nieve", highlight: "busca las señales ocultas.", desc: "La tormenta cubrió el mapa. Explora las zonas con el radar y encuentra las balizas que dejaron Chamber y Fade.", goal: "LOCALIZA 6 BALIZAS ENTRE LA NIEVE", type: "search", color: "rgba(147,220,207,.18)", label: "BÚSQUEDA · PERÍMETRO POLAR", reward: { icon: "♡", title: "Un recuerdo que guardé", text: "Hay momentos que me gusta volver a mirar. Este es uno de ellos.", media: [photoReward(0, "Ese ratito contigo", "Esta foto me da una ternura… me gusta tenerla aquí para acordarme de ese día y sonreír otra vez."), photoReward(2, "Un recuerdo con mucho cariño", "Me gusta esta foto porque se nota el cariño que tienes por la gente que quieres. Te ves lindísima, Radianita.")] }, lines: [["fade", "El radar encontró varias señales falsas. Toca para explorar y avísame si aparece una baliza."], ["chamber", "Yo te acompaño desde el canal. Si te pierdes, no pasa nada; me gusta recorrer el mapa contigo."], ["fade", "Hay seis balizas reales. Las falsas solo hacen ruido; explora la cuadrícula con calma."]] },
    { id: "moments", number: "02", title: "El laberinto polar", highlight: "nos necesita en equipo.", desc: "Hay que cruzar pasillos congelados, activar dos relés y llegar al portal. Cada decisión abre o cierra el camino.", goal: "CRUZA EL LABERINTO Y ACTIVA LOS RELÉS", type: "maze", color: "rgba(242,205,135,.16)", label: "NAVEGACIÓN · SITE NAVIDEÑO", reward: { icon: "▶", title: "Un momento que quiero revivir", text: "A veces me acuerdo de estos ratitos y sí me dan ganas de volver a estar ahí contigo.", media: [videoReward(0, "Un recuerdo en movimiento", "Mira… me acuerdo de este momento y todavía me dan ganas de decirte ‘una más’ para seguir contigo."), videoReward(1, "Otro pedacito de nosotros", "Este también lo guardé con cariño. Me gusta poder volver a esos ratitos contigo.")] }, lines: [["fade", "Te marco la salida y dos relés. Busca habitaciones vecinas; los muros no se pueden cruzar."], ["chamber", "No te voy a soltar el dúo a mitad del laberinto, tranquila. Yo miro el mapa contigo jaja."], ["fade", "La orientación puede cambiar si hay revancha. Activa ambos relés antes de llegar al portal."]] },
    { id: "art", number: "03", title: "Patrones de artista", highlight: "ojo con los detalles.", desc: "Ocho sellos se mezclaron en la mesa de trabajo. Empareja los que comparten forma y color para descifrar el cofre.", goal: "ENCUENTRA LOS 8 PARES DE SIMILITUDES", type: "similarity", color: "rgba(195,157,248,.19)", label: "SIMILITUDES · MESA DE ARTISTA", reward: { icon: "✎", title: "Tu mundo en colores", text: "Me encanta que puedas convertir un cielo y unos gatitos en algo que se siente tan tuyo.", media: [artworkReward(0, "Un pedacito de tu arte", "Tus cielos y tus gatitos me encantan. Se nota todo el cariño que les pones; ojalá nunca dejes de crear.")] }, lines: [["fade", "Busca parejas idénticas entre los sellos. No te preocupes, aquí el radar no tiene límite."], ["chamber", "Yo intenté memorizar los ocho y me distraje pensando en tus pinturas. Ya sabes, muy profesional lo mío jaja."], ["fade", "Son dieciséis fichas y ocho parejas. Si te equivocas, solo contamos el error; no se pierde lo encontrado hasta la revancha."]] },
    { id: "duo", number: "04", title: "El examen del capitán", highlight: "Michito decide.", desc: "El jefe del squad preparó cuatro acertijos para ver si merecemos estar en su equipo. Contesta con cuidado; yo no quiero caerle mal al gato.", goal: "RESUELVE LOS 4 ACERTIJOS FELINOS", type: "riddles", color: "rgba(115,215,213,.17)", label: "ACERTIJO · SQUAD FELINO", reward: { icon: "♧", title: "MVP con bigotes", text: "Yo digo que el michi ya nos aceptó. Igual no le digas que lo estoy presumiendo jaja.", media: [photoReward(3, "El capitán del squad", "Míralo, parece que ya sabe que es el jefe. Le tengo respeto… y un poquito de miedo, la verdad jaja.")] }, lines: [["fade", "El capitán nos observa. Piensa en sus costumbres antes de contestar."], ["chamber", "Si fallo yo, dile que fue lag. Si fallas tú, yo te cubro. Negocio justo jaja."], ["fade", "Cuatro acertijos, tres errores como máximo. La revancha conserva las otras estrellas."]] },
    { id: "wishes", number: "05", title: "Un deseo para ti", highlight: "sin respuestas incorrectas.", desc: "Enciende tres luces para el año que viene. Cada una guarda algo bueno que quiero para ti.", goal: "ELIGE 3 DESEOS PARA TU AÑO", type: "wishes", color: "rgba(255,194,174,.17)", label: "ÁRBOL DE NAVIDAD · SOLO PARA TI", reward: { icon: "★", title: "Tus ojos, en mi recuerdo", text: "Hay miradas que se te quedan en la memoria sin pedir permiso. La tuya es una de esas.", media: [photoReward(1, "Esa mirada que me distrae", "No sé cómo decirlo sin sonar cursi, pero tus ojos se me quedan dando vueltas en la cabeza jaja.")] }, lines: [["fade", "Esta misión es distinta: elige lo que tú quieras, no hay nada que adivinar ni perder."], ["chamber", "Yo voy a pedirte días tranquilos, ideas bonitas y gente que te cuide bien. Sí, ya aparté mi estrella jaja."], ["fade", "Toca las luces que te hagan ilusión. La misión puede esperar un ratito."]] },
    { id: "tactical", number: "06", title: "Decisiones de dúo", highlight: "haz la jugada inteligente.", desc: "Seis situaciones de Valorant nos esperan. Coordina con tu compañero, lee el escenario y elige cómo jugamos juntos.", goal: "RESUELVE 6 DECISIONES TÁCTICAS", type: "tactical-choice", color: "rgba(115,215,213,.17)", label: "SIMULACIÓN · COMMS DE DÚO", reward: { icon: "◈", title: "Nuestro mejor teamplay", text: "Plata 3 con una ruta hacia Oro; yo hago barra desde mi Oro 2.", media: [videoReward(2, "Una jugada que me gusta", "Ganar está buenísimo, pero la mejor parte para mí es tenerte en el dúo."), videoReward(3, "Nuestro ratito de juego", "Si algún día me preguntas qué recuerdo con cariño, seguro te cuento de nuestras partidas.")] }, lines: [["chamber", "Seis rondas de decisiones, nada de repetir luces. Lee la situación y armamos la jugada juntos."], ["fade", "Tienes tiempo para pensar. Una buena decisión de equipo vale más que correr a buscar la jugada heroica."], ["chamber", "Plata 3 y Oro 2 en el mismo canal. Tú piensa la estrategia; yo me encargo de hacerte barra jaja."]] },
    { id: "constellation", number: "07", title: "El mapa de lo nuestro", highlight: "arma el rompecabezas.", desc: "Las piezas del mapa quedaron revueltas. Encájalas para abrir la última señal y llegar a la carta.", goal: "ORDENA LOS 6 FRAGMENTOS DEL MAPA", type: "constellation", color: "rgba(242,205,135,.18)", reward: { icon: "✉", title: "El último recuerdo de la campaña", text: "Llegamos juntos hasta aquí. Preparé estos momentos para que los guardes a tu ritmo.", media: [videoReward(4, "Un momento para guardar", "Me gusta volver a esto. Me da un poquito de nostalgia y muchas ganas de compartir más ratitos contigo."), videoReward(5, "Este también es nuestro", "Lo guardé porque me hace sonreír. Ojalá a ti también te saque una sonrisa, Radianita."), artworkReward(1, "Un cielo hecho por ti", "Este cuadro tuyo me encanta. Tiene algo que dan ganas de mirar en silencio contigo un buen rato.")] }, lines: [["fade", "Esta es la última pieza del mapa. Usa los nombres y las siluetas, no las fotos: el recuerdo llega al ganar."], ["chamber", "Cada misión fue distinta y me la pasé bien jugando contigo. Ahora sí, vamos a abrir la carta."], ["fade", "Encaja los seis fragmentos. La secuencia cambia con cada intento."]] },
    { id: "secret", number: "08", title: "El archivo escondido", highlight: "solo para curiosas.", desc: "La bóveda mezcla seis acertijos personales. Escucha las pistas de Misumi; este es el desafío más difícil de la aventura.", goal: "RESUELVE EL ARCHIVO DE 6 ACERTIJOS", type: "secret-riddle", optional: true, color: "rgba(195,157,248,.2)", reward: { icon: "☾", title: "Una escena secreta", text: "Gracias por compartir esta aventura conmigo. Esta escena la guardé pensando en ti.", media: [{ kind: "image", src: "assets/art/portada-carta.jpeg", alt: "Fade y Chamber abrazados, acompañados por un animalito blanco y un gato, entre corazones y rosas moradas", title: "Nuestro abrazo en la nieve", voice: "Esta imagen sí se siente como una carta. Me encanta que nos dibujaran abrazados con los animalitos; la guardé porque me recuerda que quiero estar cerquita de ti." }] }, lines: [["fade", "La bóveda tiene seis acertijos y pocas pistas. No hay cronómetro; escucha a Misumi y piensa con calma."], ["chamber", "Sí, este lo hice difícil a propósito jaja. Pero no estás sola; aquí sigo en el canal contigo."], ["fade", "Tres errores y hay revancha. Tus otras estrellas se quedan guardadas."]] }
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
  let audioDelay = null;
  let audioEchoGain = null;
  let musicGain = null;
  let musicTimer = 0;
  let noteCursor = 0;
  let musicTheme = "intro";
  let voiceEnabled = false;
  let transitionDone = null;
  let transitionFrame = 0;
  let transitionTimer = 0;
  let speechToken = 0;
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
    if (previous && JSON.stringify(previous) === JSON.stringify(result) && result.length > 0) {
      if (allowRepeats) {
        if (result.length > 1) { const first = result[0]; result = result.slice(1).concat(first); }
        if (JSON.stringify(previous) === JSON.stringify(result) && values.length > 1) result[result.length - 1] = values[(values.indexOf(result[result.length - 1]) + 1) % values.length];
      } else if (result.length > 1) result = result.slice(1).concat(result[0]);
      else if (values.length > 1) result[0] = values[(values.indexOf(result[0]) + 1) % values.length];
    }
    patternHistory[key] = result.slice();
    saveStoredObject(patternStorageKey, patternHistory);
    return result;
  }
  function freshSelection(key, values, count) {
    let result = shuffleItems(values).slice(0, count);
    const previous = Array.isArray(patternHistory[key]) ? patternHistory[key] : null;
    if (previous && previous.length === result.length && previous.slice().sort().join(",") === result.slice().sort().join(",") && values.length > count) {
      const replacement = values.find((value) => !previous.includes(value));
      if (replacement !== undefined) result[0] = replacement;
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
    speakLine(speaker, text);
  }
  function availableSpeechVoices() {
    if (!("speechSynthesis" in window)) return [];
    return window.speechSynthesis.getVoices().filter((voice) => /^es([_-]|$)/i.test(voice.lang || ""));
  }
  function voiceForSpeaker(speaker) {
    const voices = availableSpeechVoices();
    if (!voices.length) return null;
    const chamber = speaker === "chamber";
    const preferred = chamber ? [/es[-_]mx/i, /es[-_]419/i, /male|hombre|diego|jorge|pablo|miguel/i] : [/es[-_]es/i, /es[-_]co/i, /female|mujer|monica|laura|lucia|helena/i];
    for (const pattern of preferred) {
      const found = voices.find((voice) => pattern.test(voice.lang + " " + voice.name));
      if (found) return found;
    }
    return voices[chamber ? 0 : Math.min(1, voices.length - 1)];
  }
  function speakLine(speaker, text) {
    if (!voiceEnabled || !text || !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
    const token = ++speechToken;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(String(text));
    const voice = voiceForSpeaker(speaker);
    if (voice) { utterance.voice = voice; utterance.lang = voice.lang; }
    else utterance.lang = "es-MX";
    utterance.rate = speaker === "fade" ? 1.04 : .96;
    utterance.pitch = speaker === "fade" ? 1.13 : .86;
    utterance.volume = .88;
    utterance.onerror = () => { if (token === speechToken) toastMessage("La voz no está disponible aquí; los subtítulos siguen activos."); };
    try { window.speechSynthesis.speak(utterance); } catch (error) { /* Los subtítulos siguen siendo el canal principal. */ }
  }
  function toggleVoice() {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      voiceEnabled = false;
      updateVoiceButton();
      toastMessage("Este navegador no ofrece voces; la aventura sigue con subtítulos.");
      return;
    }
    voiceEnabled = !voiceEnabled;
    try { localStorage.setItem(settings.voices, voiceEnabled ? "on" : "off"); } catch (error) { /* La preferencia sigue activa durante esta visita. */ }
    updateVoiceButton();
    if (!voiceEnabled) {
      speechToken += 1;
      window.speechSynthesis.cancel();
      toastMessage("Voces apagadas; los subtítulos continúan.");
      return;
    }
    const currentText = lineElement.textContent.trim();
    if (currentText) speakLine(dialogueDock.dataset.speaker || "chamber", currentText);
    else speakLine("chamber", "Radianita, ya estoy en el canal. Lista para nuestra aventura.");
    toastMessage(availableSpeechVoices().length > 1 ? "Canal de voces activado · Misumi y Radianita." : "Voces activadas · el timbre depende de este dispositivo.");
  }
  function updateVoiceButton() {
    const button = document.getElementById("voiceToggle");
    if (!button) return;
    button.setAttribute("aria-pressed", String(voiceEnabled));
    button.setAttribute("aria-label", voiceEnabled ? "Apagar voces del dúo" : "Activar voces del dúo");
    button.classList.toggle("is-muted", !voiceEnabled);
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
    const campaignComplete = chapters.slice(0, MAIN_CHAPTER_COUNT).every((chapter) => completed.has(chapter.id));
    sceneRoot.innerHTML = `
      <section class="scene scene--intro" id="inicio" aria-label="Inicio de la aventura">
        <div class="intro-copy">
          <p class="eyebrow"><i></i> REGALO DE NAVIDAD <em>·</em> 2026 <b class="eyebrow-live">● EN LÍNEA</b></p>
          <h1 class="intro-title">EY,<br><span>RADIANITA.</span></h1>
          <div class="intro-briefing"><div class="briefing-head"><span>MENSAJE DE TU DÚO</span><b>♥ RECIBIDO</b></div><p class="intro-deck">${escapeHtml(content.introLine || "Te preparé esta misión con cariño. Ponte cómoda y disfruta, agente.")}</p></div>
          <div class="intro-meta"><span><b>01</b> 7 MISIONES EN DÚO</span><span><b>02</b> RECUERDOS, ARTE Y RETOS</span><span><b>03</b> CARTA + MISIÓN SECRETA</span></div>
          <div class="intro-actions"><button class="launch-button" id="startMission" type="button"><span>${campaignComplete ? "ABRIR MAPA DE MISIONES" : percent ? "SEGUIR LA MISIÓN" : "ENTRAR A LA MISIÓN"}</span><b aria-hidden="true">↗</b></button></div>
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
    document.getElementById("startMission").addEventListener("click", campaignComplete ? openMissionMap : startMission);
    document.getElementById("hudStatus").textContent = "SEÑAL ESTABLE";
    document.getElementById("hudChapter").textContent = "INVIERNO · 2026";
    setMusicTheme("intro");
  }
  function showIntro() { renderIntro(); }

  function missionUnlocked(index) {
    if (completed.has(chapters[index].id)) return true;
    if (chapters[index].optional) return chapters.slice(0, MAIN_CHAPTER_COUNT).every((chapter) => completed.has(chapter.id));
    return index === 0 || chapters.slice(0, index).every((chapter) => completed.has(chapter.id));
  }
  function closeMissionMap() {
    const overlay = document.getElementById("missionMapOverlay");
    if (overlay) overlay.remove();
    document.getElementById("mapToggle")?.focus();
  }
  function openMissionMap() {
    document.getElementById("missionMapOverlay")?.remove();
    const overlay = document.createElement("section");
    overlay.id = "missionMapOverlay";
    overlay.className = "mission-map-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "missionMapTitle");
    overlay.innerHTML = `<div class="mission-map-backdrop" aria-hidden="true"></div><div class="mission-map-card"><div class="mission-map-top"><div><p>CANAL DE DÚO · RUTA POLAR</p><h2 id="missionMapTitle">El mapa de la misión</h2><span>Las estrellas ganadas se quedan contigo. Elige un destino y volvemos a jugarlo.</span></div><button class="mission-map-close" type="button" aria-label="Cerrar mapa">×</button></div><div class="mission-map-route" role="list">${chapters.map((chapter, index) => {
      const unlocked = missionUnlocked(index);
      const cleared = completed.has(chapter.id);
      const state = cleared ? "Completada · volver a jugar" : unlocked ? "Disponible" : "Bloqueada";
      const glyph = cleared ? "✦" : chapter.optional ? "☾" : String(index + 1).padStart(2, "0");
      return `<button class="mission-map-node ${cleared ? "is-cleared" : ""} ${unlocked ? "is-unlocked" : "is-locked"} ${chapter.optional ? "is-secret" : ""}" type="button" data-map-index="${index}" ${unlocked ? "" : "disabled"} aria-label="${escapeHtml(chapter.title)} · ${state}"><span class="mission-map-glyph">${glyph}</span><span class="mission-map-node-copy"><small>${chapter.optional ? "BONUS · OPCIONAL" : "MISIÓN " + chapter.number + " / 07"}</small><strong>${escapeHtml(chapter.title)}</strong><em>${state}</em></span><i aria-hidden="true">${unlocked ? "↗" : "⌑"}</i></button>`;
    }).join("")}</div><div class="mission-map-foot"><span><i class="map-legend-dot is-done"></i> ESTRELLA REUNIDA</span><span><i class="map-legend-dot"></i> RUTA DISPONIBLE</span><b>${String(completed.size).padStart(2, "0")} / 08 ARCHIVOS</b></div></div>`;
    document.getElementById("gameShell").appendChild(overlay);
    overlay.querySelector(".mission-map-close").addEventListener("click", closeMissionMap);
    overlay.addEventListener("click", (event) => { if (event.target === overlay || event.target.classList.contains("mission-map-backdrop")) closeMissionMap(); });
    overlay.addEventListener("keydown", (event) => {
      if (event.key === "Escape") { closeMissionMap(); return; }
      if (event.key !== "Tab") return;
      const focusable = Array.from(overlay.querySelectorAll("button:not(:disabled)"));
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    overlay.querySelectorAll("[data-map-index]:not(:disabled)").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.mapIndex);
      closeMissionMap();
      runTransition("SINCRONIZANDO · " + chapters[index].title.toUpperCase(), () => renderChapter(index), 820);
    }));
    overlay.querySelector(".mission-map-close").focus();
  }

  function runTransition(label, callback, duration) {
    if (transitionDone) transitionDone();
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
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.cancelAnimationFrame(transitionFrame);
      window.clearTimeout(transitionTimer);
      transitionDone = null;
      callback();
      transition.classList.remove("is-active");
      transition.setAttribute("aria-hidden", "true");
      shell.classList.remove("is-transitioning");
    };
    transitionDone = finish;
    function tick(now) {
      if (settled) return;
      const progress = Math.min(1, (now - start) / total);
      const ease = 1 - Math.pow(1 - progress, 2.2);
      transitionFill.style.width = Math.round(ease * 100) + "%";
      transitionPercent.textContent = String(Math.round(ease * 100)).padStart(2, "0") + "%";
      if (progress < 1) transitionFrame = requestAnimationFrame(tick);
      else transitionTimer = window.setTimeout(finish, 180);
    }
    transitionFrame = requestAnimationFrame(tick);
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
    runTransition("LLAMADA DE RADIO · MAPA POLAR", () => {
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
    chapterReady = false;
    currentSceneMode = "chapter";
    const chapter = chapters[index];
    setMusicTheme(chapter.optional ? "secret" : "explore");
    showDialogue();
    document.getElementById("hudStatus").textContent = "CANAL DE DÚO · ABIERTO";
    const missionLabel = chapter.optional ? "RETO SECRETO" : "MISIÓN " + chapter.number + " · 07";
    document.getElementById("hudChapter").textContent = missionLabel;
    const body = `<div class="scene-number"><b>${chapter.number}</b><i></i> ${chapter.optional ? "BONUS" : "MISIÓN " + chapter.number} <em>/</em> ${chapter.optional ? "✦" : "07"}</div><h1 class="scene-title">${chapter.title}<br><span>${chapter.highlight}</span></h1><p class="scene-description">${chapter.desc}</p><div class="objective-line"><b>✦</b><span>OBJETIVO</span><strong>${chapter.goal}</strong></div><div class="mission-loadout"><span><i>♧</i> RADIANITA <b>PLATA 3</b></span><span><i>◈</i> MISUMI <b>ORO 2</b></span></div><div class="mission-route"><span>RUTA DE LA MISIÓN · ✦ BONUS</span><div>${chapters.map((item, routeIndex) => `<i class="${completed.has(item.id) ? "is-cleared" : routeIndex === index ? "is-current" : ""}${item.optional ? " is-secret" : ""}" title="${item.optional ? "Misión secreta" : "Misión " + item.number}"></i>`).join("")}</div></div>`;
    sceneRoot.innerHTML = `<section class="scene scene--mission" data-mission="${chapter.type}" style="--scene-glow:${chapter.color}" aria-label="${chapter.optional ? "Reto secreto" : "Misión " + chapter.number}"><div class="mission-copy-panel"><div class="scene-copy">${body}</div></div><div class="board-wrap"><div class="board-coordinate board-coordinate--one">ROUND ${chapter.number} <i>·</i> CO-OP</div><div class="board-coordinate board-coordinate--two">POLAR SITE <i>●</i> ONLINE</div><div id="boardMount"></div></div><div class="mission-crosshair" aria-hidden="true"><i></i><b></b><em></em></div></section>`;
    renderMiniGame(chapter);
    setupConversation(completed.has(chapter.id) ? [["chamber", "Esta estrella ya la habíamos ganado, pero yo feliz de volver a jugarla contigo. A ver si hoy hacemos otro clutch jaja."], ["fade", "El recuerdo sigue desbloqueado. Vamos a recorrer la misión de nuevo; no se borra ningún avance."]] : chapter.lines);
    updateDialogueButton();
  }
  function renderMiniGame(chapter) {
    if (chapter.type === "search") renderSearchGame(chapter);
    else if (chapter.type === "maze") renderMazeGame(chapter);
    else if (chapter.type === "similarity") renderSimilarityGame(chapter);
    else if (chapter.type === "riddles") renderRiddleGame(chapter);
    else if (chapter.type === "wishes") renderWishesGame(chapter);
    else if (chapter.type === "tactical-choice") renderTacticalChoices(chapter);
    else if (chapter.type === "constellation") renderConstellationGame(chapter);
    else if (chapter.type === "secret-riddle") renderSecretRiddles(chapter);
    else renderSecretGame(chapter);
  }
  function renderSearchGame(chapter) {
    const cells = Array.from({ length: 16 }, (_, index) => index);
    const signals = new Set(freshSelection("universe-hidden-signals", cells, 8));
    const labels = cells.map((index) => String.fromCharCode(65 + (index % 4)) + (Math.floor(index / 4) + 1));
    mountBoard(chapter, '<div class="search-mission"><div class="search-brief"><span>RADAR DE RECUERDOS · BÚSQUEDA</span><p>Hay ocho balizas entre dieciséis zonas. Encuentra seis antes de que el frío apague el radar.</p><b id="searchHint">Toca una zona para escanearla. Misumi sigue en el canal contigo.</b></div><div class="search-grid" id="searchGrid" role="group" aria-label="Zonas de búsqueda">' + cells.map((index) => '<button class="search-cell" type="button" data-cell="' + index + '" aria-label="Escanear sector ' + labels[index] + '"><span>?</span><small>' + labels[index] + '</small></button>').join("") + '</div><div class="search-readout"><span>SEÑALES <b id="searchCount">00 / 06</b></span><span>INTERFERENCIAS <b id="searchErrors">00 / 05</b></span></div></div><div class="board-status" id="boardStatus"><span>Radar polar · buscando balizas</span><strong>00 / 06</strong></div>', "ESCANEA SECTORES · RECUPERA SEIS BALIZAS · 5 INTERFERENCIAS MÁXIMO");
    let found = 0;
    let misses = 0;
    const missLimit = 5;
    const tiles = Array.from(document.querySelectorAll(".search-cell"));
    const reactions = [
      "¡Una! Ya salió la primera baliza. Me gusta tenerte de exploradora en mi equipo jaja.",
      "Otra señal encontrada. Yo sigo aquí contigo, pendiente del radar y de que no te me pierdas.",
      "¡Buena! Esa la sacaste con puro instinto. Ya te dije que haces buen dúo conmigo.",
      "Mitad del rastreo. Tú encuentra las luces; yo me encargo de celebrar cada una como clutch.",
      "Una más y nos acercamos al recuerdo que te guardé. No te voy a spoilear cuál jaja.",
      "¡Última baliza! Sabía que podías con el mapa; ahora sí te toca tu recompensa."
    ];
    tiles.forEach((tile) => tile.addEventListener("click", () => {
      if (tile.disabled) return;
      const cell = Number(tile.dataset.cell);
      tile.disabled = true;
      if (signals.has(cell)) {
        found += 1;
        tile.classList.add("is-signal");
        tile.querySelector("span").textContent = "✦";
        tile.querySelector("small").textContent = "SEÑAL";
        playSfx("reveal");
        setMessage("chamber", reactions[found - 1]);
        document.getElementById("searchHint").textContent = ["Señal estable. El radar te debe una, Radianita.", "Dos balizas en el mapa. Ya te sigo el ritmo.", "Tres encontradas. Yo sabía que ibas a ver el brillo.", "Cuatro. Me tienes bien orgulloso de mi exploradora jaja.", "Cinco. Ya casi; acá estoy contigo.", "Todas recuperadas. Ve preparando tu recuerdo."][found - 1];
        document.getElementById("searchCount").textContent = String(found).padStart(2, "0") + " / 06";
        updateBoardStatus("Balizas recuperadas", found + " / 06");
        if (found === 6) { tiles.forEach((item) => { item.disabled = true; }); window.setTimeout(() => finishChapter(false), 420); }
      } else {
        misses += 1;
        tile.classList.add("is-cold");
        tile.querySelector("span").textContent = "·";
        tile.querySelector("small").textContent = "FRÍO";
        playSfx("miss");
        document.getElementById("searchErrors").textContent = String(misses).padStart(2, "0") + " / 05";
        document.getElementById("searchHint").textContent = "Esa zona estaba congelada. El radar conserva el resto; sigue buscando.";
        setMessage("chamber", ["Ese punto salió frío jaja. Tranqui, el radar todavía tiene señal.", "Nada por aquí, pero yo sigo contigo. Probamos otra zona.", "Me adelanté al radar, culpa mía. Busca el siguiente brillo, agente.", "La nieve nos hizo una finta. No pasa nada, todavía hay balizas.", "Última interferencia. Respira; ya casi recuperamos ese recuerdo."][Math.min(misses - 1, 4)]);
        updateBoardStatus("Interferencia fría", misses + " / " + missLimit);
        if (misses >= missLimit) { tiles.forEach((item) => { item.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 460); }
      }
    }));
  }
  function renderMazeGame(chapter) {
    const transform = (cell, rotation) => {
      let row = Math.floor(cell / 4), col = cell % 4;
      for (let i = 0; i < rotation; i += 1) [row, col] = [col, 3 - row];
      return row * 4 + col;
    };
    const rotation = freshPattern("moments-maze-rotation", [0, 1, 2, 3], 1, false)[0];
    const walkable = new Set([0, 1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15].map((cell) => transform(cell, rotation)));
    const start = transform(0, rotation), exit = transform(15, rotation);
    const relays = [transform(6, rotation), transform(10, rotation)];
    mountBoard(chapter, '<div class="maze-mission"><div class="maze-head"><span>POLAR SITE · SECTOR 04</span><b id="mazeStep">RELES 00 / 02</b></div><p class="maze-brief" id="mazeHint">Desde el portal de entrada, activa los dos relés en orden y encuentra la salida. Solo puedes moverte a una sala vecina.</p><div class="maze-grid" id="mazeGrid" role="group" aria-label="Laberinto de dieciséis salas">' + Array.from({ length: 16 }, (_, index) => '<button class="maze-cell" type="button" data-maze-cell="' + index + '" aria-label="Sala ' + String(index + 1).padStart(2, "0") + '"><span>·</span></button>').join("") + '</div><div class="maze-controls"><span>INTEGRIDAD <b id="mazeErrors">05 / 05</b></span><span>PASOS <b id="mazeMoves">00</b></span></div></div><div class="board-status" id="boardStatus"><span>Navega por las salas conectadas</span><strong>RELES 00 / 02</strong></div>', "NAVEGA CON EL MAPA · ACTIVA LOS DOS RELES · LLEGA AL PORTAL");
    let current = start;
    let activated = 0;
    let moves = 0;
    let errors = 0;
    const maxErrors = 5;
    const visited = new Set([start]);
    const cells = Array.from(document.querySelectorAll(".maze-cell"));
    function adjacent(a, b) { return Math.abs(Math.floor(a / 4) - Math.floor(b / 4)) + Math.abs((a % 4) - (b % 4)) === 1; }
    function drawMaze() {
      cells.forEach((button) => {
        const id = Number(button.dataset.mazeCell);
        button.classList.toggle("is-wall", !walkable.has(id));
        button.classList.toggle("is-current", id === current);
        button.classList.toggle("is-visited", visited.has(id));
        button.classList.toggle("is-exit", id === exit);
        const relayIndex = relays.indexOf(id);
        button.classList.toggle("is-relay", relayIndex >= activated);
        button.querySelector("span").textContent = id === current ? "◉" : id === exit ? "⇧" : relayIndex >= activated ? "◇" : visited.has(id) ? "·" : "?";
      });
    }
    drawMaze();
    cells.forEach((button) => button.addEventListener("click", () => {
      const destination = Number(button.dataset.mazeCell);
      const tooSoonForExit = destination === exit && activated < relays.length;
      if (!walkable.has(destination) || !adjacent(current, destination) || tooSoonForExit) {
        errors += 1;
        playSfx("miss");
        document.getElementById("mazeErrors").textContent = String(maxErrors - errors).padStart(2, "0") + " / 05";
        document.getElementById("mazeHint").textContent = tooSoonForExit ? "El portal no se activa: todavía faltan relés." : "Sala bloqueada o demasiado lejos. Busca una conexión desde la sala marcada ◉.";
        setMessage("chamber", ["Ese pasillo está cerrado. Mira cuáles salas tocan la que ocupamos.", "La salida no nos va a dejar ir sin los dos relés; me tiene vigilado jaja.", "Ese movimiento no conecta. Yo te sigo el mapa desde acá.", "Nos metimos en un callejón, pero no en problemas. Probemos otra puerta.", "Último error. Respira y encuentra una sala vecina; yo sigo contigo."][Math.min(errors - 1, 4)]);
        updateBoardStatus("Puerta bloqueada", errors + " / " + maxErrors);
        if (errors >= maxErrors) { cells.forEach((item) => { item.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 440); }
        return;
      }
      current = destination;
      moves += 1;
      visited.add(current);
      playSfx("step");
      const relayIndex = relays.indexOf(current);
      if (relayIndex === activated) {
        activated += 1;
        playSfx("reveal");
        setMessage("chamber", activated === 1 ? "Primer relé encendido. Así sí me gusta cruzar el mapa contigo." : "Segundo relé listo. Buena ruta, Radianita; mi brújula era puro adorno jaja.");
      } else if (relayIndex > activated) {
        document.getElementById("mazeHint").textContent = "Ese relé va después. Vuelve por el primero y regresa por un corredor conectado.";
      } else setMessage("fade", "Sala despejada. La ruta que ya recorrieron queda marcada en el HUD.");
      document.getElementById("mazeStep").textContent = "RELES " + String(activated).padStart(2, "0") + " / 02";
      document.getElementById("mazeMoves").textContent = String(moves).padStart(2, "0");
      updateBoardStatus("Ruta explorada", activated + " / 02 relés");
      drawMaze();
      if (current === exit && activated === relays.length) { cells.forEach((item) => { item.disabled = true; }); window.setTimeout(() => finishChapter(false), 420); }
    }));
  }
  function renderSimilarityGame(chapter) {
    const sigils = ["✦", "☾", "♡", "◇", "❄", "♧", "✿", "✧"];
    const key = "art-similarity-deck";
    const deck = shuffleItems(sigils.flatMap((_, index) => [index, index]));
    const previous = Array.isArray(patternHistory[key]) ? patternHistory[key] : null;
    const pairLayout = (cards) => sigils.map((_, symbol) => cards.map((value, index) => value === symbol ? index : -1).filter((index) => index >= 0).join("-")).filter(Boolean).sort().join("|");
    if (previous && pairLayout(previous) === pairLayout(deck)) {
      const other = deck.findIndex((symbol, index) => index > 0 && symbol !== deck[0]);
      if (other > 0) [deck[0], deck[other]] = [deck[other], deck[0]];
    }
    patternHistory[key] = deck.slice();
    saveStoredObject(patternStorageKey, patternHistory);
    mountBoard(chapter, '<div class="similarity-mission"><div class="similarity-brief"><span>ANÁLISIS VISUAL · SIMILITUDES</span><h3>Encuentra dos sellos exactamente iguales.</h3><p>Ocho parejas escondidas en dieciséis fichas. Cada par correcto abre una parte del cofre.</p></div><div class="similarity-grid" id="similarityGrid">' + deck.map((sigil, index) => '<button class="similarity-card" type="button" data-sigil="' + sigil + '" aria-label="Sello oculto ' + (index + 1) + '"><span class="similarity-back">✦</span><b>' + sigils[sigil] + '</b></button>').join("") + '</div><div class="similarity-readout"><span>PAREJAS <b id="similarityPairs">00 / 08</b></span><span>INTENTOS <b id="similarityMisses">00 / 06</b></span></div></div><div class="board-status" id="boardStatus"><span>Analiza los sellos</span><strong>00 / 08 parejas</strong></div>', "ENCUENTRA LAS PAREJAS · OCHO PARES · SEIS ERRORES MÁXIMO");
    let first = null, locked = false, pairs = 0, misses = 0;
    const cards = Array.from(document.querySelectorAll(".similarity-card"));
    const lines = ["¡Sí! Esas dos formas iban juntas. Buen ojo, Radianita.", "Encontraste otro par. Creo que ya entendí por qué me gusta tanto hacer equipo contigo jaja.", "Buena lectura. Yo estaba viendo la forma equivocada; menos mal te tengo de dúo.", "Cuatro pares. Ya veo la luz del cofre, y también que eres buenísima con estos detalles.", "Cinco. Esa fue limpia; desde Oro 2 te doy el punto de MVP.", "Seis parejas. El cofre ya casi abre y yo sigo aquí presumiendo a mi compañera.", "Siete pares. ¿Ves? Tú y yo nos sincronizamos hasta con los sellos jaja.", "¡Último par! Cofre abierto y una recompensa que guardé para ti."];
    cards.forEach((card) => card.addEventListener("click", () => {
      if (locked || card.disabled || card.classList.contains("is-open")) return;
      card.classList.add("is-open");
      playSfx("flip");
      if (!first) { first = card; return; }
      if (first.dataset.sigil === card.dataset.sigil) {
        first.classList.add("is-match"); card.classList.add("is-match"); first.disabled = true; card.disabled = true; first = null; pairs += 1;
        playSfx("match");
        document.getElementById("similarityPairs").textContent = String(pairs).padStart(2, "0") + " / 08";
        updateBoardStatus("Similitudes descifradas", pairs + " / 08 parejas");
        setMessage("chamber", lines[pairs - 1]);
        if (pairs === 8) { cards.forEach((item) => { item.disabled = true; }); window.setTimeout(() => finishChapter(false), 420); }
      } else {
        locked = true; misses += 1; playSfx("miss");
        document.getElementById("similarityMisses").textContent = String(misses).padStart(2, "0") + " / 06";
        setMessage("chamber", ["Esos dos no eran gemelos. Yo me hice bolas primero, así que te entiendo jaja.", "Mmm, se parecen pero no son iguales. Mira bien los bordes.", "Casi, esos sellos cambiaban de color. Te espero, no hay reloj.", "Una pareja menos, pero no aflojes. Yo sigo aquí contigo.", "Última confusión. Ya casi encontramos los patrones que faltan."][Math.min(misses - 1, 4)]);
        updateBoardStatus("Sellos distintos", misses + " / 06 errores");
        if (misses >= 6) { cards.forEach((item) => { item.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 440); }
        window.setTimeout(() => {
          first?.classList.remove("is-open"); card.classList.remove("is-open"); first = null; locked = false;
        }, 760);
      }
    }));
  }
  function renderChoiceChallenge(chapter, config) {
    setMusicTheme("challenge");
    const questions = config.questions || [];
    const order = freshPattern(chapter.id + "-choice-order", questions.map((_, index) => index));
    let round = 0, errors = 0, locked = false;
    const maxErrors = config.maxErrors || 3;
    function drawRound() {
      const question = questions[order[round]];
      const optionOrder = freshPattern(chapter.id + "-options-" + question.prompt, question.options.map((option) => option.key));
      const options = optionOrder.map((key) => question.options.find((option) => option.key === key));
      const isTactical = config.mode === "tactical";
      const isFinal = config.mode === "final";
      const challengeClass = isFinal ? "final" : isTactical ? "tactical" : "riddle";
      mountBoard(chapter, '<div class="choice-mission choice-mission--' + challengeClass + '"><div class="choice-mission-head"><span>' + escapeHtml(config.kicker) + '</span><b>RONDA ' + String(round + 1).padStart(2, "0") + ' / ' + String(questions.length).padStart(2, "0") + '</b></div><div class="choice-scene"><i>' + escapeHtml(question.mark || (isTactical ? "◈" : "?")) + '</i><small>' + escapeHtml(question.label || (isTactical ? "SIMULACIÓN DE COMBATE" : "ACERTIJO DEL DÚO")) + '</small></div><h3 class="choice-question">' + escapeHtml(question.prompt) + '</h3><p class="choice-hint" id="choiceHint">' + escapeHtml(question.hint || "Piénsalo con calma. Yo sigo en el canal.") + '</p><div class="choice-options">' + options.map((option, index) => '<button class="answer-choice" type="button" data-answer="' + escapeHtml(option.key) + '"><span>' + String.fromCharCode(65 + index) + '</span><b>' + escapeHtml(option.text) + '</b><i>↗</i></button>').join("") + '</div><div class="choice-footer"><span id="choiceErrors">ERRORES ' + String(errors).padStart(2, "0") + ' / ' + String(maxErrors).padStart(2, "0") + '</span><span id="choiceProgress">' + escapeHtml(config.progressText || "TU DÚO SIGUE CONTIGO") + '</span></div></div><div class="board-status" id="boardStatus"><span>' + escapeHtml(isFinal ? "Núcleo aurora" : isTactical ? "Decisión de equipo" : "Pista del canal") + '</span><strong>' + String(round).padStart(2, "0") + ' / ' + String(questions.length).padStart(2, "0") + '</strong></div>', config.footer || "LEE LA SITUACIÓN · ELIGE TU RESPUESTA");
      locked = false;
      document.querySelectorAll(".answer-choice").forEach((button) => button.addEventListener("click", () => {
        if (locked || button.disabled) return;
        if (button.dataset.answer !== question.answer) {
          errors += 1; button.disabled = true; button.classList.add("is-wrong"); playSfx("miss");
          document.getElementById("choiceErrors").textContent = "ERRORES " + String(errors).padStart(2, "0") + " / " + String(maxErrors).padStart(2, "0");
          document.getElementById("choiceHint").textContent = question.reveal || "No era esa jugada. Revisa la pista y probamos otra.";
          updateBoardStatus("Revisa la pista", errors + " / " + maxErrors + " errores");
          setMessage("chamber", config.missLines[Math.min(errors - 1, config.missLines.length - 1)]);
          if (errors >= maxErrors) { locked = true; document.querySelectorAll(".answer-choice").forEach((item) => { item.disabled = true; }); window.setTimeout(() => showOutcome("defeat"), 460); }
          return;
        }
        locked = true; button.classList.add("is-correct"); document.querySelectorAll(".answer-choice").forEach((item) => { item.disabled = true; });
        playSfx(isTactical ? "impact" : "riddle");
        setMessage("chamber", question.success || "¡Eso! Buena respuesta, Radianita. Yo sabía que lo íbamos a sacar en equipo.");
        updateBoardStatus(isTactical ? "Jugada coordinada" : "Acertijo resuelto", String(round + 1) + " / " + questions.length);
        round += 1;
        window.setTimeout(() => round >= questions.length ? finishChapter(false) : drawRound(), 650);
      }));
    }
    drawRound();
  }
  function renderRiddleGame(chapter) {
    renderChoiceChallenge(chapter, {
      kicker: "CANAL DEL CAPITÁN · CUATRO ACERTIJOS",
      footer: "PIENSA COMO EL MICHI · RESUELVE EL ACERTIJO",
      maxErrors: 3,
      missLines: ["Uy, al capitán no le convence esa respuesta jaja. Prueba otra.", "El michi entrecerró los ojos. Respira, yo sigo aquí para ayudarte.", "Nos ganaron los bigotes esta ronda. La revancha trae otra mezcla; el squad sigue junto."],
      questions: [
        { label: "IDENTIDAD DEL MVP", mark: "♧", prompt: "Tiene bigotes, llega sin invitación y aun así manda sobre Chamber y Fade. ¿Quién es?", hint: "Pista: su rango no aparece en Valorant; se gana durmiendo en cualquier sitio.", answer: "cat", success: "Ese es el capitán. Jaja, hasta en el juego nos toca pedirle permiso.", options: [{ key: "chamber", text: "Chamber, claramente." }, { key: "fade", text: "Fade, porque todo lo sabe." }, { key: "cat", text: "Michito, el jefe real." }, { key: "spike", text: "La Spike, que también necesita que la cuiden." }] },
        { label: "NEGOCIACIÓN DE SITE", mark: "♡", prompt: "El jefe bloquea la entrada del site felino. ¿Qué ofrenda tiene más posibilidades de funcionar?", hint: "Pista: no se compra con créditos; cruje y viene en una bolsita.", answer: "treats", success: "Croquetas. Yo sabía que eras la negociadora estrella de este equipo.", options: [{ key: "credits", text: "Ofrecerle créditos de Valorant." }, { key: "treats", text: "Una ofrenda de croquetas." }, { key: "spike", text: "Pedirle que plante la Spike." }, { key: "rank", text: "Prometerle un rango nuevo." }] },
        { label: "PROTOCOLO FELINO", mark: "✦", prompt: "El capitán te mira como si ya hubiera ganado la ronda. ¿Cuál es la jugada correcta?", hint: "Pista: puede que el líder ya nos haya adoptado sin avisar.", answer: "respect", success: "Eso. Respeto al jefe y seguimos juntos; así sí funciona el squad.", options: [{ key: "argue", text: "Discutirle la estrategia." }, { key: "leave", text: "Abandonar la partida." }, { key: "respect", text: "Saludar al líder y hacerle espacio." }, { key: "flash", text: "Lanzar una flash al sofá." }] },
        { label: "ÚLTIMO EXAMEN", mark: "♧", prompt: "El jefe se acomoda justo encima del teclado cuando vas a entrar al site. ¿Qué hacemos?", hint: "Pista: el capitán decidió que la ronda terminó y quiere atención.", answer: "pause", success: "Jajaja, sí. Se pausa la ronda y se le hace cariño al jefe. Él manda.", options: [{ key: "pause", text: "Parar un segundo y darle cariño." }, { key: "blame", text: "Echarle la culpa del aim." }, { key: "flash", text: "Usar la habilidad más cerca de sus ojos." }, { key: "kick", text: "Sacarlo del squad." }] }
      ]
    });
  }
  function renderTacticalChoices(chapter) {
    renderChoiceChallenge(chapter, {
      mode: "tactical", kicker: "SIMULACIÓN TÁCTICA · DECISIONES DE DÚO", footer: "LEE EL SITE · COORDINA · JUEGA EN EQUIPO", maxErrors: 3,
      missLines: ["Esa jugada nos dejó vendidos jaja. Mira el minimapa mental y rearmamos.", "Casi, agente. No tienes que cargar sola; yo estoy en el canal contigo.", "Nos castigó la ronda. Plata 3 y Oro 2 siguen siendo dúo; pedimos revancha."],
      questions: [
        { label: "2 CONTRA 1 · POST PLANT", mark: "◈", prompt: "La Spike está plantada y son 2 contra 1. ¿Cómo cerramos la ronda?", hint: "Pista: un compañero cerca vale más que dos duelos separados.", answer: "trade", success: "Jugar juntos y tradear. Así te quiero en mi equipo: confiando el uno en el otro.", options: [{ key: "rush", text: "Entrar por separado y correr a buscarlo." }, { key: "trade", text: "Juntar ángulos y cubrir el trade." }, { key: "hide", text: "Esconderse hasta que acabe el tiempo." }, { key: "chat", text: "Discutir quién debía plantar." }] },
        { label: "COMMS DE RANGO", mark: "♫", prompt: "Radianita está en Plata 3 y quiere llegar a Oro. ¿Qué hace su Chamber de Oro 2?", hint: "Pista: la buena dupla anima y comunica; no mete presión.", answer: "support", success: "Dar confianza y comunicar. Yo creo en ti; subirás a tu ritmo y yo te voy a echar porras.", options: [{ key: "blame", text: "Echarle la culpa de cada ronda." }, { key: "rush", text: "Pedirle que siempre entre primero." }, { key: "support", text: "Animarla, hablar claro y jugar como equipo." }, { key: "quit", text: "Irse si perdemos la primera." }] },
        { label: "RETAKE COORDINADO", mark: "⌖", prompt: "El rival controla el site y tu compañero quedó lejos. ¿Qué llamada es mejor?", hint: "Pista: espera al dúo, anuncia la entrada y sincroniza utilidades.", answer: "sync", success: "Sincronizar la entrada. Yo prefiero esperar contigo a hacerme el héroe solo jaja.", options: [{ key: "solo", text: "Entrar solo sin decir nada." }, { key: "sync", text: "Esperar al dúo y coordinar la utilidad." }, { key: "noise", text: "Hacer ruido en el otro site y desaparecer." }, { key: "blame", text: "Preguntar quién tuvo la culpa." }] },
        { label: "ÚLTIMA RONDA · CONFIANZA", mark: "✧", prompt: "La ronda se complica. ¿Qué importa más para seguir jugando bien?", hint: "Pista: respirar, aprender y seguir cuidando el dúo.", answer: "together", success: "Esa es. Ganar me encanta, pero la verdad me divierto un montón jugando contigo.", options: [{ key: "together", text: "Mantener la calma y seguir juntos." }, { key: "tilt", text: "Enojarse y dejar de hablar." }, { key: "rush", text: "Correr sin mirar el minimapa." }, { key: "quit", text: "Rendirse antes de que termine." }] },
        { label: "RONDA DE ECO · ECONOMÍA", mark: "₡", prompt: "Perdimos la primera ronda y el equipo tiene pocos créditos. ¿Qué compra ayuda más al próximo intento?", hint: "Pista: comprar por separado suele dejar a unas personas fuertes y a otras sin nada.", answer: "save", success: "¡Buena! Compra coordinada para que entremos al próximo site con todo el equipo listo.", options: [{ key: "save", text: "Acordar una compra de equipo y guardar juntos." }, { key: "solo", text: "Comprar un arma cara cada quien." }, { key: "blame", text: "Esperar a que alguien regale un arma." }, { key: "rush", text: "Correr al site sin utilidad." }] },
        { label: "INFORMACIÓN · RETAKE", mark: "⌖", prompt: "El rival plantó, tienen poca vida y ya gastaron casi toda la utilidad. ¿Cómo buscan el retake?", hint: "Pista: primero recuperen información y entren juntos; no regalen duelos aislados.", answer: "info", success: "Exacto. Información, llamada y entrada sincronizada. Te luciste en esa lectura, Radianita.", options: [{ key: "info", text: "Reconocer el site, esperar al dúo y coordinar la entrada." }, { key: "solo", text: "Asomarse de uno en uno para sacar un pick." }, { key: "save", text: "Abandonar a la compañera sin avisar." }, { key: "rush", text: "Gastar todo a ciegas y correr." }] }
      ]
    });
  }
  function renderSecretRiddles(chapter) {
    renderChoiceChallenge(chapter, {
      kicker: "BÓVEDA BONUS · SEIS ACERTIJOS PERSONALES", footer: "DESCIFRA LAS PISTAS · ABRE EL FINAL SECRETO", maxErrors: 3,
      missLines: ["La bóveda respondió con un eco jaja. Piénsalo otra vez, Radianita.", "No era esa pista. No te preocupes, sigo aquí en el canal contigo.", "La cerradura ganó esta ronda. La próxima cambia el orden; tus estrellas siguen a salvo."],
      questions: [
        { label: "PISTA 01 · UNA PARTIDA", mark: "▶", prompt: "Puedo empezar con un ‘una más’ y hacer que la tarde se vaya volando. ¿Qué soy?", hint: "Pista: no importa tanto quién gana si tengo a mi dúo al lado.", answer: "duo", success: "Sí: otra partida contigo. Casi nunca es solo una más jaja.", options: [{ key: "duo", text: "Una partida contigo." }, { key: "rank", text: "Una tabla de rangos." }, { key: "clock", text: "Un reloj sin agujas." }, { key: "spike", text: "La Spike." }] },
        { label: "PISTA 02 · UN CIELO", mark: "✎", prompt: "No soy un cielo real, pero tus manos pueden llenarme de estrellas, flores y un michi. ¿Qué soy?", hint: "Pista: lo creas tú; cada pincelada cuenta una historia.", answer: "art", success: "Tus pinturas. Ojalá sigas creando todos esos mundos que se te ocurren.", options: [{ key: "map", text: "El minimapa de Ascent." }, { key: "art", text: "Uno de tus lienzos." }, { key: "rank", text: "Una insignia de rango." }, { key: "snow", text: "La nieve del juego." }] },
        { label: "PISTA 03 · UNA MIRADA", mark: "♡", prompt: "No está marcada en el minimapa, pero a veces hace que Misumi olvide la estrategia. ¿Qué es?", hint: "Pista: aparece en una foto y acompaña una sonrisa preciosa.", answer: "eyes", success: "Esa mirada tuya. Sí, ya sé, muy difícil fingir que sigo apuntando jaja.", options: [{ key: "eyes", text: "Tus ojitos." }, { key: "crosshair", text: "La mira de Chamber." }, { key: "site", text: "La entrada al site." }, { key: "rank", text: "El rango Oro." }] },
        { label: "PISTA 04 · LA COMPAÑÍA", mark: "✦", prompt: "Si una partida sale mal, igual me quedo con la parte que sí salió bien. ¿Cuál?", hint: "Pista: no es la puntuación ni el rango.", answer: "you", success: "Jugar contigo. Ese era el acertijo y también mi respuesta de verdad.", options: [{ key: "score", text: "El marcador perfecto." }, { key: "rank", text: "Subir de rango sin parar." }, { key: "you", text: "Compartir ese rato contigo." }, { key: "mvp", text: "Quedar como MVP." }] },
        { label: "PISTA 05 · PRÓXIMA META", mark: "◈", prompt: "Tú estás en Plata 3, yo en Oro 2 y jugamos el mismo mapa. ¿Cuál es el plan que sí me gusta?", hint: "Pista: el rango importa menos que seguir divirtiéndonos como dúo.", answer: "cheer", success: "Ese. Yo te hago barra para Oro y no te voy a meter presión; disfruto jugar contigo, punto.", options: [{ key: "carry", text: "Que yo decida todo porque tengo rango más alto." }, { key: "cheer", text: "Animarte, coordinar y disfrutar las partidas." }, { key: "rush", text: "Apurarte para que subas cuanto antes." }, { key: "quit", text: "Dejar de jugar si perdemos." }] },
        { label: "PISTA 06 · EL REGALO", mark: "♡", prompt: "¿Por qué preparé todo este mapa, sus luces y sus recuerdos?", hint: "Pista: no tienes que hacer nada a cambio; solo quería regalarte algo hecho pensando en ti.", answer: "care", success: "Sí, porque me importas y quería hacerte sonreír. No necesitas responder nada, ¿sí?", options: [{ key: "rank", text: "Para ganar puntos de rango." }, { key: "care", text: "Porque quería preparar algo bonito para ti." }, { key: "bet", text: "Porque hicimos una apuesta." }, { key: "team", text: "Para que hagas todas mis misiones." }] }
      ]
    });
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
    setMusicTheme(victory ? "victory" : "defeat");
    const shell = document.getElementById("gameShell");
    shell.dataset.round = result;
    const flash = document.getElementById("cinematicFlash");
    flash.className = "cinematic-flash is-active " + (victory ? "is-victory" : "is-defeat");
    window.setTimeout(() => flash.classList.remove("is-active", "is-victory", "is-defeat"), 620);
    const chapter = chapters[currentChapter] || {};
    const quote = nextOutcomeLine(chapter.id, result);
    speakLine("chamber", quote);
    const reward = chapter.reward || {};
    const rewardMedia = victory && Array.isArray(reward.media) ? reward.media.filter((item) => item && item.src) : [];
    const mediaMarkup = rewardMedia.length ? `<div class="outcome-memory-grid" aria-label="Recuerdos desbloqueados">${rewardMedia.map((item, index) => `<article class="outcome-memory-card"><div class="outcome-memory-frame">${item.kind === "video" ? `<video src="${escapeHtml(item.src)}" controls playsinline preload="none" aria-label="${escapeHtml(item.title || "Recuerdo en video")}" data-reward-video="${index}"></video>` : `<button class="outcome-memory-image" type="button" data-reward-image="${index}" aria-label="Ampliar ${escapeHtml(item.title || "recuerdo")}"><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.title || "Recuerdo desbloqueado")}" loading="lazy"><span aria-hidden="true">⌕</span></button>`}</div><div class="outcome-memory-copy"><small>${item.kind === "video" ? "RECUERDO EN MOVIMIENTO" : "RECUERDO GUARDADO"}</small><strong>${escapeHtml(item.title || "Un recuerdo contigo")}</strong><p>${escapeHtml(item.voice || "Un momento bonito que quería compartir contigo.")}</p></div></article>`).join("")}</div>` : "";
    const rewardMarkup = victory && reward.title ? `<div class="outcome-reward"><span>${escapeHtml(reward.icon || "✦")}</span><div><small>RECUERDO DESBLOQUEADO</small><strong>${escapeHtml(reward.title)}</strong><p>${escapeHtml(reward.text || "Una nueva pieza se queda contigo en la misión.")}</p></div></div>${mediaMarkup}` : "";
    const subline = victory ? (reward.text || "La misión sigue brillando en nuestra constelación.") : "Las estrellas que ya juntaste siguen ahí. Respira; reiniciamos este reto y lo sacamos juntos.";
    const screen = document.createElement("section");
    screen.className = "outcome-screen outcome-screen--" + result;
    screen.id = "outcomeScreen";
    screen.setAttribute("role", "dialog");
    screen.setAttribute("aria-modal", "true");
    screen.setAttribute("aria-labelledby", "outcomeTitle");
    screen.innerHTML = `<div class="outcome-scanlines" aria-hidden="true"></div><div class="outcome-grid" aria-hidden="true"></div><div class="outcome-burst" aria-hidden="true"></div><div class="outcome-content"><div class="outcome-agent"><img src="assets/agents/chamber.png" alt=""><span>${escapeHtml(agentNames.chamber.toUpperCase())} <i>·</i> ORO 2</span></div><p class="outcome-kicker">${victory ? "ESA RONDA ES TUYA" : "UY… ESA NO CONTABA"}</p><h2 id="outcomeTitle">${victory ? "¡VICTORIA!" : "DERROTA"}<i>${victory ? "✦" : "↻"}</i></h2><div class="outcome-message"><span>${escapeHtml(agentNames.chamber.toUpperCase())} <i>·</i> TE HABLA MISUMI</span><p class="outcome-quote">${escapeHtml(quote)}</p></div>${rewardMarkup}<p class="outcome-subline">${escapeHtml(subline)}</p><button class="outcome-action" id="outcomeAction" type="button">${victory ? (currentChapter >= MAIN_CHAPTER_COUNT - 1 ? "VOLVER A LA CARTA" : "¡VAMOS A LA SIGUIENTE!") : "VA, OTRA VEZ"}<span aria-hidden="true">↗</span></button><small class="outcome-foot">${victory ? "UN RECUERDO MÁS PARA NUESTRA CONSTELACIÓN" : "TU AVANCE ANTERIOR SIGUE A SALVO"}</small></div><div class="reward-image-viewer" id="rewardImageViewer" hidden role="dialog" aria-modal="true" aria-label="Recuerdo ampliado"><button type="button" class="reward-image-close" id="rewardImageClose">CERRAR <i>×</i></button><img id="rewardImageLarge" alt=""><p id="rewardImageCaption"></p></div>`;
    shell.appendChild(screen);
    const imageViewer = screen.querySelector("#rewardImageViewer");
    const closeViewer = () => { imageViewer.hidden = true; screen.querySelector("#outcomeAction")?.focus(); };
    screen.querySelectorAll("[data-reward-image]").forEach((button) => button.addEventListener("click", () => {
      const item = rewardMedia[Number(button.dataset.rewardImage)];
      if (!item) return;
      screen.querySelector("#rewardImageLarge").src = item.src;
      screen.querySelector("#rewardImageLarge").alt = item.alt || item.title || "Recuerdo desbloqueado";
      screen.querySelector("#rewardImageCaption").textContent = item.voice || item.title || "Un recuerdo contigo";
      imageViewer.hidden = false;
      screen.querySelector("#rewardImageClose").focus();
      setMessage("chamber", item.voice || "Mira, este recuerdo lo guardé para volver a compartirlo contigo.");
      playSfx("reward");
    }));
    screen.querySelectorAll("[data-reward-video]").forEach((video) => video.addEventListener("play", () => {
      const item = rewardMedia[Number(video.dataset.rewardVideo)];
      if (item) setMessage("chamber", item.voice || "Me gusta volver a este momento contigo.");
      playSfx("play");
    }));
    screen.querySelector("#rewardImageClose")?.addEventListener("click", closeViewer);
    imageViewer.addEventListener("click", (event) => { if (event.target === imageViewer) closeViewer(); });
    screen.addEventListener("keydown", (event) => { if (event.key === "Escape" && !imageViewer.hidden) closeViewer(); });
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
        if (currentChapter >= MAIN_CHAPTER_COUNT - 1) runTransition("CINEMÁTICA FINAL · LA CARTA TE ESTÁ ESPERANDO", showFinal, 1550);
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
      prompt: "Sigue seis señales de la campaña, guarda el orden y reconstruye la ruta. Son símbolos de la historia; tus fotos y videos se entregan al ganar.",
      detail: "La secuencia cambia en cada revancha. Puedes volver a verla, pero solo tienes tres errores antes de reiniciar la ruta.",
      choices: [
        { key: "photo", icon: "♡", label: "La sonrisa", note: "un momento guardado" },
        { key: "clips", icon: "▶", label: "La partida", note: "un rato en dúo" },
        { key: "art", icon: "✎", label: "El lienzo", note: "tu mundo en color" },
        { key: "cat", icon: "♧", label: "Michito", note: "capitán del squad" },
        { key: "wishes", icon: "★", label: "Deseos", note: "para el año nuevo" },
        { key: "duo", icon: "◈", label: "Nuestra dupla", note: "Plata 3 × Oro 2" }
      ],
      sequence: () => freshPattern("constellation-memory-route", ["photo", "clips", "art", "cat", "wishes", "duo"]),
      footer: "ORDENA LOS FRAGMENTOS · EL ÚLTIMO ABRE LA CARTA",
      completedText: "CONSTELACIÓN COMPLETA · LA CARTA YA ESTÁ LISTA",
      correctLineByChoice: {
        photo: "La sonrisa queda marcada en el mapa. Cuando terminemos, te enseño el recuerdo que te guardé.",
        clips: "La partida queda en la constelación; el video te lo enseño como recompensa al terminar.",
        art: "Tus pinturas tenían que estar en el centro, obvio. Son muy tú.",
        cat: "El jefe felino puso su sello; ahora sí se siente completo el squad.",
        wishes: "Esos deseos son para ti. Ojalá el año te traiga cada cosa bonita que elegiste.",
        duo: "Y aquí estamos nosotros. Ya quedó, agente: la carta es tuya."
      },
      onComplete: () => renderFinalEncounter(chapter)
    });
  }

  function renderFinalEncounter(chapter) {
    setMusicTheme("challenge");
    setMessage("fade", "El mapa quedó armado. Ahora coordina búsqueda, rutas y memoria en una última jugada; yo te cubro desde el canal.");
    renderChoiceChallenge(chapter, {
      mode: "final",
      kicker: "ENCUENTRO FINAL · NÚCLEO AURORA",
      footer: "COMBINA LO APRENDIDO · SIN CRONÓMETRO",
      progressText: "LA CARTA ESTÁ A UN CLUTCH DE DISTANCIA",
      maxErrors: 2,
      missLines: ["Uy, el núcleo nos hizo un amague. Tranqui, Radianita: leemos otra vez la pista y lo sacamos." , "Esta ronda se puso seria jaja. Si nos tira Derrota, volvemos a empezar este reto y ya; las otras estrellas ni se mueven."],
      questions: [
        { label: "RADAR + RUTA", mark: "⌖", prompt: "El radar marca una baliza junto a un relé, pero el pasillo directo está cerrado. ¿Qué haces primero?", hint: "Recuerda el orden: leer el sector, abrir una ruta segura y recién entonces activar el relé.", answer: "scan-route", success: "Primero mapa, luego movimiento. Esa cabeza de IGL tuya nos acaba de ahorrar una ronda jaja.", options: [{ key: "rush", text: "Correr directo al relé, aunque el pasillo esté cerrado." }, { key: "scan-route", text: "Confirmar el sector y rodear por el pasillo abierto." }, { key: "split", text: "Separarnos sin avisar y que el radar decida." }, { key: "ignore", text: "Ignorar la señal y buscar una salida al azar." }] },
        { label: "MEMORIA DE EQUIPO", mark: "✧", prompt: "Dos balizas se encienden y el núcleo copia su secuencia. ¿Qué nos ayuda a no perdernos?", hint: "Las señales de la ruta se repiten en orden; una pista vista no significa que debas adivinar la siguiente.", answer: "repeat", success: "Exacto: observar, guardar el orden y repetirlo juntos. Me encanta cuando te pones en modo concentración.", options: [{ key: "repeat", text: "Mirar la secuencia completa y repetirla en el mismo orden." }, { key: "random", text: "Tocar las luces rápido para ganarle al núcleo." }, { key: "reverse", text: "Cambiar el orden porque seguro lo espera." }, { key: "forget", text: "Dejar que Misumi toque todo por ti." }] },
        { label: "CLUTCH DE DÚO", mark: "♡", prompt: "El último relé se abre, el núcleo baja la guardia y queda una sola decisión. ¿Cómo cerramos la ronda?", hint: "La mejor jugada que aprendimos fue coordinar, cuidar el objetivo y confiar en tu compañera.", answer: "together", success: "¡Núcleo apagado! Sabía que tú podías con todo esto. Y sí, yo también me divertí un montón jugando contigo.", options: [{ key: "together", text: "Confirmar la ruta, cubrirnos y activar el núcleo juntos." }, { key: "solo", text: "Ir por la jugada individual sin avisar." }, { key: "leave", text: "Dejar el objetivo y salir corriendo." }, { key: "wait", text: "Esperar a que el núcleo se apague por su cuenta." }] }
      ]
    });
  }

  function renderSecretGame(chapter) {
    renderOrderedPuzzle(chapter, {
      kicker: "BÓVEDA POLAR · CÓDIGO BONUS",
      prompt: "La bóveda mezcló seis recuerdos distintos. Observa su orden, arma la ruta de nuevo y descubre qué dejó escondido el mapa.",
      detail: "El patrón cambia si hay revancha. Mira con atención: son seis fragmentos, tres errores como máximo y cero cronómetro.",
      choices: [
        { key: "photos", icon: "♡", label: "Esa mirada", note: "un recuerdo personal" },
        { key: "art", icon: "✎", label: "Tus pinturas", note: "cielos y gatitos" },
        { key: "clips", icon: "▶", label: "Los momentos", note: "seis archivos" },
        { key: "duo", icon: "◈", label: "La señal de dúo", note: "Misumi + Radianita" },
        { key: "wishes", icon: "★", label: "Lo que te deseo", note: "calma y cosas lindas" },
        { key: "cat", icon: "♧", label: "El jefe felino", note: "MVP del squad" }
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
    setMusicTheme("final");
    chapterReady = false;
    showDialogue();
    document.getElementById("hudStatus").textContent = "MISIÓN COMPLETADA · GRACIAS, DÚO";
    document.getElementById("hudChapter").textContent = "MENSAJE DESCIFRADO";
    const paragraphs = Array.isArray(content.letterParagraphs) ? content.letterParagraphs : ["Que tengas una Navidad llena de momentos bonitos y un año nuevo con muchos motivos para sonreír."];
    const recipient = escapeHtml(content.recipient || "Agente especial");
    const title = escapeHtml(content.letterTitle || "Feliz Navidad");
    const sender = escapeHtml(content.sender || "Tu compañero de dúo");
    sceneRoot.innerHTML = `<section class="scene scene--final" aria-label="Carta de Navidad"><div class="letter-scene"><div class="letter-snow-glow" aria-hidden="true">✧</div><p class="letter-overline">MENSAJE DESCIFRADO <i>·</i> SOLO PARA TI</p><article class="letter-card" id="letterCard" role="button" tabindex="0" aria-pressed="false" aria-label="Abrir la carta de Navidad"><div class="letter-card-inner"><div class="letter-face letter-front"><img src="assets/art/portada-carta.jpeg" alt="Fade y Chamber abrazados, acompañados por un animalito blanco y un gato, entre corazones y rosas moradas; portada de la carta"><span class="letter-front-shade" aria-hidden="true"></span><span class="letter-front-label"><small>UNA CARTA · UN DESEO</small><b>Para ti, Radianita</b></span><span class="letter-front-seal" aria-hidden="true">♡</span></div><div class="letter-face letter-back"><div class="letter-back-scroll"><p class="eyebrow"><i></i> MENSAJE DESCIFRADO <em>·</em> SOLO PARA TI</p><h1 class="letter-title">${title},<br><span>${recipient}.</span></h1><div class="final-message">${paragraphs.map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join("")}</div><div class="final-signature"><span>Con mucho cariño,</span><strong>${sender}</strong></div><span class="letter-back-mark">✧</span></div></div></div></article><p class="letter-hint" id="letterHint">TOCA LA PORTADA PARA ABRIR LA CARTA</p>${completed.has("secret") ? '<p class="secret-cleared-note">✦ BÓVEDA SECRETA ABIERTA · FINAL BONUS CONSEGUIDO</p>' : '<button class="final-secret" id="startSecret" type="button">✦ &nbsp; DESCUBRIR MISIÓN SECRETA</button>'}<button class="final-replay" id="replayMission" type="button">⌖ &nbsp; ABRIR MAPA · REPETIR CUALQUIER MISIÓN</button></div></section>`;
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
    document.getElementById("replayMission").addEventListener("click", openMissionMap);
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
  const musicThemes = {
    intro: { notes: [523.25, 659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25], beat: 560, wave: "sine", bass: .5, volume: .023 },
    explore: { notes: [587.33, 698.46, 880, 1046.5, 880, 698.46, 659.25, 523.25], beat: 450, wave: "sine", bass: .5, volume: .022 },
    challenge: { notes: [392, 523.25, 587.33, 698.46, 587.33, 523.25, 440, 349.23], beat: 390, wave: "triangle", bass: .5, volume: .019 },
    victory: { notes: [523.25, 659.25, 783.99, 1046.5, 1174.66, 1046.5, 1318.51, 1567.98], beat: 360, wave: "sine", bass: .5, volume: .025 },
    defeat: { notes: [349.23, 392, 440, 392, 349.23, 293.66, 329.63, 392], beat: 520, wave: "triangle", bass: .5, volume: .018 },
    final: { notes: [523.25, 587.33, 698.46, 783.99, 698.46, 659.25, 587.33, 523.25], beat: 610, wave: "sine", bass: .5, volume: .018 },
    secret: { notes: [392, 466.16, 587.33, 698.46, 587.33, 466.16, 415.3, 349.23], beat: 470, wave: "triangle", bass: .5, volume: .019 }
  };
  const soundCues = {
    launch: [523.25, 659.25, 783.99], warp: [392, 523.25, 784], flip: [783.99], match: [659.25, 987.77],
    miss: [392, 349.23], ping: [987.77, 1318.51], reveal: [523.25, 783.99, 1046.5],
    play: [587.33], step: [261.63], scan: [392, 587.33, 783.99], riddle: [523.25, 659.25, 880],
    impact: [220, 440, 659.25], wish: [659.25, 880], reward: [392, 523.25, 783.99, 1046.5],
    victory: [523.25, 659.25, 783.99, 1046.5], letter: [523.25, 392, 659.25], toggle: [783.99]
  };
  async function armAudio() {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) throw new Error("Audio no disponible");
    if (!audioContext) audioContext = new AudioContextType();
    if (!audioDelay) {
      audioDelay = audioContext.createDelay(.6);
      audioDelay.delayTime.value = .24;
      audioEchoGain = audioContext.createGain();
      audioEchoGain.gain.value = .09;
      audioDelay.connect(audioEchoGain);
      audioEchoGain.connect(audioContext.destination);
    }
    if (!musicGain) {
      musicGain = audioContext.createGain();
      musicGain.gain.value = .0001;
      musicGain.connect(audioContext.destination);
      musicGain.connect(audioDelay);
    }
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
        const duration = kind === "victory" || kind === "launch" || kind === "reward" ? .27 : kind === "step" ? .09 : .16;
        osc.type = kind === "miss" || kind === "step" || kind === "impact" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(frequency, when);
        gain.gain.setValueAtTime(.0001, when);
        gain.gain.exponentialRampToValueAtTime(kind === "victory" || kind === "reward" ? .046 : kind === "step" ? .012 : .027, when + .018);
        gain.gain.exponentialRampToValueAtTime(.0001, when + duration);
        osc.connect(gain); gain.connect(audioContext.destination);
        if (audioDelay) gain.connect(audioDelay);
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
  function playNote(frequency, time, duration, volume, waveform) {
    if (!audioContext) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = waveform || "sine";
    osc.frequency.setValueAtTime(frequency, time);
    gain.gain.setValueAtTime(.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume || .035, time + .035);
    gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    osc.connect(gain);
    if (musicGain) gain.connect(musicGain);
    else gain.connect(audioContext.destination);
    osc.start(time); osc.stop(time + duration + .04);
  }
  function melodyLoop() {
    if (!musicActive || !audioContext) return;
    const track = musicThemes[musicTheme] || musicThemes.intro;
    const now = audioContext.currentTime + .04;
    track.notes.forEach((note, index) => {
      const frequency = track.notes[(noteCursor + index) % track.notes.length];
      playNote(frequency, now + index * track.beat / 1000, track.beat / 1000 * .94, track.volume, track.wave);
      if (index === 0 || index === 4) playNote(frequency * track.bass, now + index * track.beat / 1000, track.beat / 1000 * 2.2, .0055, "triangle");
    });
    noteCursor = (noteCursor + track.notes.length) % track.notes.length;
    musicTimer = window.setTimeout(melodyLoop, track.notes.length * track.beat);
  }
  function setMusicTheme(theme) {
    musicTheme = musicThemes[theme] ? theme : "intro";
    if (!musicActive || !audioContext || !musicGain) return;
    window.clearTimeout(musicTimer);
    const now = audioContext.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setValueAtTime(Math.max(.0001, musicGain.gain.value), now);
    musicGain.gain.linearRampToValueAtTime(.0001, now + .16);
    musicTimer = window.setTimeout(() => {
      if (!musicActive || !musicGain || !audioContext) return;
      const startAt = audioContext.currentTime;
      musicGain.gain.cancelScheduledValues(startAt);
      musicGain.gain.setValueAtTime(.0001, startAt);
      musicGain.gain.linearRampToValueAtTime(.36, startAt + .3);
      noteCursor = 0;
      melodyLoop();
    }, 180);
  }
  async function toggleMusic() {
    const button = document.getElementById("musicToggle");
    if (musicActive) {
      musicActive = false; window.clearTimeout(musicTimer); document.body.classList.remove("music-active");
      button.setAttribute("aria-pressed", "false"); button.setAttribute("aria-label", "Activar música");
      if (musicGain && audioContext) { const now = audioContext.currentTime; musicGain.gain.cancelScheduledValues(now); musicGain.gain.setValueAtTime(Math.max(.0001, musicGain.gain.value), now); musicGain.gain.linearRampToValueAtTime(.0001, now + .18); }
      if (!effectsActive && audioContext) await audioContext.suspend();
      return;
    }
    try {
      await armAudio(); musicActive = true; noteCursor = 0;
      if (musicGain) { const now = audioContext.currentTime; musicGain.gain.cancelScheduledValues(now); musicGain.gain.setValueAtTime(.0001, now); musicGain.gain.linearRampToValueAtTime(.36, now + .28); }
      melodyLoop();
      document.body.classList.add("music-active"); button.setAttribute("aria-pressed", "true"); button.setAttribute("aria-label", "Apagar música");
    } catch (error) { toastMessage("Este navegador no permite activar la melodía."); }
  }

  function initialize() {
    createWorld(); updateProgress(); renderIntro();
    try { voiceEnabled = localStorage.getItem(settings.voices) === "on"; } catch (error) { voiceEnabled = false; }
    updateVoiceButton();
    document.getElementById("snowToggle").addEventListener("click", toggleSnow);
    document.getElementById("musicToggle").addEventListener("click", toggleMusic);
    document.getElementById("effectsToggle").addEventListener("click", toggleEffects);
    document.getElementById("voiceToggle").addEventListener("click", toggleVoice);
    document.getElementById("mapToggle").addEventListener("click", openMissionMap);
    document.getElementById("transitionSkip").addEventListener("click", () => { if (transitionDone) transitionDone(); });
    nextButton.addEventListener("click", advanceDialogue);
    document.getElementById("brandLink").addEventListener("click", (event) => { event.preventDefault(); showIntro(); });
    const shell = document.getElementById("gameShell");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let pointerFrame = 0;
      shell.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch" || pointerFrame) return;
        pointerFrame = window.requestAnimationFrame(() => {
          pointerFrame = 0;
          const bounds = shell.getBoundingClientRect();
          const x = ((event.clientX - bounds.left) / bounds.width - .5) * 14;
          const y = ((event.clientY - bounds.top) / bounds.height - .5) * 10;
          shell.style.setProperty("--polar-aurora-x", (-x * .55).toFixed(1) + "px");
          shell.style.setProperty("--polar-aurora-y", (-y * .55).toFixed(1) + "px");
          shell.style.setProperty("--polar-tactical-x", (x * .8).toFixed(1) + "px");
          shell.style.setProperty("--polar-tactical-y", (y * .8).toFixed(1) + "px");
        });
      }, { passive: true });
      shell.addEventListener("pointerleave", () => {
        shell.style.setProperty("--polar-aurora-x", "0px"); shell.style.setProperty("--polar-aurora-y", "0px");
        shell.style.setProperty("--polar-tactical-x", "0px"); shell.style.setProperty("--polar-tactical-y", "0px");
      }, { passive: true });
    }
  }
  initialize();
})();
