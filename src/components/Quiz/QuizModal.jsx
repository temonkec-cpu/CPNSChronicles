import { useState } from 'react';
import { X, CheckCircle, XCircle, Trophy } from 'lucide-react';
import { getRandomQuestions, CATEGORIES } from '../../lib/data/questions';

const QuizModal = ({ job, playerLevel, onComplete, onClose }) => {
  const [questions] = useState(() => getRandomQuestions(5));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswerSelect = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    
    const isCorrect = index === questions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setAnswers(prev => [...prev, {
      question: questions[currentQuestion].question,
      selected: index,
      correct: questions[currentQuestion].correctAnswer,
      isCorrect
    }]);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const handleComplete = () => {
    const xpGained = score * 50 + (score === questions.length ? 100 : 0);
    onComplete(xpGained);
  };

  if (showResult) {
    const accuracy = Math.round((score / questions.length) * 100);
    const xpGained = score * 50 + (score === questions.length ? 100 : 0);
    
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-gray-900 to-purple-900 rounded-2xl max-w-2xl w-full p-8 border border-purple-500/50 shadow-2xl">
          <div className="text-center">
            <div className="mb-6">
              <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-4xl font-bold text-white mb-2">Quiz Selesai!</h2>
              <p className="text-purple-300">Excellent work, adventurer!</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white/5 border border-purple-500/30 rounded-lg p-4">
                <p className="text-sm text-gray-400 mb-1">Score</p>
                <p className="text-3xl font-bold text-white">{score}/{questions.length}</p>
              </div>
              <div className="bg-white/5 border border-blue-500/30 rounded-lg p-4">
                <p className="text-sm text-gray-400 mb-1">Accuracy</p>
                <p className="text-3xl font-bold text-blue-400">{accuracy}%</p>
              </div>
              <div className="bg-white/5 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-sm text-gray-400 mb-1">XP Gained</p>
                <p className="text-3xl font-bold text-yellow-400">+{xpGained}</p>
              </div>
            </div>

            <div className="space-y-3 mb-8 max-h-64 overflow-y-auto">
              {answers.map((answer, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border flex items-start gap-3 ${
                    answer.isCorrect
                      ? 'bg-green-500/10 border-green-500/50'
                      : 'bg-red-500/10 border-red-500/50'
                  }`}
                >
                  {answer.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="text-left flex-1">
                    <p className="text-sm text-white font-medium mb-1">Q{index + 1}: {answer.question}</p>
                    <p className="text-xs text-gray-400">
                      {answer.isCorrect ? 'Correct!' : `Correct answer: ${questions[index].options[answer.correct]}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold py-4 rounded-lg transition-all duration-300 shadow-lg"
            >
              Claim Reward & Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const category = CATEGORIES.find(c => c.id === question.category);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-900 to-purple-900 rounded-2xl max-w-3xl w-full p-8 border border-purple-500/50 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <span
              className="px-4 py-2 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: category?.color }}
            >
              {category?.name}
            </span>
            <span className="text-gray-400 text-sm">
              Question {currentQuestion + 1} / {questions.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
          >
            <X className="w-6 h-6 text-gray-400 hover:text-white" />
          </button>
        </div>

        <div className="mb-8">
          <div className="flex gap-1 mb-4">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                  index < currentQuestion
                    ? 'bg-green-500'
                    : index === currentQuestion
                    ? 'bg-yellow-400'
                    : 'bg-gray-700'
                }`}
              />
            ))}
          </div>

          <h3 className="text-2xl font-bold text-white mb-8">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
                className={`w-full p-4 rounded-lg text-left transition-all duration-300 border-2 ${
                  selectedAnswer === null
                    ? 'bg-white/5 border-purple-500/30 hover:border-purple-500 hover:bg-white/10'
                    : selectedAnswer === index
                    ? index === question.correctAnswer
                      ? 'bg-green-500/20 border-green-500 ring-2 ring-green-400'
                      : 'bg-red-500/20 border-red-500 ring-2 ring-red-400'
                    : index === question.correctAnswer
                    ? 'bg-green-500/20 border-green-500'
                    : 'bg-white/5 border-purple-500/10 opacity-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{option}</span>
                  {selectedAnswer !== null && index === question.correctAnswer && (
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  )}
                  {selectedAnswer === index && index !== question.correctAnswer && (
                    <XCircle className="w-6 h-6 text-red-400" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center text-sm text-gray-400">
          <span>Difficulty: {question.difficulty}</span>
          <span>Reward: +{question.xpReward} XP</span>
        </div>
      </div>
    </div>
  );
};

export default QuizModal;
