import React, { useState, useEffect } from 'react';


const WORDS = [
  'apple', 'banana', 'orange', 'grape', 'lemon', 'peach', 'melon', 'kiwi', 'mango', 'berry',
  'cloud', 'river', 'mountain', 'forest', 'ocean', 'desert', 'island', 'valley', 'field', 'tree',
  'cat', 'dog', 'bird', 'fish', 'horse', 'tiger', 'lion', 'bear', 'wolf', 'fox'
];

function generateCaptcha() {
  const word = WORDS[Math.floor(Math.random() * WORDS.length)];
  return {
    question: `Type this word: "${word}"`,
    answer: word
  };
}

function Captcha({ onValidate }) {
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setCaptcha(generateCaptcha());
    setInput('');
    setError('');
  }, []);

  const handleCheck = (e) => {
    e.preventDefault();
    if (input.trim() === captcha.answer) {
      setError('');
      onValidate(true);
    } else {
      setError('Incorrect, try again!');
      setCaptcha(generateCaptcha());
      setInput('');
      onValidate(false);
    }
  };

  return (
    <div style={{ margin: '12px 0' }}>
      <form onSubmit={handleCheck} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontWeight: 'bold', fontSize: 16 }}>{captcha.question}</span>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{ width: 60, padding: 4, borderRadius: 4, border: '1px solid #ccc' }}
          required
        />
        <button type="submit" style={{ padding: '4px 12px', borderRadius: 4, background: '#007bff', color: '#fff', border: 'none' }}>Check</button>
      </form>
      {error && <div style={{ color: 'red', marginTop: 4 }}>{error}</div>}
    </div>
  );
}

export default Captcha;
