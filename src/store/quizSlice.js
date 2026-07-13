import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk to demonstrate Redux Thunk usage (simulating a database save delay)
export const addQuestionAsync = createAsyncThunk(
  'quiz/addQuestionAsync',
  async (questionData, { rejectWithValue }) => {
    try {
      // Simulate database/API delay of 300ms
      await new Promise((resolve) => setTimeout(resolve, 300));
      return {
        ...questionData,
        id: `q-${Date.now()}`
      };
    } catch (error) {
      return rejectWithValue('Lỗi khi lưu câu hỏi');
    }
  }
);

const initialState = {
  questions: [
    {
      id: 'q-1',
      questionText: 'ReactJS là gì?',
      options: [
        'Một thư viện JavaScript để xây dựng giao diện người dùng',
        'Một framework cơ sở dữ liệu',
        'Một ngôn ngữ lập trình độc lập',
        'Một máy chủ web chuyên dụng'
      ],
      correctOptionIndex: 0
    },
    {
      id: 'q-2',
      questionText: 'Redux Toolkit được dùng chủ yếu để làm gì?',
      options: [
        'Cấu hình router cho ứng dụng React',
        'Kết nối ứng dụng trực tiếp với cơ sở dữ liệu SQL',
        'Quản lý state toàn cục của ứng dụng một cách tối ưu và gọn gàng',
        'Biên dịch code JavaScript thành code máy'
      ],
      correctOptionIndex: 2
    }
  ],
  userAnswers: {}, // Format: { [questionId]: optionIndex }
  isChecked: false
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    addQuestion: (state, action) => {
      state.questions.push({
        ...action.payload,
        id: `q-${Date.now()}`
      });
    },
    selectAnswer: (state, action) => {
      const { questionId, optionIndex } = action.payload;
      // Only allow changes if results haven't been checked yet
      if (!state.isChecked) {
        state.userAnswers[questionId] = optionIndex;
      }
    },
    checkAnswers: (state) => {
      state.isChecked = true;
    },
    resetQuiz: (state) => {
      state.userAnswers = {};
      state.isChecked = false;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(addQuestionAsync.fulfilled, (state, action) => {
      state.questions.push(action.payload);
    });
  }
});

export const { addQuestion, selectAnswer, checkAnswers, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;
