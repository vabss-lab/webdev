const PROMPT_TEXT = 'Welcome to Type Master! Practice typing fast and accurately.';

const promptDisplay = document.querySelector('#prompt-display');
const inputField = document.querySelector('#input-field');
const restartBtn = document.querySelector('#restart-btn');

let allLetters = [];

function initPrompt() {
    promptDisplay.innerHTML = '';

    for (const char of PROMPT_TEXT) {
        const span = document.createElement('span');
        span.className = 'letter';
        span.textContent = char;
        promptDisplay.appendChild(span);
    }

    allLetters = promptDisplay.querySelectorAll('.letter');
    if (allLetters.length > 0) {
        allLetters[0].classList.add('current');
    }

    inputField.value = '';
    inputField.maxLength = PROMPT_TEXT.length;
    inputField.focus();
}

function updateLetters(inputValue) {
    // Re-sync every span from the current input so backspace and paste stay consistent.
    allLetters.forEach((letter, index) => {
        letter.classList.remove('correct', 'incorrect', 'current');

        if (index < inputValue.length) {
            const isMatch = inputValue[index] === letter.textContent;
            letter.classList.add(isMatch ? 'correct' : 'incorrect');
        } else if (index === inputValue.length) {
            letter.classList.add('current');
        }
    });
}

inputField.addEventListener('input', () => {
    updateLetters(inputField.value);
});

restartBtn.addEventListener('click', initPrompt);

initPrompt();
