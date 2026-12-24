import { questions } from './questions.js';

const app = document.querySelector<HTMLDivElement>('#app');

// 1. Application state
let currentQuestionIndex = 0;
let userAnswers: Record<number, string> = {};
let isSubmitted = false;
let errorMessage = '';

// 2. Helper functions
function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function areAllQuestionsAnswered(): boolean {
    return Object.keys(userAnswers).length === questions.length;
}

function calculateScore(): number {
    return questions.filter(
        (question) => userAnswers[question.id] === question.correctAnswer
    ).length;
}

// 3. User action handlers
function selectAnswer(questionId: number, selectedOption: string): void {
    userAnswers[questionId] = selectedOption;
    errorMessage = '';
    render();
}

function goToNextQuestion(): void {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        render();
    }
}

function goToPreviousQuestion(): void {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        render();
    }
}

function submitQuiz(): void {
    if (!areAllQuestionsAnswered()) {
        errorMessage = 'Please answer all questions before submitting.';
        render();
        return;
    }
    isSubmitted = true;
    render();
}

function restartQuiz(): void {
    currentQuestionIndex = 0;
    userAnswers = {};
    isSubmitted = false;
    errorMessage = '';
    render();
}

// 4. Rendering functions (Single Responsibility)
function renderResults(container: HTMLDivElement): void {
    const score = calculateScore();
    const incorrectCount = questions.length - score;

    container.innerHTML = `
        <h1>Results</h1>
        <p>Score: ${score} / ${questions.length}</p>
        <p>Correct: ${score} | Incorrect: ${incorrectCount}</p>
        <h2>Review</h2>
        ${questions.map((question) => `
            <p>
                <b>${escapeHtml(question.question)}</b><br>
                Your answer: ${escapeHtml(userAnswers[question.id] ?? '')}<br>
                Correct answer: ${escapeHtml(question.correctAnswer)}
            </p>
        `).join('')}
        <button id="restart-btn">Restart</button>
    `;

    container.querySelector('#restart-btn')?.addEventListener('click', restartQuiz);
}

function renderQuiz(container: HTMLDivElement): void {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;

    container.innerHTML = `
        <h1>Quiz</h1>
        <p>Question ${currentQuestionIndex + 1} of ${questions.length}</p>
        <h2>${escapeHtml(currentQuestion.question)}</h2>

        ${currentQuestion.options.map((option) => `
            <div>
                <label>
                    <input
                        type="radio"
                        name="option"
                        value="${escapeHtml(option)}"
                        ${userAnswers[currentQuestion.id] === option ? 'checked' : ''}
                    >
                    ${escapeHtml(option)}
                </label>
            </div>
        `).join('')}

        <p style="color: red;">${escapeHtml(errorMessage)}</p>

        <button id="prev-btn" ${currentQuestionIndex === 0 ? 'disabled' : ''}>Previous</button>
        <button id="next-btn" ${currentQuestionIndex === questions.length - 1 ? 'disabled' : ''}>Next</button>
        <button id="submit-btn">Submit Quiz</button>
    `;

    container.querySelectorAll<HTMLInputElement>('input[name="option"]').forEach((input) => {
        input.addEventListener('change', () => selectAnswer(currentQuestion.id, input.value));
    });
    container.querySelector('#prev-btn')?.addEventListener('click', goToPreviousQuestion);
    container.querySelector('#next-btn')?.addEventListener('click', goToNextQuestion);
    container.querySelector('#submit-btn')?.addEventListener('click', submitQuiz);
}

function render(): void {
    if (!app) return;

    if (isSubmitted) {
        renderResults(app);
    } else {
        renderQuiz(app);
    }
}

render();