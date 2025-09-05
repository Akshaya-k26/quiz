const questions = [
    {
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      answer: "Paris",
    },
    {
      question: "Which is the largest planet in our solar system?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: "Jupiter",
    },
    {
      question: "Who wrote 'Romeo and Juliet'?",
      options: ["Mark Twain", "Shakespeare", "Hemingway", "Tolstoy"],
      answer: "Shakespeare",
    },
  ];
  
  let currentQ = 0;
  let score = 0;
  
  const quizContainer = document.getElementById('quiz-container');
  
  function showQuestion() {
    quizContainer.innerHTML = '';
  
    if (currentQ >= questions.length) {
      quizContainer.innerHTML = `
        <h2>You scored ${score} out of ${questions.length}</h2>
        <button id="restart-btn">Restart Quiz</button>
      `;
      document.getElementById('restart-btn').addEventListener('click', () => {
        currentQ = 0;
        score = 0;
        showQuestion();
      });
      return;
    }
  
    const q = questions[currentQ];
  
    const questionEl = document.createElement('h2');
    questionEl.textContent = `Question ${currentQ + 1} of ${questions.length}`;
    quizContainer.appendChild(questionEl);
  
    const questionText = document.createElement('p');
    questionText.textContent = q.question;
    quizContainer.appendChild(questionText);
  
    q.options.forEach(option => {
      const btn = document.createElement('button');
      btn.textContent = option;
      btn.addEventListener('click', () => {
        if (option === q.answer) score++;
        currentQ++;
        showQuestion();
      });
      quizContainer.appendChild(btn);
    });
  }
  
  showQuestion();
  