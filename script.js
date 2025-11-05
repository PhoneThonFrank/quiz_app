// Question - put here to edit quickly
let currentQuestion = 1;
// Please think of question ideas, they are all dynamic so you can put any type of option "True/false" or multiple options.
// cybersecurity-questions.js

let questions = [
    {
        questionId: 1,
        question: 'Which is the safest way to create strong, unique passwords for every account?',
        options: ['Use memorable phrases reused across sites', 'Rely on browser autofill only', 'Use a reputable password manager with unique passwords per site', 'Write them in a notes app'],
        correct: 'Use a reputable password manager with unique passwords per site',
        point: 500,
    },
    {
        questionId: 2,
        question: 'Using multi-factor authentication (MFA) significantly reduces the risk of account takeover.',
        options: ['True', 'False'],
        correct: 'True',
        point: 500,
    },
    {
        questionId: 3,
        question: 'Which setting most limits apps tracking you across other apps and websites on mobile?',
        options: ['Enable precise location for all apps', 'Allow ad tracking/IDFA', 'Limit ad tracking/disable personalized ads', 'Grant camera access to all apps'],
        correct: 'Limit ad tracking/disable personalized ads',
        point: 500,
    },
    {
        questionId: 4,
        question: 'You should click links and download attachments from unknown email senders if the message looks urgent.',
        options: ['True', 'False'],
        correct: 'False',
        point: 500,
    },
    {
        questionId: 5,
        question: 'What’s the safest way to share a document with sensitive info?',
        options: ['Public link with “Anyone with the link can edit”', 'Share via unencrypted email to multiple recipients', 'Share with specific people and require sign-in; set view-only when possible', 'Post on a private social media group'],
        correct: 'Share with specific people and require sign-in; set view-only when possible',
        point: 500,
    },
];


// Declaring DOM elements
const introModal = new bootstrap.Modal(document.getElementById('introModal'));
const introModalContent = document.getElementById('introModalContent');
const countdownOverlay = document.getElementById('countdown-overlay'); // NEW
const countdownElement = document.getElementById('countdown-text'); // NEW

const questionIdElement = document.getElementById("question-counter");
const questionElement = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const currentPointsContainer = document.getElementById('points');
const correctModal = new bootstrap.Modal(document.getElementById('correctModal'));
const incorrectModal = new bootstrap.Modal(document.getElementById('incorrectModal'));
const loadingModal = new bootstrap.Modal(document.getElementById('loadingModal'));
const resultModal = new bootstrap.Modal(document.getElementById('resultModal'));
const resultCon = document.getElementById('resultsCon');
const alertModal = new bootstrap.Modal(document.getElementById('alertModal'));
const nextButton = document.getElementById('next-btn');
const addPointsElement = document.getElementById('addPoints');
const incorrectReducePoint = document.getElementById('removePoints');
const timerDisplay = document.getElementById('timer');

const doublePointsBtn = document.getElementById('doublePointsBtn');
const addTimeBtn = document.getElementById('addTimeBtn');
const highStakesBtn = document.getElementById('highStakesBtn');
const powerUpAlertBox = document.getElementById('powerUpAlertBox');

// Sound Effects
const startSoundElement = document.getElementById('startSound');
const correctSoundElement = document.getElementById('correctSound');
const incorrectSoundElement = document.getElementById('incorrectSound');
const finishSoundElement = document.getElementById('finishSound');
const addTimeSoundElement = document.getElementById('addTimeSound');
const powerUpSoundElement = document.getElementById('powerupSound');
const timerSoundElement = document.getElementById('timerSound');
const warningSoundElement = document.getElementById('warningSound');
const alarmSoundElement = document.getElementById('alarmSound');
const bgmSoundElement = document.getElementById('bgmSound');
const countdownSoundElement = document.getElementById('countdownSound');

// States
nextButton.disabled = true;
let doublePointStatus = false;
let doublePointUse = false;
let addTimeUse = false;
let highStakesStatus = false;
let highStakesUse = false;
let powerActiveCurrent = false; // To check whether a power up is currently used or not

// Variables
let totalPoints = 0;
let correctQuestion = 0;
let addPoints = 0;
let timeLeft = 60; // Total time in seconds (1 minutes and 30 seconds)
// Above is PSTO's part
// [[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]


// Starting the app - show the intro modal
introModal.show();
introModalContent.children[3].addEventListener('click', function () {
    introModal.hide();
    // startQuiz();
    showCountdown();
});

// NEW Function to show countdown
function showCountdown() {
    countdownOverlay.style.display = 'flex'; // Show the overlay
    const animateZoom = () => {
        countdownElement.classList.remove("zoom");
        void countdownElement.offsetWidth; // Force reflow
        countdownElement.classList.add("zoom");
    };
    // --- Helper function to play the NEW sound ---
    const playCountdownTick = () => {
        if (countdownSoundElement) {
            countdownSoundElement.currentTime = 0;
            countdownSoundElement.play();
        }
    };
    // ------------------------------------------------
    countdownElement.textContent = "3";
    animateZoom();
    playCountdownTick(); // Plays for "3"

    setTimeout(() => {
        countdownElement.textContent = "2";
        animateZoom();
        playCountdownTick(); // Plays for "2"
    }, 1000);

    setTimeout(() => {
        countdownElement.textContent = "1";
        animateZoom();
        playCountdownTick(); // Plays for "1"
    }, 2000);

    setTimeout(() => {
        countdownElement.textContent = "Go!";
        animateZoom();
        playCountdownTick(); // <-- ADDED THIS LINE to play for "Go!"


    }, 3000);

    setTimeout(() => {
        countdownOverlay.style.display = 'none';
        startQuiz();
    }, 4000);

    setTimeout(() => {
        startSoundElement.currentTime = 0;
        startSoundElement.play();
    }, 3500);
}
// Above is LKM's part
// [[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]

// Function to start the quiz
function startQuiz() {
    startSoundElement.currentTime = 0;
    startSoundElement.play();
    startTimer();
    totalPoints = 0;
    correctQuestion = 0;
    addPoints = 0;
    timeLeft = 60;
    currentQuestion = 1;

    doublePointStatus = false;
    addTimeUse = false;
    highStakesStatus = false;

    doublePointUse = false;
    highStakesUse = false;
    powerActiveCurrent = false;

    bgmSoundElement.currentTime = 0;
    bgmSoundElement.volume = 0.3;
    bgmSoundElement.play();

    nextButton.innerHTML = "Next";

    loadQuestionData();
    updatePowerUpStatus();
    currentPointsContainer.innerHTML = '<i class="bi bi-coin me-2"></i>' + totalPoints;
}

// Power ups
doublePointsBtn.addEventListener('click', function () {
    if (powerActiveCurrent === false) {
        powerUpSoundElement.currentTime = 0;
        powerUpSoundElement.play();
        doublePointStatus = true;
        doublePointUse = true;
        doublePointsBtn.disabled = true;
        powerActiveCurrent = true;
        powerUpAlertBox.innerHTML = 'Double Points enabled ⚡️';
        powerUpAlertBox.classList.toggle('d-none');
    }
    else {
        warningSoundElement.currentTime = 0;
        warningSoundElement.play();
        showAlertModal('Power up already in use!');
    }
});

addTimeBtn.addEventListener('click', function () {
    if (powerActiveCurrent === false) {
        addTimeUse = true;
        addTimeSoundElement.currentTime = 0;
        addTimeSoundElement.play();
        timeLeft += 60;
        addTimeBtn.disabled = true;
        powerActiveCurrent = true;
        timerSoundElement.pause();
    }
    else {
        warningSoundElement.currentTime = 0;
        warningSoundElement.play();
        showAlertModal('Power up already in use!');
    }
});

highStakesBtn.addEventListener('click', function () {
    if (powerActiveCurrent === false) {
        powerUpSoundElement.currentTime = 0;
        powerUpSoundElement.play();
        highStakesStatus = true;
        highStakesUse = true;
        highStakesBtn.disabled = true;
        powerActiveCurrent = true;
        powerUpAlertBox.innerHTML = 'High Stakes enabled ⚡️';
        powerUpAlertBox.classList.toggle('d-none');
    }
    else {
        warningSoundElement.currentTime = 0;
        warningSoundElement.play();
        showAlertModal('Power up already in use!');
    }
});
// Above is YYP's part
// [[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]

loadQuestionData();
// Function for loading the question data
function loadQuestionData() {
    questionIdElement.innerHTML = `Question ${currentQuestion} of ${questions.length}`;
    questionElement.innerHTML = questions[currentQuestion - 1].question;
    currentPointsContainer.innerHTML = '<i class="bi bi-coin me-2"></i>' + totalPoints;

    // questionElement.innerHTML = '';
    // let i = 0;
    // let text = questions[currentQuestion - 1].question;
    // const timer = setInterval(() => {
    //     i = innerHtmlTypingEffect(questionElement, questions[currentQuestion - 1].question, i);
    //     if (i >= text.length) {
    //         clearInterval(timer);
    //     }
    // }, 80);


    showOptions();
}
// Function for loading options
function showOptions() {
    let i = 0;
    let currentOptions = questions[currentQuestion - 1].options;
    optionsContainer.innerHTML = '';

    currentOptions.forEach(function (value, index) {
        let optionElement = `<button class="option-btn" onclick="validateAnswer('${value}', ${index})">${value}</button>`;
        optionsContainer.innerHTML += optionElement;
    });
}
// Function for checking the answer
function validateAnswer(option, index) {
    if (option == questions[currentQuestion - 1].correct) {
        correctSoundElement.currentTime = 0;
        correctSoundElement.play();
        if (highStakesStatus === true || doublePointStatus === true) {
            totalPoints += (questions[currentQuestion - 1].point) * 2;
            addPoints = (questions[currentQuestion - 1].point) * 2;
        }
        else {
            totalPoints += questions[currentQuestion - 1].point;
            addPoints = questions[currentQuestion - 1].point;
        }

        correctQuestion++;
        nextButton.disabled = false;
        addPointsElement.innerHTML = `<i class="bi bi-coin me-2"></i>+${addPoints}`;
        optionsContainer.children[index].classList.add('correct');
        updatePointDisplay();

        for (let i = 0; i < questions[currentQuestion - 1].options.length; i++) {
            optionsContainer.children[i].disabled = true;
        }

        // alert('correct');
        correctModal.show();
        setTimeout(() => {
            correctModal.hide();
        }, 2000);
    }
    else {
        incorrectSoundElement.currentTime = 0;
        incorrectSoundElement.play();
        if (highStakesStatus === true) {
            totalPoints -= (questions[currentQuestion - 1].point) * 2;
            incorrectReducePoint.innerHTML = `<i class="bi bi-coin me-2"></i>-${(questions[currentQuestion - 1].point) * 2}`;
            if (totalPoints < 0) {
                totalPoints = 0;
                incorrectReducePoint.innerHTML = 'Your points have been reset!';
            }
        }

        nextButton.disabled = false;
        updatePointDisplay();
        optionsContainer.children[index].classList.add('incorrect');
        optionsContainer.children[index].style.animationName = 'incorrect';

        for (let i = 0; i < questions[currentQuestion - 1].options.length; i++) {
            optionsContainer.children[i].disabled = true;
        }
        // alert('correct');
        incorrectModal.show();
        setTimeout(() => {
            incorrectModal.hide();
            incorrectReducePoint.innerHTML = '';
        }, 2000);
    }
}
// Controlling the next button
nextButton.addEventListener('click', function () {
    powerUpAlertBox.classList.add('d-none');
    powerActiveCurrent = false;
    updatePowerUpStatus();
    if (currentQuestion + 1 == questions.length) {
        nextButton.innerText = 'Get Result';
    }

    if (currentQuestion < questions.length) {
        nextButton.disabled = true;
        currentQuestion++;
        loadQuestionData();
    }
    else {
        if (correctQuestion != 0) {
            displayResultModal('Well Done!');
        }
        else {
            displayResultModal('You Tried :(');
        }
    }
});
// Above is PTH's part
// [[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]

// Function for updating the points shown to user
function updatePointDisplay() {
    currentPointsContainer.innerHTML = '<i class="bi bi-coin me-2"></i>' + totalPoints;
}

// Updating data in the result container that will be shown to user
function updateResultCon(message) {
    resultCon.children[0].innerHTML = message;
    resultCon.children[1].innerHTML = `You answered ${correctQuestion} out of ${questions.length} correctly.`;
    resultCon.children[2].innerHTML = totalPoints <= 1 ? `${totalPoints} Point` : `${totalPoints} Points`;
}
// Controlling the "Play again" button in the result container
resultCon.children[3].addEventListener('click', function () {
    resultModal.hide();
    startQuiz();
});

// InnerHTML typing animation (Removed in the final version because it caused some error, I'll try to add it back after fixing)
function innerHtmlTypingEffect(element, fullText, index) {
    if (!fullText || fullText.length === 0) {
        element.innerHTML = '';
        return 0;
    }

    if (index >= fullText.length) {
        element.innerHTML = fullText;
        return fullText.length;
    }
    const nextChar = fullText[index];
    element.innerHTML += nextChar;

    return index + 1;
}

// Function for showing the result modal
function displayResultModal(message) {
    clearInterval(quizTimer);
    bgmSoundElement.pause();
    bgmSoundElement.currentTime = 0;
    loadingModal.show();
    setTimeout(() => {
        loadingModal.hide();
        updateResultCon(message);
        finishSoundElement.currentTime = 0;
        finishSoundElement.play();

        if (correctQuestion == questions.length) {
            document.getElementById('congratulationSound').currentTime = 0;
            document.getElementById('congratulationSound').play();
        }
        else if (correctQuestion == 0) {
            document.getElementById('tryagainSound').currentTime = 0;
            document.getElementById('tryagainSound').play();
        }

        resultModal.show();
    }, 2500);
}

// Above is AKMM's part
// [[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]

// All the timer things here
function startTimer() {
    updateTimerDisplay(); // Initial display
    quizTimer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft > 15) {
            timerDisplay.style.color = "var(--accent-color)";
            timerDisplay.style.backgroundColor = "rgba(13, 110, 253, 0.1)";
        }
        if (timeLeft > 10 && timeLeft <= 15) {
            timerSoundElement.currentTime = 0;
            timerSoundElement.play();
            timerDisplay.style.color = "orange";
            timerDisplay.style.backgroundColor = "rgba(253, 165, 13, 0.1)";
        }
        if (timeLeft > 0 && timeLeft <= 10) {
            timerDisplay.style.color = "red";
            timerDisplay.style.backgroundColor = "rgba(253, 13, 13, 0.1)";
        }
        if (timeLeft <= 0) {
            alarmSoundElement.currentTime = 0;
            alarmSoundElement.play();
            clearInterval(quizTimer);
            displayResultModal(`Time's Up!`);
        }
    }, 1000);
}
// Updates the timer element in MM:SS format.
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
// Update the power up usage
function updatePowerUpStatus() {
    powerUpAlertBox.classList.add('d-none');

    if (doublePointUse === true) {
        doublePointsBtn.disabled = true;
    }
    else {
        doublePointsBtn.disabled = false;
    }
    if (addTimeUse === true) {
        addTimeBtn.disabled = true;
    }
    else {
        addTimeBtn.disabled = false;
    }
    if (highStakesUse === true) {
        highStakesBtn.disabled = true;
    }
    else {
        highStakesBtn.disabled = false;
    }

    doublePointStatus = false;
    highStakesStatus = false;
}
// For showing some alerts. You can edit the message
function showAlertModal(message) {
    document.getElementById('alertMessage').innerHTML = message;
    alertModal.show();
    setTimeout(() => {
        alertModal.hide();
    }, 1000);
}
// Above is LKM's part
// [[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]