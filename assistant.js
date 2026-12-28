(() => {
  const API_URL = "https://ask-nilotpal.nil-pal2013.workers.dev/api/chat";
  const launcher = document.getElementById("askAgentLauncher");
  const panel = document.getElementById("askAgentPanel");
  const closeButton = document.getElementById("askAgentClose");
  const messagesElement = document.getElementById("askAgentMessages");
  const form = document.getElementById("askAgentForm");
  const input = document.getElementById("askAgentInput");
  const sendButton = document.getElementById("askAgentSend");
  const status = document.getElementById("askAgentStatus");
  const suggestions = document.getElementById("askAgentSuggestions");

  if (!launcher || !panel || !form || !input || !messagesElement) return;

  let conversation = [];
  let isSending = false;

  function openPanel() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closePanel() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  function appendMessage(role, content) {
    const row = document.createElement("div");
    row.className = "ask-agent-message " + (role === "user" ? "user" : "assistant");
    const bubble = document.createElement("div");
    bubble.className = "ask-agent-bubble";
    bubble.textContent = content;
    row.appendChild(bubble);
    messagesElement.appendChild(row);
    messagesElement.scrollTop = messagesElement.scrollHeight;
    return row;
  }

  function showTyping() {
    const row = document.createElement("div");
    row.className = "ask-agent-message assistant";
    const bubble = document.createElement("div");
    bubble.className = "ask-agent-bubble ask-agent-typing";
    bubble.setAttribute("aria-label", "Preparing an answer");
    bubble.innerHTML = "<i></i><i></i><i></i>";
    row.appendChild(bubble);
    messagesElement.appendChild(row);
    messagesElement.scrollTop = messagesElement.scrollHeight;
    return row;
  }

  async function sendQuestion(rawQuestion) {
    const question = String(rawQuestion || "").trim();
    if (!question || isSending || question.length > 1200) return;

    if (suggestions) suggestions.remove();
    openPanel();
    appendMessage("user", question);
    isSending = true;
    input.value = "";
    input.disabled = true;
    sendButton.disabled = true;
    status.textContent = "Thinking through the relevant experience…";
    const typing = showTyping();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          message: question,
          history: conversation.slice(-6)
        })
      });
      const result = await response.json().catch(() => ({}));
      typing.remove();

      if (!response.ok || !result.answer) {
        throw new Error(result.error || "The assistant could not answer just now.");
      }

      conversation.push({ role: "user", content: question });
      conversation.push({ role: "assistant", content: result.answer });
      conversation = conversation.slice(-8);
      appendMessage("assistant", result.answer);
      status.textContent = "Based on verified portfolio information.";
    } catch (error) {
      typing.remove();
      appendMessage("assistant", error.message || "The assistant is temporarily unavailable. Please try again.");
      status.textContent = "Connection issue — please try again.";
    } finally {
      isSending = false;
      input.disabled = false;
      sendButton.disabled = false;
      input.focus();
    }
  }

  launcher.addEventListener("click", () => {
    if (panel.hidden) openPanel();
    else closePanel();
  });
  closeButton?.addEventListener("click", closePanel);

  form.addEventListener("submit", event => {
    event.preventDefault();
    sendQuestion(input.value);
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  suggestions?.querySelectorAll("button[data-question]").forEach(button => {
    button.addEventListener("click", () => sendQuestion(button.dataset.question));
  });


  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target.closest("[data-ask-question]") : null;
    if (!target) return;
    event.preventDefault();
    sendQuestion(target.dataset.askQuestion);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) closePanel();
  });
})();
