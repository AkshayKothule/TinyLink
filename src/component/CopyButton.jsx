// src/components/CopyButton.jsx
import React from 'react';
import Button from './Button';

const CopyButton = ({ text }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <Button onClick={handleCopy} styleType="secondary">
      Copy
    </Button>
  );
};

export default CopyButton;
