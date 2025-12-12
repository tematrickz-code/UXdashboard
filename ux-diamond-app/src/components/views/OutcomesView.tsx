import React, { useMemo } from 'react';
import type { WorkItem } from '../../types';
import { IconTarget, IconTrendUp } from '../icons';

interface OutcomesViewProps {
  artifacts: WorkItem[];
  onSelect: (artifact: WorkItem) => void;
}

export const OutcomesView: React.FC<OutcomesViewProps> = ({ artifacts, onSelect }) => {
  const problems = useMemo(
    () => artifacts.filter((a) => a.type === 'PROBLEM_STATEMENT'),
    [artifacts]
  );

  const outcomes = useMemo(
    () =>
      artifacts.filter(
        (a) =>
          a.type === 'OUTCOME_METRIC' || (a.type === 'EXPERIMENT' && a.status === 'DONE')
      ),
    [artifacts]
  );

  const successRate = useMemo(() => {
    if (problems.length === 0) return 0;
    return Math.round((outcomes.length / problems.length) * 100);
  }, [problems.length, outcomes.length]);

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
          <div className="text-3xl font-bold text-slate-800 mb-1">{problems.length}</div>
          <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            Problems Defined
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
          <div className="text-3xl font-bold text-green-600 mb-1">{outcomes.length}</div>
          <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            Outcomes Achieved
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
          <div className="text-3xl font-bold text-blue-600 mb-1">{successRate}%</div>
          <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">
            Success Rate
          </div>
        </div>
      </div>

      {/* Detail Section */}
      <div className="space-y-6">
        {/* Problems */}
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <IconTarget className="w-6 h-6 text-red-500" />
            Original Problems
          </h3>
          <div className="grid gap-4">
            {problems.length > 0 ? (
              problems.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelect(p)}
                  className="bg-white border-l-4 border-red-400 rounded-r-lg p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                >
                  <h4 className="font-bold text-slate-800">{p.title}</h4>
                  <p className="text-slate-600 text-sm">{p.description}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-400 italic">No problem statements defined yet.</p>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="flex justify-center">
          <div className="h-8 w-px bg-slate-300"></div>
        </div>

        {/* Outcomes */}
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <IconTrendUp className="w-6 h-6 text-green-500" />
            Measured Results & Outcomes
          </h3>
          <div className="grid gap-4">
            {outcomes.length > 0 ? (
              outcomes.map((o) => (
                <div
                  key={o.id}
                  onClick={() => onSelect(o)}
                  className="bg-white border-l-4 border-green-500 rounded-r-lg p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-bold text-slate-800">{o.title}</h4>
                    <p className="text-slate-600 text-sm">{o.description}</p>
                  </div>
                  {o.metrics && (
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold text-sm border border-green-200 whitespace-nowrap ml-4">
                      {o.metrics}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                <p className="text-slate-500">
                  No outcomes or completed experiments recorded yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};