import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  domain: null,
  difficulty: 'easy',
  score: 0,
  streak: 0,
  history: [],
  topicStats: {},
};

const levels = ['easy', 'medium', 'hard'];

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setDomain: (state, action) => { state.domain = action.payload; },
    processAnswer: (state, action) => {
      const { correct, topic = 'General', responseMs = 0, timedOut = false } = action.payload;
      const answeredDifficulty = state.difficulty;
      const topicKey = topic || 'General';
      const stats = state.topicStats[topicKey] || { correct: 0, total: 0 };
      stats.total += 1;
      if (correct) stats.correct += 1;
      state.topicStats[topicKey] = stats;

      if (correct) {
        const points = answeredDifficulty === 'hard' ? 30 : answeredDifficulty === 'medium' ? 20 : 10;
        state.score += points;
        state.streak += 1;
      } else {
        state.streak = 0;
      }

      const accuracy = stats.correct / stats.total;
      const fastCorrect = correct && responseMs > 0 && responseMs < 10000;
      if (state.streak >= 3 || (fastCorrect && state.streak >= 2)) {
        state.difficulty = levels[Math.min(levels.indexOf(state.difficulty) + 1, levels.length - 1)];
        state.streak = 0;
      } else if (!correct && (timedOut || state.history.at(-1)?.correct === false)) {
        state.difficulty = levels[Math.max(levels.indexOf(state.difficulty) - 1, 0)];
      } else if (stats.total >= 4 && accuracy < 0.4) {
        state.difficulty = levels[Math.max(levels.indexOf(state.difficulty) - 1, 0)];
      }

      state.history.push({
        name: `Q${state.history.length + 1}`,
        score: state.score,
        difficulty: answeredDifficulty,
        nextDifficulty: state.difficulty,
        correct,
        topic: topicKey,
        responseMs,
        timedOut,
      });
    },
    resetQuiz: () => initialState,
  },
});

export const { setDomain, processAnswer, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;
