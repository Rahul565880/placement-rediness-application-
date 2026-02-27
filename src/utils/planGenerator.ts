import { type ExtractedSkills, type ChecklistItem, type Plan7DayItem, getAllSkills } from '../types/analysis';

// Helper to check if skill exists in any category
function hasSkill(extracted: ExtractedSkills, keyword: string): boolean {
  const allSkills = getAllSkills(extracted);
  return allSkills.some(s => s.toLowerCase().includes(keyword.toLowerCase()));
}

export function generateChecklist(extractedSkills: ExtractedSkills): ChecklistItem[] {
  const hasNoSkills = getAllSkills(extractedSkills).length === 0;
  
  // If using default skills, adjust checklist accordingly
  if (hasNoSkills) {
    return [
      {
        roundTitle: 'Round 1: Communication & Basics',
        items: [
          'Practice introducing yourself confidently',
          'Prepare answers for "Tell me about yourself"',
          'Work on verbal communication clarity',
          'Practice active listening skills',
        ],
      },
      {
        roundTitle: 'Round 2: Problem Solving',
        items: [
          'Practice logical reasoning puzzles',
          'Work on basic coding problems',
          'Learn to approach problems systematically',
          'Practice explaining your thought process',
        ],
      },
      {
        roundTitle: 'Round 3: Projects Discussion',
        items: [
          'Prepare 2-3 projects for discussion',
          'Document your role and contributions',
          'Practice explaining technical decisions',
          'Prepare for "What did you learn?" questions',
        ],
      },
      {
        roundTitle: 'Round 4: HR / Culture Fit',
        items: [
          'Research company culture and values',
          'Prepare questions to ask the interviewer',
          'Practice behavioral questions (STAR method)',
          'Prepare your career goals narrative',
        ],
      },
    ];
  }

  return [
    {
      roundTitle: 'Round 1: Aptitude / Basics',
      items: [
        'Practice quantitative aptitude (percentages, ratios, time-speed-distance)',
        'Solve logical reasoning puzzles',
        'Review verbal ability (grammar, comprehension)',
        'Complete 2 full-length mock aptitude tests',
        'Brush up on basic mathematics',
        'Practice pattern recognition questions',
        'Review company-specific aptitude patterns',
      ],
    },
    {
      roundTitle: 'Round 2: DSA + Core CS',
      items: [
        'Revise arrays, strings, and linked lists',
        'Practice tree and graph traversals',
        'Solve 5 medium-level coding problems',
        hasSkill(extractedSkills, 'OOP') ? 'Deep dive into OOP concepts (inheritance, polymorphism)' : 'Learn basic OOP principles',
        hasSkill(extractedSkills, 'DBMS') ? 'Practice SQL queries (joins, subqueries, indexing)' : 'Learn basic database concepts',
        hasSkill(extractedSkills, 'OS') ? 'Revise OS concepts (processes, threads, memory)' : 'Understand OS fundamentals',
        'Time yourself: solve problems within 30 minutes',
        'Practice explaining your approach out loud',
      ],
    },
    {
      roundTitle: 'Round 3: Tech Interview',
      items: [
        hasSkill(extractedSkills, 'React') ? 'Prepare React hooks, state management, lifecycle' : 'Prepare frontend basics',
        hasSkill(extractedSkills, 'Node') ? 'Revise Node.js event loop, async programming' : 'Learn backend fundamentals',
        hasSkill(extractedSkills, 'SQL') ? 'Database optimization and query tuning' : 'Basic database design',
        'Prepare 2-3 project deep dives (architecture, challenges)',
        hasSkill(extractedSkills, 'System Design') ? 'Practice HLD/LLD for scalable systems' : 'Understand basic system design',
        'Review REST API best practices',
        'Prepare for behavioral questions (STAR method)',
        hasSkill(extractedSkills, 'AWS') ? 'Cloud architecture and deployment scenarios' : 'Basic deployment concepts',
      ],
    },
    {
      roundTitle: 'Round 4: Managerial / HR',
      items: [
        'Prepare "Tell me about yourself" pitch',
        'Research company culture and values',
        'Prepare 5 questions to ask the interviewer',
        'Practice salary negotiation scripts',
        'Review your resume thoroughly',
        'Prepare answers for "Why this company?"',
        'Practice situational/behavioral responses',
        'Plan your career goals narrative',
      ],
    },
  ];
}

export function generate7DayPlan(extractedSkills: ExtractedSkills): Plan7DayItem[] {
  const allSkills = getAllSkills(extractedSkills);
  const hasNoSkills = allSkills.length === 0;
  
  // If using default skills, generate simpler plan
  if (hasNoSkills) {
    return [
      {
        day: 1,
        focus: 'Communication Skills',
        tasks: [
          'Practice self-introduction (2 minutes)',
          'Record yourself and review',
          'Work on clarity and confidence',
        ],
      },
      {
        day: 2,
        focus: 'Problem Solving Basics',
        tasks: [
          'Practice 2 simple logic puzzles',
          'Learn systematic problem-solving approach',
          'Work on explaining your thinking',
        ],
      },
      {
        day: 3,
        focus: 'Project Preparation',
        tasks: [
          'List all your projects',
          'Write your role in each project',
          'Prepare "What I learned" points',
        ],
      },
      {
        day: 4,
        focus: 'Basic Coding',
        tasks: [
          'Practice 3 simple coding problems',
          'Focus on clean, readable code',
          'Learn to trace code execution',
        ],
      },
      {
        day: 5,
        focus: 'Resume & Portfolio',
        tasks: [
          'Update resume with latest info',
          'Prepare portfolio/GitHub links',
          'Align resume with job description',
        ],
      },
      {
        day: 6,
        focus: 'Mock Practice',
        tasks: [
          'Do a mock interview with a friend',
          'Practice common questions',
          'Get feedback on your answers',
        ],
      },
      {
        day: 7,
        focus: 'Final Preparation',
        tasks: [
          'Review all prepared materials',
          'Research the company thoroughly',
          'Prepare questions to ask',
          'Rest and stay calm',
        ],
      },
    ];
  }

  return [
    {
      day: 1,
      focus: 'Basics + Core CS',
      tasks: [
        'Review data structures: arrays, linked lists, stacks, queues',
        'Practice 3 easy coding problems',
        hasSkill(extractedSkills, 'OOP') ? 'Deep dive into OOP principles with examples' : 'Learn OOP basics',
        'Revise time/space complexity analysis',
      ],
    },
    {
      day: 2,
      focus: 'Core CS Continued',
      tasks: [
        hasSkill(extractedSkills, 'DBMS') ? 'Master SQL joins and normalization' : 'Learn database fundamentals',
        hasSkill(extractedSkills, 'OS') ? 'Study process scheduling and memory management' : 'OS basics overview',
        hasSkill(extractedSkills, 'Networks') ? 'Review OSI model and TCP/IP' : 'Networking basics',
        'Solve 2 SQL/database problems',
      ],
    },
    {
      day: 3,
      focus: 'DSA + Coding Practice',
      tasks: [
        'Focus on trees and binary search trees',
        'Practice graph traversals (BFS, DFS)',
        'Solve 5 medium-level problems',
        'Review sorting and searching algorithms',
      ],
    },
    {
      day: 4,
      focus: 'Advanced DSA',
      tasks: [
        'Dynamic programming patterns',
        'Greedy algorithms and backtracking',
        'Solve 4 hard problems with optimization',
        'Practice under time constraints',
      ],
    },
    {
      day: 5,
      focus: 'Project + Resume Alignment',
      tasks: [
        'Document 2 major projects with architecture diagrams',
        hasSkill(extractedSkills, 'React') ? 'Prepare React-specific questions and answers' : 'Frontend project review',
        hasSkill(extractedSkills, 'Node') ? 'Revise backend architecture decisions' : 'Backend concepts review',
        'Align resume with JD keywords',
        'Prepare project elevator pitch (2 minutes)',
      ],
    },
    {
      day: 6,
      focus: 'Mock Interview Questions',
      tasks: [
        'Conduct 2 mock coding interviews',
        'Practice system design discussion',
        hasSkill(extractedSkills, 'System Design') ? 'Design a scalable system on whiteboard' : 'Learn scaling basics',
        'Behavioral interview practice (STAR method)',
        'Record yourself answering common questions',
      ],
    },
    {
      day: 7,
      focus: 'Revision + Weak Areas',
      tasks: [
        'Review all mistakes from past week',
        'Focus on weak areas identified',
        'Quick revision of all data structures',
        'Company research and recent news',
        'Rest and mental preparation',
        'Light coding practice (2 easy problems)',
      ],
    },
  ];
}

export function generateQuestions(extractedSkills: ExtractedSkills): string[] {
  const allSkills = getAllSkills(extractedSkills);
  const hasNoSkills = allSkills.length === 0;
  
  // Default questions when no skills detected
  if (hasNoSkills) {
    return [
      'Tell me about yourself.',
      'Why do you want to work for our company?',
      'What are your strengths and weaknesses?',
      'Describe a challenging situation you faced and how you handled it.',
      'Where do you see yourself in 5 years?',
      'What motivates you?',
      'How do you handle stress and pressure?',
      'Tell me about a time you worked in a team.',
      'What do you know about our company?',
      'Do you have any questions for us?',
    ];
  }
  
  const hasSkill = (keyword: string) => allSkills.some(s => s.toLowerCase().includes(keyword.toLowerCase()));

  const questions: string[] = [
    'Tell me about yourself and your background.',
    'Why do you want to join our company?',
    'What are your strengths and weaknesses?',
  ];

  if (hasSkill('SQL')) {
    questions.push(
      'Explain indexing in databases and when it helps vs. hurts performance.',
      'Write a query to find the second highest salary in a table.',
      'What are the differences between INNER JOIN and LEFT JOIN?'
    );
  }

  if (hasSkill('React')) {
    questions.push(
      'Explain the difference between useState and useEffect hooks.',
      'How do you manage state in a large React application?',
      'What is the virtual DOM and how does React use it?'
    );
  }

  if (hasSkill('Node')) {
    questions.push(
      'Explain the Node.js event loop and how it handles async operations.',
      'What is middleware in Express.js and how do you use it?',
      'How do you handle errors in Node.js applications?'
    );
  }

  if (hasSkill('DSA')) {
    questions.push(
      'How would you optimize search in a sorted array?',
      'Explain the time complexity of binary search.',
      'When would you use a hash table vs. a tree?'
    );
  }

  if (hasSkill('AWS')) {
    questions.push(
      'Explain the difference between EC2 and Lambda.',
      'How do you ensure high availability in AWS?',
      'What is an Auto Scaling Group and when would you use it?'
    );
  }

  if (hasSkill('Docker')) {
    questions.push(
      'What is the difference between a Docker image and container?',
      'How do you optimize Docker images for production?'
    );
  }

  if (hasSkill('Java')) {
    questions.push(
      'Explain the difference between ArrayList and LinkedList.',
      'What is the Java Collections Framework?',
      'Explain multithreading in Java and how to handle synchronization.'
    );
  }

  if (hasSkill('Python')) {
    questions.push(
      'What are list comprehensions and when should you use them?',
      'Explain the Global Interpreter Lock (GIL) in Python.',
      'What is the difference between a list and a tuple?'
    );
  }

  if (hasSkill('System Design')) {
    questions.push(
      'Design a URL shortening service like bit.ly.',
      'How would you design a scalable notification system?',
      'Explain load balancing strategies and when to use each.'
    );
  }

  if (hasSkill('OOP')) {
    questions.push(
      'Explain the four pillars of OOP with examples.',
      'What is the difference between abstraction and encapsulation?',
      'When would you use inheritance vs. composition?'
    );
  }

  // Add general technical questions
  questions.push(
    'Explain REST API principles and best practices.',
    'What is the difference between HTTP and HTTPS?',
    'How do you handle authentication in web applications?',
    'Explain the MVC architecture pattern.',
    'What are your career goals for the next 3 years?'
  );

  return questions.slice(0, 15); // Return top 15 questions
}
