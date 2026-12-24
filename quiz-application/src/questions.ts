export interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: string;
}

export const questions: Question[] = [
    {
        id: 1,
        question: "Which language runs in the browser?",
        options: ["Java", "Python", "JavaScript", "C++"],
        correctAnswer: "JavaScript"
    },
    {
        id: 2,
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        correctAnswer: "const"
    },
    {
        id: 3,
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        id: 4,
        question: "Which symbol is used for single-line comments in TypeScript?",
        options: ["#", "//", "/*", "**"],
        correctAnswer: "//"
    },
    {
        id: 5,
        question: "Which type holds true or false values?",
        options: ["string", "number", "boolean", "array"],
        correctAnswer: "boolean"
    }
];