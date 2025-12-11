import React from 'react';
import { WorkItem, ITEM_TYPE_CONFIG } from '../types';
import { 
  MoreHorizontal, 
  Paperclip,
  Search,
  Lightbulb,
  AlertCircle,
  HelpCircle,
  FlaskConical,
  PenTool,
  Target
} from 'lucide-react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import clsx from 'clsx';

interface ItemCardProps {
  item: WorkItem;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Search,
  Lightbulb,
  AlertCircle,
  HelpCircle,
  FlaskConical,
  Figma: PenTool, // Fallback/Map 'Figma' string to PenTool
  Target
};

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: item.id,
    data: item,
  });

  const style = transform ? {
    transform: CSS.Translate.toString(transform),
  } : undefined;

  const config = ITEM_TYPE_CONFIG[item.type];
  const Icon = ICON_MAP[config.icon] || HelpCircle;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={clsx(
        "bg-white p-3 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing",
        "flex flex-col gap-2 relative group"
      )}
    >
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
         <button className="text-slate-400 hover:text-slate-600">
          <MoreHorizontal size={16} />
        </button>
      </div>

      <div className="flex items-center gap-2 mb-1">
        <div className={clsx("p-1.5 rounded-md text-white bg-slate-500", 
          item.type === 'RESEARCH_ACTIVITY' && "bg-purple-500",
          item.type === 'INSIGHT' && "bg-blue-500",
          item.type === 'PROBLEM_STATEMENT' && "bg-blue-600",
          item.type === 'HYPOTHESIS' && "bg-amber-500",
          item.type === 'EXPERIMENT' && "bg-amber-600",
          item.type === 'DESIGN_ARTIFACT' && "bg-emerald-500",
          item.type === 'OUTCOME_METRIC' && "bg-emerald-600",
        )}>
          <Icon size={14} />
        </div>
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {config.label}
        </span>
      </div>

      <h4 className="font-medium text-slate-800 leading-snug">
        {item.title}
      </h4>

      <p className="text-xs text-slate-500 line-clamp-3">
        {item.description}
      </p>

      {/* Footer / Meta */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-2">
        <div className="flex -space-x-1">
          {item.assignees.length > 0 ? (
            item.assignees.map((a, i) => (
              <div key={i} className="w-5 h-5 rounded-full bg-slate-100 border border-white flex items-center justify-center text-[10px] text-slate-600 font-bold uppercase">
                {a[0]}
              </div>
            ))
          ) : (
             <div className="w-5 h-5 rounded-full bg-slate-50 border border-white flex items-center justify-center text-[10px] text-slate-300">
                ?
              </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
            {item.status === 'DONE' && <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">DONE</span>}
            {item.childIds.length > 0 && (
            <div className="flex items-center gap-1 text-xs text-slate-400" title="Linked Items">
                <Paperclip size={12} />
                <span>{item.childIds.length}</span>
            </div>
            )}
        </div>
      </div>
    </div>
  );
};
