const levels = {
  beginner: {
    time: 60,
    sentences: [
      "The cat is sleeping on the mat.",
      "I like to learn typing every day.",
      "Practice makes typing easier and faster.",
      "The quick brown fox jumps over the lazy dog.",
      "I like to eat apples and oranges every single day.",
      "She runs fast to catch the bus every morning now.",
      "My new computer is fast and very easy to use.",
      "Please turn off the lights when you leave the room.",
      "The little girl likes to play with her blue ball.",
      "I will go to the park after I finish work.",
      "He has a red pen on his desk right now.",
      "Books are a great way to learn new things daily.",
      "The sun is bright and the sky is very blue.",
      "We can see the stars clearly in the night sky.",
      "Always keep your hands on the home row for typing.",
      "Learning to type takes time and a lot of practice.",
      "My friend has a big white cat with green eyes.",
      "I need to buy some milk at the grocery store.",
      "The rain fell hard all through the cold night time.",
      "Do you want to go to the movies tonight with me?",
      "Keep practicing and your typing speed will get much better.",
      "The small bird sang a song on the tree branch.",
      "Thank you for taking the time to practice this test."
    ]
  },
  intermediate: {
    time: 45,
    sentences: [
      "JavaScript is fun when you build small projects step by step.",
      "Typing regularly improves both speed and accuracy over time.",
      "Frontend development becomes better with daily practice.",
      "The quick brown fox jumps over the lazy dog near the river.",
      "Please submit your final report by Friday afternoon at five.",
      "Technology has revolutionized the way we communicate with each other daily.",
      "She bought a new laptop to improve her productivity at work.",
      "Understanding complex data requires patience and a good analytical mindset.",
      "The meeting was rescheduled for tomorrow morning in the main conference room.",
      "Investing in renewable energy is crucial for a sustainable future.",
      "He quickly organized the files before the manager arrived today.",
      "The company is expanding its operations to international markets next year.",
      "Practice typing these sentences daily to increase your speed and accuracy."
    ]
  },
  advanced: {
    time: 30,
    sentences: [
      "Consistent practice, proper finger placement, and concentration help improve typing performance significantly.",
      "Building interactive web applications requires patience, logical thinking, and attention to detail.",
      "Accurate and fast typing is a useful skill for programmers, students, and professionals alike.",
      "Mastering keyboard efficiency requires deliberate practice, disciplined focus, and continuous self-assessment over time.",
      "Advanced programmers often rely on rapid typing combined with accuracy to translate complex ideas into functional code seamlessly.",
      "Consistency in speed and precision is far more valuable than occasional bursts of fast but error-prone typing.",
      "Developing muscle memory through repeated practice sessions significantly enhances typing fluency and reduces cognitive load.",
      "Effective typists maintain proper posture, minimize unnecessary hand movement, and optimize their workflow for maximum productivity.",
      "Precision under time constraints reflects true typing proficiency, especially when handling complex words and punctuation.",
      "A skilled typist can effortlessly balance speed and accuracy while maintaining clarity and consistency in every keystroke.",
      "Continuous improvement in typing requires analyzing mistakes, correcting habits, and practicing with increasingly challenging content.",
      "High-level typing performance is achieved when speed becomes instinctive and accuracy remains consistently reliable.",
      "Professional efficiency often depends on the ability to type quickly without sacrificing correctness or readability."
    ]
  }
};

const dailyChallenges = [
  "Today I will type faster and more accurately.",
  "Small improvements every day lead to big success.",
  "Practice with focus and your typing will improve.",
  "Consistency is the key to mastering any skill.",
  "Typing with accuracy is better than typing in a hurry."
];

const sentenceEl = document.getElementById("sentence");
const inputBox = document.getElementById("inputBox");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const mistakesEl = document.getElementById("mistakes");
const badgeEl = document.getElementById("badge");
const progressEl = document.getElementById("progress");
const restartBtn = document.getElementById("restartBtn");
const startBtn = document.getElementById("startBtn");
const countdownEl = document.getElementById("countdown");
const levelSelect = document.getElementById("levelSelect");
const themeSelect = document.getElementById("themeSelect");
const avatarEl = document.getElementById("avatar");
const avatarTextEl = document.getElementById("avatarText");
const resultMessageEl = document.getElementById("resultMessage");
const dailyChallengeTextEl = document.getElementById("dailyChallengeText");
const dailyBestEl = document.getElementById("dailyBest");
const badgeListEl = document.getElementById("badgeList");
const historyListEl = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const closePopup = document.getElementById("closePopup");
const streakCountEl = document.getElementById("streakCount");
const wpmChart = document.getElementById("wpmChart");
const chartCtx = wpmChart.getContext("2d");

let currentLevel = "beginner";
let currentSentence = "";
let totalTime = levels[currentLevel].time;
let timeLeft = totalTime;
let timer = null;
let timerStarted = false;
let typingFinished = false;
let mistakes = 0;
let lastInputLength = 0;
let resultSaved = false;
let historySaved = false;
let countdownInterval = null;
let isCountdownRunning = false;

function updateAvatar(type) {
  if (type === "ready") {
    avatarEl.innerText = "😐";
    avatarTextEl.innerText = "Ready to type!";
  } else if (type === "correct") {
    avatarEl.innerText = "😄";
    avatarTextEl.innerText = "Great job!";
  } else if (type === "wrong") {
    avatarEl.innerText = "😵";
    avatarTextEl.innerText = "Oops! Wrong key!";
  } else if (type === "finish") {
    avatarEl.innerText = "🏆";
    avatarTextEl.innerText = "Awesome! Test completed!";
  } else if (type === "timeout") {
    avatarEl.innerText = "😴";
    avatarTextEl.innerText = "Time is over!";
  } else if (type === "countdown") {
    avatarEl.innerText = "😃";
    avatarTextEl.innerText = "Get ready!";
  }
}

function playCorrectSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(700, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.05);
  } catch (error) {}
}

function playWrongSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.04, audioContext.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.08);
  } catch (error) {}
}

function playVictorySound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99];
    const start = audioContext.currentTime;

    notes.forEach((note, index) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(note, start + index * 0.12);
      gainNode.gain.setValueAtTime(0.04, start + index * 0.12);

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.start(start + index * 0.12);
      oscillator.stop(start + index * 0.12 + 0.1);
    });
  } catch (error) {}
}

function showPopup(message) {
  popupText.innerText = message;
  popup.style.display = "flex";
}

function hidePopup() {
  popup.style.display = "none";
}

function formatDateOnly(date) {
  return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
}

function getTodayKey() {
  return formatDateOnly(new Date());
}

function getYesterdayKey() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return formatDateOnly(date);
}

function loadDailyChallenge() {
  const today = new Date();
  const index = today.getDate() % dailyChallenges.length;
  const challenge = dailyChallenges[index];
  dailyChallengeTextEl.innerText = challenge;

  const dailyBestKey = "dailyBest_" + getTodayKey();
  const dailyBest = Number(localStorage.getItem(dailyBestKey)) || 0;
  dailyBestEl.innerText = dailyBest;
}

function updateDailyBest(finalWpm) {
  const dailyBestKey = "dailyBest_" + getTodayKey();
  const currentBest = Number(localStorage.getItem(dailyBestKey)) || 0;

  if (finalWpm > currentBest) {
    localStorage.setItem(dailyBestKey, finalWpm);
    dailyBestEl.innerText = finalWpm;
  } else {
    dailyBestEl.innerText = currentBest;
  }
}

function updateStreak() {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const lastPlayed = localStorage.getItem("lastPlayedDate");
  let streak = Number(localStorage.getItem("dailyStreak")) || 0;

  if (lastPlayed === today) {
    streakCountEl.innerText = streak;
    return;
  }

  if (lastPlayed === yesterday) {
    streak += 1;
  } else {
    streak = 1;
  }

  localStorage.setItem("dailyStreak", streak);
  localStorage.setItem("lastPlayedDate", today);
  streakCountEl.innerText = streak;
}

function loadStreak() {
  const streak = Number(localStorage.getItem("dailyStreak")) || 0;
  streakCountEl.innerText = streak;
}

let lastSentenceIndex = -1;

function loadSentence() {
  const sentenceList = levels[currentLevel].sentences;

  let randomIndex;

  // Ensure different sentence every time
  do {
    randomIndex = Math.floor(Math.random() * sentenceList.length);
  } while (randomIndex === lastSentenceIndex);

  lastSentenceIndex = randomIndex;
  currentSentence = sentenceList[randomIndex];

  sentenceEl.innerHTML = "";

  currentSentence.split("").forEach((char) => {
    const span = document.createElement("span");
    span.innerText = char;
    span.classList.add("pending");
    sentenceEl.appendChild(span);
  });
}
function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    timeLeft--;
    timeEl.innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      inputBox.disabled = true;
      timerStarted = false;

      showBadge();
      showResultMessage();
      saveScoreHistory();
      updateAvatar("timeout");
      showPopup("⏰ Your time is out!");
    }
  }, 1000);
}

function startCountdown() {
  if (isCountdownRunning) {
    return;
  }

  isCountdownRunning = true;
  let count = 3;

  countdownEl.style.display = "block";
  countdownEl.innerText = count;
  inputBox.disabled = true;
  inputBox.value = "";
  updateAvatar("countdown");
  hidePopup();

  clearInterval(countdownInterval);

  countdownInterval = setInterval(() => {
    count--;

    if (count > 0) {
      countdownEl.innerText = count;
    } else if (count === 0) {
      countdownEl.innerText = "Go!";
    } else {
      clearInterval(countdownInterval);
      countdownEl.style.display = "none";
      inputBox.disabled = false;
      inputBox.focus();
      startTimer();
      timerStarted = true;
      isCountdownRunning = false;
      updateAvatar("ready");
    }
  }, 1000);
}

function updateProgress(typedText) {
  let percent = (typedText.length / currentSentence.length) * 100;
  if (percent > 100) {
    percent = 100;
  }
  progressEl.style.width = percent + "%";
}

function updateTyping() {
  const typedText = inputBox.value;
  const spans = sentenceEl.querySelectorAll("span");
  let correctChars = 0;

  for (let i = 0; i < spans.length; i++) {
    const typedChar = typedText[i];
    spans[i].classList.remove("correct", "incorrect", "pending");

    if (typedChar == null) {
      spans[i].classList.add("pending");
    } else if (typedChar === currentSentence[i]) {
      spans[i].classList.add("correct");
      correctChars++;
    } else {
      spans[i].classList.add("incorrect");
    }
  }

  if (typedText.length > lastInputLength) {
    const currentIndex = typedText.length - 1;

    if (typedText[currentIndex] !== currentSentence[currentIndex]) {
      mistakes++;
      updateAvatar("wrong");
      playWrongSound();
    } else {
      updateAvatar("correct");
      playCorrectSound();
    }
  }

  lastInputLength = typedText.length;
  mistakesEl.innerText = mistakes;

  let accuracy = 0;
  if (typedText.length > 0) {
    accuracy = Math.round((correctChars / typedText.length) * 100);
  }
  accuracyEl.innerText = accuracy;

  const timeUsed = (totalTime - timeLeft) / 60;
  let wpm = 0;

  if (timeUsed > 0) {
    wpm = Math.round((correctChars / 5) / timeUsed);
  }

  wpmEl.innerText = wpm;
  updateProgress(typedText);

  if (typedText === currentSentence && !typingFinished) {
    typingFinished = true;
    clearInterval(timer);
    inputBox.disabled = true;
    timerStarted = false;

    showBadge();
    showResultMessage();
    updateDailyBest(wpm);
    updateStreak();
    saveScoreHistory();
    updateAvatar("finish");
    playVictorySound();
  }
}

function showResultMessage() {
  const wpm = Number(wpmEl.innerText);

  let message = "Good start";
  if (wpm >= 20 && wpm <= 40) {
    message = "Nice typing";
  } else if (wpm > 40) {
    message = "Excellent speed";
  }

  resultMessageEl.innerText = message;
}

function unlockBadge(badgeName) {
  let unlockedBadges = JSON.parse(localStorage.getItem("unlockedBadges")) || [];

  if (!unlockedBadges.includes(badgeName)) {
    unlockedBadges.push(badgeName);
    localStorage.setItem("unlockedBadges", JSON.stringify(unlockedBadges));
  }

  showUnlockedBadges();
}

function showUnlockedBadges() {
  const unlockedBadges = JSON.parse(localStorage.getItem("unlockedBadges")) || [];
  badgeListEl.innerHTML = "";

  if (unlockedBadges.length === 0) {
    const li = document.createElement("li");
    li.innerText = "No badges unlocked yet.";
    badgeListEl.appendChild(li);
    return;
  }

  unlockedBadges.forEach((badge) => {
    const li = document.createElement("li");
    li.innerText = badge;
    badgeListEl.appendChild(li);
  });
}

function showBadge() {
  const wpm = Number(wpmEl.innerText);
  const accuracy = Number(accuracyEl.innerText);

  let currentBadge = "Keep Practicing";

  if (wpm > 40) {
    currentBadge = "⚡ Speedster";
    unlockBadge("⚡ Speedster");
  }

  if (accuracy > 95) {
    currentBadge = "🎯 Accuracy King";
    unlockBadge("🎯 Accuracy King");
  }

  if (mistakes === 0 && inputBox.value === currentSentence) {
    currentBadge = "🔥 No Mistake Hero";
    unlockBadge("🔥 No Mistake Hero");
  }

  if (document.body.classList.contains("hacker-theme")) {
    unlockBadge("🌙 Night Typist");
  }

  if (inputBox.value === currentSentence && !resultSaved) {
    let completedTests = Number(localStorage.getItem("completedTests")) || 0;
    completedTests++;
    localStorage.setItem("completedTests", completedTests);
    resultSaved = true;

    if (completedTests >= 5) {
      currentBadge = "🏅 Consistent Player";
      unlockBadge("🏅 Consistent Player");
    }
  } else {
    const completedTests = Number(localStorage.getItem("completedTests")) || 0;
    if (completedTests >= 5) {
      unlockBadge("🏅 Consistent Player");
    }
  }

  badgeEl.innerText = currentBadge;
}

function saveScoreHistory() {
  if (historySaved) {
    return;
  }

  let history = JSON.parse(localStorage.getItem("scoreHistory")) || [];

  const scoreItem = {
    level: currentLevel,
    wpm: Number(wpmEl.innerText),
    accuracy: Number(accuracyEl.innerText),
    mistakes: mistakes,
    result: resultMessageEl.innerText,
    date: new Date().toLocaleString()
  };

  history.unshift(scoreItem);

  if (history.length > 10) {
    history = history.slice(0, 10);
  }

  localStorage.setItem("scoreHistory", JSON.stringify(history));
  historySaved = true;
  showScoreHistory();
  drawWpmGraph();
}

function showScoreHistory() {
  const history = JSON.parse(localStorage.getItem("scoreHistory")) || [];
  historyListEl.innerHTML = "";

  if (history.length === 0) {
    const li = document.createElement("li");
    li.innerText = "No test history yet.";
    historyListEl.appendChild(li);
    return;
  }

  history.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML =
      "<strong>Test " + (index + 1) + "</strong><br>" +
      "Level: " + item.level + "<br>" +
      "WPM: " + item.wpm + "<br>" +
      "Accuracy: " + item.accuracy + "%<br>" +
      "Mistakes: " + item.mistakes + "<br>" +
      "Result: " + item.result + "<br>" +
      "Date: " + item.date;
    historyListEl.appendChild(li);
  });
}

function drawWpmGraph() {
  const history = JSON.parse(localStorage.getItem("scoreHistory")) || [];
  const chartWidth = wpmChart.width;
  const chartHeight = wpmChart.height;

  chartCtx.clearRect(0, 0, chartWidth, chartHeight);

  chartCtx.lineWidth = 1;
  chartCtx.strokeStyle = "#999";
  chartCtx.beginPath();
  chartCtx.moveTo(40, 20);
  chartCtx.lineTo(40, chartHeight - 30);
  chartCtx.lineTo(chartWidth - 20, chartHeight - 30);
  chartCtx.stroke();

  chartCtx.fillStyle = document.body.classList.contains("hacker-theme") ? "#00ff66" : "#333";
  chartCtx.font = "12px Arial";

  if (history.length === 0) {
    chartCtx.fillText("No graph data yet.", chartWidth / 2 - 45, chartHeight / 2);
    return;
  }

  const reversedHistory = [...history].reverse();
  const maxWpm = Math.max(...reversedHistory.map((item) => item.wpm), 10);

  for (let i = 0; i <= 5; i++) {
    const y = 20 + i * ((chartHeight - 50) / 5);
    const label = Math.round(maxWpm - (maxWpm / 5) * i);
    chartCtx.fillText(label, 5, y + 4);

    chartCtx.strokeStyle = "rgba(150,150,150,0.2)";
    chartCtx.beginPath();
    chartCtx.moveTo(40, y);
    chartCtx.lineTo(chartWidth - 20, y);
    chartCtx.stroke();
  }

  if (reversedHistory.length === 1) {
    const x = chartWidth / 2;
    const y = chartHeight - 30 - (reversedHistory[0].wpm / maxWpm) * (chartHeight - 50);

    chartCtx.fillStyle = "#ff5722";
    chartCtx.beginPath();
    chartCtx.arc(x, y, 5, 0, Math.PI * 2);
    chartCtx.fill();

    chartCtx.fillStyle = document.body.classList.contains("hacker-theme") ? "#00ff66" : "#333";
    chartCtx.fillText("1", x - 3, chartHeight - 10);
    return;
  }

  const gap = (chartWidth - 80) / (reversedHistory.length - 1);

  chartCtx.strokeStyle = "#ff5722";
  chartCtx.lineWidth = 2;
  chartCtx.beginPath();

  reversedHistory.forEach((item, index) => {
    const x = 40 + index * gap;
    const y = chartHeight - 30 - (item.wpm / maxWpm) * (chartHeight - 50);

    if (index === 0) {
      chartCtx.moveTo(x, y);
    } else {
      chartCtx.lineTo(x, y);
    }
  });

  chartCtx.stroke();

  reversedHistory.forEach((item, index) => {
    const x = 40 + index * gap;
    const y = chartHeight - 30 - (item.wpm / maxWpm) * (chartHeight - 50);

    chartCtx.fillStyle = "#ff5722";
    chartCtx.beginPath();
    chartCtx.arc(x, y, 4, 0, Math.PI * 2);
    chartCtx.fill();

    chartCtx.fillStyle = document.body.classList.contains("hacker-theme") ? "#00ff66" : "#333";
    chartCtx.fillText(index + 1, x - 3, chartHeight - 10);
  });
}

function restartTest() {
  clearInterval(timer);
  clearInterval(countdownInterval);

  totalTime = levels[currentLevel].time;
  timeLeft = totalTime;
  timerStarted = false;
  typingFinished = false;
  mistakes = 0;
  lastInputLength = 0;
  resultSaved = false;
  historySaved = false;
  isCountdownRunning = false;

  timeEl.innerText = totalTime;
  wpmEl.innerText = 0;
  accuracyEl.innerText = 0;
  mistakesEl.innerText = 0;
  badgeEl.innerText = "None";
  resultMessageEl.innerText = "Click Start Test to begin";
  progressEl.style.width = "0%";

  inputBox.value = "";
  inputBox.disabled = true;
  countdownEl.style.display = "none";
  hidePopup();

  loadSentence();
  updateAvatar("ready");
  showUnlockedBadges();
  loadDailyChallenge();
  loadStreak();
  showScoreHistory();
  drawWpmGraph();
}

inputBox.addEventListener("input", () => {
  updateTyping();
});

startBtn.addEventListener("click", () => {
  restartTest();
  startCountdown();
});

restartBtn.addEventListener("click", () => {
  restartTest();
});

clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem("scoreHistory");
  showScoreHistory();
  drawWpmGraph();
});

closePopup.addEventListener("click", () => {
  hidePopup();
});

levelSelect.addEventListener("change", () => {
  currentLevel = levelSelect.value;
  restartTest();
});

themeSelect.addEventListener("change", () => {
  document.body.className = "";
  document.body.classList.add(themeSelect.value);
  drawWpmGraph();
});

loadSentence();
timeEl.innerText = totalTime;
updateAvatar("ready");
showUnlockedBadges();
loadDailyChallenge();
loadStreak();
showScoreHistory();
drawWpmGraph();