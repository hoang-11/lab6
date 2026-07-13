import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import QuestionForm from './components/QuestionForm';
import Quiz from './components/Quiz';

export default function App() {
  const [activePage, setActivePage] = useState('quiz'); // 'home', 'about', 'news', 'quiz', 'contact', 'create'

  const handleNavClick = (page) => {
    setActivePage(page);
  };

  return (
    <Provider store={store}>
      <div className="app-container">
        {/* Navigation Bar */}
        <nav className="nav-menu">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`nav-item ${activePage === 'home' ? 'active' : ''}`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('about')}
            className={`nav-item ${activePage === 'about' ? 'active' : ''}`}
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('news')}
            className={`nav-item ${activePage === 'news' ? 'active' : ''}`}
          >
            News
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('quiz')}
            className={`nav-item ${activePage === 'quiz' ? 'active' : ''}`}
          >
            Quiz
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`nav-item ${activePage === 'contact' ? 'active' : ''}`}
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('create')}
            className={`nav-item nav-create ${activePage === 'create' ? 'active' : ''}`}
          >
            Tạo Câu Hỏi
          </button>
        </nav>

        {/* Main Content Area */}
        <main className="app-main">
          {activePage === 'quiz' && <Quiz />}

          {activePage === 'create' && (
            <div className="center-form-layout">
              <QuestionForm />
            </div>
          )}

          {activePage === 'home' && (
            <div className="card text-card">
              <h3 className="section-title">Chào mừng đến với JavaScript Quiz App</h3>
              <p>Ứng dụng giúp bạn kiểm tra và củng cố kiến thức lập trình JavaScript toàn diện.</p>
              <p>Hãy click chọn thẻ <strong>Quiz</strong> trên thanh menu để bắt đầu làm bài thi trắc nghiệm ngay, hoặc chọn <strong>Tạo Câu Hỏi</strong> để thêm các câu hỏi tự soạn của riêng bạn!</p>
            </div>
          )}

          {activePage === 'about' && (
            <div className="card text-card">
              <h3 className="section-title">Giới Thiệu</h3>
              <p>Ứng dụng này được phát triển sử dụng thư viện ReactJS kết hợp với Redux Toolkit và Redux Thunk để quản lý trạng thái tập trung (state management).</p>
            </div>
          )}

          {activePage === 'news' && (
            <div className="card text-card">
              <h3 className="section-title">Tin Tức</h3>
              <p>Phiên bản mới nhất đã cập nhật thành công giao diện mới tối giản, gọn gàng, chia câu hỏi theo trang (paginated) và bổ sung bảng thống kê trạng thái nộp bài.</p>
            </div>
          )}

          {activePage === 'contact' && (
            <div className="card text-card">
              <h3 className="section-title">Liên Hệ</h3>
              <p>Mọi thắc mắc và góp ý vui lòng gửi về hòm thư hỗ trợ: support@quizapp.example.com</p>
            </div>
          )}
        </main>
      </div>
    </Provider>
  );
}
