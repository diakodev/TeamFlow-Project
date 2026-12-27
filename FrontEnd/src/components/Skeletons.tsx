import React from 'react';

export const BoardSkeleton: React.FC = () => {
  return (
    <div className="animate-pulse space-y-4 w-full">
      <div className="h-8 bg-slate-200 rounded-md w-1/4"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-slate-200 rounded-lg p-4 h-96 space-y-3">
            <div className="h-6 bg-slate-300 rounded-md w-1/2"></div>
            <div className="h-20 bg-slate-300 rounded-md"></div>
            <div className="h-20 bg-slate-300 rounded-md"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TaskCardSkeleton: React.FC = () => {
  return (
    <div className="animate-pulse bg-slate-200 rounded-lg p-3 space-y-2 h-20">
      <div className="h-4 bg-slate-300 rounded-md w-3/4"></div>
      <div className="h-3 bg-slate-300 rounded-md w-1/2"></div>
    </div>
  );
};
