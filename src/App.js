import React, { useState } from 'react';
import './App.css';
import data from './questions.json';
import cybersecurityImage from './descargar.png';


function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState(Array(data.questions.length).fill(null));
  const [showScore, setShowScore] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerOptionClick = (option) => {
    if (userAnswers[currentQuestion] === null) {
      const newUserAnswers = [...userAnswers];
      newUserAnswers[currentQuestion] = option;
      setUserAnswers(newUserAnswers);
      setShowExplanation(true);

      if (option === data.questions[currentQuestion].correctAnswer) {
        setScore(score + 1);
      }
    }
  };

  const handleNextQuestion = () => {
    setShowExplanation(false);
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < data.questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setShowExplanation(false);
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculatePercentage = () => {
    return ((score / data.questions.length) * 100).toFixed(0);
  };

  const getFeedback = (percentage) => {
    if (percentage >= 70) {
      return "¡Excelente! Has alcanzado una puntuación óptima. Sigue así.";
    } else if (percentage >= 50) {
      return "Buen trabajo. Tienes una base sólida, pero hay áreas que puedes mejorar.";
    } else {
      return "Necesitas reforzar tus conocimientos en ciberseguridad. ¡No te rindas!";
    }
  };
  

  return (
    <div className="app-container">
     {/* logo */}
    <img
        src={cybersecurityImage}
        alt="Una imagen relacionada con ciberseguridad"
        className="app-image"
      />
      <h1>Cuestionario de Ciberseguridad</h1>
      {showScore ? (
        <div className="final-score">
          Has completado el cuestionario.
          <br />
          Tu puntuación final es de {score} de {data.questions.length}.
          <br />
          Tu porcentaje es: <span className="score-percent">{calculatePercentage()}%</span>
          <br />
          <div className="score-feedback">{getFeedback(calculatePercentage())}</div>
        </div>
      ) : (
        <div className="question-container">
          <div className="question-text">
            {data.questions[currentQuestion].id}. {data.questions[currentQuestion].question}
          </div>
          <ul className="options-list">
            {data.questions[currentQuestion].options.map((option, index) => (
              <li key={index} className="option-item">
                <button
                  onClick={() => handleAnswerOptionClick(option)}
                  disabled={userAnswers[currentQuestion] !== null}
                  className={`option-button ${
                    userAnswers[currentQuestion] === option
                      ? option === data.questions[currentQuestion].correctAnswer
                        ? 'correct'
                        : 'incorrect'
                      : ''
                  } ${
                    showExplanation && option === data.questions[currentQuestion].correctAnswer
                      ? 'correct'
                      : ''
                  }`}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
          {showExplanation && (
            <div className="explanation-box">
              <h3>Explicación:</h3>
              <p>{data.questions[currentQuestion].explanation}</p>
            </div>
          )}
          <div className="navigation-buttons">
            <button
              onClick={handlePreviousQuestion}
              className="nav-button"
              disabled={currentQuestion === 0}
            >
              Retroceder
            </button>
            <button
              onClick={handleNextQuestion}
              className="nav-button"
              disabled={userAnswers[currentQuestion] === null}
            >
              {currentQuestion === data.questions.length - 1 ? 'Finalizar' : 'Siguiente'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;