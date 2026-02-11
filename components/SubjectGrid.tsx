
import React from 'react';
import { SUBJECTS } from '../constants';
import { Subject } from '../types';

interface SubjectGridProps {
  onSelect: (subject: Subject) => void;
}

export const SubjectGrid: React.FC<SubjectGridProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {SUBJECTS.map((subject) => (
        <button
          key={subject.id}
          onClick={() => onSelect(subject)}
          className="group relative flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          <div className={`absolute top-0 left-0 w-full h-2 ${subject.color}`} />
          <span className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
            {subject.icon}
          </span>
          <h3 className="text-xl font-bold text-slate-800">{subject.name}</h3>
          <p className="text-slate-500 text-sm mt-2">{subject.chapters.length} Chapters</p>
        </button>
      ))}
    </div>
  );
};
