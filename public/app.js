// AI Job Interview Simulator: browser side.
// The browser keeps the conversation and sends it to /api/interview, which returns the next question or the feedback.

const els = {
  chat: document.getElementById("chat"),
  status: document.getElementById("status"),
  startArea: document.getElementById("start-area"),
  start: document.getElementById("start"),
  form: document.getElementById("answer-form"),
  answer: document.getElementById("answer"),
  endArea: document.getElementById("end-area"),
  copy: document.getElementById("copy"),
  download: document.getElementById("download"),
  restart: document.getElementById("restart"),
};

let state;

function reset() {
  state = { messages: [], topics: [], topicNames: [], feedback: null, model: "", startedAt: null };
  els.chat.innerHTML = "";
  els.answer.value = "";
  show("start");
}

// Shows one of the footer areas: "start", "answer", "busy" or "end".
function show(area) {
  els.startArea.hidden = area !== "start";
  els.form.hidden = area !== "answer";
  els.status.hidden = area !== "busy";
  els.endArea.hidden = area !== "end";
  if (area === "answer") els.answer.focus();
}

function addBubble(kind, label, content, asHtml = false) {
  const div = document.createElement("div");
  div.className = `msg ${kind}`;
  const span = document.createElement("span");
  span.className = "label";
  span.textContent = label;
  div.appendChild(span);
  const body = document.createElement("div");
  if (asHtml) body.innerHTML = content;
  else body.textContent = content;
  div.appendChild(body);
  els.chat.appendChild(div);
  div.scrollIntoView({ behavior: "smooth", block: "start" });
  return div;
}

// Asks the server for the next step (question 1, question 2 or feedback).
async function next() {
  show("busy");
  try {
    const res = await fetch("/api/interview", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: state.messages, topics: state.topics }),
    });
    const data = await res.json().catch(() => ({ error: "The server sent an unexpected reply." }));
    if (!res.ok || data.error) throw new Error(data.error || "Something went wrong.");

    state.topics = data.topics;
    state.topicNames = data.topicNames;
    state.model = data.model;

    if (data.stage === "feedback") {
      state.feedback = data.message;
      addBubble("feedback", "Feedback", renderMarkdown(data.message), true);
      show("end");
    } else {
      state.messages.push({ role: "interviewer", text: data.message });
      const number = state.messages.filter((m) => m.role === "interviewer").length;
      addBubble("interviewer", `Interviewer · Question ${number} of 2`, data.message);
      show("answer");
    }
  } catch (err) {
    const box = addBubble("error", "Error", err.message);
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "Try again";
    retry.style.marginTop = "10px";
    retry.onclick = () => { box.remove(); next(); };
    box.appendChild(retry);
    els.status.hidden = true;
  }
}

els.start.addEventListener("click", () => {
  state.startedAt = new Date();
  next();
});

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = els.answer.value.trim();
  if (!text) return;
  state.messages.push({ role: "candidate", text });
  addBubble("candidate", "You", text);
  els.answer.value = "";
  next();
});

els.answer.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
    e.preventDefault();
    els.form.requestSubmit();
  }
});

els.restart.addEventListener("click", reset);

// ---------------------------------------------------------------------------
// Transcript

function transcript() {
  const lines = [
    "AI Job Interview Simulator: interview transcript",
    `Date: ${(state.startedAt || new Date()).toLocaleString("en-GB")}`,
    `Model: ${state.model}`,
    `Topics: ${state.topicNames.join("; ")}`,
    "",
  ];
  let q = 0;
  for (const m of state.messages) {
    if (m.role === "interviewer") lines.push(`INTERVIEWER (Question ${++q} of 2):`, m.text, "");
    else lines.push("CANDIDATE:", m.text, "");
  }
  if (state.feedback) lines.push("FEEDBACK:", state.feedback, "");
  return lines.join("\n");
}

els.copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(transcript());
    els.copy.textContent = "Copied!";
  } catch {
    els.copy.textContent = "Copy failed, use Download";
  }
  setTimeout(() => (els.copy.textContent = "Copy transcript"), 2000);
});

els.download.addEventListener("click", () => {
  const blob = new Blob([transcript()], { type: "text/plain" });
  const a = document.createElement("a");
  const stamp = (state.startedAt || new Date()).toISOString().slice(0, 16).replace(/[:T]/g, "-");
  a.href = URL.createObjectURL(blob);
  a.download = `interview-transcript-${stamp}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
});

// ---------------------------------------------------------------------------
// Minimal Markdown for the feedback: ### headings, "- " bullets, **bold** and *italics*. Everything else is plain text.

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inline(s) {
  return escapeHtml(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])[*_](\S(?:[^*_\n]*?\S)?)[*_](?![*\w])/g, "$1<em>$2</em>");
}

function renderMarkdown(md) {
  const out = [];
  let inList = false;
  const closeList = () => { if (inList) { out.push("</ul>"); inList = false; } };
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    if (/^#{1,6}\s/.test(line)) {
      closeList();
      out.push(`<h3>${inline(line.replace(/^#{1,6}\s+/, ""))}</h3>`);
    } else if (/^[-*]\s/.test(line)) {
      if (!inList) { out.push("<ul>"); inList = true; }
      out.push(`<li>${inline(line.slice(2))}</li>`);
    } else if (line) {
      closeList();
      out.push(`<p>${inline(line)}</p>`);
    } else {
      closeList();
    }
  }
  closeList();
  return out.join("");
}

reset();
