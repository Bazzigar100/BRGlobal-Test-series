import React, { useState, useEffect } from 'react';
import TestList from './TestList';
import PremiumBadge from './PremiumBadge';

const courses = [
  {
    id: 'premium1',
    name: 'CBSE 9th Mathematics Sample Paper (Premium)',
    description: 'Access the official CBSE 9th Mathematics 2023 Set 1 sample paper. Unlock for just ₹1 via UPI: 9454881411@fam',
    premium: true,
    link: 'https://www.selfstudys.com/advance-pdf-viewer/cbse-sample-paper/english/9th/mathematics/mathematics-2023-set-1/986013',
  },
  {
    id: 'c1',
    name: 'Data Structures & Algorithms',
    description: 'Practice DSA concepts with MCQs and coding questions.',
    tests: [
      { id: 't1', title: 'DSA Basics' },
      { id: 't2', title: 'Advanced DSA' }
    ]
  },
  {
    id: 'c2',
    name: 'Web Development',
    description: 'Covers HTML, CSS, JavaScript, and frameworks.',
    tests: [
      { id: 't3', title: 'HTML & CSS Basics' }
    ]
  },
  {
    id: 'c3',
    name: 'Machine Learning',
    description: 'Test your ML fundamentals and algorithms.',
    tests: [
      { id: 't4', title: 'ML Fundamentals' }
    ]
  }
];


function CourseList() {
  const [activeTest, setActiveTest] = useState(null);
  const [hasPremium, setHasPremium] = useState(false);
  const [checking, setChecking] = useState(false);
  const [showPay, setShowPay] = useState(false);
  const [txnId, setTxnId] = useState('');
  const [granting, setGranting] = useState(false);
  const [badge, setBadge] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setChecking(true);
      fetch('http://localhost:5000/api/premium/check', {
        headers: { Authorization: 'Bearer ' + token }
      })
        .then(res => res.json())
        .then(data => {
          setHasPremium(data.hasAccess);
          setChecking(false);
        })
        .catch(() => setChecking(false));
    }
  }, []);

  if (activeTest) {
    return <TestList testId={activeTest} />;
  }

  return (
    <div className="course-list">
      <h3>Available Professional Courses</h3>
      <button
        style={{ marginBottom: '1rem', background: '#007bff', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
        onClick={() => window.open('https://test-series-upload-api-placeholder/100000')}
      >
        Upload Test Series
      </button>
      {courses.map(course => (
        <div key={course.id} className="course-card" style={course.premium ? { border: '2px solid gold', background: '#fffbe6' } : {}}>
          <h4>{course.name} {course.premium && <span style={{color:'gold'}}>★ Premium</span>}</h4>
          <p>{course.description}</p>
          {course.premium ? (
            <div>
              {checking ? (
                <span>Checking access...</span>
              ) : hasPremium ? (
                <>
                  <a href={course.link} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', fontWeight: 'bold' }}>View Sample Paper</a>
                  <PremiumBadge />
                </>
              ) : (
                <div>
                  <button onClick={() => setShowPay(true)} style={{ background: '#ffc107', color: '#333', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
                    Unlock for ₹1 (UPI)
                  </button>
                  {showPay && (
                    <div style={{ marginTop: 8, fontSize: 14, background: '#fffbe6', padding: 8, borderRadius: 4 }}>
                      <b>Pay ₹1 via UPI:</b> <span style={{ color: '#25D366' }}>9454881411@fam</span><br/>
                      <div style={{ marginTop: 8 }}>
                        <input
                          type="text"
                          placeholder="Enter Transaction ID"
                          value={txnId}
                          onChange={e => setTxnId(e.target.value)}
                          style={{ padding: 4, borderRadius: 4, border: '1px solid #ccc', marginRight: 8 }}
                        />
                        <button
                          onClick={async () => {
                            setGranting(true);
                            const token = localStorage.getItem('token');
                            const res = await fetch('http://localhost:5000/api/premium/grant', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                Authorization: 'Bearer ' + token
                              },
                              body: JSON.stringify({ upiRef: txnId })
                            });
                            const data = await res.json();
                            setGranting(false);
                            if (data.success) {
                              setHasPremium(true);
                              setBadge(true);
                              alert('Premium access granted!');
                            } else {
                              alert(data.error || 'Invalid transaction ID');
                            }
                          }}
                          disabled={granting || !txnId}
                          style={{ background: '#28a745', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: '4px' }}
                        >
                          {granting ? 'Checking...' : 'Submit'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <ul>
              {course.tests.map(test => (
                <li key={test.id}>
                  {test.title} <button onClick={() => setActiveTest(test.id)}>Take Test</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default CourseList;
