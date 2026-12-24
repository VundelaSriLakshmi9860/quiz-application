import { questions } from './questions.js';

const app = document.querySelector<HTMLDivElement>('#app');

// 1. Simple variables (state)
let index = 0;
let answers: Record<number, string> = {};
let submitted = false;
let message = '';

// 2. Functions for each action
function selectAnswer(id: number, choice: string): void {
    answers[id] = choice;
    message = '';
    show();
}

function next(): void {
    if (index < questions.length - 1) {
        index++;
        show();
    }
}

function prev(): void {
    if (index > 0) {
        index--;
        show();
    }
}

function calculateScore(): number {
    let score = 0;
    for (const q of questions) {
        if (answers[q.id] === q.correctAnswer) {
            score++;
        }
    }
    return score;
}

function submit(): void {
    if (Object.keys(answers).length < questions.length) {
        message = 'Please answer all questions before submitting.';
        show();
        return;
    }
    submitted = true;
    show();
}

function restart(): void {
    index = 0;
    answers = {};
    submitted = false;
    message = '';
    show();
}

// 3. Show the screen
function show(): void {
    if (!app) return;

    // Results screen
    if (submitted) {
        const score = calculateScore();
        const wrong = questions.length - score;

        app.innerHTML = `
            <h1>Results</h1>
            <p>Score: ${score} / ${questions.length}</p>
            <p>Correct: ${score} | Incorrect: ${wrong}</p>
            <h2>Review</h2>
            ${questions.map(q => `
                <p>
                    <b>${q.question}</b><br>
                    Your answer: ${answers[q.id]}<br>
                    Correct answer: ${q.correctAnswer}
                </p>
            `).join('')}
            <button id="restart-btn">Restart</button>
        `;

        app.querySelector('#restart-btn')?.addEventListener('click', restart);
        return;
    }

    // Quiz screen
    const q = questions[index];
    if (!q) return;

    app.innerHTML = `
        <h1>Quiz</h1>
        <p>Question ${index + 1} of ${questions.length}</p>
        <h2>${q.question}</h2>

        ${q.options.map(opt => `
            <div>
                <label>
                    <input type="radio" name="opt" value="${opt}" ${answers[q.id] === opt ? 'checked' : ''}>
                    ${opt}
                </label>
            </div>
        `).join('')}

        <p style="color: red;">${message}</p>

        <button id="prev-btn" ${index === 0 ? 'disabled' : ''}>Previous</button>
        <button id="next-btn" ${index === questions.length - 1 ? 'disabled' : ''}>Next</button>
        <button id="submit-btn">Submit Quiz</button>
    `;

    app.querySelectorAll<HTMLInputElement>('input[name="opt"]').forEach(input => {
        input.addEventListener('change', () => selectAnswer(q.id, input.value));
    });
    app.querySelector('#prev-btn')?.addEventListener('click', prev);
    app.querySelector('#next-btn')?.addEventListener('click', next);
    app.querySelector('#submit-btn')?.addEventListener('click', submit);
}

show();