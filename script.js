const levels = {
  beginner: {
    time: 60,
    sentences: [
      "The cat is sleeping on the mat.",
      "I like to learn typing every day.",
      "Practice makes typing easier and faster."
    ]
  },
  intermediate: {
    time: 45,
    sentences: [
      "JavaScript is fun when you build small projects step by step.",
      "Typing regularly improves both speed and accuracy over time.",
      "Frontend development becomes better with daily practice."
    ]
  },
  advanced: {
    time: 30,
    sentences: [
      "Consistent practice, proper finger placement, and concentration help improve typing performance significantly.",
      "Building interactive web applications requires patience, logical thinking, and attention to detail.",
      "Accurate and fast typing is a useful skill for programmers, students, and professionals alike."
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

function getTodayKey() {
  const today = new Date();
  return today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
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

function loadSentence() {
  const sentenceList = levels[currentLevel].sentences;
  const randomIndex = Math.floor(Math.random() * sentenceList.length);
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
  showScoreHistory();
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
});

loadSentence();
timeEl.innerText = totalTime;
updateAvatar("ready");
showUnlockedBadges();
loadDailyChallenge();
showScoreHistory();