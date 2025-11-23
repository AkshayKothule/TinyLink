// src/components/Button.jsx
import React from 'react';

const Button = ({ children, onClick, disabled, type = 'button', styleType = 'primary' }) => {
  const btnClass = `btn btn-${styleType} ${disabled ? 'disabled' : ''}`;
  return (
    <button type={type} className={btnClass} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
