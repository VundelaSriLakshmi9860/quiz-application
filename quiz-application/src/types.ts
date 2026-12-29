export interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: string;
}

// Maps a question's id (number) to the option text (string) the user chose.
// Example: { 1: "JavaScript", 2: "const" }
export type UserAnswers = Record<number, string>;

export interface QuizResult {
    totalQuestions: number;
    correctCount: number;
    incorrectCount: number;
    percentage: number;
}