export const rounds = [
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
      "Emotional phrases like 'doctors hate this trick' are red flags.",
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
          "Claims lemon water 'blocks flu germs' and says followers should skip flu shots.",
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
          "Mentions hydration as general care, but does not list lemon water as a flu prevention method.",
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
          "Says the writer 'felt healthier' after adding lemon water, but gives no controlled evidence.",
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
          "Says fluids can help people feel better when sick, but does not support the prevention claim.",
      },
    ],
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
      "The best source is not always the easiest one to read.",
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
          "Students reporting seven to nine hours of sleep performed better on a controlled memory task.",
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
          "Reports the finding, but uses stronger language than the study itself.",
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
          "A student says sleeping late helped them pass a quiz, with no details about studying or test difficulty.",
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
          "Encourages sleep before tests, but does not provide direct evidence for memory scores.",
      },
    ],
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
      "Official data helps, but it still needs careful interpretation.",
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
          "Uses dramatic visuals and says pollution vanished after the city banned cars.",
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
          "Reports a temporary private-car restriction on six streets and a measurable pollution drop, not disappearance.",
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
          "Criticizes the pilot, but does not directly test the pollution claim.",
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
          "Shows a clear skyline, but a single photo cannot prove pollution disappeared.",
      },
    ],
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
      "Words like 'every student' create a very high burden of proof.",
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
          "Claims the game improves grades for every student who uses it.",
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
          "Participants got faster at similar puzzles after practice, but school performance was not tested.",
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
          "Says the app is fun and easy to use, but gives no academic data.",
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
          "Says practice games can support engagement, but warns against grade guarantees.",
      },
    ],
  },
];
