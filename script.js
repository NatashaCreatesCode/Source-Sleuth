const rounds = [
  {
    claim:
      "A viral post says drinking lemon water every morning prevents the flu.",
    context:
      "The post has thousands of shares and uses confident language, but the player needs to decide what the evidence actually supports.",
    difficulty: "Beginner case",
    correctJudgment: "unsupported",
    strongestSourceId: "health-agency",
    feedback:
      "The strongest source says hydration can support general health, but there is no good evidence that lemon water prevents the flu. A careful answer rejects the cure claim while keeping the smaller true idea separate.",
    clues: [
      "Strong sources explain limits instead of promising a cure.",
      "Anecdotes can be interesting, but they do not prove prevention.",
      "Emotional phrases like 'doctors hate this trick' are red flags."
    ],
    sources: [
      {
        id: "influencer",
        type: "Social post",
        title: "Wellness influencer thread",
        author: "No medical credentials listed",
        evidence: "Personal story from one person",
        redFlag: "Sells a lemon cleanse in the comments",
        reliability: "low",
        summary:
          "Claims lemon water 'blocks flu germs' and says followers should skip flu shots."
      },
      {
        id: "health-agency",
        type: "Public health page",
        title: "Seasonal flu prevention guide",
        author: "National public health agency",
        evidence: "Summarizes vaccine, handwashing, and exposure evidence",
        redFlag: "No red flag found",
        reliability: "high",
        summary:
          "Mentions hydration as general care, but does not list lemon water as a flu prevention method."
      },
      {
        id: "blog",
        type: "Lifestyle blog",
        title: "Five morning drinks that changed my winter",
        author: "Anonymous blog writer",
        evidence: "Personal routine and product links",
        redFlag: "Uses broad claims without sources",
        reliability: "low",
        summary:
          "Says the writer 'felt healthier' after adding lemon water, but gives no controlled evidence."
      },
      {
        id: "clinic",
        type: "Clinic article",
        title: "Hydration when you feel sick",
        author: "Reviewed by a registered nurse",
        evidence: "Basic patient-care guidance",
        redFlag: "Not focused on flu prevention",
        reliability: "medium",
        summary:
          "Says fluids can help people feel better when sick, but does not support the prevention claim."
      }
    ]
  },
  {
    claim:
      "A headline says students who sleep eight hours score better on memory tests.",
    context:
      "This case asks whether the sources support a careful version of the claim or stretch beyond the evidence.",
    difficulty: "Intermediate case",
    correctJudgment: "supported",
    strongestSourceId: "journal",
    feedback:
      "The peer-reviewed study is the best source because it describes the sample, method, and results. The claim is supported when stated carefully: sleep is linked with better memory-test performance in the study group.",
    clues: [
      "Look for method, sample size, and what was actually measured.",
      "A headline can be accurate, but the study details matter.",
      "The best source is not always the easiest one to read."
    ],
    sources: [
      {
        id: "journal",
        type: "Research study",
        title: "Sleep duration and memory recall in teens",
        author: "University psychology researchers",
        evidence: "Peer-reviewed study with 620 students",
        redFlag: "One city, so results may not apply everywhere",
        reliability: "high",
        summary:
          "Students reporting seven to nine hours of sleep performed better on a controlled memory task."
      },
      {
        id: "headline",
        type: "News headline",
        title: "Sleep makes students smarter overnight",
        author: "Education news site",
        evidence: "Quotes the university study",
        redFlag: "Headline exaggerates the result",
        reliability: "medium",
        summary:
          "Reports the finding, but uses stronger language than the study itself."
      },
      {
        id: "forum",
        type: "Student forum",
        title: "I passed because I slept in",
        author: "Screen name only",
        evidence: "One student's experience",
        redFlag: "Anecdote cannot prove the claim",
        reliability: "low",
        summary:
          "A student says sleeping late helped them pass a quiz, with no details about studying or test difficulty."
      },
      {
        id: "schedule",
        type: "School newsletter",
        title: "Testing week tips",
        author: "School counseling office",
        evidence: "General advice for students",
        redFlag: "Does not cite a specific study",
        reliability: "medium",
        summary:
          "Encourages sleep before tests, but does not provide direct evidence for memory scores."
      }
    ]
  },
  {
    claim:
      "A video says a city banned all cars downtown and pollution disappeared in one week.",
    context:
      "The dramatic claim contains a possible true event, but the exact wording may go too far.",
    difficulty: "Intermediate case",
    correctJudgment: "uncertain",
    strongestSourceId: "city-report",
    feedback:
      "The best evidence shows a temporary traffic restriction and lower measured pollution during that week. It does not prove that all cars were banned or that pollution disappeared, so the most careful judgment is uncertain.",
    clues: [
      "Check whether the claim uses absolute words like 'all' and 'disappeared.'",
      "A real policy can be described inaccurately online.",
      "Official data helps, but it still needs careful interpretation."
    ],
    sources: [
      {
        id: "video",
        type: "Short video",
        title: "City proves cars are the only pollution problem",
        author: "Activist channel",
        evidence: "Shows before-and-after street clips",
        redFlag: "No data source shown in the video",
        reliability: "low",
        summary:
          "Uses dramatic visuals and says pollution vanished after the city banned cars."
      },
      {
        id: "city-report",
        type: "City report",
        title: "Downtown clean air pilot results",
        author: "City transportation department",
        evidence: "Traffic counts and air-quality sensors",
        redFlag: "Pilot lasted one week",
        reliability: "high",
        summary:
          "Reports a temporary private-car restriction on six streets and a measurable pollution drop, not disappearance."
      },
      {
        id: "business-group",
        type: "Opinion statement",
        title: "Downtown pilot hurt local shops",
        author: "Business association",
        evidence: "Quotes from store owners",
        redFlag: "Focused on business impact, not pollution data",
        reliability: "medium",
        summary:
          "Criticizes the pilot, but does not directly test the pollution claim."
      },
      {
        id: "photo-post",
        type: "Photo post",
        title: "Look how clear the sky is today",
        author: "Local resident",
        evidence: "One photo from one afternoon",
        redFlag: "Weather can affect visibility",
        reliability: "low",
        summary:
          "Shows a clear skyline, but a single photo cannot prove pollution disappeared."
      }
    ]
  },
  {
    claim:
      "An ad says a study proves its brain-training game raises grades for every student.",
    context:
      "This case checks whether evidence about one outcome can be used to promise a much bigger result.",
    difficulty: "Advanced case",
    correctJudgment: "unsupported",
    strongestSourceId: "study-summary",
    feedback:
      "The study only measured puzzle speed over two weeks, not school grades for every student. The ad turns a narrow result into a sweeping promise, so the claim is unsupported.",
    clues: [
      "Ask whether the evidence measures the same thing as the claim.",
      "Be cautious when ads use research to sell a product.",
      "Words like 'every student' create a very high burden of proof."
    ],
    sources: [
      {
        id: "ad",
        type: "Product ad",
        title: "Raise grades with ten minutes a day",
        author: "Game company",
        evidence: "Mentions a company-funded study",
        redFlag: "Sells the product being evaluated",
        reliability: "low",
        summary:
          "Claims the game improves grades for every student who uses it."
      },
      {
        id: "study-summary",
        type: "Study summary",
        title: "Two-week puzzle-speed trial",
        author: "Independent research lab",
        evidence: "Small trial with measured puzzle speed",
        redFlag: "Did not measure grades",
        reliability: "high",
        summary:
          "Participants got faster at similar puzzles after practice, but school performance was not tested."
      },
      {
        id: "parent-review",
        type: "Review",
        title: "My child likes this app",
        author: "Verified customer",
        evidence: "Personal satisfaction rating",
        redFlag: "Enjoyment is not grade evidence",
        reliability: "low",
        summary:
          "Says the app is fun and easy to use, but gives no academic data."
      },
      {
        id: "teacher-blog",
        type: "Teacher blog",
        title: "When practice games help",
        author: "Middle school teacher",
        evidence: "Classroom observations",
        redFlag: "Not a controlled study",
        reliability: "medium",
        summary:
          "Says practice games can support engagement, but warns against grade guarantees."
      }
    ]
  }
];

let currentRoundIndex = 0;
let score = 0;
let selectedJudgment = "";
let selectedSourceId = "";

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
const feedbackCluesEl = document.querySelector("#feedback-clues");
const submitButton = document.querySelector("#submit-button");
const nextButton = document.querySelector("#next-button");
const judgmentButtons = document.querySelectorAll("[data-judgment]");

function getCurrentRound() {
  return rounds[currentRoundIndex];
}

function renderRound() {
  const round = getCurrentRound();
  selectedJudgment = "";
  selectedSourceId = "";

  scoreEl.textContent = score;
  progressEl.textContent = `Case ${currentRoundIndex + 1} of ${rounds.length}`;
  claimTextEl.textContent = round.claim;
  contextEl.textContent = round.context;
  difficultyEl.textContent = round.difficulty;
  feedbackEl.hidden = true;
  submitButton.disabled = true;
  submitButton.textContent = "Submit Case";

  judgmentButtons.forEach((button) => {
    button.classList.remove("is-selected");
    button.disabled = false;
  });

  sourceListEl.innerHTML = "";
  round.sources.forEach((source) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "source-card";
    card.dataset.sourceId = source.id;
    card.innerHTML = `
      <span class="source-card__topline">
        <span class="source-type">${source.type}</span>
        <span class="reliability ${source.reliability}">${source.reliability} trust</span>
      </span>
      <span>
        <h3>${source.title}</h3>
        <p>${source.summary}</p>
      </span>
      <ul class="meta-list">
        <li><strong>Author:</strong> ${source.author}</li>
        <li><strong>Evidence:</strong> ${source.evidence}</li>
        <li><strong>Watch for:</strong> ${source.redFlag}</li>
      </ul>
    `;
    card.addEventListener("click", () => selectSource(source.id));
    sourceListEl.append(card);
  });
}

function selectSource(sourceId) {
  selectedSourceId = sourceId;
  document.querySelectorAll(".source-card").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.sourceId === sourceId);
  });
  updateSubmitState();
}

function selectJudgment(judgment, selectedButton) {
  selectedJudgment = judgment;
  judgmentButtons.forEach((button) => button.classList.remove("is-selected"));
  selectedButton.classList.add("is-selected");
  updateSubmitState();
}

function updateSubmitState() {
  submitButton.disabled = !(selectedJudgment && selectedSourceId);
}

function submitCase() {
  const round = getCurrentRound();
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
  feedbackCluesEl.innerHTML = "";

  round.clues.forEach((clue) => {
    const item = document.createElement("li");
    item.textContent = clue;
    feedbackCluesEl.append(item);
  });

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
  claimTextEl.textContent = "Investigation complete.";
  contextEl.textContent =
    "You practiced comparing sources, judging evidence, and separating strong claims from weak ones.";
  difficultyEl.textContent = "Final report";
  sourceListEl.innerHTML = "";
  document.querySelector(".decision-panel").hidden = true;
  progressEl.textContent = `${rounds.length} cases finished`;

  feedbackEl.hidden = false;
  feedbackKickerEl.textContent = "Final score";
  feedbackTitleEl.textContent = `${score} out of ${rounds.length} cases solved`;
  feedbackCopyEl.textContent =
    score === rounds.length
      ? "Excellent work. You checked the evidence before trusting the claim."
      : "Keep practicing. The goal is to slow down, compare evidence, and notice when a claim says more than the source proves.";
  feedbackCluesEl.innerHTML = "";

  [
    "Reliable sources name their evidence.",
    "Anecdotes do not prove broad claims.",
    "Absolute promises need especially strong proof."
  ].forEach((clue) => {
    const item = document.createElement("li");
    item.textContent = clue;
    feedbackCluesEl.append(item);
  });

  nextButton.textContent = "Play Again";
  nextButton.onclick = restartGame;
}

function restartGame() {
  currentRoundIndex = 0;
  score = 0;
  document.querySelector(".decision-panel").hidden = false;
  nextButton.onclick = goNext;
  renderRound();
}

judgmentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectJudgment(button.dataset.judgment, button);
  });
});

submitButton.addEventListener("click", submitCase);
nextButton.addEventListener("click", goNext);

renderRound();
