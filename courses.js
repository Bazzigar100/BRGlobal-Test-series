// Example course and test data for professional test series
export const courses = [
  {
    id: 'c1',
    name: 'Data Structures & Algorithms',
    description: 'Practice DSA concepts with MCQs and coding questions.',
    tests: [
      {
        id: 't1',
        title: 'DSA Basics',
        questions: [
          { q: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], answer: 1 },
          { q: 'Which data structure uses FIFO?', options: ['Stack', 'Queue', 'Tree', 'Graph'], answer: 1 }
        ]
      },
      {
        id: 't2',
        title: 'Advanced DSA',
        questions: [
          { q: 'What is a Red-Black Tree?', options: ['Heap', 'Balanced BST', 'Graph', 'Queue'], answer: 1 }
        ]
      }
    ]
  },
  {
    id: 'c2',
    name: 'Web Development',
    description: 'Covers HTML, CSS, JavaScript, and frameworks.',
    tests: [
      {
        id: 't3',
        title: 'HTML & CSS Basics',
        questions: [
          { q: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style System', 'Colorful Style Sheets'], answer: 0 }
        ]
      }
    ]
  },
  {
    id: 'c3',
    name: 'Machine Learning',
    description: 'Test your ML fundamentals and algorithms.',
    tests: [
      {
        id: 't4',
        title: 'ML Fundamentals',
        questions: [
          { q: 'What is supervised learning?', options: ['Learning with labeled data', 'Learning without data', 'Learning with unlabeled data', 'None'], answer: 0 }
        ]
      }
    ]
  }
];
