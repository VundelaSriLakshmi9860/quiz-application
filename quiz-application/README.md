Quiz Application

Overview

A lightweight multiple-choice quiz application built with TypeScript, HTML, and Vite. It displays one question at a time, preserves user selections during navigation, validates submissions, calculates the final score, and provides an answer review with a restart option.

Features

One Question at a Time: Displays each question clearly with four multiple-choice options.

Navigation & Saved Answers: Move forward and backward with Next and Previous buttons while keeping selected answers intact.

Progress Tracking: Shows the current question number (for example, Question 1 of 5).

Submission Validation: Prevents submission and displays a clear warning message if any question is left unanswered.

Results & Review: Shows the total score, correct count, incorrect count, and a question-by-question comparison of your answer versus the correct answer.

Restart Quiz: Resets all state and answers so the user can retake the quiz immediately.


Project Structure
quiz-application/
├── src/
│   ├── main.ts        # State management, quiz logic, event listeners, and rendering
│   ├── questions.ts   # Question interface and the 5 hardcoded quiz questions
│   └── style.css      # Basic stylesheet
├── index.html         # Entry HTML page containing the #app root container
├── package.json       # Project metadata, module type, and npm scripts
├── tsconfig.json      # TypeScript compiler configuration
├── vite.config.ts     # Vite configuration
└── README.md          # Project documentation

How to Run Locally

Open a terminal inside the quiz-application directory:

cd quiz-application

Install the project dependencies:

npm install


Start the Vite development server:

npm run dev


(If Windows PowerShell blocks npm, run npm.cmd run dev instead.)

Open the local URL shown in the terminal (usually http://localhost:5173/) in your browser.

TypeScript & Code Highlights

Question Interface: Defines the shape of each question (id, question, options, and correctAnswer).

Record<number, string> for Answers: Maps each question ID to a single selected option, making it easy to enforce one answer per question and preserve choices while navigating.

Small, Focused Functions: Logic in src/main.ts is split into selectAnswer, next, prev, calculateScore, submit, restart, and show.

Strict Type Safety: Avoids any and handles potential null/undefined values safely before updating the DOM or reading array items.

