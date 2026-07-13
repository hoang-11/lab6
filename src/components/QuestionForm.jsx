import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addQuestionAsync } from '../store/quizSlice';

export default function QuestionForm() {
  const dispatch = useDispatch();
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctOptionIndex, setCorrectOptionIndex] = useState(0);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!questionText.trim()) {
      setError('Vui lòng nhập nội dung câu hỏi.');
      return;
    }

    if (options.some(opt => !opt.trim())) {
      setError('Vui lòng điền đầy đủ cả 4 đáp án.');
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(addQuestionAsync({
        questionText: questionText.trim(),
        options: options.map(opt => opt.trim()),
        correctOptionIndex: Number(correctOptionIndex)
      })).unwrap();
      
      // Reset form on success
      setQuestionText('');
      setOptions(['', '', '', '']);
      setCorrectOptionIndex(0);
    } catch (err) {
      setError('Lỗi khi thêm câu hỏi. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card form-card">
      <h3 className="card-title">Tạo Câu Hỏi Mới</h3>
      <form onSubmit={handleSubmit} className="question-form">
        <div className="form-group">
          <label className="form-label" htmlFor="questionText">Nội dung câu hỏi:</label>
          <input
            id="questionText"
            type="text"
            placeholder="Nhập nội dung câu hỏi..."
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            Các lựa chọn (Tích chọn đáp án đúng):
          </label>
          {options.map((option, idx) => (
            <div key={idx} className="option-input-group">
              <input
                type="radio"
                name="correctAnswer"
                checked={correctOptionIndex === idx}
                onChange={() => setCorrectOptionIndex(idx)}
                className="radio-input"
                title="Đánh dấu đáp án đúng"
              />
              <input
                type="text"
                placeholder={`Đáp án ${idx + 1}`}
                value={option}
                onChange={(e) => handleOptionChange(idx, e.target.value)}
                className="form-control option-text-input"
              />
            </div>
          ))}
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={isSubmitting} className="btn-submit">
          {isSubmitting ? 'Đang lưu...' : 'Lưu Câu Hỏi'}
        </button>
      </form>
    </div>
  );
}
