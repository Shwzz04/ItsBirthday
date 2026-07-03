/* ============================================================
   SECTION 1 — CONFIG  (Edit this section to customise content)
   ============================================================ */

const CONFIG = {
  // Page 1
  title: '  Happppieee Birthdayyyeyyyy!!!',
  teaseMessages: [
    'haha not that easyy',
    'hehe tryy againn motii',
    "you're so bad at this 😂",
    'almosttt...',
    'awlelele',
    'nice try motii',
    'keep trying 😭',
  ],

  // Page 2 - Dialogue flow
  dialogue: [
    { text: 'okay, so you need to answer some questions', type: 'message' },
    { text: "What's the most embarrassing thing you did recently?", type: 'input' },
    { text: '❌ Wrong\nCorrect answer: "You tried opening the Gift box with the Open button 😂"', type: 'response' },
    { text: "Okay let's try again.", type: 'message' },
    { text: 'What is your favourite place?', type: 'input', correctAnswers: ['Mussoorie', 'mussoorie'], wrongResponse: 'Nope motuu', retryUntilCorrect: true },
    { text: '✅ Correct! You do love Mussoorie ❤️', type: 'response' },
  ],

  // Page 3 - Puzzle
  puzzleIntroText: "So...\nI've mixed together some of your memories.\nLet's see if you remember your own life ❤️",
  puzzleImages: [
    './assets/images/photo01.png',
    './assets/images/photo02.jpeg',
    './assets/images/photo03.jpeg',
    './assets/images/photo04.jpeg',
    './assets/images/photo05.jpeg',
    './assets/images/photo06.jpeg',
    './assets/images/photo07.jpeg',
    './assets/images/photo08.jpeg',
    './assets/images/photo09.jpeg',
    './assets/images/photo10.jpeg',
  ],

  // Page 4 - Video
  videoHeading: "Good job ❤️\nHere's your gift.",
  videoSrc: './assets/videos/videoFile.mp4',

  // Page 5 - Quiz
  quizTitle: 'Final Test 😂',
  quizQuestions: [
    { question: 'Who annoys the most?', options: ['Shwz', 'Smriti'], correct: 1 },
    { question: "Who's more funny?", options: ['Shwz', 'Smriti'], correct: 0 },
    { question: 'Who has better CGPA?', options: ['Shwz', 'Smriti'], correct: 0 },
    { question: 'Who wears orange spectacles and looks like a monkey?', options: ['Shwz', 'Smriti'], correct: 1 },
    { question: 'Who is smartest?', options: ['Shwz', 'Smriti'], correct: 0 },
    { question: 'Who is adopted?', options: ['Shwz', 'Smriti'], correct: 1 },
    { question: 'How did Newton die?', options: ['He saw you solving maths', 'Einstein stole his girlfriend'], correct: 0 },
    { question: 'In a four-stroke engine, the crankshaft completes how many revolutions per cycle?', options: ['2', '4'], correct: 0 },
  ],
  quizScoreText: 'Your Score:',
  quizEndingMessages: [
    "It doesn't matter...",
    'I fail you anyway.',
    "Because it's MY exam 😎",
    '',
    'But...',
    "I'll let you pass...",
    'if you give me Rasmalai.',
  ],
  rasmalaiButtonText: '🍨 Rasmalai Done!',

  // Transition
  transitionText: 'Good Choice 😌',

  // Final Page
  finalMessage: [
    "Haappieie Happieie Birthddayyy Motuu!!",
    "my chudail turning 21 lessgoo stupidd.",
    "i wish you do amazing amazingg things..",
    "its been 4 years, since ive got my dumb sister and im soo blessed to have you by my side everytime, but god blessed you more that you got this most smartest and handsome brother.. heheee",
    "motu i lovee youu sooo sooooooo muchh. i love the wayy how thiss senseless creature existtss with me.. how youre soo kind, soo soo empathetic, soo carefreeee andd soooo clumsy, and still insecure about \"maine mithai kahli to dana ho gyaaa\", being the most beautiful person like coffee and books.",
    "my fav human, keep being the sweet, caring, unintentional funny and annoying like chudail that you are.",
    "anyways motuuu...",
    "sooo soo many wishes to youu. i hope you liked this small present..",
    "wishing you the mostttttt mostt happiieesstttt birthdayyy with lotssss of loveee from your brooo <333",
    "keep smiling chudaill !!!",
    "just dont show your teethss"
  ],
};

/* ============================================================
   SECTION 2 — STATE
   ============================================================ */

const STATE = {
  currentPage: 'pageChest',
  dialogueStep: 0,
  quizAnswers: [],
  puzzleSolved: false,
  chestOpened: false,
};

/* ============================================================
   SECTION 3 — DOM REFERENCES  (populated on DOMContentLoaded)
   ============================================================ */

const DOM = {};

function cacheDom() {
  // Global layers
  DOM.petalsLayer = document.getElementById('petalsLayer');
  DOM.confettiLayer = document.getElementById('confettiLayer');

  // Page 1 — Chest
  DOM.pageChest = document.getElementById('pageChest');
  DOM.heroTitle = document.getElementById('heroTitle');
  DOM.chest = document.getElementById('chest');
  DOM.chestLid = document.getElementById('chestLid');
  DOM.chestSparkles = document.getElementById('chestSparkles');
  DOM.fakeBtn = document.getElementById('fakeBtn');
  DOM.fakeBtnWrapper = document.getElementById('fakeBtnWrapper');
  DOM.teaseMsg = document.getElementById('teaseMsg');

  // Page 2 — Dialogue
  DOM.pageDialogue = document.getElementById('pageDialogue');
  DOM.dialogueCard = document.getElementById('dialogueCard');
  DOM.typedText = document.getElementById('typedText');
  DOM.dialogueActions = document.getElementById('dialogueActions');

  // Page 3 — Puzzle
  DOM.pagePuzzle = document.getElementById('pagePuzzle');
  DOM.puzzleIntro = document.getElementById('puzzleIntro');
  DOM.puzzleIntroText = document.getElementById('puzzleIntroText');
  DOM.startPuzzleBtn = document.getElementById('startPuzzleBtn');
  DOM.puzzleBoard = document.getElementById('puzzleBoard');
  DOM.photoBank = document.getElementById('photoBank');
  DOM.timelineRow = document.getElementById('timelineRow');
  DOM.checkBtn = document.getElementById('checkBtn');
  DOM.puzzleWin = document.getElementById('puzzleWin');
  DOM.puzzleNextBtn = document.getElementById('puzzleNextBtn');

  // Page 4 — Video
  DOM.pageVideo = document.getElementById('pageVideo');
  DOM.videoHeading = document.getElementById('videoHeading');
  DOM.cinemaOverlay = document.getElementById('cinemaOverlay');
  DOM.giftVideo = document.getElementById('giftVideo');
  DOM.videoNextBtn = document.getElementById('videoNextBtn');

  // Page 5 — Quiz
  DOM.pageQuiz = document.getElementById('pageQuiz');
  DOM.quizHeading = document.getElementById('quizHeading');
  DOM.quizBoard = document.getElementById('quizBoard');
  DOM.quizOutcome = document.getElementById('quizOutcome');

  // Transition
  DOM.pageTransition = document.getElementById('pageTransition');
  DOM.splashText = document.getElementById('splashText');

  // Final
  DOM.pageFinal = document.getElementById('pageFinal');
  DOM.finalLines = document.getElementById('finalLines');
}

/* ============================================================
   SECTION 4 — UTILITY FUNCTIONS
   ============================================================ */

function $(selector) {
  return document.querySelector(selector);
}

function $$(selector) {
  return document.querySelectorAll(selector);
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

function shuffleArray(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

function isDerangement(shuffled, original) {
  if (shuffled.length !== original.length) return false;
  for (let i = 0; i < shuffled.length; i++) {
    if (shuffled[i] === original[i]) return false;
  }
  return true;
}

function derangementShuffle(array) {
  const original = array.slice();
  let shuffled;
  let attempts = 0;
  do {
    shuffled = shuffleArray(original);
    attempts++;
    // Safety valve – after 1000 tries just return what we have
    if (attempts > 1000) break;
  } while (
    !isDerangement(shuffled, original) ||
    JSON.stringify(shuffled) === JSON.stringify(original)
  );
  return shuffled;
}

/* ============================================================
   SECTION 5 — PARTICLE SYSTEMS
   ============================================================ */

/* ---------- 5a. Sparkles ---------- */

function spawnSparkle(container, count) {
  for (let i = 0; i < count; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    const size = random(4, 10);
    sparkle.style.width = size + 'px';
    sparkle.style.height = size + 'px';
    sparkle.style.left = random(0, 100) + '%';
    sparkle.style.top = random(0, 100) + '%';
    const dur = random(0.6, 1.4);
    const delay = random(0, 0.6);
    sparkle.style.animationDuration = dur + 's';
    sparkle.style.animationDelay = delay + 's';
    container.appendChild(sparkle);
    sparkle.addEventListener('animationend', function () {
      sparkle.remove();
    });
  }
}

/* ---------- 5b. Rose Petals ---------- */

let petalInterval = null;

function createPetal() {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.left = random(0, 100) + '%';
  const dur = random(6, 12);
  petal.style.animationDuration = dur + 's';
  const scale = random(0.7, 1.4);
  petal.style.setProperty('--petal-scale', scale);
  petal.style.transform = 'rotate(' + random(0, 360) + 'deg) scale(' + scale + ')';
  DOM.petalsLayer.appendChild(petal);
  petal.addEventListener('animationend', function () {
    petal.remove();
  });
}

function startPetals() {
  if (petalInterval) return;
  // Spawn one immediately
  createPetal();
  petalInterval = setInterval(function () {
    createPetal();
  }, random(2000, 4000));
}

function startExtraPetals() {
  // More frequent petals for the final page
  setInterval(function () {
    createPetal();
  }, random(800, 1500));
}

/* ---------- 5c. Confetti ---------- */

const CONFETTI_COLORS = ['crimson-light', 'sand', 'sand-light', 'pearl-warm', 'crimson'];

function burstConfetti(count) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = random(0, 100) + '%';
    const color = randomItem(CONFETTI_COLORS);
    piece.style.setProperty('--confetti-color', 'var(--' + color + ')');
    piece.style.backgroundColor = 'var(--' + color + ')';
    const size = random(6, 12);
    piece.style.width = size + 'px';
    piece.style.height = size + 'px';
    if (Math.random() > 0.5) {
      piece.style.borderRadius = '50%';
    }
    const dur = random(2, 4);
    piece.style.animationDuration = dur + 's';
    piece.style.animationDelay = random(0, 0.5) + 's';
    DOM.confettiLayer.appendChild(piece);
    piece.addEventListener('animationend', function () {
      piece.remove();
    });
  }
}

/* ============================================================
   SECTION 6 — PAGE TRANSITIONS
   ============================================================ */

function goToPage(pageId) {
  const current = document.getElementById(STATE.currentPage);
  const target = document.getElementById(pageId);
  if (!current || !target || current === target) return;

  current.classList.remove('active');

  setTimeout(function () {
    target.classList.add('active');
    STATE.currentPage = pageId;

    // Fire page-specific init hooks
    if (pageId === 'pageDialogue') initDialoguePage();
    if (pageId === 'pagePuzzle') initPuzzlePage();
    if (pageId === 'pageVideo') initVideoPage();
    if (pageId === 'pageQuiz') initQuizPage();
    if (pageId === 'pageTransition') initTransitionPage();
    if (pageId === 'pageFinal') initFinalPage();
  }, 400);
}

/* ============================================================
   SECTION 7 — PAGE 1:  TREASURE CHEST
   ============================================================ */

/* ---------- 7a. Title Animation ---------- */

function initTitleAnimation() {
  const title = CONFIG.title;
  DOM.heroTitle.innerHTML = '';
  for (let i = 0; i < title.length; i++) {
    const span = document.createElement('span');
    span.className = 'letter';
    span.textContent = title[i] === ' ' ? '\u00A0' : title[i];
    span.style.animationDelay = (i * 0.05) + 's';
    DOM.heroTitle.appendChild(span);
  }
}

/* ---------- 7b. Fake Button Repulsion ---------- */

let mouseX = -9999;
let mouseY = -9999;
let fakeBtnOffsetX = 0;
let fakeBtnOffsetY = 0;
let teaseDebounce = false;

function initFakeButton() {
  // Prevent click
  DOM.fakeBtn.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
  });

  // Global mouse tracking
  document.addEventListener('mousemove', handleFakeButtonMouse);

  // Touch handling
  DOM.fakeBtn.addEventListener('touchstart', handleFakeButtonTouch, { passive: false });
  document.addEventListener('touchmove', handleFakeButtonTouchMove, { passive: false });
}

function handleFakeButtonMouse(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  repelFakeButton();
}

function handleFakeButtonTouch(e) {
  e.preventDefault();
  const touch = e.touches[0];
  mouseX = touch.clientX;
  mouseY = touch.clientY;
  repelFakeButton();
}

function handleFakeButtonTouchMove(e) {
  if (STATE.chestOpened) return;
  const touch = e.touches[0];
  const rect = DOM.fakeBtn.getBoundingClientRect();
  const btnCx = rect.left + rect.width / 2;
  const btnCy = rect.top + rect.height / 2;
  const dx = touch.clientX - btnCx;
  const dy = touch.clientY - btnCy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < 200) {
    mouseX = touch.clientX;
    mouseY = touch.clientY;
    repelFakeButton();
  }
}

function repelFakeButton() {
  if (STATE.chestOpened) return;

  const rect = DOM.fakeBtn.getBoundingClientRect();
  const btnCx = rect.left + rect.width / 2;
  const btnCy = rect.top + rect.height / 2;

  const dx = mouseX - btnCx;
  const dy = mouseY - btnCy;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist < 200) {
    // Direction away from cursor
    const angle = Math.atan2(dy, dx);
    const force = (200 - dist) / 200; // 0..1
    const moveX = -Math.cos(angle) * force * 220;
    const moveY = -Math.sin(angle) * force * 220;

    fakeBtnOffsetX += moveX;
    fakeBtnOffsetY += moveY;

    // Clamp to viewport
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const naturalLeft = DOM.fakeBtnWrapper.offsetLeft + DOM.fakeBtnWrapper.offsetWidth / 2;
    const naturalTop = DOM.fakeBtnWrapper.offsetTop + DOM.fakeBtnWrapper.offsetHeight / 2;

    const minX = -naturalLeft + rect.width / 2 + 10;
    const maxX = vw - naturalLeft - rect.width / 2 - 10;
    const minY = -naturalTop + rect.height / 2 + 10;
    const maxY = vh - naturalTop - rect.height / 2 - 10;

    fakeBtnOffsetX = Math.max(minX, Math.min(maxX, fakeBtnOffsetX));
    fakeBtnOffsetY = Math.max(minY, Math.min(maxY, fakeBtnOffsetY));

    DOM.fakeBtn.style.transform = 'translate(' + fakeBtnOffsetX + 'px, ' + fakeBtnOffsetY + 'px)';

    // Show tease with debounce
    if (!teaseDebounce) {
      teaseDebounce = true;
      showTeaseMessage();
      setTimeout(function () {
        teaseDebounce = false;
      }, 1500);
    }
  }
}

function showTeaseMessage() {
  const msg = randomItem(CONFIG.teaseMessages);
  DOM.teaseMsg.textContent = msg;
  DOM.teaseMsg.classList.add('visible');
  setTimeout(function () {
    DOM.teaseMsg.classList.remove('visible');
  }, 1200);
}

/* ---------- 7c. Chest Interaction ---------- */

function initChest() {
  DOM.chest.addEventListener('click', openChest);
  DOM.chest.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openChest();
    }
  });
}

async function openChest() {
  if (STATE.chestOpened) return;
  STATE.chestOpened = true;

  DOM.chest.classList.add('opened');
  DOM.chestLid.classList.add('opened');

  // Sparkle burst
  spawnSparkle(DOM.chestSparkles, 25);

  await wait(1500);
  goToPage('pageDialogue');
}

/* ============================================================
   SECTION 8 — PAGE 2:  DIALOGUE SYSTEM
   ============================================================ */

/* ---------- 8a. Typing Animation ---------- */

function typeText(element, text, speed) {
  speed = speed || 40;
  return new Promise(function (resolve) {
    element.innerHTML = '';
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.textContent = '|';

    function tick() {
      if (i < text.length) {
        if (text[i] === '\n') {
          element.appendChild(document.createElement('br'));
        } else {
          element.appendChild(document.createTextNode(text[i]));
        }
        // Keep cursor at the end
        if (cursor.parentNode) cursor.remove();
        element.appendChild(cursor);
        i++;
        setTimeout(tick, speed);
      } else {
        // Typing done – leave cursor blinking briefly then resolve
        setTimeout(function () {
          if (cursor.parentNode) cursor.remove();
          resolve();
        }, 400);
      }
    }

    tick();
  });
}

/* ---------- 8b. Dialogue Flow ---------- */

let dialogueInitialised = false;

function initDialoguePage() {
  if (dialogueInitialised) return;
  dialogueInitialised = true;
  STATE.dialogueStep = 0;
  processDialogueStep();
}

async function processDialogueStep() {
  const step = CONFIG.dialogue[STATE.dialogueStep];
  if (!step) {
    // All dialogue done → go to puzzle
    await wait(500);
    goToPage('pagePuzzle');
    return;
  }

  DOM.dialogueActions.innerHTML = '';

  if (step.type === 'message') {
    await typeText(DOM.typedText, step.text, 40);
    showDialogueNextButton();
  } else if (step.type === 'input') {
    await typeText(DOM.typedText, step.text, 40);
    showDialogueInput(step);
  } else if (step.type === 'response') {
    // Fade in the response text
    DOM.typedText.innerHTML = step.text.replace(/\n/g, '<br>');
    DOM.typedText.style.opacity = '0';
    DOM.typedText.style.transition = 'opacity 0.5s ease';
    // Force reflow
    void DOM.typedText.offsetWidth;
    DOM.typedText.style.opacity = '1';
    await wait(600);
    showDialogueNextButton();
  }
}

function showDialogueNextButton() {
  const btn = document.createElement('button');
  btn.className = 'btn glow-btn dialogue-btn';
  btn.textContent = 'Next';
  btn.addEventListener('click', function () {
    STATE.dialogueStep++;
    processDialogueStep();
  });
  DOM.dialogueActions.appendChild(btn);
}

function showDialogueInput(step) {
  const wrapper = document.createElement('div');
  wrapper.className = 'dialogue-input-wrapper';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'dialogue-input';
  input.placeholder = 'Type your answer...';
  input.autocomplete = 'off';

  const submitBtn = document.createElement('button');
  submitBtn.className = 'btn glow-btn dialogue-btn';
  submitBtn.textContent = 'Submit';

  const errorMsg = document.createElement('p');
  errorMsg.className = 'dialogue-response';

  wrapper.appendChild(input);
  wrapper.appendChild(submitBtn);
  wrapper.appendChild(errorMsg);
  DOM.dialogueActions.appendChild(wrapper);

  input.focus();

  // Handle submit via button click or Enter key
  function handleSubmit() {
    const value = input.value.trim();
    if (!value) return;

    if (step.correctAnswers) {
      // Check against correct answers
      const isCorrect = step.correctAnswers.some(function (answer) {
        return value.toLowerCase() === answer.toLowerCase();
      });

      if (isCorrect) {
        STATE.dialogueStep++;
        processDialogueStep();
      } else {
        // Wrong answer
        errorMsg.textContent = step.wrongResponse || 'Try again!';
        errorMsg.classList.add('visible');
        if (step.retryUntilCorrect) {
          input.value = '';
          input.focus();
          setTimeout(function () {
            errorMsg.classList.remove('visible');
          }, 1500);
        } else {
          STATE.dialogueStep++;
          processDialogueStep();
        }
      }
    } else {
      // No correct answers - accept any input, advance
      STATE.dialogueStep++;
      processDialogueStep();
    }
  }

  submitBtn.addEventListener('click', handleSubmit);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  });
}

/* ============================================================
   SECTION 9 — PAGE 3:  TIMELINE PUZZLE
   ============================================================ */

let puzzleInitialised = false;
let puzzleCorrectOrder = [];
let puzzleShuffledOrder = [];

// Touch drag state
let touchDragCard = null;
let touchDragOffsetX = 0;
let touchDragOffsetY = 0;
let touchDragSourceParent = null;
let touchDragPlaceholder = null;

/* ---------- 9a. Puzzle Page Init ---------- */

async function initPuzzlePage() {
  if (puzzleInitialised) return;
  puzzleInitialised = true;

  // Reveal intro text line by line
  const lines = CONFIG.puzzleIntroText.split('\n');
  DOM.puzzleIntroText.innerHTML = '';

  for (let i = 0; i < lines.length; i++) {
    const lineSpan = document.createElement('span');
    lineSpan.className = 'reveal-line';
    lineSpan.textContent = lines[i];
    lineSpan.style.opacity = '0';
    lineSpan.style.transition = 'opacity 0.6s ease';
    DOM.puzzleIntroText.appendChild(lineSpan);
    if (i < lines.length - 1) {
      DOM.puzzleIntroText.appendChild(document.createElement('br'));
    }
  }

  DOM.startPuzzleBtn.style.opacity = '0';
  DOM.startPuzzleBtn.style.transition = 'opacity 0.5s ease';

  // Stagger reveal lines
  const revealLines = DOM.puzzleIntroText.querySelectorAll('.reveal-line');
  for (let i = 0; i < revealLines.length; i++) {
    await wait(800);
    revealLines[i].style.opacity = '1';
  }

  await wait(600);
  DOM.startPuzzleBtn.style.opacity = '1';

  // Start puzzle button
  DOM.startPuzzleBtn.addEventListener('click', function () {
    DOM.puzzleIntro.style.display = 'none';
    DOM.puzzleBoard.style.display = '';
    setupPuzzleBoard();
  });
}

/* ---------- 9b. Puzzle Board Setup ---------- */

function setupPuzzleBoard() {
  puzzleCorrectOrder = CONFIG.puzzleImages.map(function (_, i) { return i; });
  puzzleShuffledOrder = derangementShuffle(puzzleCorrectOrder);

  DOM.photoBank.innerHTML = '';
  DOM.timelineRow.innerHTML = '';

  // Create cards in shuffled order
  puzzleShuffledOrder.forEach(function (originalIndex) {
    const card = createPuzzleCard(originalIndex);
    DOM.photoBank.appendChild(card);
  });

  // Create 8 slots
  for (let i = 0; i < CONFIG.puzzleImages.length; i++) {
    const slot = createTimelineSlot(i);
    DOM.timelineRow.appendChild(slot);
  }

  // Check button
  DOM.checkBtn.addEventListener('click', checkPuzzleOrder);

  // Puzzle next button
  DOM.puzzleNextBtn.addEventListener('click', function () {
    goToPage('pageVideo');
  });
}

function createPuzzleCard(index) {
  const card = document.createElement('div');
  card.className = 'puzzle-card';
  card.draggable = true;
  card.setAttribute('data-index', index);

  const img = document.createElement('img');
  img.src = CONFIG.puzzleImages[index];
  img.alt = 'Memory ' + (index + 1);
  card.appendChild(img);

  // Desktop Drag Events
  card.addEventListener('dragstart', handleDragStart);
  card.addEventListener('dragend', handleDragEnd);

  // Touch Events
  card.addEventListener('touchstart', handleTouchStart, { passive: false });

  return card;
}

function createTimelineSlot(position) {
  const slot = document.createElement('div');
  slot.className = 'timeline-slot';
  slot.setAttribute('data-position', position);

  const num = document.createElement('span');
  num.className = 'slot-num';
  num.textContent = position + 1;
  slot.appendChild(num);

  // Desktop Drop Events
  slot.addEventListener('dragover', handleDragOver);
  slot.addEventListener('dragleave', handleDragLeave);
  slot.addEventListener('drop', handleDrop);

  return slot;
}

/* ---------- 9c. Desktop Drag & Drop ---------- */

let currentDragCard = null;
let currentDragSource = null;

function handleDragStart(e) {
  currentDragCard = this;
  currentDragSource = this.parentNode;
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', this.getAttribute('data-index'));
}

function handleDragEnd() {
  this.classList.remove('dragging');
  // Remove any lingering drag-over classes
  document.querySelectorAll('.drag-over').forEach(function (el) {
    el.classList.remove('drag-over');
  });
  currentDragCard = null;
  currentDragSource = null;
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  this.classList.add('drag-over');
}

function handleDragLeave() {
  this.classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  this.classList.remove('drag-over');

  if (!currentDragCard) return;

  const targetSlot = this;
  const existingCard = targetSlot.querySelector('.puzzle-card');

  if (existingCard) {
    // Swap: move existing card to where the dragged card came from
    if (currentDragSource && currentDragSource.classList.contains('timeline-slot')) {
      currentDragSource.appendChild(existingCard);
    } else {
      // Source was photo bank
      DOM.photoBank.appendChild(existingCard);
    }
  }

  targetSlot.appendChild(currentDragCard);
  currentDragCard.classList.remove('dragging');
  currentDragCard = null;
  currentDragSource = null;
}

/* ---------- Allow photo bank to receive drops too ---------- */

function initPhotoBankDrop() {
  DOM.photoBank.addEventListener('dragover', function (e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  });

  DOM.photoBank.addEventListener('drop', function (e) {
    e.preventDefault();
    if (!currentDragCard) return;
    DOM.photoBank.appendChild(currentDragCard);
    currentDragCard.classList.remove('dragging');
    currentDragCard = null;
    currentDragSource = null;
  });
}

/* ---------- 9d. Mobile Touch Drag ---------- */

function handleTouchStart(e) {
  e.preventDefault();
  const card = this;
  const touch = e.touches[0];

  touchDragCard = card;
  touchDragSourceParent = card.parentNode;

  const rect = card.getBoundingClientRect();
  touchDragOffsetX = touch.clientX - rect.left;
  touchDragOffsetY = touch.clientY - rect.top;

  // Create a placeholder to keep layout stable
  touchDragPlaceholder = document.createElement('div');
  touchDragPlaceholder.className = 'puzzle-card-placeholder';
  touchDragPlaceholder.style.width = rect.width + 'px';
  touchDragPlaceholder.style.height = rect.height + 'px';
  card.parentNode.insertBefore(touchDragPlaceholder, card);

  // Style the card for dragging
  card.style.position = 'fixed';
  card.style.zIndex = '9999';
  card.style.width = rect.width + 'px';
  card.style.height = rect.height + 'px';
  card.style.left = (touch.clientX - touchDragOffsetX) + 'px';
  card.style.top = (touch.clientY - touchDragOffsetY) + 'px';
  card.style.pointerEvents = 'none';
  card.style.transition = 'none';
  card.classList.add('dragging');

  document.body.appendChild(card);

  document.addEventListener('touchmove', handleTouchMove, { passive: false });
  document.addEventListener('touchend', handleTouchEnd, { passive: false });
}

function handleTouchMove(e) {
  e.preventDefault();
  if (!touchDragCard) return;
  const touch = e.touches[0];
  touchDragCard.style.left = (touch.clientX - touchDragOffsetX) + 'px';
  touchDragCard.style.top = (touch.clientY - touchDragOffsetY) + 'px';

  // Highlight slot under finger
  const el = document.elementFromPoint(touch.clientX, touch.clientY);
  document.querySelectorAll('.timeline-slot.drag-over').forEach(function (s) {
    s.classList.remove('drag-over');
  });
  if (el) {
    const slot = el.closest('.timeline-slot');
    if (slot) slot.classList.add('drag-over');
  }
}

function handleTouchEnd(e) {
  if (!touchDragCard) return;

  document.removeEventListener('touchmove', handleTouchMove);
  document.removeEventListener('touchend', handleTouchEnd);

  // Reset card styles
  touchDragCard.style.position = '';
  touchDragCard.style.zIndex = '';
  touchDragCard.style.width = '';
  touchDragCard.style.height = '';
  touchDragCard.style.left = '';
  touchDragCard.style.top = '';
  touchDragCard.style.pointerEvents = '';
  touchDragCard.style.transition = '';
  touchDragCard.classList.remove('dragging');

  // Remove placeholder
  if (touchDragPlaceholder && touchDragPlaceholder.parentNode) {
    touchDragPlaceholder.remove();
  }

  // Remove any drag-over highlights
  document.querySelectorAll('.timeline-slot.drag-over').forEach(function (s) {
    s.classList.remove('drag-over');
  });

  // Determine drop target
  const touch = e.changedTouches[0];
  const dropTarget = document.elementFromPoint(touch.clientX, touch.clientY);
  let targetSlot = null;
  let targetBank = false;

  if (dropTarget) {
    targetSlot = dropTarget.closest('.timeline-slot');
    if (!targetSlot) {
      targetBank = !!dropTarget.closest('.photo-bank');
    }
  }

  if (targetSlot) {
    const existingCard = targetSlot.querySelector('.puzzle-card');
    if (existingCard) {
      // Swap
      if (touchDragSourceParent && touchDragSourceParent.classList.contains('timeline-slot')) {
        touchDragSourceParent.appendChild(existingCard);
      } else {
        DOM.photoBank.appendChild(existingCard);
      }
    }
    targetSlot.appendChild(touchDragCard);
  } else if (targetBank) {
    DOM.photoBank.appendChild(touchDragCard);
  } else {
    // Return to original parent
    if (touchDragSourceParent) {
      // If source was a slot, put it back; if placeholder is still there put before it
      touchDragSourceParent.appendChild(touchDragCard);
    } else {
      DOM.photoBank.appendChild(touchDragCard);
    }
  }

  touchDragCard = null;
  touchDragSourceParent = null;
  touchDragPlaceholder = null;
}

/* ---------- 9e. Check Puzzle Order ---------- */

async function checkPuzzleOrder() {
  const slots = DOM.timelineRow.querySelectorAll('.timeline-slot');
  let allFilled = true;
  let allCorrect = true;

  // First check all slots filled
  slots.forEach(function (slot) {
    const card = slot.querySelector('.puzzle-card');
    if (!card) allFilled = false;
  });

  if (!allFilled) {
    // Flash a message
    DOM.checkBtn.textContent = 'Place all photos first!';
    DOM.checkBtn.style.pointerEvents = 'none';
    await wait(1500);
    DOM.checkBtn.textContent = 'Check Order';
    DOM.checkBtn.style.pointerEvents = '';
    return;
  }

  // Check each slot
  slots.forEach(function (slot) {
    const card = slot.querySelector('.puzzle-card');
    const cardIndex = parseInt(card.getAttribute('data-index'), 10);
    const slotPosition = parseInt(slot.getAttribute('data-position'), 10);

    // Remove old classes
    card.classList.remove('correct', 'wrong');

    if (cardIndex === slotPosition) {
      card.classList.add('correct');
    } else {
      card.classList.add('wrong');
      allCorrect = false;
    }
  });

  if (allCorrect) {
    STATE.puzzleSolved = true;
    burstConfetti(150);
    spawnSparkle(DOM.puzzleBoard, 20);

    await wait(1200);
    DOM.puzzleBoard.style.display = 'none';
    DOM.puzzleWin.style.display = '';
  } else {
    // Remove wrong class after 1 second so user can try again
    await wait(1000);
    document.querySelectorAll('.puzzle-card.wrong').forEach(function (c) {
      c.classList.remove('wrong');
    });
  }
}

/* ============================================================
   SECTION 10 — PAGE 4:  VIDEO
   ============================================================ */

let videoInitialised = false;

function initVideoPage() {
  if (videoInitialised) return;
  videoInitialised = true;

  // Set heading
  DOM.videoHeading.innerHTML = CONFIG.videoHeading.replace(/\n/g, '<br>');

  // Set video source
  DOM.giftVideo.querySelector('source').src = CONFIG.videoSrc;
  DOM.giftVideo.load();

  // Cinema overlay
  DOM.cinemaOverlay.addEventListener('click', playVideo);
  DOM.cinemaOverlay.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      playVideo();
    }
  });

  // Continue button
  DOM.videoNextBtn.addEventListener('click', function () {
    DOM.giftVideo.pause();
    goToPage('pageQuiz');
  });
}

function playVideo() {
  DOM.cinemaOverlay.classList.add('hidden');
  DOM.giftVideo.play().catch(function () {
    // Autoplay blocked – user can use native controls
  });
}

/* ============================================================
   SECTION 11 — PAGE 5:  QUIZ
   ============================================================ */

let quizInitialised = false;
let quizAnsweredCount = 0;

function initQuizPage() {
  if (quizInitialised) return;
  quizInitialised = true;

  // Heading
  DOM.quizHeading.textContent = CONFIG.quizTitle;

  // Render questions
  DOM.quizBoard.innerHTML = '';
  STATE.quizAnswers = [];

  CONFIG.quizQuestions.forEach(function (q, idx) {
    STATE.quizAnswers.push(null); // placeholder

    const qDiv = document.createElement('div');
    qDiv.className = 'quiz-question';
    qDiv.setAttribute('data-q', idx);

    const qText = document.createElement('p');
    qText.className = 'q-text';
    qText.textContent = 'Q' + (idx + 1) + '. ' + q.question;
    qDiv.appendChild(qText);

    const optDiv = document.createElement('div');
    optDiv.className = 'quiz-options';

    q.options.forEach(function (opt, optIdx) {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.setAttribute('data-q', idx);
      btn.setAttribute('data-opt', optIdx);
      btn.textContent = opt;
      btn.addEventListener('click', handleQuizAnswer);
      optDiv.appendChild(btn);
    });

    qDiv.appendChild(optDiv);
    DOM.quizBoard.appendChild(qDiv);
  });
}

function handleQuizAnswer(e) {
  const btn = e.currentTarget;
  const qIdx = parseInt(btn.getAttribute('data-q'), 10);
  const optIdx = parseInt(btn.getAttribute('data-opt'), 10);

  // Ignore if already answered
  if (STATE.quizAnswers[qIdx] !== null) return;

  STATE.quizAnswers[qIdx] = optIdx;
  quizAnsweredCount++;

  const questionData = CONFIG.quizQuestions[qIdx];
  const correctIdx = questionData.correct;
  const optionBtns = DOM.quizBoard.querySelectorAll('.quiz-option[data-q="' + qIdx + '"]');

  // Mark selected
  btn.classList.add('selected');

  // Highlight correct and wrong
  optionBtns.forEach(function (ob) {
    const thisOpt = parseInt(ob.getAttribute('data-opt'), 10);
    if (thisOpt === correctIdx) {
      ob.classList.add('correct');
    }
    if (thisOpt === optIdx && optIdx !== correctIdx) {
      ob.classList.add('wrong');
    }
    ob.classList.add('disabled');
  });

  // Check if all answered
  if (quizAnsweredCount === CONFIG.quizQuestions.length) {
    setTimeout(showQuizResults, 1000);
  }
}

async function showQuizResults() {
  // Calculate score
  let score = 0;
  CONFIG.quizQuestions.forEach(function (q, idx) {
    if (STATE.quizAnswers[idx] === q.correct) {
      score++;
    }
  });

  DOM.quizOutcome.style.display = '';
  DOM.quizOutcome.innerHTML = '';

  // Score display
  const scoreDiv = document.createElement('div');
  scoreDiv.className = 'quiz-score';
  scoreDiv.innerHTML = '<span class="score-label">' + CONFIG.quizScoreText + '</span> <span class="score-value">' + score + ' / ' + CONFIG.quizQuestions.length + '</span>';
  DOM.quizOutcome.appendChild(scoreDiv);

  // Sequential ending messages
  for (let i = 0; i < CONFIG.quizEndingMessages.length; i++) {
    await wait(800);
    const line = CONFIG.quizEndingMessages[i];
    if (line === '') {
      const br = document.createElement('br');
      DOM.quizOutcome.appendChild(br);
      continue;
    }
    const p = document.createElement('p');
    p.className = 'quiz-ending-line';
    p.textContent = line;
    p.style.opacity = '0';
    p.style.transition = 'opacity 0.5s ease';
    DOM.quizOutcome.appendChild(p);
    // Force reflow then fade in
    void p.offsetWidth;
    p.style.opacity = '1';
  }

  // Rasmalai buttons
  await wait(800);
  const btnWrapper = document.createElement('div');
  btnWrapper.className = 'rasmalai-buttons';

  const btn1 = document.createElement('button');
  btn1.className = 'btn glow-btn rasmalai-btn';
  btn1.textContent = CONFIG.rasmalaiButtonText;
  btn1.addEventListener('click', function () {
    goToPage('pageTransition');
  });

  const btn2 = document.createElement('button');
  btn2.className = 'btn glow-btn rasmalai-btn';
  btn2.textContent = CONFIG.rasmalaiButtonText;
  btn2.addEventListener('click', function () {
    goToPage('pageTransition');
  });

  btnWrapper.appendChild(btn1);
  btnWrapper.appendChild(btn2);
  DOM.quizOutcome.appendChild(btnWrapper);

  // Scroll outcome into view
  DOM.quizOutcome.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ============================================================
   SECTION 12 — TRANSITION PAGE
   ============================================================ */

let transitionInitialised = false;

function initTransitionPage() {
  if (transitionInitialised) return;
  transitionInitialised = true;

  DOM.splashText.textContent = CONFIG.transitionText;

  setTimeout(function () {
    DOM.splashText.classList.add('visible');
  }, 300);

  setTimeout(function () {
    goToPage('pageFinal');
  }, 2800);
}

/* ============================================================
   SECTION 13 — FINAL PAGE
   ============================================================ */

let finalInitialised = false;

async function initFinalPage() {
  if (finalInitialised) return;
  finalInitialised = true;

  DOM.finalLines.innerHTML = '';

  // Create all lines
  const lineElements = [];
  CONFIG.finalMessage.forEach(function (text) {
    const p = document.createElement('p');
    p.className = 'final-line';
    p.textContent = text;
    DOM.finalLines.appendChild(p);
    lineElements.push(p);
  });

  // Stagger reveal
  for (let i = 0; i < lineElements.length; i++) {
    await wait(1200);
    lineElements[i].classList.add('visible');
  }

  // Fade in sign-off
  await wait(1200);
  const signOff = DOM.pageFinal.querySelector('.final-sign-off');
  if (signOff) {
    signOff.classList.add('visible');
  }

  // Extra petals for the grand finale
  startExtraPetals();
  burstConfetti(80);
}

/* ============================================================
   SECTION 14 — INITIALIZATION
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Cache DOM references
  cacheDom();

  // 2. Title wave animation
  initTitleAnimation();

  // 3. Fake button repulsion
  initFakeButton();

  // 4. Chest click handler
  initChest();

  // 5. Start rose petal system
  startPetals();

  // 6. Photo bank drop target setup (needs to run once)
  // We attach early; the elements will exist when the puzzle page is shown
  // because they are in the HTML. We guard in the handler with a null check.
  initPhotoBankDropEarly();
});

function initPhotoBankDropEarly() {
  // We set up drag-over / drop on the photo bank container.
  // These handlers are harmless if called before the puzzle board is visible.
  const photoBank = document.getElementById('photoBank');
  if (!photoBank) return;

  photoBank.addEventListener('dragover', function (e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  });

  photoBank.addEventListener('drop', function (e) {
    e.preventDefault();
    if (!currentDragCard) return;
    photoBank.appendChild(currentDragCard);
    currentDragCard.classList.remove('dragging');
    currentDragCard = null;
    currentDragSource = null;
  });
}
