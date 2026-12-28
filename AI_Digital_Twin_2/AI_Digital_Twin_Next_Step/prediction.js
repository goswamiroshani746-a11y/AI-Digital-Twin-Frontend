const form = document.getElementById("predictionForm");
const prepInput = document.getElementById("preparation");
const prepValue = document.getElementById("prepValue");
const emptyState = document.getElementById("emptyState");
const resultContent = document.getElementById("resultContent");
const statusPill = document.getElementById("statusPill");

prepInput.addEventListener("input", () => {
  prepValue.textContent = `${prepInput.value}%`;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const confidence = data.get("confidence");
  const time = data.get("time");
  const stress = data.get("stress");
  const preparation = Number(data.get("preparation"));

  // Illustrative rules only; replace this function with a real API call
  // when the project's trained ML model/backend is ready.
  let score = 35 + Math.round(preparation * 0.45);
  const factors = [`Preparation level: ${preparation}%`];

  if (confidence === "high") { score += 8; factors.push("Higher stated confidence adds to the demo score."); }
  else if (confidence === "low") { score -= 8; factors.push("Low stated confidence reduces the demo score."); }
  else { factors.push("Medium confidence is treated as neutral."); }

  if (time === "plenty") { score += 8; factors.push("Plenty of time available adds to the demo score."); }
  else if (time === "limited") { score -= 10; factors.push("Limited time available reduces the demo score."); }
  else { factors.push("Enough time available is treated as neutral."); }

  if (stress === "high") { score -= 10; factors.push("High stress reduces the demo score."); }
  else if (stress === "low") { score += 5; factors.push("Low stress adds to the demo score."); }
  else { factors.push("Medium stress is treated as neutral."); }

  score = Math.max(0, Math.min(100, score));
  let title, summary;
  if (score >= 75) {
    title = "Favorable conditions in this demo";
    summary = "The entered factors lean toward a more favorable outcome. Planning and follow-through still matter.";
  } else if (score >= 50) {
    title = "Mixed conditions in this demo";
    summary = "Some factors are supportive while others may need attention. Consider improving the weakest factor.";
  } else {
    title = "Consider improving readiness";
    summary = "The entered factors suggest there may be barriers to address. Break the task into smaller steps and reassess.";
  }

  document.getElementById("score").textContent = score;
  document.getElementById("scoreBar").style.width = `${score}%`;
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultSummary").textContent = summary;
  const factorList = document.getElementById("factorList");
  factorList.replaceChildren();
  factors.forEach((factor) => {
    const item = document.createElement("li");
    item.textContent = factor;
    factorList.appendChild(item);
  });

  emptyState.hidden = true;
  resultContent.hidden = false;
  statusPill.textContent = "Demo result";
  statusPill.classList.remove("pill-muted");
});

document.getElementById("resetButton").addEventListener("click", () => {
  form.reset();
  prepValue.textContent = `${prepInput.value}%`;
  resultContent.hidden = true;
  emptyState.hidden = false;
  statusPill.textContent = "Waiting for input";
  statusPill.classList.add("pill-muted");
});
