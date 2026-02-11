
import React, { useState, useEffect } from 'react';
import { Subject, Question, AppView } from './types';
import { SUBJECTS } from './constants';
import { SubjectGrid } from './components/SubjectGrid';
import { QuizEngine } from './components/QuizEngine';
import { MindGame } from './components/MindGame';
import { generateDPP } from './services/gemini';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('Home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [selectedSet, setSelectedSet] = useState<number>(1);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{ score: number; total: number } | null>(null);

  const startQuiz = async (subject: string, chapter: string, setNum: number) => {
    setLoading(true);
    try {
      const qData = await generateDPP(subject, chapter, setNum);
      setQuestions(qData);
      setView('Quiz');
    } catch (err) {
      alert("Error loading DPP. Please check your internet/API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = (score: number, answers: Record<string, string>) => {
    setResults({ score, total: questions.length });
    setView('Results');
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => {
            setView('Home');
            setSelectedSubject(null);
            setSelectedChapter(null);
          }}
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">Z</div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">ZenBoard</h1>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setView('MindGame')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 font-semibold hover:bg-indigo-100 transition-colors"
          >
            🧠 Mind Break
          </button>
        </div>
      </header>

      <main className="container mx-auto mt-8 px-4">
        {loading && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <h2 className="text-xl font-bold text-slate-800">Generating Your Unique DPP</h2>
            <p className="text-slate-500">Curating 50 board-level questions just for you...</p>
          </div>
        )}

        {view === 'Home' && (
          <div className="animate-in fade-in duration-500">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Master Your CBSE Boards</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Practice with 50 unique sets of 50 questions for every chapter.
                AI-powered, high-probability questions curated for Class 12.
              </p>
            </div>
            <SubjectGrid onSelect={(s) => {
              setSelectedSubject(s);
              setView('Subject');
            }} />
          </div>
        )}

        {view === 'Subject' && selectedSubject && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <button 
              onClick={() => setView('Home')}
              className="mb-6 text-blue-600 font-semibold flex items-center gap-2 hover:underline"
            >
              ← Back to Subjects
            </button>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-5xl">{selectedSubject.icon}</span>
              <div>
                <h2 className="text-3xl font-bold text-slate-800">{selectedSubject.name}</h2>
                <p className="text-slate-500">Select a chapter to start your 50-question practice paper</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedSubject.chapters.map((chapter) => (
                <div key={chapter} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                  <h4 className="font-bold text-slate-800 mb-4 h-12 overflow-hidden">{chapter}</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Available Sets: 50</span>
                        <select 
                            className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-700"
                            onChange={(e) => setSelectedSet(parseInt(e.target.value))}
                        >
                            {Array.from({length: 50}, (_, i) => (
                                <option key={i+1} value={i+1}>Set {i+1}</option>
                            ))}
                        </select>
                    </div>
                    <button
                        onClick={() => startQuiz(selectedSubject.name, chapter, selectedSet)}
                        className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                    >
                        Start Practice Paper
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'Quiz' && (
          <QuizEngine questions={questions} onFinish={handleFinish} />
        )}

        {view === 'MindGame' && (
          <MindGame onBack={() => setView('Home')} />
        )}

        {view === 'Results' && results && (
          <div className="max-w-2xl mx-auto text-center bg-white p-12 rounded-3xl shadow-xl animate-in zoom-in-95 duration-500">
            <div className="mb-8">
              <div className="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-4xl font-bold mx-auto mb-4">
                {Math.round((results.score / results.total) * 100)}%
              </div>
              <h2 className="text-3xl font-bold text-slate-800">DPP Completed!</h2>
              <p className="text-slate-500 text-lg mt-2">You scored {results.score} out of {results.total}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-emerald-50 p-4 rounded-2xl">
                <span className="block text-2xl font-bold text-emerald-600">{results.score}</span>
                <span className="text-emerald-700 text-sm font-semibold">Correct</span>
              </div>
              <div className="bg-red-50 p-4 rounded-2xl">
                <span className="block text-2xl font-bold text-red-600">{results.total - results.score}</span>
                <span className="text-red-700 text-sm font-semibold">Incorrect</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={() => setView('Home')}
                className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all"
              >
                Go Home
              </button>
              <button 
                onClick={() => setView('MindGame')}
                className="w-full bg-indigo-50 text-indigo-600 py-4 rounded-2xl font-bold hover:bg-indigo-100 transition-all"
              >
                Take a Mental Break
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
