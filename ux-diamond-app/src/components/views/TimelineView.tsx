import React from 'react';
import type { Phase, WorkItem } from '../../types';
import { ItemCard } from '../ItemCard';
import { Card } from '../ui';

interface TimelineViewProps {
  artifacts: WorkItem[];
  onSelect: (artifact: WorkItem) => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ artifacts, onSelect }) => {
  const phases: Phase[] = ['DISCOVER', 'DEFINE', 'DEVELOP', 'DELIVER'];

  return (
    <div className="overflow-x-auto pb-6">
      <div className="min-w-[1000px] grid grid-cols-4 gap-4">
        {phases.map((phase) => (
          <div key={phase} className="bg-slate-50/50 rounded-xl p-4 border border-slate-200">
            <div className="mb-4 pb-2 border-b border-slate-200">
              <h3 className="uppercase text-xs font-bold text-slate-500 tracking-wider mb-1">
                Phase
              </h3>
              <div className="text-lg font-bold capitalize text-slate-800">{phase.toLowerCase()}</div>
            </div>

            <div className="space-y-3">
              {artifacts
                .filter((a) => a.phase === phase)
                .map((artifact) => (
                  <div
                    key={artifact.id}
                    className="relative pl-4 border-l-2 border-slate-200 hover:border-blue-400 transition-colors"
                  >
                    <div onClick={() => onSelect(artifact)} className="cursor-pointer">
                      <ArtifactCardCompact artifact={artifact} />
                    </div>
                  </div>
                ))}

              {artifacts.filter((a) => a.phase === phase).length === 0 && (
                <div className="text-center py-8 text-slate-400 text-sm italic">
                  No artifacts yet
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Compact version of artifact card for timeline view
const ArtifactCardCompact: React.FC<{ artifact: WorkItem }> = ({ artifact }) => {
  return (
    <Card className="hover:shadow-md transition-shadow p-3">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          {artifact.type.replace('_', ' ')}
        </span>
        <span
          className={`w-2 h-2 rounded-full flex-shrink-0 ml-2 ${
            artifact.status === 'DONE'
              ? 'bg-green-500'
              : artifact.status === 'IN_PROGRESS'
              ? 'bg-blue-500'
              : 'bg-slate-300'
          }`}
        />
      </div>

      <h3 className="font-semibold text-slate-800 mb-1 leading-snug text-sm">
        {artifact.title}
      </h3>

      <p className="text-slate-500 line-clamp-2 text-xs">{artifact.description}</p>

      {artifact.metrics && (
        <div className="mt-2 inline-block bg-green-50 text-green-700 text-xs px-2 py-1 rounded font-bold border border-green-100">
          {artifact.metrics}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
        {artifact.parentIds && artifact.parentIds.length > 0 && (
          <span className="flex items-center text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
            🔗 Linked
          </span>
        )}
      </div>
    </Card>
  );
};