const practiceSets = [
  {
    title: "Practice Test 1 - Listen and Repeat",
    mode: "Listen and Repeat",
    topic: "Office training",
    image: "assets/listen-repeat-office.bmp",
    scenario: "You are being trained as a new employee in an office. Listen to your trainer and repeat what they say. Repeat only once.",
    instruction: "Listen to each sentence and repeat what the speaker says.",
    note: "Listen to sentences 1-7 and repeat each one clearly.",
    directionAudio: "audio/listen-repeat/directions.mp3",
    directionText:
      "You will listen as someone speaks to you. Listen carefully and then repeat what you have heard. Depending on the length of the statement, you will have 8 to 12 seconds to repeat the statement.",
    responseSeconds: 12,
    items: [
      {
        label: "Sentence 1",
        audio: "audio/listen-repeat/sentence-1.mp3",
        text: "Hi everyone, and welcome to our main office.",
      },
      {
        label: "Sentence 2",
        audio: "audio/listen-repeat/sentence-2.mp3",
        text: "Each workstation is equipped with a desktop computer and a headset.",
      },
      {
        label: "Sentence 3",
        audio: "audio/listen-repeat/sentence-3.mp3",
        text: "The shared stationery items and filing cabinets are over there.",
      },
      {
        label: "Sentence 4",
        audio: "audio/listen-repeat/sentence-4.mp3",
        text: "We hold our weekly meetings in this area every Monday morning.",
      },
      {
        label: "Sentence 5",
        audio: "audio/listen-repeat/sentence-5.mp3",
        text: "Please keep your desk organized and avoid leaving papers overnight.",
      },
      {
        label: "Sentence 6",
        audio: "audio/listen-repeat/sentence-6.mp3",
        text: "Coffee and refreshments are available near the cabinet by the wall.",
      },
      {
        label: "Sentence 7",
        audio: "audio/listen-repeat/sentence-7.mp3",
        text: "If you need help with the software, please ask one of your supervisors for assistance.",
      },
    ],
  },
  {
    title: "Practice Test 1 - Take an Interview",
    mode: "Take an Interview",
    topic: "Health and wellness",
    scenario:
      "You have volunteered for a research study about health and wellness. You will have a short online interview with a researcher.",
    instruction: "Listen to each interview question and speak for up to 45 seconds.",
    note: "Answer each interviewer question after it is read.",
    directionAudio: "",
    directionText:
      "On test day, you will be asked four questions and have 45 seconds to respond to each. You will not be given any time to prepare. Please answer the interviewer's questions.",
    responseSeconds: 45,
    items: [
      {
        label: "Interview Question 1",
        audio: "audio/interview/question-1.mp3",
        sampleAudio: "audio/interview/sample-answer-1.mp3",
        text: "Thanks for joining me today. To begin, what kind of activities do you usually do to stay healthy? For instance, do you exercise regularly, focus on nutrition, or do something else?",
        sampleAnswer:
          "I try to stay healthy mainly by running three times a week. There's a big park near my dorm, and I like to go early in the morning before my first class. It helps me clear my head and gives me energy for the rest of the day. Besides exercise, I also cook most of my meals at home. I make simple dishes like rice, beans, and grilled chicken. I try to avoid fast food during the week, even though I have intense cravings for a cheeseburger once in a while. I usually prepare my lunches for the week on Sunday, that way, I don't have to spend too much time cooking my meals every day. I wouldn't say I follow a strict diet, but I do pay attention to what I eat.",
      },
      {
        label: "Interview Question 2",
        audio: "audio/interview/question-2.mp3",
        sampleAudio: "audio/interview/sample-answer-2.mp3",
        text: "I see. When life gets stressful, do you prefer to deal with it by being physically active, like going for a walk or working out? Or would you rather quietly relax while reading a book or listening to music? Please explain.",
        sampleAnswer:
          "When I'm stressed, I usually prefer to move around instead of sitting still. For example, during exam week last semester, at Sao Paulo University, I was so stressed that I couldn't even focus on my notes. So every evening, I'd walk a loop around this huge park near my dorm. I remember one night, I just kept walking and breathing, and I could literally feel the tension leave my body. I was still stressed, but I felt much better. If I had tried to just read a book in my room, nothing would have changed. For me, my mind changes when something changes physically, which is why I have to move around when I need to change my mood.",
      },
      {
        label: "Interview Question 3",
        audio: "audio/interview/question-3.mp3",
        sampleAudio: "audio/interview/sample-answer-3.mp3",
        text: "Interesting. Next, I'd like to get your opinion. In recent years, many people have started to take medicine to help them sleep through the night. Do you think that in the future, more people will rely on medication for proper sleep? Why or why not?",
        sampleAnswer:
          "Hmm, that's an interesting question. I haven't really thought about it much before, but yeah, I do think more people will depend on sleep medication in the future. Life just feels busier and noisier than it used to. People stay up late working or scrolling on their phones, and it messes with their sleep schedule. My older brother, for example, works at a hospital in Sao Paulo, and because of his night shifts, he started taking pills to fall asleep during the day. At first, it worked great, but now he says he can't sleep without it. So I think that's what's going to happen to more people in the future.",
      },
      {
        label: "Interview Question 4",
        audio: "audio/interview/question-4.mp3",
        sampleAudio: "audio/interview/sample-answer-4.mp3",
        text: "That's an insightful answer. One last question: some people say good health mainly depends on personal choices, while others argue that a healthy lifestyle also requires support from society. What do you think, and why?",
        sampleAnswer:
          "So, honestly, I think it's a mix of both, but society makes a bigger difference than people realize. For example, it's much easier to eat healthy or exercise regularly if your city has good options, like safe parks, bike lanes, or grocery stores that sell fresh food. When I studied in Kyoto for a semester, I walked everywhere and ate balanced meals without even trying, because the environment supported it. But back home in Brazil, traffic is crazy and healthy food can be expensive, so people often grab fast food instead. So yes, personal choices matter, but society has to make those healthy choices possible in the first place.",
      },
    ],
  },
];

const els = {
  sectionLabel: document.querySelector("#sectionLabel"),
  setLabel: document.querySelector("#setLabel"),
  promptTitle: document.querySelector("#promptTitle"),
  promptText: document.querySelector("#promptText"),
  promptImageWrap: document.querySelector("#promptImageWrap"),
  promptImage: document.querySelector("#promptImage"),
  modeLabel: document.querySelector("#modeLabel"),
  progress: document.querySelector("#progress"),
  status: document.querySelector("#status"),
  topMenu: document.querySelector("#topMenu"),
  topPrev: document.querySelector("#topPrev"),
  topNext: document.querySelector("#topNext"),
  practiceMenu: document.querySelector("#practiceMenu"),
  startScreen: document.querySelector("#startScreen"),
  practiceScreen: document.querySelector("#practiceScreen"),
  questionScreen: document.querySelector("#questionScreen"),
  finishScreen: document.querySelector("#finishScreen"),
  questionNo: document.querySelector("#questionNo"),
  instruction: document.querySelector("#instruction"),
  audioNote: document.querySelector("#audioNote"),
  audioPlayer: document.querySelector("#audioPlayer"),
  phaseLabel: document.querySelector("#phaseLabel"),
  largeTimer: document.querySelector("#largeTimer"),
  barFill: document.querySelector("#barFill"),
  directionBtn: document.querySelector("#directionBtn"),
  listenBtn: document.querySelector("#listenBtn"),
  recordBtn: document.querySelector("#recordBtn"),
  questionBtn: document.querySelector("#questionBtn"),
  itemList: document.querySelector("#itemList"),
  recordingBox: document.querySelector("#recordingBox"),
  recordingList: document.querySelector("#recordingList"),
  questionTitle: document.querySelector("#questionTitle"),
  questionList: document.querySelector("#questionList"),
  backToPractice: document.querySelector("#backToPractice"),
  finishList: document.querySelector("#finishList"),
  restartBtn: document.querySelector("#restartBtn"),
};

let currentIndex = 0;
let activeItem = 1;
let mediaRecorder = null;
let stream = null;
let chunks = [];
let timerId = null;
let remaining = 45;
let recordings = [];

function currentSet() {
  return practiceSets[currentIndex];
}

function show(view) {
  els.startScreen.classList.toggle("show", view === "start");
  els.practiceScreen.classList.toggle("hide", view !== "practice");
  els.questionScreen.classList.toggle("show", view === "answers");
  els.finishScreen.classList.toggle("show", view === "finish");
  els.topPrev.disabled = view === "start";
  els.topNext.textContent = view === "finish" ? "Menu" : "Next";
}

function renderMenu() {
  els.practiceMenu.innerHTML = "";
  practiceSets.forEach((set, index) => {
    const button = document.createElement("button");
    button.className = "menu-button";
    button.type = "button";
    button.innerHTML = `<strong>${set.title}</strong><span>${set.topic}</span>`;
    button.addEventListener("click", () => startPractice(index));
    els.practiceMenu.append(button);
  });
}

function renderPractice() {
  const set = currentSet();
  const total = practiceSets.length;
  els.sectionLabel.textContent = set.mode;
  els.setLabel.textContent = set.title;
  els.promptTitle.textContent = set.title;
  els.promptText.innerHTML = `<p>${set.scenario}</p>`;
  els.promptImageWrap.classList.toggle("hidden", !set.image);
  if (set.image) els.promptImage.src = set.image;
  else els.promptImage.removeAttribute("src");
  els.modeLabel.textContent = set.mode;
  els.progress.textContent = `${currentIndex + 1} / ${total}`;
  els.status.textContent = `${set.responseSeconds} sec`;
  els.questionNo.textContent = set.title;
  els.instruction.textContent = set.instruction;
  els.audioNote.textContent = set.note;
  els.audioPlayer.removeAttribute("src");
  els.audioPlayer.classList.toggle("hidden", !set.items.some((item) => item.audio));
  els.directionBtn.disabled = !set.directionAudio && !set.directionText;
  els.phaseLabel.textContent = "Ready";
  els.largeTimer.textContent = "--:--";
  els.barFill.style.width = "0%";
  activeItem = 1;
  recordings = Array.from({ length: set.items.length }, () => null);
  renderItems();
  renderRecordings();
  playItem(1, false);
}

function renderItems() {
  const set = currentSet();
  els.itemList.innerHTML = "";
  set.items.forEach((item, index) => {
    const itemNo = index + 1;
    const row = document.createElement("div");
    row.className = `item-row${itemNo === activeItem ? " active" : ""}`;
    const label = document.createElement("strong");
    label.textContent = item.label;
    const button = document.createElement("button");
    button.className = "action secondary";
    button.type = "button";
    button.textContent = `Listen ${itemNo}`;
    button.addEventListener("click", () => playItem(itemNo, true));
    row.append(label, button);
    els.itemList.append(row);
  });
}

function playItem(itemNo, shouldPlay) {
  const set = currentSet();
  activeItem = itemNo;
  renderItems();
  els.listenBtn.textContent = `Listen ${itemNo}`;
  els.audioPlayer.src = set.items[itemNo - 1].audio || "";
  els.audioPlayer.load();
  if (shouldPlay && els.audioPlayer.src) els.audioPlayer.play();
}

function playDirections() {
  const set = currentSet();
  if (!set.directionAudio) return;
  els.audioPlayer.src = set.directionAudio;
  els.audioPlayer.load();
  els.audioPlayer.play();
}

function renderRecordings() {
  const saved = recordings
    .map((recording, index) => ({ recording, index }))
    .filter((item) => item.recording);
  els.recordingBox.classList.toggle("hidden", saved.length === 0);
  els.recordingList.innerHTML = "";
  saved.forEach(({ recording, index }) => {
    const row = document.createElement("div");
    row.className = "recording-item";
    const label = document.createElement("strong");
    label.textContent = `${index + 1}`;
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = recording.url;
    row.append(label, audio);
    els.recordingList.append(row);
  });
}

async function ensureMic() {
  if (stream) return stream;
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  return stream;
}

async function toggleRecording() {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    stopTimer();
    return;
  }

  try {
    const mic = await ensureMic();
    const itemIndex = activeItem - 1;
    chunks = [];
    mediaRecorder = new MediaRecorder(mic);
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    };
    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: "audio/webm" });
      if (recordings[itemIndex]?.url) URL.revokeObjectURL(recordings[itemIndex].url);
      recordings[itemIndex] = { blob, url: URL.createObjectURL(blob) };
      els.recordBtn.textContent = "Start Recording";
      renderRecordings();
    };
    mediaRecorder.start();
    els.recordBtn.textContent = "Stop Recording";
    startTimer();
  } catch (error) {
    alert("Please allow microphone access to record.");
  }
}

function startTimer() {
  const set = currentSet();
  remaining = set.responseSeconds;
  els.phaseLabel.textContent = "Recording";
  tick();
  timerId = setInterval(() => {
    remaining -= 1;
    tick();
    if (remaining <= 0 && mediaRecorder?.state === "recording") {
      mediaRecorder.stop();
      stopTimer();
    }
  }, 1000);
}

function tick() {
  const total = currentSet()?.responseSeconds || 45;
  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  els.largeTimer.textContent = `${mm}:${ss}`;
  els.status.textContent = `${mm}:${ss}`;
  els.barFill.style.width = `${Math.max(0, (remaining / total) * 100)}%`;
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  els.phaseLabel.textContent = "Saved";
}

function showAnswers() {
  const set = currentSet();
  els.questionTitle.textContent = `${set.title} Answer Key`;
  els.questionList.innerHTML = set.items
    .map((item) => {
      const sample = item.sampleAnswer
        ? `<p class="sample-answer"><strong>Sample Answer</strong><span>${item.sampleAnswer}</span></p>`
        : "";
      const sampleAudio = item.sampleAudio
        ? `<audio class="answer-audio" controls src="${item.sampleAudio}"></audio>`
        : "";
      return `<li><strong>${item.label}</strong><p>${item.text}</p>${sample}${sampleAudio}</li>`;
    })
    .join("");
  show("answers");
}

function finishPractice() {
  const set = currentSet();
  els.finishList.innerHTML = "";
  els.promptTitle.textContent = "Finished";
  els.promptText.innerHTML = `<p>${set.title} practice is complete.</p>`;
  show("finish");
}

function startPractice(index) {
  currentIndex = index;
  show("practice");
  renderPractice();
}

function showStart() {
  els.sectionLabel.textContent = "Ready";
  els.setLabel.textContent = "Start";
  els.promptTitle.textContent = "Smart TOEFL Speaking";
  els.promptText.innerHTML = "";
  els.promptImageWrap.classList.add("hidden");
  els.promptImage.removeAttribute("src");
  els.progress.textContent = "Before start";
  els.status.textContent = "Ready";
  show("start");
}

els.topMenu.onclick = showStart;
els.restartBtn.onclick = showStart;
els.topPrev.onclick = () => {
  if (currentIndex > 0) startPractice(currentIndex - 1);
};
els.topNext.onclick = () => {
  if (els.startScreen.classList.contains("show") && practiceSets.length) startPractice(0);
  else if (els.finishScreen.classList.contains("show")) showStart();
  else if (currentIndex < practiceSets.length - 1) startPractice(currentIndex + 1);
  else finishPractice();
};
els.listenBtn.onclick = () => playItem(activeItem, true);
els.directionBtn.onclick = playDirections;
els.recordBtn.onclick = toggleRecording;
els.questionBtn.onclick = showAnswers;
els.backToPractice.onclick = () => show("practice");

renderMenu();
showStart();
