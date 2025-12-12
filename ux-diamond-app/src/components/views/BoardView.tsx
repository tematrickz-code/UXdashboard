import React, { useMemo, useState } from 'react';
import type { Phase, WorkItem, WorkItemStatus } from '../../types';
import { PHASE_CONFIG } from '../../types';
import { ItemCard } from '../ItemCard';
import { IconPlus } from '../icons';
import { Card } from '../ui';
import { validateStatusTransition } from '../../utils/validation';
import { getStatusLabel, getAddItemLabel, getWorkspaceTitle, getPhaseDetailedDescription } from '../../utils/terminology';

interface BoardViewProps {
  artifacts: WorkItem[];
  activePhase: Phase;
  onSelect: (artifact: WorkItem) => void;
  onAdd: () => void;
  onMoveArtifact: (id: string, newStatus: WorkItemStatus) => void;
}

export const BoardView: React.FC<BoardViewProps> = ({
  artifacts,
  activePhase,
  onSelect,
  onAdd,
  onMoveArtifact,
}) => {
  const phaseArtifacts = useMemo(
    () => artifacts.filter((a) => a.phase === activePhase),
    [artifacts, activePhase]
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <DroppableColumn
        status="TODO"
        phase={activePhase}
        artifacts={phaseArtifacts.filter((a) => a.status === 'TODO')}
        allArtifacts={phaseArtifacts}
        onSelect={onSelect}
        onAdd={onAdd}
        onDropItem={onMoveArtifact}
      />

      <DroppableColumn
        status="IN_PROGRESS"
        phase={activePhase}
        artifacts={phaseArtifacts.filter((a) => a.status === 'IN_PROGRESS')}
        allArtifacts={phaseArtifacts}
        onSelect={onSelect}
        onDropItem={onMoveArtifact}
      />

      <DroppableColumn
        status="DONE"
        phase={activePhase}
        artifacts={phaseArtifacts.filter((a) => a.status === 'DONE')}
        allArtifacts={phaseArtifacts}
        onSelect={onSelect}
        onDropItem={onMoveArtifact}
      />
    </div>
  );
};

interface DroppableColumnProps {
  status: WorkItemStatus;
  phase: Phase;
  artifacts: WorkItem[];
  allArtifacts: WorkItem[];
  onSelect: (artifact: WorkItem) => void;
  onAdd?: () => void;
  onDropItem: (artifactId: string, status: WorkItemStatus) => void;
}

const DroppableColumn: React.FC<DroppableColumnProps> = ({
  status,
  phase,
  artifacts,
  allArtifacts,
  onSelect,
  onAdd,
  onDropItem,
}) => {
  const [isOver, setIsOver] = useState(false);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);
    const id = e.dataTransfer.getData('artifactId');
    if (id) {
      // Find the artifact being dragged
      const artifact = allArtifacts.find((a) => a.id === id);
      if (!artifact) return;

      // Validate status transition
      const validation = validateStatusTransition(artifact, status);
      
      if (!validation.valid) {
        alert('Invalid Status Transition:\n' + validation.errors.join('\n'));
        return;
      }

      // Warn about warnings but allow transition
      if (validation.warnings.length > 0) {
        const proceed = confirm(
          'Warning:\n' + validation.warnings.join('\n') + '\n\nDo you want to continue?'
        );
        if (!proceed) return;
      }

      onDropItem(id, status);
    }
  };

  const handleDragStart = (e: React.DragEvent, artifactId: string) => {
    e.dataTransfer.setData('artifactId', artifactId);
    setDraggedItemId(artifactId);
  };

  const handleDragEnd = () => {
    setDraggedItemId(null);
  };

  // Status-specific styling
  const styles = {
    TODO: 'border-slate-200',
    IN_PROGRESS: 'border-blue-200',
    DONE: 'border-green-200',
  };

  const headerColors = {
    TODO: 'bg-slate-300',
    IN_PROGRESS: 'bg-blue-500',
    DONE: 'bg-green-500',
  };

  const bgColors = {
    TODO: 'bg-slate-50/50',
    IN_PROGRESS: 'bg-blue-50/50',
    DONE: 'bg-green-50/50',
  };


  return (
    <div
      className={`
        flex flex-col gap-4 rounded-xl p-2
        transition-all duration-300 ease-in-out
        ${
          isOver
            ? 'bg-blue-50 ring-2 ring-blue-400 ring-inset shadow-lg scale-[1.02]'
            : 'bg-transparent'
        }
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className={`flex items-center justify-between pb-2 border-b-2 ${styles[status]}`}>
        <h3 className="font-semibold text-slate-600 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${headerColors[status]}`} />
          {getStatusLabel(phase, status)}
        </h3>
        <span className={`text-xs px-2 py-0.5 rounded-full text-slate-600 ${bgColors[status]}`}>
          {artifacts.length}
        </span>
      </div>

      <div className="space-y-3 min-h-[200px]">
        {artifacts.map((artifact) => (
          <div
            key={artifact.id}
            draggable={true}
            onDragStart={(e) => handleDragStart(e, artifact.id)}
            onDragEnd={handleDragEnd}
            onClick={() => onSelect(artifact)}
            className={`
              transition-all duration-200 ease-out
              cursor-grab active:cursor-grabbing
              ${
                draggedItemId === artifact.id
                  ? 'opacity-40 scale-95'
                  : 'opacity-100 scale-100 hover:scale-[1.02]'
              }
            `}
          >
            <ItemCard item={artifact} />
          </div>
        ))}

        {onAdd && status === 'TODO' && (
          <button
            onClick={onAdd}
            className="w-full py-3 border-2 border-dashed border-slate-200 rounded-lg text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
          >
            <IconPlus className="w-4 h-4" />
            Add {getAddItemLabel(phase)}
          </button>
        )}
      </div>
    </div>
  );
};
