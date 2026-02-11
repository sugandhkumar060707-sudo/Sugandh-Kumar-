
import React, { useState, useEffect } from 'react';
import { generateRelaxationGame } from '../services/gemini';

export const MindGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [riddles, setRiddles] = useState<any[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGame = async () => {
      const data = await generateRelaxationGame();
      setRiddles(data);
      setLoading(false);
    };
    loadGame();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
        <p className="text-slate-600">Generating brain teasers for your break...</p>
      </div>
    );
  }

  const current = riddles[currentIdx];

  return (
    <div className="max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-2xl border-4 border-indigo-100 text-center">
      <h2 className="text-3xl font-bold text-indigo-900 mb-8">Brain Break 🧠</h2>
      
      {current ? (
        <div className="space-y-8">
          <p className="text-xl text-slate-700 leading-relaxed italic">
            "{current.riddle}"
          </p>

          <div className="min-h-[60px]">
            {showAnswer ? (
              <div className="bg-emerald-50 p-6 rounded-2xl animate-bounce">
                <p className="text-2xl font-bold text-emerald-600">{current.answer}</p>
              </div>
            ) : (
              <button
                onClick={() => setShowAnswer(true)}
                className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 shadow-lg"
              >
                Reveal Answer
              </button>
            )}
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setShowAnswer(false);
                setCurrentIdx((prev) => (prev + 1) % riddles.length);
              }}
              className="text-indigo-600 font-semibold hover:underline"
            >
              Next Riddle
            </button>
          </div>
        </div>
      ) : (
        <p>No more riddles! Ready to study?</p>
      )}

      <button
        onClick={onBack}
        className="mt-12 block w-full py-4 bg-slate-100 rounded-2xl text-slate-600 font-bold hover:bg-slate-200 transition-colors"
      >
        I'm Refreshed, Back to Studies
      </button>
    </div>
  );
};
