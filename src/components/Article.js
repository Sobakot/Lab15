import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './Article.css';

// Компоненты для каждой страницы
function NewsPage() {
  return (
    <div>
      <h1>Новости</h1>
      <p>Сегодня в ЮФУ прошла научная конференция по информационным технологиям.</p>
      <p>Студенты представили свои проекты в области искусственного интеллекта.</p>
    </div>
  );
}

function AboutPage() {
  return (
    <div>
      <h1>Южный федеральный университет</h1>
    </div>
  );
}

function ContactsPage() {
  return (
    <div>
      <h1>Контакты</h1>
      <p>Телефон: +7 (988) 950-75-86</p>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div>
      <h1>404</h1>
      <p>Страница не найдена</p>
    </div>
  );
}

function Article() {
  return (
    <article className="article">
      <Routes>
        <Route path="/news" element={<NewsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/" element={<NewsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </article>
  );
}

export default Article;