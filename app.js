(function () {
  "use strict";

  const content = window.giftContent || {};
  const questOrder = ["universe", "moments", "art", "duo", "wishes"];
  const storageKeys = {
    progress: "estrella-polar-progress-v1",
    snow: "estrella-polar-snow-v1",
    lights: "estrella-polar-lights-v1"
  };
  let activeQuest = "";
  let toastTimer = 0;
  let musicOn = false;
  let audioContext = null;
  let musicTimer = 0;
  let noteIndex = 0;
  let previousWish = -1;
  let playableAudio = null;

  const questDialog = document.getElementById("questDialog");
  const lightboxDialog = document.getElementById("lightboxDialog");
  const letterDialog = document.getElementById("letterDialog");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogKicker = document.getElementById("dialogKicker");
  const dialogContent = document.getElementById("dialogContent");
  const collectButton = document.getElementById("collectStar");
  const dialogProgress = document.getElementById("dialogProgress");
  const progressCount = document.getElementById("progressCount");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const progressCaption = document.getElementById("progressCaption");
  const openLetterButton = document.getElementById("openLetter");
  const giftDescription = document.getElementById("giftDescription");
  const giftSmallprint = document.getElementById("giftSmallprint");
  const toast = document.getElementById("toast");

  function safeRead(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      showToast("El navegador no pudo guardar el avance, pero puedes continuar la misión.");
    }
  }

  function safeRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      return;
    }
  }

  function escapeHtml(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeAssetPath(value) {
    const source = String(value || "").trim();
    if (/^assets\/[a-z0-9_./-]+$/i.test(source) || /^https:\/\//i.test(source)) {
      return source;
    }
    return "";
  }

  function loadProgress() {
    try {
      const stored = JSON.parse(safeRead(storageKeys.progress, "[]"));
      if (!Array.isArray(stored)) return new Set();
      return new Set(stored.filter(function (id) { return questOrder.indexOf(id) !== -1; }));
    } catch (error) {
      return new Set();
    }
  }

  const collected = loadProgress();

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function createStarBurst(target, amount) {
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = target.getBoundingClientRect();
    const burst = document.createElement("span");
    burst.className = "star-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.style.left = (bounds.left + bounds.width / 2) + "px";
    burst.style.top = (bounds.top + bounds.height / 2) + "px";
    const symbols = ["✦", "✧", "·", "♡"];
    const count = amount || 9;
    for (let i = 0; i < count; i += 1) {
      const spark = document.createElement("i");
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.22);
      const distance = 34 + Math.random() * 62;
      spark.textContent = symbols[i % symbols.length];
      spark.style.setProperty("--spark-x", (Math.cos(angle) * distance) + "px");
      spark.style.setProperty("--spark-y", (Math.sin(angle) * distance) + "px");
      spark.style.setProperty("--spark-delay", (Math.random() * 100) + "ms");
      burst.appendChild(spark);
    }
    document.body.appendChild(burst);
    window.setTimeout(function () { burst.remove(); }, 1150);
  }

  function buildStarfield() {
    const layer = document.getElementById("starfield");
    if (!layer) return;
    const count = window.matchMedia("(max-width: 700px)").matches ? 20 : 34;
    for (let i = 0; i < count; i += 1) {
      const star = document.createElement("span");
      star.className = "background-star";
      star.setAttribute("aria-hidden", "true");
      star.textContent = i % 5 === 0 ? "✦" : "·";
      star.style.setProperty("--star-left", (Math.random() * 100) + "%");
      star.style.setProperty("--star-top", (Math.random() * 100) + "%");
      star.style.setProperty("--star-size", (4 + Math.random() * 10) + "px");
      star.style.setProperty("--star-duration", (3 + Math.random() * 6) + "s");
      star.style.setProperty("--star-delay", (-Math.random() * 8) + "s");
      layer.appendChild(star);
    }
  }

  function initRevealAnimations() {
    const revealTargets = document.querySelectorAll(".hero-copy, .hero-visual, .section-heading, .mission-card, .mission-footnote, .gift-panel, .site-footer");
    if (!("IntersectionObserver" in window)) return;
    revealTargets.forEach(function (element, index) {
      element.classList.add("reveal-item");
      if (element.classList.contains("mission-card")) {
        element.style.setProperty("--reveal-delay", ((index % 5) * 75) + "ms");
      }
    });
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(function (element) { observer.observe(element); });
  }

  function initScrollProgress() {
    const fill = document.getElementById("readingProgress");
    if (!fill) return;
    let queued = false;
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      fill.style.transform = "scaleX(" + progress + ")";
      queued = false;
    }
    window.addEventListener("scroll", function () {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function initChamberParallax() {
    const visual = document.querySelector(".hero-visual");
    const card = document.querySelector(".agent-card");
    if (!visual || !card || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    visual.addEventListener("pointermove", function (event) {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--tilt-x", (-y * 5).toFixed(2) + "deg");
      card.style.setProperty("--tilt-y", (x * 7).toFixed(2) + "deg");
    });
    visual.addEventListener("pointerleave", function () {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  }

  function updateProgress() {
    const count = collected.size;
    progressCount.textContent = String(count);
    progressBar.setAttribute("aria-valuenow", String(count));
    progressFill.style.width = (count * 20) + "%";
    document.querySelectorAll("[data-star-indicator]").forEach(function (indicator) {
      const id = indicator.getAttribute("data-star-indicator");
      const isCollected = collected.has(id);
      indicator.textContent = isCollected ? "✦" : "✧";
      indicator.setAttribute("aria-label", isCollected ? "Estrella reunida" : "Estrella pendiente");
      const card = document.querySelector('[data-card="' + id + '"]');
      if (card) card.classList.toggle("is-collected", isCollected);
    });
    document.querySelectorAll("[data-open-quest]").forEach(function (button) {
      const isCollected = collected.has(button.getAttribute("data-open-quest"));
      button.setAttribute("aria-label", isCollected ? button.textContent.trim() + ", estrella reunida" : button.textContent.trim());
    });
    if (count === questOrder.length) {
      progressCaption.textContent = "Misión completa. La última transmisión está abierta.";
      openLetterButton.disabled = false;
      giftDescription.textContent = "Encontraste todas las estrellas. Tu mensaje especial ya está listo.";
      giftSmallprint.innerHTML = '<span class="lock-icon" aria-hidden="true">✦</span> 5 DE 5 ESTRELLAS REUNIDAS · TRANSMISIÓN ABIERTA';
      document.getElementById("letterButtonText").textContent = "Abrir tu carta";
    } else {
      progressCaption.textContent = count === 0 ? "Cinco estrellas. Una sorpresa." : "Sigue explorando: ya encontraste " + count + " de 5.";
      openLetterButton.disabled = true;
      giftDescription.textContent = "Cuando reúnas las cinco estrellas, se abrirá un mensaje escrito solo para ti.";
      giftSmallprint.innerHTML = '<span class="lock-icon" aria-hidden="true">⌑</span> ' + count + " DE 5 ESTRELLAS REUNIDAS";
      document.getElementById("letterButtonText").textContent = "La carta está cerrada";
    }
    if (activeQuest) updateCollectButton();
  }

  function updateCollectButton() {
    const done = collected.has(activeQuest);
    collectButton.disabled = done;
    collectButton.querySelector("span:first-child").textContent = done ? "Estrella reunida" : "Reunir esta estrella";
    dialogProgress.textContent = done ? "Este recuerdo ya forma parte de tu mapa." : "La estrella de este archivo aún espera.";
  }

  function renderFavoriteCards(items) {
    if (!Array.isArray(items) || items.length === 0) return "";
    return '<div class="favorite-grid">' + items.map(function (item) {
      return '<button class="favorite-card" type="button" data-flip-card aria-expanded="false">' +
        '<span class="favorite-icon" aria-hidden="true">' + escapeHtml(item.icon || "✦") + '</span>' +
        '<span class="favorite-label">' + escapeHtml(item.label || "Un detalle tuyo") + '</span>' +
        '<span class="favorite-value" data-card-value data-hidden-value="' + escapeHtml(item.value || "Añade aquí un detalle bonito.") + '">Toca para descubrir</span>' +
        '</button>';
    }).join("") + "</div>";
  }

  function renderMediaCards(items, type) {
    if (!Array.isArray(items) || items.length === 0) return "";
    return '<div class="media-grid">' + items.map(function (item, index) {
      const source = safeAssetPath(item.src);
      const alt = escapeHtml(item.alt || item.title || "Recuerdo");
      const caption = escapeHtml(item.caption || "");
      const title = escapeHtml(item.title || "Recuerdo para añadir");
      const isClip = type === "clip";
      const isArt = type === "art";
      const cardClass = "media-card" + (isClip ? " media-card--clip" : "") + (isArt ? " media-card--art" : "") + (!isClip ? " media-card--photo" : "");
      let media = "";
      if (source && isClip) {
        media = '<video class="clip-player" controls playsinline preload="none" aria-label="' + title + '"><source src="' + escapeHtml(source) + '">Tu navegador no puede reproducir este clip.</video>';
      } else if (source) {
        media = '<button class="media-trigger media-trigger--image" type="button" data-view-media data-src="' + escapeHtml(source) + '" data-alt="' + alt + '" data-caption="' + caption + '" aria-label="Ampliar: ' + title + '"><img src="' + escapeHtml(source) + '" alt="' + alt + '" loading="lazy"><span class="media-zoom">Ampliar <span aria-hidden="true">↗</span></span></button>';
      } else {
        const symbol = isClip ? "▶" : (isArt ? "✿" : "✧");
        const placeholderTitle = isClip ? "Añade un clip aquí" : (isArt ? "Añade un dibujo aquí" : "Añade una foto aquí");
        media = '<button class="media-trigger" type="button" data-placeholder aria-label="' + placeholderTitle + '"><span class="media-placeholder"><span class="media-glyph" aria-hidden="true">' + symbol + '</span><strong>' + placeholderTitle + '</strong><small>Reemplaza este espacio en content.js</small></span></button>';
      }
      return '<figure class="' + cardClass + '" data-media-index="' + index + '">' + media + '<figcaption><strong>' + title + '</strong><span>' + caption + '</span></figcaption></figure>';
    }).join("") + "</div>";
  }

  function renderQuest(id) {
    const agent = escapeHtml(content.agent || "Chamber");
    const photos = Array.isArray(content.photos) ? content.photos : [];
    const clips = Array.isArray(content.clips) ? content.clips : [];
    const art = Array.isArray(content.artworks) ? content.artworks : [];
    const favorites = Array.isArray(content.favorites) ? content.favorites : [];
    if (id === "universe") {
      return '<p class="dialog-intro">Tu universo está hecho de muchas cosas pequeñas: tus gustos, tus rincones favoritos y esos recuerdos que vale la pena guardar.</p>' +
        renderFavoriteCards(favorites) +
        '<h3 class="dialog-subtitle">Unas postales de tu mundo</h3>' + renderMediaCards(photos, "photo") +
        '<p class="dialog-note">Puedes voltear las tarjetas para descubrir detalles y tocar una foto para verla en grande.</p>';
    }
    if (id === "moments") {
      return '<p class="dialog-intro">Hay rondas que terminan, pero se quedan en la memoria. Aquí van algunas jugadas y momentos de nuestro dúo.</p>' +
        renderMediaCards(clips, "clip") +
        '<p class="dialog-note">Añade clips cortos para que carguen rápido en el celular. Cada video comienza solo cuando ella toca reproducir.</p>';
    }
    if (id === "art") {
      return '<p class="dialog-intro">Este espacio es para tus dibujos, tus ideas y todas esas cosas que nacen de tu imaginación.</p>' +
        renderMediaCards(art, "art") +
        '<p class="dialog-note">Ojalá nunca te falten tiempo, colores, materiales e inspiración. Lo que haces merece ser celebrado.</p>';
    }
    if (id === "duo") {
      return '<p class="dialog-intro">Reporte del compañero de dúo: se detectó a un agente con mucho estilo, buena puntería y una misión secundaria muy importante: hacerte sonreír.</p>' +
        '<div class="agent-message"><span class="agent-message-avatar" aria-hidden="true">♟</span><p><strong>' + agent + ' informa:</strong><br><span id="agentLine">"Estoy listo para la misión. Tú eliges el mapa; yo llevo el detalle navideño."</span></p></div>' +
        '<button class="wish-button" type="button" id="nextAgentLine">Escuchar otro mensaje del mini agente</button>' +
        '<p class="dialog-note">El avatar de la portada es una ilustración original inspirada en ' + agent + '. Después puedes cambiar su nombre o ajustar el texto del diálogo en content.js.</p>';
    }
    if (id === "wishes") {
      return '<p class="dialog-intro">El árbol guardó deseos para ti. Toca la estrella para descubrir uno cada vez.</p>' +
        '<div class="wish-stage"><div class="wish-tree" aria-hidden="true">🎄</div><div class="wish-copy"><p>Un deseo para tu Navidad y para todo lo bonito que puede traer el año nuevo.</p><div class="wish-result" id="wishResult" aria-live="polite">Tu primer deseo te espera…</div><button class="wish-button" type="button" id="revealWish">Revelar un deseo ✦</button></div></div>' +
        '<p class="dialog-note">Que el próximo año te regale motivos para crear, descansar, reír y sentirte orgullosa de cada paso.</p>';
    }
    return '<p class="dialog-intro">Este recuerdo estará listo muy pronto.</p>';
  }

  const questDetails = {
    universe: { kicker: "ARCHIVO 01 · TU MUNDO", title: "Tu universo" },
    moments: { kicker: "ARCHIVO 02 · EN PARTIDA", title: "Momentos de partida" },
    art: { kicker: "ARCHIVO 03 · CREATIVIDAD", title: "Tu taller de arte" },
    duo: { kicker: "ARCHIVO 04 · COMPAÑERO DE DÚO", title: "Un mensaje de Chamber" },
    wishes: { kicker: "ARCHIVO 05 · NAVIDAD", title: "Árbol de buenos deseos" }
  };

  function openQuest(id) {
    if (!questDetails[id]) return;
    activeQuest = id;
    dialogKicker.textContent = questDetails[id].kicker;
    dialogTitle.textContent = questDetails[id].title;
    dialogContent.innerHTML = renderQuest(id);
    updateCollectButton();
    questDialog.showModal();
    createStarBurst(document.querySelector('[data-card="' + id + '"]'), 7);
    bindDialogContent();
  }

  function bindDialogContent() {
    dialogContent.querySelectorAll("[data-flip-card]").forEach(function (button) {
      button.addEventListener("click", function () {
        const isOpen = button.getAttribute("aria-expanded") === "true";
        const value = button.querySelector("[data-card-value]");
        button.setAttribute("aria-expanded", String(!isOpen));
        value.textContent = isOpen ? "Toca para descubrir" : value.getAttribute("data-hidden-value");
      });
    });
    dialogContent.querySelectorAll("[data-view-media]").forEach(function (button) {
      button.addEventListener("click", function () {
        openLightbox(button.getAttribute("data-src"), button.getAttribute("data-alt"), button.getAttribute("data-caption"));
      });
    });
    dialogContent.querySelectorAll("[data-placeholder]").forEach(function (button) {
      button.addEventListener("click", function () {
        showToast("Este espacio está preparado para que luego añadas una foto, dibujo o clip.");
      });
    });
    const wishButton = document.getElementById("revealWish");
    if (wishButton) wishButton.addEventListener("click", revealWish);
    const nextLine = document.getElementById("nextAgentLine");
    if (nextLine) nextLine.addEventListener("click", revealAgentLine);
  }

  function openLightbox(source, alt, caption) {
    const image = document.getElementById("lightboxImage");
    image.src = source;
    image.alt = alt || "Recuerdo";
    document.getElementById("lightboxCaption").textContent = caption || "";
    lightboxDialog.showModal();
  }

  function revealWish() {
    const result = document.getElementById("wishResult");
    const wishes = Array.isArray(content.wishes) && content.wishes.length ? content.wishes : ["Que tu año nuevo esté lleno de cosas bonitas."];
    let index = Math.floor(Math.random() * wishes.length);
    if (wishes.length > 1 && index === previousWish) index = (index + 1) % wishes.length;
    previousWish = index;
    result.textContent = wishes[index];
    result.classList.remove("wish-pop");
    void result.offsetWidth;
    result.classList.add("wish-pop");
    const tree = document.querySelector(".wish-tree");
    if (tree) {
      tree.classList.remove("is-glowing");
      void tree.offsetWidth;
      tree.classList.add("is-glowing");
      createStarBurst(tree, 12);
    }
  }

  function revealAgentLine() {
    const line = document.getElementById("agentLine");
    const lines = Array.isArray(content.avatarLines) && content.avatarLines.length ? content.avatarLines : ["Tú puedes con esta misión."];
    const current = line.getAttribute("data-line-index");
    const next = current === null ? 0 : (Number(current) + 1) % lines.length;
    line.setAttribute("data-line-index", String(next));
    line.textContent = "“" + lines[next] + "”";
  }

  function collectCurrentStar() {
    if (!activeQuest || collected.has(activeQuest)) return;
    collected.add(activeQuest);
    createStarBurst(collectButton, collected.size === questOrder.length ? 18 : 10);
    safeWrite(storageKeys.progress, JSON.stringify(Array.from(collected)));
    updateProgress();
    showToast("Estrella reunida. Este recuerdo ya es parte de tu mapa.");
  }

  function openLetter() {
    const recipient = String(content.recipient || "Agente especial");
    const title = String(content.letterTitle || "Feliz Navidad");
    document.getElementById("letterTitle").innerHTML = escapeHtml(title) + ",<br><span id=\"letterRecipient\">" + escapeHtml(recipient) + ".</span>";
    document.getElementById("letterSender").textContent = content.sender || "Tu compañero de dúo";
    const paragraphs = Array.isArray(content.letterParagraphs) ? content.letterParagraphs : [];
    document.getElementById("letterBody").innerHTML = paragraphs.map(function (paragraph) {
      return "<p>" + escapeHtml(paragraph) + "</p>";
    }).join("");
    letterDialog.showModal();
  }

  function bindDialogClosing() {
    document.querySelectorAll("[data-close-dialog]").forEach(function (button) {
      button.addEventListener("click", function () {
        const dialog = button.closest("dialog");
        if (dialog && dialog.open) dialog.close();
      });
    });
    [questDialog, letterDialog, lightboxDialog].forEach(function (dialog) {
      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) dialog.close();
      });
    });
  }

  function getSetting(key, fallback) {
    return safeRead(key, fallback ? "on" : "off") === "on";
  }

  function updateToggle(button, enabled, name) {
    button.setAttribute("aria-pressed", String(enabled));
    button.setAttribute("aria-label", (enabled ? "Apagar " : "Encender ") + name.toLowerCase());
    button.querySelector(".control-label").textContent = name;
  }

  function buildSnow() {
    const layer = document.getElementById("snowLayer");
    const count = window.matchMedia("(max-width: 700px)").matches ? 22 : 38;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.setAttribute("aria-hidden", "true");
      flake.textContent = i % 3 === 0 ? "✧" : "·";
      flake.style.setProperty("--snow-left", (Math.random() * 90) + "%");
      flake.style.setProperty("--snow-size", (5 + Math.random() * 9) + "px");
      flake.style.setProperty("--snow-opacity", (0.2 + Math.random() * 0.6).toFixed(2));
      flake.style.setProperty("--snow-duration", (12 + Math.random() * 18) + "s");
      flake.style.setProperty("--snow-delay", (-Math.random() * 25) + "s");
      layer.appendChild(flake);
    }
  }

  const melody = [659.25, 783.99, 987.77, 783.99, 698.46, 587.33, 523.25, 587.33];

  function ringBell(frequency, startTime, duration) {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const overtone = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const overtoneGain = audioContext.createGain();
    oscillator.type = "sine";
    overtone.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, startTime);
    overtone.frequency.setValueAtTime(frequency * 2.01, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.045, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.009, startTime + 0.025);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.58);
    oscillator.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(audioContext.destination);
    overtoneGain.connect(audioContext.destination);
    oscillator.start(startTime);
    overtone.start(startTime);
    oscillator.stop(startTime + duration + 0.03);
    overtone.stop(startTime + duration + 0.03);
  }

  function scheduleChimes() {
    if (!musicOn || !audioContext) return;
    const now = audioContext.currentTime + 0.04;
    for (let i = 0; i < melody.length; i += 1) {
      const noteTime = now + (i * 0.56);
      ringBell(melody[(noteIndex + i) % melody.length], noteTime, 0.48);
    }
    noteIndex = (noteIndex + melody.length) % melody.length;
    musicTimer = window.setTimeout(scheduleChimes, melody.length * 560);
  }

  async function startMusic() {
    if (musicOn) return;
    musicOn = true;
    document.body.classList.add("music-active");
    const button = document.getElementById("musicToggle");
    updateToggle(button, true, "Música");
    if (safeAssetPath(content.musicSrc)) {
      if (!playableAudio) {
        playableAudio = new Audio(safeAssetPath(content.musicSrc));
        playableAudio.loop = true;
        playableAudio.preload = "none";
      }
      try {
        await playableAudio.play();
      } catch (error) {
        musicOn = false;
        document.body.classList.remove("music-active");
        updateToggle(button, false, "Música");
        showToast("No se pudo reproducir la canción. Revisa la ruta indicada en content.js.");
      }
      return;
    }
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error("Audio no compatible");
      if (!audioContext) audioContext = new AudioContextClass();
      await audioContext.resume();
      noteIndex = 0;
      scheduleChimes();
      showToast("Suena una melodía suave de campanitas. Añade tu canción en content.js cuando quieras.");
    } catch (error) {
      musicOn = false;
      document.body.classList.remove("music-active");
      updateToggle(button, false, "Música");
      showToast("Este navegador no permite reproducir la melodía.");
    }
  }

  function stopMusic() {
    musicOn = false;
    document.body.classList.remove("music-active");
    window.clearTimeout(musicTimer);
    if (playableAudio) playableAudio.pause();
    const button = document.getElementById("musicToggle");
    updateToggle(button, false, "Música");
  }

  async function toggleMusic() {
    if (musicOn) stopMusic();
    else await startMusic();
  }

  function initControls() {
    const musicButton = document.getElementById("musicToggle");
    const snowButton = document.getElementById("snowToggle");
    const lightsButton = document.getElementById("lightsToggle");
    const snowEnabled = getSetting(storageKeys.snow, true);
    const lightsEnabled = getSetting(storageKeys.lights, true);
    document.body.classList.toggle("snow-off", !snowEnabled);
    document.body.classList.toggle("lights-off", !lightsEnabled);
    updateToggle(musicButton, false, "Música");
    updateToggle(snowButton, snowEnabled, "Nieve");
    updateToggle(lightsButton, lightsEnabled, "Luces");
    musicButton.addEventListener("click", toggleMusic);
    snowButton.addEventListener("click", function () {
      const enabled = snowButton.getAttribute("aria-pressed") !== "true";
      document.body.classList.toggle("snow-off", !enabled);
      updateToggle(snowButton, enabled, "Nieve");
      safeWrite(storageKeys.snow, enabled ? "on" : "off");
    });
    lightsButton.addEventListener("click", function () {
      const enabled = lightsButton.getAttribute("aria-pressed") !== "true";
      document.body.classList.toggle("lights-off", !enabled);
      updateToggle(lightsButton, enabled, "Luces");
      safeWrite(storageKeys.lights, enabled ? "on" : "off");
    });
  }

  function initLetter() {
    openLetterButton.addEventListener("click", function () {
      if (collected.size !== questOrder.length) return;
      openLetter();
    });
  }

  function initMission() {
    document.querySelectorAll("[data-open-quest]").forEach(function (button) {
      button.addEventListener("click", function () {
        openQuest(button.getAttribute("data-open-quest"));
      });
    });
    collectButton.addEventListener("click", collectCurrentStar);
    document.getElementById("resetProgress").addEventListener("click", function () {
      const confirmed = window.confirm("¿Quieres empezar de nuevo y esconder las cinco estrellas otra vez?");
      if (!confirmed) return;
      collected.clear();
      safeRemove(storageKeys.progress);
      updateProgress();
      showToast("Misión reiniciada. Las cinco estrellas vuelven a esperarte.");
    });
  }

  function init() {
    buildSnow();
    buildStarfield();
    initRevealAnimations();
    initScrollProgress();
    initChamberParallax();
    initControls();
    initMission();
    initLetter();
    bindDialogClosing();
    updateProgress();
  }

  init();
})();
