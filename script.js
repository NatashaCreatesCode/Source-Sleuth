import { rounds } from "./data.js";

const judgmentLabels = {
  supported: "Supported",
  uncertain: "Uncertain",
  unsupported: "Unsupported",
};

let currentRoundIndex = 0;
let score = 0;
let selectedJudgment = "";
let selectedSourceId = "";
let gameMode = "playing";

const scoreEl = document.querySelector("#score");
const progressEl = document.querySelector("#progress");
const claimTextEl = document.querySelector("#claim-text");
const contextEl = document.querySelector("#case-context");
const difficultyEl = document.querySelector("#difficulty");
const sourceListEl = document.querySelector("#source-list");
const feedbackEl = document.querySelector("#feedback");
const feedbackKickerEl = document.querySelector("#feedback-kicker");
const feedbackTitleEl = document.querySelector("#feedback-title");
const feedbackCopyEl = document.querySelector("#feedback-copy");
const answerSummaryEl = document.querySelector("#answer-summary");
const playerJudgmentEl = document.querySelector("#player-judgment");
const correctJudgmentEl = document.querySelector("#correct-judgment");
const playerSourceEl = document.querySelector("#player-source");
const strongestSourceEl = document.querySelector("#strongest-source");
const feedbackCluesEl = document.querySelector("#feedback-clues");
const submitButton = document.querySelector("#submit-button");
const nextButton = document.querySelector("#next-button");
const decisionPanelEl = document.querySelector(".decision-panel");
const judgmentButtons = document.querySelectorAll("[data-judgment]");

function getCurrentRound() {
  return rounds[currentRoundIndex];
}

function getSourceById(round, sourceId) {
  return round.sources.find((source) => source.id === sourceId);
}

function formatJudgment(judgment) {
  return judgmentLabels[judgment] || judgment;
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  element.textContent = text;
  return element;
}

function createMetaItem(label, value) {
  const item = document.createElement("li");
  const labelEl = document.createElement("strong");
  labelEl.textContent = `${label}:`;
  item.append(labelEl, ` ${value}`);
  return item;
}

function createSourceCard(source) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "source-card";
  card.dataset.sourceId = source.id;
  card.setAttribute("role", "radio");
  card.setAttribute("aria-checked", "false");

  const topline = createTextElement("span", "source-card__topline", "");
  const sourceType = createTextElement("span", "source-type", source.type);
  const reliability = createTextElement(
    "span",
    `reliability ${source.reliability}`,
    `${source.reliability} trust`,
  );
  topline.append(sourceType, reliability);

  const summaryBlock = document.createElement("span");
  summaryBlock.append(
    createTextElement("h3", "", source.title),
    createTextElement("p", "", source.summary),
  );

  const metaList = document.createElement("ul");
  metaList.className = "meta-list";
  metaList.append(
    createMetaItem("Author", source.author),
    createMetaItem("Evidence", source.evidence),
    createMetaItem("Watch for", source.redFlag),
  );

  card.append(topline, summaryBlock, metaList);
  card.addEventListener("click", () => selectSource(source.id));
  return card;
}

function renderClues(clues) {
  feedbackCluesEl.replaceChildren();
  clues.forEach((clue) => {
    feedbackCluesEl.append(createTextElement("li", "", clue));
  });
}

function renderRound() {
  const round = getCurrentRound();
  selectedJudgment = "";
  selectedSourceId = "";
  gameMode = "playing";

  scoreEl.textContent = score;
  progressEl.textContent = `Case ${currentRoundIndex + 1} of ${rounds.length}`;
  claimTextEl.textContent = round.claim;
  contextEl.textContent = round.context;
  difficultyEl.textContent = round.difficulty;
  feedbackEl.hidden = true;
  answerSummaryEl.hidden = true;
  submitButton.disabled = true;
  submitButton.textContent = "Submit Case";

  judgmentButtons.forEach((button) => {
    button.classList.remove("is-selected");
    button.disabled = false;
    button.setAttribute("aria-checked", "false");
  });

  sourceListEl.replaceChildren();
  round.sources.forEach((source) => {
    sourceListEl.append(createSourceCard(source));
  });
}

function selectSource(sourceId) {
  selectedSourceId = sourceId;
  document.querySelectorAll(".source-card").forEach((card) => {
    const isSelected = card.dataset.sourceId === sourceId;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-checked", String(isSelected));
  });
  updateSubmitState();
}

function selectJudgment(judgment, selectedButton) {
  selectedJudgment = judgment;
  judgmentButtons.forEach((button) => {
    const isSelected = button === selectedButton;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-checked", String(isSelected));
  });
  updateSubmitState();
}

function updateSubmitState() {
  submitButton.disabled = !(selectedJudgment && selectedSourceId);
}

function submitCase() {
  const round = getCurrentRound();
  const selectedSource = getSourceById(round, selectedSourceId);
  const strongestSource = getSourceById(round, round.strongestSourceId);
  const judgmentCorrect = selectedJudgment === round.correctJudgment;
  const sourceCorrect = selectedSourceId === round.strongestSourceId;
  const earnedPoint = judgmentCorrect && sourceCorrect;

  if (earnedPoint) {
    score += 1;
  }

  scoreEl.textContent = score;
  feedbackEl.hidden = false;
  feedbackKickerEl.textContent = earnedPoint ? "Case solved" : "Case reviewed";
  feedbackTitleEl.textContent = earnedPoint
    ? "Strong investigation."
    : "Good practice. Here is the better read.";
  feedbackCopyEl.textContent = round.feedback;
  answerSummaryEl.hidden = false;
  playerJudgmentEl.textContent = formatJudgment(selectedJudgment);
  correctJudgmentEl.textContent = formatJudgment(round.correctJudgment);
  playerSourceEl.textContent = selectedSource.title;
  strongestSourceEl.textContent = strongestSource.title;
  renderClues(round.clues);

  judgmentButtons.forEach((button) => {
    button.disabled = true;
  });
  document.querySelectorAll(".source-card").forEach((card) => {
    card.disabled = true;
  });

  nextButton.textContent =
    currentRoundIndex === rounds.length - 1 ? "See Summary" : "Next Case";
  submitButton.disabled = true;
  feedbackEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function goNext() {
  if (currentRoundIndex < rounds.length - 1) {
    currentRoundIndex += 1;
    renderRound();
    return;
  }

  renderSummary();
}

function renderSummary() {
  gameMode = "summary";
  claimTextEl.textContent = "Investigation complete.";
  contextEl.textContent =
    "You practiced comparing sources, judging evidence, and separating strong claims from weak ones.";
  difficultyEl.textContent = "Final report";
  sourceListEl.replaceChildren();
  decisionPanelEl.hidden = true;
  progressEl.textContent = `${rounds.length} cases finished`;

  feedbackEl.hidden = false;
  feedbackKickerEl.textContent = "Final score";
  feedbackTitleEl.textContent = `${score} out of ${rounds.length} cases solved`;
  feedbackCopyEl.textContent =
    score === rounds.length
      ? "Excellent work. You checked the evidence before trusting the claim."
      : "Keep practicing. The goal is to slow down, compare evidence, and notice when a claim says more than the source proves.";
  answerSummaryEl.hidden = true;
  renderClues([
    "Reliable sources name their evidence.",
    "Anecdotes do not prove broad claims.",
    "Absolute promises need especially strong proof.",
  ]);

  nextButton.textContent = "Play Again";
}

function restartGame() {
  currentRoundIndex = 0;
  score = 0;
  decisionPanelEl.hidden = false;
  renderRound();
}

judgmentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectJudgment(button.dataset.judgment, button);
  });
});

submitButton.addEventListener("click", submitCase);
nextButton.addEventListener("click", () => {
  if (gameMode === "summary") {
    restartGame();
    return;
  }

  goNext();
});

renderRound();
