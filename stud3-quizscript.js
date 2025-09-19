const quiz= [
  {
    question: "Question 1: What sport is often called the 'king of sports'?",
    choices: ["Football", "Basketball", "Tennis", "Cricket"],
    correctAnswer: 0
  },
  {
    question: "Question 2: Which country won the most FIFA World Cup titles?",
    choices: ["Italy", "Germany", "Brazil", "Argentina"],
    correctAnswer: 2
  },
  {
    question: "Question 3: Which country has won the most Olympic gold medals in basketball?",
    choices: ["United States", "Germany", "Japan", "India"],
    correctAnswer: 0
  },
  {
    question: "Question 4: Who holds the record for the fastest 100-meter sprint in athletics?",
    choices: ["Tyson Gay", "Asafa Powell", "Florence Griffith-Joyner", "Usain Bolt"],
    correctAnswer: 3
  },
  {
    question: "Question 5: Which country won the ICC Women's T20 World Cup in 2020?",
    choices: ["South Africa", "India", "Australia", "Pakistan"],
    correctAnswer: 2
  },
  {
    question: "Question 6:Which nation won the 2019 Rugby World Cup? ?",
    choices: [ "India", "Australia","South Africa", "Pakistan"],
    correctAnswer: 2
  },
  {
    question: "Question 7: Who become the first cricketer to win three top ICC honours in the same year? ?",
    choices: ["Rishabh Pant","Virat Kohli","Riddhiman Saha","Ms.Dhoni" ],
    correctAnswer: 1
  },
  {
    question: "Question 8:Who has won the FIFA Player of the Year 2019? ?",
    choices: ["Lionel Messi","Ronaldo","James Rodrigez","Bert Patenaude" ],
    correctAnswer: 0
  },
  {
    question: "Question 9:Which of the following terms is NOT related to the hockey game ?",
    choices: ["Back Swing"," Short corner","Hook","Short gripl" ],
    correctAnswer: 1
  },
  {
    question: "Question 10:FIFA was founded in ?",
    choices: ["Germany","France","America","Brazile" ],
    correctAnswer: 1
  },
];

let currentQuestion = 0;
let score = 0;
let startTime;
let totalTime = 0;

// load the current question and choices
function loadQuestion() {
  const questionElement = document.getElementById('question');
  const choicesElement = document.getElementById('choices');
  const scoreElement = document.getElementById('score');
  const timeTakenElement = document.getElementById('time-taken');

  questionElement.textContent = quiz[currentQuestion].question;

  // Clear previous choices
  choicesElement.innerHTML = '';

  //  new choice buttons
  quiz[currentQuestion].choices.forEach((choice, index) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.textContent = choice;
    button.setAttribute('onclick', `checkAnswer(${index})`);
    li.appendChild(button);
    choicesElement.appendChild(li);
    
  });

  scoreElement.textContent = `Score: ${score}`;
  timeTakenElement.textContent = '';
  startTime = new Date().getTime(); // Start the timer
}

// selected answer
function checkAnswer(choice) {
  const finalElement = document.getElementById('final');
  const timeTakenElement = document.getElementById('time-taken');

  const endTime = new Date().getTime(); // Stop the timer
  const timeTaken =((endTime - startTime) / 1000).toFixed(0); // Calculate time taken in seconds with two decimal places
  totalTime +=parseFloat(timeTaken); // Add time taken to the total

  if (choice === quiz[currentQuestion].correctAnswer) {
    finalElement.textContent = "Correct!";
    finalElement.style.color = 'green';
    score++;
  } else {
   finalElement.textContent = "Wrong!";
   finalElement.style.color = 'red';
  }

  timeTakenElement.textContent = `Time taken: ${timeTaken} seconds`;

  // Disable choice buttons after selection
  const choiceButtons = document.querySelectorAll('#choices button');
  choiceButtons.forEach(button => { button.disabled = true;
  });

  // Show the next question button
  const nextButton = document.getElementById('next-button');
  nextButton.style.display = 'block';
}

// Function to move to the next question
function nextQuestion() {
  currentQuestion++;


  if (currentQuestion < quiz.length) {
    loadQuestion();
  } else {
    // Quiz ended, display the final score and total time taken
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.innerHTML = `<h2>Quiz ended!</h2>
      <p><strong>Your final score is: ${score} out of ${quiz.length}</strong></p>
      <p><strong>Total time taken: ${totalTime} seconds</strong></p>`;
    
    // Display an appropriate massage
    if (score>7){
      quizContainer.innerHTML += '<p><span style="color : green;">Well played ! You did an excellent job!</span></p>';
    } else if (score>5 && score<=7){
      quizContainer.innerHTML += '<p><span style="color :yellow">Good score ! You did well !</span></p>';
    }else {
      quizContainer.innerHTML +=  '<p><span style="color : red">Nice try ! keep Practicing !</span></p>';
    }
      quizContainer.innerHTML += '<button onclick="restart()">Start again</button>'
  }
}

// start agian
function restart(){
  window.location.reload();
}

// Start the quiz
loadQuestion();

