import React from 'react';
import './Footer.css';

function Footer() {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('ru-RU');

  return (
    <footer className="footer">
      <p>Дата создания: {formattedDate}</p>
      <p>Автор: Лутай Дмитрий Игоревич</p>
    </footer>
  );
}

export default Footer;