import React, { useState, useEffect } from 'react';

const testData = {
  t1: {
    title: 'DSA Basics',
    questions: [
      { q: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], answer: 1 },
      { q: 'Which data structure uses FIFO?', options: ['Stack', 'Queue', 'Tree', 'Graph'], answer: 1 }
    ]
  },
  t2: {
    title: 'Advanced DSA',
    questions: [
      { q: 'What is a Red-Black Tree?', options: ['Heap', 'Balanced BST', 'Graph', 'Queue'], answer: 1 }
    ]
  },
  t3: {
    title: 'HTML & CSS Basics',
    questions: [
      { q: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style System', 'Colorful Style Sheets'], answer: 0 }
    ]
  },
  t4: {
    title: 'ML Fundamentals',
    questions: [
      { q: 'What is supervised learning?', options: ['Learning with labeled data', 'Learning without data', 'Learning with unlabeled data', 'None'], answer: 0 }
    ]
  }
};

function TestList({ testId }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showReview, setShowReview] = useState(false);
  const [timer, setTimer] = useState(60); // 60 seconds per test
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const test = testData[testId];

  useEffect(() => {
    if (timer > 0 && !submitted && step < (test?.questions.length || 0)) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
    if (timer === 0 && !submitted) {
      handleSubmit();
    }
    // eslint-disable-next-line
  }, [timer, submitted, step]);

  if (!test) return <div>No test found.</div>;

  const handleOption = (idx) => {
    setAnswers([...answers, idx]);
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    const finalScore = answers.filter((a, i) => a === test.questions[i].answer).length;
    setScore(finalScore);
    setSubmitted(true);
    // Backend integration: save result
    try {
      await fetch('http://localhost:5000/api/test-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'demo-user', // Replace with real user ID from auth
          testId,
          answers,
          score: finalScore
        })
      });
    } catch (err) {
      // Handle error (optional)
    }
  };

  if (submitted || step >= test.questions.length) {
    return (
      <div>
        <h4>{test.title} - Result</h4>
        <p>Your Score: {score} / {test.questions.length}</p>
        <button onClick={() => { setStep(0); setAnswers([]); setShowReview(false); setTimer(60); setSubmitted(false); }}>Retake</button>
        <button onClick={() => setShowReview(!showReview)}>{showReview ? 'Hide' : 'Review Answers'}</button>
        {showReview && (
          <div>
            <h5>Review</h5>
            <ol>
              {test.questions.map((q, i) => (
                <li key={i}>
                  <div><b>Q:</b> {q.q}</div>
                  <div><b>Your Answer:</b> {typeof answers[i] === 'number' ? q.options[answers[i]] : 'No answer'}</div>
                  <div><b>Correct Answer:</b> {q.options[q.answer]}</div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    );
  }

  const q = test.questions[step];
  return (
    <div>
      <h4>{test.title}</h4>
      <div>Time Left: {timer}s</div>
      <p>Q{step + 1}: {q.q}</p>
      {q.options.map((opt, idx) => (
        <button key={idx} onClick={() => handleOption(idx)}>{opt}</button>
      ))}
      <br />
      <button onClick={handleSubmit} disabled={answers.length === 0 || submitted}>Submit Test</button>
    </div>
  );
}

export default TestList;
