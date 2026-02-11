
import React, { useState, useEffect, useCallback } from 'react';
import { Question } from '../types';

interface QuizEngineProps {
  questions: Question[];
  onFinish: (score: number, answers: Record<string, string>) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({ questions, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          calculateAndFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [answers]);

  const calculateAndFinish = () => {
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) score++;
    });
    onFinish(score, answers);
  };

  const currentQ = questions[currentIndex];
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (opt: string) => {
    setAnswers({ ...answers, [currentQ.id]: opt });
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto p-4 flex flex-col gap-6">
      <div className="sticky top-0 bg-white z-10 p-4 shadow-md rounded-xl flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Question</h2>
          <span className="text-2xl font-bold text-slate-800">{currentIndex + 1} / {questions.length}</span>
        </div>
        <div className={`px-6 py-2 rounded-full font-mono text-xl font-bold ${timeLeft < 300 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
          {formatTime(timeLeft)}
        </div>
        <button 
          onClick={calculateAndFinish}
          className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
        >
          Submit Test
        </button>
      </div>

      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div className="bg-blue-500 h-full transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
        <h3 className="text-2xl font-medium text-slate-800 mb-8 leading-relaxed">
          {currentQ.text}
        </h3>

        <div className="grid gap-4">
          {currentQ.options.map((opt, idx) => {
            const isSelected = answers[currentQ.id] === opt;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(opt)}
                className={`p-5 text-left rounded-xl border-2 transition-all ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-semibold' 
                    : 'border-slate-100 hover:border-slate-200 text-slate-600'
                }`}
              >
                <span className="inline-block w-8 font-bold text-slate-400">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(currentIndex - 1)}
          className="px-8 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 disabled:opacity-50"
        >
          Previous
        </button>
        <div className="flex gap-2 flex-wrap max-w-md justify-center">
            {questions.map((_, i) => (
                <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-8 h-8 rounded-full text-xs flex items-center justify-center transition-all ${
                        currentIndex === i 
                            ? 'bg-blue-600 text-white' 
                            : answers[questions[i].id] 
                                ? 'bg-emerald-100 text-emerald-700' 
                                : 'bg-slate-100 text-slate-400'
                    }`}
                >
                    {i + 1}
                </button>
            ))}
        </div>
        <button
          disabled={currentIndex === questions.length - 1}
          onClick={() => setCurrentIndex(currentIndex + 1)}
          className="px-8 py-3 rounded-xl bg-slate-800 text-white font-semibold hover:bg-slate-900 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};
