import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronRight, ChevronLeft, CheckCircle, X, Lightbulb } from 'lucide-react';

export interface TutorialStep {
  id: string;
  title: string;
  content: string;
  image?: string;
  code?: string;
  tip?: string;
  interactive?: {
    type: 'quiz' | 'input' | 'click';
    question?: string;
    options?: string[];
    correctAnswer?: number | string;
    placeholder?: string;
    explanation?: string;
  };
}

interface InteractiveTutorialProps {
  steps: TutorialStep[];
  room: string;
  onComplete: () => void;
  onSkip?: () => void;
}

export default function InteractiveTutorial({ steps, room, onComplete, onSkip }: InteractiveTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showTutorial, setShowTutorial] = useState(true);
  const [userAnswer, setUserAnswer] = useState<string | number>('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  // Safety check - if no steps provided, don't show tutorial
  if (!steps || steps.length === 0) {
    return null;
  }

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const canProceed = !step?.interactive || completedSteps.has(currentStep);

  // Safety check - if no valid step, don't render
  if (!step) {
    return null;
  }

  const handleNext = () => {
    if (isLastStep) {
      handleComplete();
    } else {
      setCurrentStep(prev => prev + 1);
      setUserAnswer('');
      setIsCorrect(null);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setUserAnswer('');
      setIsCorrect(null);
    }
  };

  const handleInteractiveSubmit = () => {
    if (!step.interactive) return;

    const correct = userAnswer === step.interactive.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setTimeout(() => {
        handleNext();
      }, 1500);
    }
  };

  const handleComplete = () => {
    setShowTutorial(false);
    localStorage.setItem(`tutorial_${room}_completed`, 'true');
    onComplete();
  };

  const handleSkip = () => {
    setShowTutorial(false);
    onSkip?.();
  };

  if (!showTutorial) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-gray-900 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden border-2 border-purple-500 shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gray-800 px-6 py-4 border-b border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-purple-500" />
                <div>
                  <h2 className="text-xl font-bold text-white">Interactive Tutorial</h2>
                  <p className="text-sm text-gray-400">
                    Step {currentStep + 1} of {steps.length}
                  </p>
                </div>
              </div>
              <button
                onClick={handleSkip}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 w-full bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                className="bg-purple-500 h-2 rounded-full transition-all"
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h3 className="text-2xl font-bold text-orange-500 mb-4">{step.title}</h3>
              
              <div className="text-gray-300 mb-4 leading-relaxed whitespace-pre-wrap">
                {step.content}
              </div>

              {/* Image */}
              {step.image && (
                <div className="mb-4 rounded-lg overflow-hidden border border-gray-700">
                  <img src={step.image} alt={step.title} className="w-full" />
                </div>
              )}

              {/* Code Block */}
              {step.code && (
                <div className="mb-4 bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <pre className="text-sm text-green-400 font-mono overflow-x-auto">
                    <code>{step.code}</code>
                  </pre>
                </div>
              )}

              {/* Tip */}
              {step.tip && (
                <div className="mb-4 bg-blue-900 bg-opacity-20 border border-blue-500 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-blue-400 mb-1">💡 Pro Tip</h4>
                      <p className="text-sm text-gray-300">{step.tip}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Interactive Element */}
              {step.interactive && (
                <div className="mt-6 bg-gray-800 rounded-lg p-4 border-2 border-purple-500">
                  <h4 className="font-semibold text-white mb-3">
                    {step.interactive.question || 'Try it yourself!'}
                  </h4>

                  {step.interactive.type === 'quiz' && step.interactive.options && (
                    <div className="space-y-2">
                      {step.interactive.options.map((option, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            if (!step.interactive) return;
                            const correct = index === step.interactive.correctAnswer;
                            setUserAnswer(index);
                            setIsCorrect(correct);
                            
                            if (correct) {
                              setCompletedSteps(prev => new Set([...prev, currentStep]));
                              setTimeout(() => {
                                handleNext();
                              }, 1500);
                            }
                          }}
                          disabled={isCorrect !== null}
                          className={`
                            w-full text-left p-3 rounded-lg border-2 transition-all
                            ${userAnswer === index
                              ? isCorrect === true
                                ? 'border-green-500 bg-green-900 bg-opacity-20'
                                : isCorrect === false
                                ? 'border-red-500 bg-red-900 bg-opacity-20'
                                : 'border-purple-500 bg-purple-900 bg-opacity-20'
                              : 'border-gray-700 hover:border-gray-600'
                            }
                          `}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{String.fromCharCode(65 + index)}.</span>
                            <span>{option}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {step.interactive.type === 'input' && (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder={step.interactive.placeholder || 'Enter your answer...'}
                        className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                        onKeyPress={(e) => e.key === 'Enter' && handleInteractiveSubmit()}
                      />
                      <button
                        onClick={handleInteractiveSubmit}
                        disabled={!userAnswer || isCorrect !== null}
                        className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 hover:bg-purple-700 transition-all"
                      >
                        Check Answer
                      </button>
                    </div>
                  )}

                  {/* Feedback */}
                  {isCorrect !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-4 p-4 rounded-lg ${
                        isCorrect
                          ? 'bg-green-900 bg-opacity-20 border border-green-500'
                          : 'bg-red-900 bg-opacity-20 border border-red-500'
                      }`}
                    >
                      <div className="flex items-start gap-2 mb-2">
                        {isCorrect ? (
                          <>
                            <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-green-400 font-semibold block">
                                Correct! Great job! 🎉
                              </span>
                              {step.interactive?.explanation && (
                                <p className="text-green-300 text-sm mt-2">
                                  {step.interactive.explanation}
                                </p>
                              )}
                            </div>
                          </>
                        ) : (
                          <>
                            <X className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <span className="text-red-400 font-semibold block mb-2">
                                Not quite. Try again!
                              </span>
                              {step.interactive?.correctAnswer !== undefined && (
                                <div className="bg-gray-800 rounded-lg p-3 mt-2">
                                  <p className="text-gray-300 text-sm mb-1">
                                    <span className="text-yellow-400 font-semibold">💡 Correct Answer:</span>
                                  </p>
                                  <p className="text-white font-medium">
                                    {step.interactive.type === 'quiz' && step.interactive.options
                                      ? `${String.fromCharCode(65 + (step.interactive.correctAnswer as number))}. ${step.interactive.options[step.interactive.correctAnswer as number]}`
                                      : step.interactive.correctAnswer}
                                  </p>
                                  {step.interactive.explanation && (
                                    <p className="text-gray-400 text-sm mt-2 border-t border-gray-700 pt-2">
                                      <span className="text-blue-400 font-semibold">Why?</span> {step.interactive.explanation}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </div>

          {/* Footer */}
          <div className="bg-gray-800 px-6 py-4 border-t border-gray-700">
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>

              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentStep
                        ? 'bg-purple-500 w-6'
                        : completedSteps.has(index)
                        ? 'bg-green-500'
                        : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={!canProceed}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition-all"
              >
                {isLastStep ? 'Complete' : 'Next'}
                {!isLastStep && <ChevronRight className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Hook for managing tutorial state
export function useTutorial(roomName: string) {
  const [showTutorial, setShowTutorial] = useState(false);

  const checkTutorial = () => {
    const completed = localStorage.getItem(`tutorial_${roomName}_completed`);
    if (!completed) {
      setShowTutorial(true);
    }
  };

  const resetTutorial = () => {
    localStorage.removeItem(`tutorial_${roomName}_completed`);
    setShowTutorial(true);
  };

  return { showTutorial, checkTutorial, resetTutorial, setShowTutorial };
}
