
import './style.css';
import { questions } from './questions.js';
import type { UserAnswers, QuizResult } from './types.js';

// Get the main HTML container
const appElement = document.querySelector<HTMLDivElement>('#app');

if (!appElement) {
    throw new Error('App container not found');
}

const app: HTMLDivElement = appElement;

// Application state
let currentQuestionIndex = 0;
let userAnswers: UserAnswers = {};
let isSubmitted = false;
let errorMessage = '';

// Calculate how many questions are answered
function getAnsweredCount(): number {
    return questions.filter(
        question => userAnswers[question.id] !== undefined
    ).length;
}

// Check whether all questions are answered
function areAllQuestionsAnswered(): boolean {
    return questions.every(
        question => userAnswers[question.id] !== undefined
    );
}

// Calculate quiz results
function calculateResult(): QuizResult {
    const correctCount = questions.filter(
        question => userAnswers[question.id] === question.correctAnswer
    ).length;

    const totalQuestions = questions.length;

    return {
        totalQuestions,
        correctCount,
        incorrectCount: totalQuestions - correctCount,
        percentage: Math.round((correctCount / totalQuestions) * 100)
    };
}

// Escape HTML to safely display text
function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Select an answer
function selectAnswer(questionId: number, answer: string): void {
    userAnswers[questionId] = answer;
    errorMessage = '';
    render();
}

// Navigate to the next question
function goToNextQuestion(): void {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        render();
    }
}

// Navigate to the previous question
function goToPreviousQuestion(): void {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        render();
    }
}

// Submit the quiz
function submitQuiz(): void {
    if (!areAllQuestionsAnswered()) {
        errorMessage = 'Please answer all questions before submitting.';
        render();
        return;
    }

    isSubmitted = true;
    errorMessage = '';
    render();
}

// Restart the quiz
function restartQuiz(): void {
    currentQuestionIndex = 0;
    userAnswers = {};
    isSubmitted = false;
    errorMessage = '';
    render();
}

// Display the quiz questions
function renderQuiz(): void {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
    return;
}
    const answeredCount = getAnsweredCount();
    const progress = (answeredCount / questions.length) * 100;

    app.innerHTML = `
        <div class="quiz-card">

            <div class="quiz-header">
                <h1>Quiz Application</h1>
                <p>Test your knowledge!</p>
            </div>

            <div class="progress-section">
                <div class="progress-info">
                    <span>Progress</span>
                    <span>${answeredCount} / ${questions.length} answered</span>
                </div>

                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>

            <div class="question-info">
                <span>Question ${currentQuestionIndex + 1} of ${questions.length}</span>
            </div>

            <h2>${escapeHtml(currentQuestion.question)}</h2>

            <div class="options">
                ${currentQuestion.options.map(option => `
                    <label class="option">
                        <input
                            type="radio"
                            name="answer"
                            value="${escapeHtml(option)}"
                            ${userAnswers[currentQuestion.id] === option ? 'checked' : ''}
                        >
                        <span>${escapeHtml(option)}</span>
                    </label>
                `).join('')}
            </div>

            <p class="error-message">${escapeHtml(errorMessage)}</p>

            <div class="navigation">
                <button id="prev-btn"
                    ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                    Previous
                </button>

                <button id="next-btn"
                    ${currentQuestionIndex === questions.length - 1 ? 'disabled' : ''}>
                    Next
                </button>
            </div>

            <button id="submit-btn" class="submit-btn">
                Submit Quiz
            </button>

        </div>
    `;

    // Attach event listeners to answer options
    app.querySelectorAll<HTMLInputElement>('input[name="answer"]')
        .forEach(input => {
            input.addEventListener('change', () => {
                selectAnswer(currentQuestion.id, input.value);
            });
        });

    // Attach navigation event listeners
    app.querySelector('#prev-btn')
        ?.addEventListener('click', goToPreviousQuestion);

    app.querySelector('#next-btn')
        ?.addEventListener('click', goToNextQuestion);

    app.querySelector('#submit-btn')
        ?.addEventListener('click', submitQuiz);
}

// Display the final results
function renderResults(): void {
    const result = calculateResult();

    app.innerHTML = `
        <div class="quiz-card result-card">

            <h1>Quiz Completed!</h1>

            <div class="score-circle">
                <span>${result.percentage}%</span>
            </div>

            <h2>Your Results</h2>

            <p class="result-summary">
                You scored ${result.correctCount} out of
                ${result.totalQuestions}
            </p>

            <div class="result-details">
                <p>Correct Answers: <strong>${result.correctCount}</strong></p>
                <p>Incorrect Answers: <strong>${result.incorrectCount}</strong></p>
            </div>

            <h3>Answer Review</h3>

            <div class="review-list">
                ${questions.map(question => {
                    // const userAnswer = userAnswers[question.id];
                const userAnswer = userAnswers[question.id] ?? 'Not answered';
                    const isCorrect = userAnswer === question.correctAnswer;

                    return `
                        <div class="review-item">
                            <p><strong>${escapeHtml(question.question)}</strong></p>
                            <p>Your answer: ${escapeHtml(userAnswer)}</p>
                            <p>Correct answer: ${escapeHtml(question.correctAnswer)}</p>
                            <span class="${isCorrect ? 'correct' : 'incorrect'}">
                                ${isCorrect ? 'Correct' : 'Incorrect'}
                            </span>
                        </div>
                    `;
                }).join('')}
            </div>

            <button id="restart-btn" class="submit-btn">
                Restart Quiz
            </button>

        </div>
    `;

    app.querySelector('#restart-btn')
        ?.addEventListener('click', restartQuiz);
}

// Main rendering function
function render(): void {
    if (isSubmitted) {
        renderResults();
    } else {
        renderQuiz();
    }
}

// Start the application
render();
