const playUrl = "https://tool48.com/akb-song-quiz/";
const slugPrefix = "akb-song-quiz:";
let clientPromise;

async function account() {
  clientPromise ??= import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm")
    .then(({createClient}) => createClient("https://jappifgnjssqxvjodgiv.supabase.co",
      "sb_publishable_oXfJyHkRtn1BHBw-9ictBQ__01qBCZg", {auth: {detectSessionInUrl: false}}))
    .catch(error => { clientPromise = null; throw error; });
  const client = await clientPromise;
  const {data, error} = await client.auth.getSession();
  if (error) throw error;
  if (!data.session) throw Error("login");
  return {client, userId: data.session.user.id};
}

function action(label, fn) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = label;
  el.onclick = fn;
  return el;
}

function sheet(title, t) {
  const dialog = document.createElement("dialog");
  dialog.className = "result-sheet";
  const heading = document.createElement("h2");
  heading.textContent = title;
  dialog.setAttribute("aria-label", title);
  dialog.append(heading, action(t("back"), () => dialog.close()));
  document.body.append(dialog);
  dialog.addEventListener("close", () => dialog.remove(), {once: true});
  dialog.showModal();
  return dialog;
}

function showFailure(target, error, t) {
  if (error.message === "login") {
    const link = document.createElement("a");
    link.href = "https://tool48.com/";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = t("login");
    target.replaceChildren(link);
  } else target.textContent = t("cloudFail");
}

function answerStyle(data, t) {
  return t(data.answerMode === "choice" ? "modeChoice" : "modeInput");
}

function makeCard(data, t) {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  const ctx = canvas.getContext("2d");
  const category = t("cat_" + data.category);
  const stageNames = (data.stages || []).map(key => t(key)).join(" · ");
  const rows = [];
  ctx.font = "bold 32px system-ui";
  for (const text of [category, stageNames].filter(Boolean)) {
    let line = "";
    for (const char of text) {
      if (ctx.measureText(line + char).width > 824) { rows.push(line); line = ""; }
      line += char;
    }
    rows.push(line);
  }
  canvas.height = 438 + rows.length * 48 + data.players.length * 92;
  const write = (text, x, y, size, color = "#1e2454", max = 840) => {
    ctx.fillStyle = color;
    ctx.font = "bold " + size + "px system-ui";
    ctx.fillText(text, x, y, max);
  };
  ctx.fillStyle = "#fff6e4";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#1e2454";
  ctx.fillRect(0, 0, 960, 174);
  write("Tool48   /   " + t("finish"), 56, 65, 30, "#f9abc9");
  write("AKB楽曲愛選手権", 52, 139, 62, "#fff6e4");
  write(t(data.mode) + "   ·   " + new Date(data.date).toLocaleDateString(document.documentElement.lang), 56, 236, 38);
  write(t("answerModeLabel") + "   /   " + answerStyle(data, t), 56, 296, 30);
  write(t("category"), 56, 348, 27);
  rows.forEach((r, i) => write(r, 56, 396 + i * 48, 32));
  data.players.forEach((p, i) => {
    const y = 418 + rows.length * 48 + i * 92;
    ctx.fillStyle = i === 0 ? "#fbd381" : "#f4e8d2";
    ctx.fillRect(48, y - 34, 864, 74);
    write("#" + p.rank, 69, y + 16, 36);
    write(p.name, 155, y + 16, 36, "#1e2454", 460);
    ctx.textAlign = "right";
    write((data.mode === "survival" ? "♥" + p.lives + "   " : "") + p.points + " pt", 879, y + 16, 34);
    ctx.textAlign = "left";
  });
  write("tool48.com/akb-song-quiz/", 56, canvas.height - 20, 26);
  return canvas;
}

function shareText(data, t) {
  const scores = data.players.map(p => "#" + p.rank + " " + p.name + " " + p.points + " pt").join(" · ");
  return "#AKB楽曲愛選手権 " + t(data.mode) + " · " + answerStyle(data, t) + "\n" + scores;
}

function openImage(data, t) {
  const dialog = sheet(t("resultImage"), t);
  const image = document.createElement("img");
  image.alt = t("finish");
  const canvas = makeCard(data, t);
  image.src = canvas.toDataURL("image/png");
  const hint = document.createElement("p");
  hint.textContent = t("holdImage");
  const link = document.createElement("a");
  link.href = image.src;
  link.download = "AKB-song-quiz.png";
  link.className = "result-download";
  link.textContent = t("downloadPng");
  dialog.append(hint, image, link);
  if (navigator.canShare && navigator.share) {
    canvas.toBlob(blob => {
      if (!blob || !dialog.open) return;
      const file = new File([blob], link.download, {type: "image/png"});
      const payload = {files: [file], text: shareText(data, t) + "\n" + playUrl};
      if (!navigator.canShare(payload)) return;
      dialog.append(action(t("shareImage"), async () => {
        try { await navigator.share(payload); }
        catch (error) { if (error.name !== "AbortError") hint.textContent = t("shareFallback"); }
      }));
    }, "image/png");
  }
}

export function resultActions(container, state, ranked, t) {
  const data = {date: new Date().toISOString(), mode: state.mode, category: state.category,
    answerMode: state.answerMode, stages: state.enabled, players: ranked};
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  const save = action(t("saveCloud"), async () => {
    save.disabled = true;
    status.textContent = "";
    try {
      const {client, userId} = await account();
      const {error} = await client.from("fan_quest_progress").upsert({
        user_id: userId, game_slug: slugPrefix + state.matchId,
        progress_data: data, updated_at: data.date
      }, {onConflict: "user_id,game_slug"});
      if (error) throw error;
      status.textContent = t("saved");
    } catch (err) {
      showFailure(status, err, t);
      save.disabled = false;
    }
  });
  const share = action(t("shareX"), () => {
    const params = new URLSearchParams({text: shareText(data, t), url: playUrl});
    window.open("https://twitter.com/intent/tweet?" + params, "_blank", "noopener,noreferrer");
  });
  const image = action(t("resultImage"), () => openImage(data, t));
  image.dataset.t = "resultImage";
  share.dataset.t = "shareX";
  save.dataset.t = "saveCloud";
  container.replaceChildren(image, share, save, status);
  container.hidden = false;
}

export async function openSavedResults(t) {
  const dialog = sheet(t("savedResults"), t);
  const status = document.createElement("p");
  dialog.append(status);
  status.textContent = t("connecting");
  try {
    const {client, userId} = await account();
    const {data, error} = await client.from("fan_quest_progress").select("progress_data")
      .eq("user_id", userId).like("game_slug", slugPrefix + "%")
      .order("updated_at", {ascending: false}).limit(30);
    if (error) throw error;
    const results = data.map(row => row.progress_data).filter(r => Array.isArray(r?.players) && r.date);
    status.textContent = results.length ? "" : t("emptyResults");
    for (const r of results) {
      dialog.append(action(new Date(r.date).toLocaleString(document.documentElement.lang) + " · " + t(r.mode), () => openImage(r, t)));
    }
  } catch (err) { showFailure(status, err, t); }
}
