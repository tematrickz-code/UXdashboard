import React, { useMemo } from 'react';
import { useStore } from '../store';
import type { Phase, WorkItem } from '../types';
import { PHASE_CONFIG } from '../types';
import { ItemCard } from './ItemCard';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { DndContext, DragOverlay, useDroppable } from '@dnd-kit/core';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { Plus } from 'lucide-react';

export const ProjectBoard: React.FC = () => {
  const { items, moveItem } = useStore();
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const activeItem = useMemo(() => 
    items.find((item) => item.id === activeId), 
  [items, activeId]);

  const itemsByPhase = useMemo(() => {
    const grouped: Record<Phase, WorkItem[]> = {
      DISCOVER: [],
      DEFINE: [],
      DEVELOP: [],
      DELIVER: [],
    };
    items.forEach((item) => {
      if (grouped[item.phase]) {
        grouped[item.phase].push(item);
      }
    });
    return grouped;
  }, [items]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      // If dropped over a column (phase)
      const newPhase = over.id as Phase;
      if (Object.keys(PHASE_CONFIG).includes(newPhase)) {
        moveItem(active.id as string, newPhase);
      }
    }
    setActiveId(null);
  };

  return (
    <div className="h-full flex flex-col">
       <header className="bg-white border-b border-slate-200 p-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Project Board</h1>
          <p className="text-sm text-slate-500">Double Diamond Workflow</p>
        </div>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors">
                <Plus size={18} />
                <span>New Item</span>
            </button>
        </div>
      </header>
      
      <div className="flex-1 overflow-x-auto overflow-y-hidden bg-slate-100 p-6">
        <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="flex h-full gap-6 min-w-[1000px]">
            {(Object.keys(PHASE_CONFIG) as Phase[]).map((phase) => (
              <PhaseColumn
                key={phase}
                phase={phase}
                items={itemsByPhase[phase]}
              />
            ))}
          </div>
          
          {createPortal(
            <DragOverlay>
              {activeItem ? <ItemCard item={activeItem} /> : null}
            </DragOverlay>,
            document.body
          )}
        </DndContext>
      </div>
    </div>
  );
};

const PhaseColumn: React.FC<{ phase: Phase; items: WorkItem[] }> = ({ phase, items }) => {
  const config = PHASE_CONFIG[phase];
  const { setNodeRef, isOver } = useDroppable({
    id: phase,
  });

  return (
    <div 
      ref={setNodeRef}
      className={clsx(
        "flex-1 flex flex-col rounded-xl transition-colors border-2",
        isOver ? "bg-slate-200 border-purple-400" : "bg-slate-100/50 border-transparent"
      )}
    >
      {/* Header */}
      <div className={clsx("p-3 rounded-t-xl border-b-4 bg-white", 
          phase === 'DISCOVER' && "border-purple-500",
          phase === 'DEFINE' && "border-blue-500",
          phase === 'DEVELOP' && "border-amber-500",
          phase === 'DELIVER' && "border-emerald-500",
      )}>
        <div className="flex items-center justify-between">
           <h3 className="font-bold text-slate-800">{config.label}</h3>
           <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">
             {items.length}
           </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">{config.description}</p>
      </div>

      {/* Content */}
      <div className="flex-1 p-2 space-y-3 overflow-y-auto min-h-[100px]">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
        {items.length === 0 && (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm italic border-2 border-dashed border-slate-200 rounded-lg">
                Drop items here
            </div>
        )}
      </div>
    </div>
  );
};
