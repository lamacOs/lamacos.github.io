
(() => {
  const script = document.currentScript;
  const API_URL = script?.dataset.api;

  if (!API_URL) {
    console.error("Support Widget: data-api fehlt.");
    return;
  }

  const STORAGE_KEY = "lamachub_support_limits_v1";
  const HISTORY_KEY = "lamachub_support_history_v1";

  const host = document.createElement("div");
  host.id = "lamachub-support-widget";
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("support-widget.css", script.src).href;
  shadow.appendChild(css);

  const root = document.createElement("div");
  root.className = "widget-root";
  shadow.appendChild(root);

  let isOpen = false;
  let isSending = false;

  let history = [];

  try {
    history = JSON.parse(
      localStorage.getItem(HISTORY_KEY) || "[]"
    );

    if (!Array.isArray(history)) history = [];
  } catch {
    history = [];
  }

  history = history
    .filter(item =>
      ["user", "assistant"].includes(item.role) &&
      typeof item.content === "string"
    )
    .slice(-20);

  function saveHistory() {
    try {
      localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(history.slice(-20))
      );
    } catch {}
  }

  function getLimits() {
    try {
      const value = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );

      return {
        day: value.day || "",
        daily: Number(value.daily) || 0,
        minutes: Array.isArray(value.minutes)
          ? value.minutes.filter(Number.isFinite)
          : []
      };
    } catch {
      return {
        day: "",
        daily: 0,
        minutes: []
      };
    }
  }

  function checkAndUseLimit() {
    const now = Date.now();
    const today = new Date().toLocaleDateString("en-CA");

    const limits = getLimits();

    if (limits.day !== today) {
      limits.day = today;
      limits.daily = 0;
      limits.minutes = [];
    }

    limits.minutes = limits.minutes.filter(
      timestamp => now - timestamp < 60000
    );

    if (limits.daily >= 10) {
      return "Du hast dein Tageslimit von 10 Nachrichten erreicht.";
    }

    if (limits.minutes.length >= 2) {
      return "Bitte warte einen Moment. Du kannst maximal 2 Nachrichten pro Minute senden.";
    }

    limits.daily++;
    limits.minutes.push(now);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(limits)
      );
    } catch {
      return "Dein Browser kann das Nachrichtenlimit nicht speichern.";
    }

    return null;
  }

  const loadedLibraries = new Map();

  function loadScript(src) {
    if (loadedLibraries.has(src)) {
      return loadedLibraries.get(src);
    }

    const promise = new Promise((resolve, reject) => {
      const element = document.createElement("script");
      element.src = src;
      element.async = true;

      element.onload = resolve;
      element.onerror = () => {
        loadedLibraries.delete(src);
        reject(new Error("Bibliothek konnte nicht geladen werden."));
      };

      document.head.appendChild(element);
    });

    loadedLibraries.set(src, promise);
    return promise;
  }

  async function loadMarkdown() {
    await loadScript(
      "https://cdn.jsdelivr.net/npm/marked/marked.min.js"
    );

    await loadScript(
      "https://cdn.jsdelivr.net/npm/dompurify/dist/purify.min.js"
    );

    if (!window.marked || !window.DOMPurify) {
      throw new Error("Markdown-Bibliotheken sind nicht verfügbar.");
    }

    window.marked.setOptions({
      gfm: true,
      breaks: true
    });
  }

  let markdownReady = false;
  let markdownError = false;

  const markdownPromise = loadMarkdown()
    .then(() => {
      markdownReady = true;
    })
    .catch(error => {
      markdownError = true;
      console.error("Markdown konnte nicht geladen werden:", error);
    });

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderMarkdown(text) {
    if (!markdownReady || markdownError) {
      return escapeHTML(text).replace(/\n/g, "<br>");
    }

    try {
      const html = window.marked.parse(text, {
        gfm: true,
        breaks: true
      });

      return window.DOMPurify.sanitize(html);
    } catch (error) {
      console.error("Markdown-Fehler:", error);
      return escapeHTML(text).replace(/\n/g, "<br>");
    }
  }

  const toggle = document.createElement("button");
  toggle.className = "toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Support öffnen");

  toggle.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>
    </svg>
  `;

  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-label", "Support Chat");

  panel.innerHTML = `
    <header class="header">
      <div class="brand">
        <div class="brand-icon">L</div>
        <div>
          <strong>Support</strong>
          <span>KI-Assistent</span>
        </div>
      </div>
      <button class="close" type="button" aria-label="Chat schließen">×</button>
    </header>

    <div class="messages" aria-live="polite"></div>

    <form class="composer">
      <textarea
        placeholder="Stelle deine Frage …"
        rows="1"
        maxlength="2000"
        aria-label="Nachricht"
      ></textarea>
      <button class="send" type="submit" aria-label="Senden">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m22 2-7 20-4-9-9-4Z"/>
          <path d="M22 2 11 13"/>
        </svg>
      </button>
    </form>

    <div class="footer">
      Antworten basieren auf der Support-Wissensdatenbank.
    </div>
  `;

  root.appendChild(panel);
  root.appendChild(toggle);

  const messages = panel.querySelector(".messages");
  const input = panel.querySelector("textarea");
  const sendButton = panel.querySelector(".send");
  const closeButton = panel.querySelector(".close");

  function addMessage(role, content, save = true) {
    const message = {
      role,
      content
    };

    history.push(message);
    history = history.slice(-20);

    const element = document.createElement("div");
    element.className = `message ${role}`;
    element.innerHTML = renderMarkdown(content);

    messages.appendChild(element);
    messages.scrollTop = messages.scrollHeight;

    if (save) saveHistory();

    return element;
  }

  async function sendMessage() {
    const text = input.value.trim();

    if (!text || isSending) return;

    const limitError = checkAndUseLimit();

    if (limitError) {
      addMessage("assistant", limitError, false);
      return;
    }

    input.value = "";
    input.style.height = "auto";

    addMessage("user", text);

    isSending = true;
    sendButton.disabled = true;

    const loading = document.createElement("div");
    loading.className = "message assistant loading";
    loading.textContent = "Denke nach …";
    messages.appendChild(loading);

    try {
      await markdownPromise;

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: history
            .filter(item =>
              item.role === "user" ||
              item.role === "assistant"
            )
            .slice(-10)
        })
      });

      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error("Der Server hat eine ungültige Antwort gesendet.");
      }

      loading.remove();

      if (!response.ok) {
        throw new Error(
          result.error || "Die KI ist nicht erreichbar."
        );
      }

      if (typeof result.answer !== "string" || !result.answer.trim()) {
        throw new Error("Die KI hat keine Antwort zurückgegeben.");
      }

      addMessage("assistant", result.answer);

    } catch (error) {
      loading.remove();

      addMessage(
        "assistant",
        `⚠️ ${error.message || "Verbindung fehlgeschlagen. Bitte versuche es später erneut."}`,
        false
      );

    } finally {
      isSending = false;
      sendButton.disabled = false;
      input.focus();
    }
  }

  function updatePosition() {
    const size = 58;
    const margin = 20;

    const candidates = [
      {
        x: innerWidth - size - margin,
        y: innerHeight - size - margin
      },
      {
        x: margin,
        y: innerHeight - size - margin
      },
      {
        x: innerWidth - size - margin,
        y: innerHeight * 0.55
      },
      {
        x: margin,
        y: innerHeight * 0.55
      }
    ];

    let best = candidates[0];
    let bestScore = Infinity;

    for (const candidate of candidates) {
      const points = [
        [candidate.x + 5, candidate.y + 5],
        [candidate.x + size - 5, candidate.y + 5],
        [candidate.x + 5, candidate.y + size - 5],
        [candidate.x + size - 5, candidate.y + size - 5],
        [candidate.x + size / 2, candidate.y + size / 2]
      ];

      let score = 0;

      for (const [x, y] of points) {
        const elements = document.elementsFromPoint(x, y);

        const obstructed = elements.some(element => {
          if (
            element === host ||
            element === document.body ||
            element === document.documentElement
          ) {
            return false;
          }

          const style = getComputedStyle(element);

          return (
            style.position === "fixed" ||
            style.position === "sticky"
          );
        });

        if (obstructed) score++;
      }

      if (score < bestScore) {
        bestScore = score;
        best = candidate;
      }
    }

    host.style.left = `${Math.max(8, best.x)}px`;
    host.style.top = `${Math.max(8, best.y)}px`;

    panel.classList.toggle(
      "panel-left",
      best.x < innerWidth / 2
    );
  }

  function openPanel() {
    panel.classList.add("open");
    toggle.classList.add("active");
    toggle.setAttribute("aria-label", "Support schließen");
    isOpen = true;
    input.focus();
  }

  function closePanel() {
    panel.classList.remove("open");
    toggle.classList.remove("active");
    toggle.setAttribute("aria-label", "Support öffnen");
    isOpen = false;
  }

  toggle.addEventListener("click", () => {
    if (isOpen) closePanel();
    else openPanel();
  });

  closeButton.addEventListener("click", closePanel);

  panel.querySelector(".composer").addEventListener(
    "submit",
    event => {
      event.preventDefault();
      sendMessage();
    }
  );

  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height =
      Math.min(input.scrollHeight, 110) + "px";
  });

  input.addEventListener("keydown", event => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.isComposing
    ) {
      event.preventDefault();
      sendMessage();
    }
  });

  if (history.length) {
    for (const item of history) {
      addMessage(item.role, item.content, false);
    }
  } else {
    addMessage(
      "assistant",
      "Hallo! 👋 Wie kann ich dir beim Support helfen?",
      false
    );
  }

  updatePosition();

  window.addEventListener("resize", updatePosition);

  window.addEventListener("scroll", updatePosition, {
    passive: true
  });

  markdownPromise.then(() => {
    for (const element of messages.children) {
      const content = element.textContent;
      element.innerHTML = renderMarkdown(content);
    }
  });
})();
