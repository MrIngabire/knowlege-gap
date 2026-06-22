import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAssessment } from '../../store/AssessmentContext';

export default function DiagnosticQuiz() {
  const navigate = useNavigate();
  const { updateDiagnostics } = useAssessment();
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Fetch questions from Django Backend on component mount
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/assessment/');
        setQuestions(response.data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
        setIsLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const handleOptionSelect = (questionId, option) => {
    // Format the answer key specifically as 'q1', 'q2' to match what Django expects
    setAnswers(prev => ({ ...prev, [`q${questionId}`]: option }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  // 2. Submit answers to Django for Algorithmic Evaluation & Saving
  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Pull the logged-in student's email, or fallback to a default for testing
      const studentEmail = localStorage.getItem('studentEmail') || 'student@uok.ac.rw';
      
      const response = await axios.post('http://127.0.0.1:8000/api/evaluate/', {
        email: studentEmail,
        answers: answers
      });

      // Update global state with the real data returned from your Python engine, including mastery
      updateDiagnostics(
        response.data.activeGaps, 
        response.data.recommendations, 
        response.data.overallMastery
      ); 
      
      setIsSubmitting(false);
      navigate('/student/dashboard'); 
      
    } catch (error) {
      console.error("Error submitting assessment:", error);
      setIsSubmitting(false);
      alert("There was an error communicating with the IRT engine. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl font-bold text-blue-600 animate-pulse">Loading Academic Assessment...</div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-500">
        No questions found. Please ensure your Django server is running and the database is seeded.
      </div>
    );
  }

  const activeQ = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;
  const progressPercentage = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        
        {/* Header & Progress Bar */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-4">Diagnostic Assessment</h1>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div 
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-in-out" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-right text-sm text-gray-500 mt-2 font-medium">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8 mb-6">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full mb-4 tracking-wide uppercase">
              {activeQ.topic}
            </span>
            <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
              {activeQ.text}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {activeQ.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(activeQ.id, option)}
                className={`w-full text-left px-5 py-4 rounded-lg border-2 transition duration-200 ease-in-out ${
                  answers[`q${activeQ.id}`] === option 
                    ? 'border-blue-600 bg-blue-50 text-blue-800' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50 text-gray-700'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0 || isSubmitting}
            className={`px-6 py-2.5 rounded-lg font-medium text-sm transition ${
              currentQuestion === 0 || isSubmitting
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 shadow-sm'
            }`}
          >
            &larr; Previous
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || Object.keys(answers).length !== questions.length}
              className={`px-8 py-2.5 rounded-lg font-bold text-sm text-white shadow-md transition flex items-center ${
                isSubmitting || Object.keys(answers).length !== questions.length
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing IRT Engine...
                </>
              ) : (
                'Submit Assessment'
              )}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm shadow-md transition"
            >
              Next &rarr;
            </button>
          )}
        </div>

      </div>
    </div>
  );
}