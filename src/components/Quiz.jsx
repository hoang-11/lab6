import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAnswer, checkAnswers, resetQuiz } from '../store/quizSlice';

export default function Quiz() {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.quiz.questions);
  const userAnswers = useSelector((state) => state.quiz.userAnswers);
  const isChecked = useSelector((state) => state.quiz.isChecked);

  const [activeTab, setActiveTab] = useState('quiz'); // 'quiz', 'review', 'submit'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleSelectOption = (questionId, optionIndex) => {
    if (!isChecked) {
      dispatch(selectAnswer({ questionId, optionIndex }));
    }
  };

  const handleCheckAnswers = () => {
    dispatch(checkAnswers());
    setActiveTab('review'); // Jump to review automatically upon submitting
  };

  const handleResetQuiz = () => {
    dispatch(resetQuiz());
    setCurrentQuestionIndex(0);
    setActiveTab('quiz');
  };

  if (questions.length === 0) {
    return (
      <div className="card info-card">
        <h3 className="card-title">Bài Trắc Nghiệm</h3>
        <p className="no-questions-text">
          Chưa có câu hỏi nào trong hệ thống. Hãy chọn mục "Tạo Câu Hỏi" ở thanh menu phía trên để thêm câu hỏi!
        </p>
      </div>
    );
  }

  const activeQuestion = questions[currentQuestionIndex];
  const activeAnswerIndex = userAnswers[activeQuestion?.id];
  const totalAnswered = questions.filter((q) => userAnswers[q.id] !== undefined).length;

  return (
    <div className="quiz-interface-wrapper">
      {/* Banner */}
      <div className="quiz-banner">
        <h2>
          {activeTab === 'quiz' ? 'JavaScript Quiz' : 'Quiz Review'}
        </h2>
      </div>

      <div className="quiz-view-content">
        {/* VIEW 1: Quiz Taking (Paginated) */}
        {activeTab === 'quiz' && activeQuestion && (
          <div className="quiz-taking-section">
            <div className="question-display-block">
              <h3 className="question-title-text">
                Q.{currentQuestionIndex + 1} {activeQuestion.questionText}
              </h3>

              <div className="options-grid-2x2">
                {activeQuestion.options.map((option, idx) => {
                  const isSelected = activeAnswerIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isChecked}
                      onClick={() => handleSelectOption(activeQuestion.id, idx)}
                      className={`option-grid-item ${isSelected ? 'selected' : ''}`}
                    >
                      <span className="radio-circle"></span>
                      <span className="option-label-text">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation Divider and buttons */}
            <div className="navigation-divider-wrapper">
              <div className="navigation-buttons-row">
                <button
                  type="button"
                  onClick={() => setCurrentQuestionIndex(0)}
                  disabled={currentQuestionIndex === 0}
                  className="nav-btn"
                >
                  First
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="nav-btn"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentQuestionIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  disabled={currentQuestionIndex === questions.length - 1}
                  className="nav-btn"
                >
                  Next
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentQuestionIndex(questions.length - 1)}
                  disabled={currentQuestionIndex === questions.length - 1}
                  className="nav-btn"
                >
                  Last
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: Quiz Review (List of Graded Questions) */}
        {activeTab === 'review' && (
          <div className="quiz-review-section">
            {!isChecked ? (
              <div className="review-not-submitted card">
                <p className="no-questions-text">
                  Bạn chưa nộp bài thi. Hãy làm bài và chuyển sang tab "Submit" để nộp bài và nhận điểm!
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('submit')}
                  className="btn-go-submit"
                >
                  Đến Trang Nộp Bài
                </button>
              </div>
            ) : (
              <div className="review-questions-list">
                {questions.map((q, idx) => {
                  const selectedIdx = userAnswers[q.id];
                  const isCorrect = selectedIdx === q.correctOptionIndex;
                  const cardClass = isCorrect ? 'review-card-correct' : 'review-card-incorrect';

                  return (
                    <div key={q.id} className={`review-card ${cardClass}`}>
                      <h4 className="review-question-title">
                        Q{idx + 1}. {q.questionText}
                      </h4>
                      <div className="review-options-list">
                        {q.options.map((option, optIdx) => {
                          const isOptionSelected = selectedIdx === optIdx;
                          return (
                            <div key={optIdx} className="review-option-item">
                              <input
                                type="radio"
                                readOnly
                                disabled
                                checked={isOptionSelected}
                                className="review-radio-input"
                              />
                              <span className="review-option-text">{option}</span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="review-answer-bar">
                        Right answer is: <strong>{q.options[q.correctOptionIndex]}</strong>
                      </div>
                    </div>
                  );
                })}

                <div className="review-footer-actions">
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="btn-restart-quiz"
                  >
                    Làm Lại Bài Thi
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: Submit (Dashboard Grid) */}
        {activeTab === 'submit' && (
          <div className="quiz-submit-section">
            <div className="submit-grid">
              {questions.map((q, idx) => {
                const isAnswered = userAnswers[q.id] !== undefined;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentQuestionIndex(idx);
                      setActiveTab('quiz');
                    }}
                    className={`submit-grid-item ${isAnswered ? 'answered' : 'unanswered'}`}
                  >
                    <span className="grid-item-no">Question No</span>
                    <span className="grid-item-num">{idx + 1}</span>
                    <span className="grid-item-status">
                      {isAnswered ? 'Answered' : 'Unanswered'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="submit-action-container">
              <p className="submit-summary-text">
                Đã làm: <strong>{totalAnswered}/{questions.length}</strong> câu hỏi.
              </p>
              {!isChecked ? (
                <button
                  type="button"
                  onClick={handleCheckAnswers}
                  className="btn-main-submit"
                >
                  Submit
                </button>
              ) : (
                <div className="submitted-actions-row">
                  <span className="submitted-msg-badge">Đã nộp bài</span>
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="btn-restart-quiz"
                    style={{ margin: 0 }}
                  >
                    Làm Lại Bài Thi
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Tabs Switcher */}
      <div className="bottom-tabs-row">
        <button
          type="button"
          onClick={() => setActiveTab('quiz')}
          className={`bottom-tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
        >
          Quiz
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('review')}
          className={`bottom-tab-btn ${activeTab === 'review' ? 'active' : ''}`}
        >
          Quiz Review
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('submit')}
          className={`bottom-tab-btn ${activeTab === 'submit' ? 'active' : ''}`}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
