import React from 'react';
import type { WorkItem } from '../types';
import { getDirectLineage, countDescendants } from '../utils/lineage';
import { IconLink, IconChevronRight } from './icons';
import { Badge } from './ui';

interface LineageGraphProps {
  artifact: WorkItem;
  allArtifacts: WorkItem[];
  mode?: 'compact' | 'expanded';
  onNavigate?: (artifactId: string) => void;
}

export const LineageGraph: React.FC<LineageGraphProps> = ({
  artifact,
  allArtifacts,
  mode = 'compact',
  onNavigate,
}) => {
  const { parents, children } = getDirectLineage(artifact.id, allArtifacts);
  const descendantCount = countDescendants(artifact.id, allArtifacts);

  if (mode === 'compact') {
    return <CompactLineage parents={parents} descendantCount={descendantCount} />;
  }

  return (
    <ExpandedLineage
      parents={parents}
      children={children}
      onNavigate={onNavigate}
    />
  );
};

// Compact mode for displaying in cards
interface CompactLineageProps {
  parents: WorkItem[];
  descendantCount: number;
}

const CompactLineage: React.FC<CompactLineageProps> = ({
  parents,
  descendantCount,
}) => {
  const hasParents = parents.length > 0;
  const hasChildren = descendantCount > 0;

  if (!hasParents && !hasChildren) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 text-xs text-slate-500">
      {hasParents && (
        <div className="flex items-center gap-1">
          <IconLink className="w-3 h-3" />
          <span>{parents.length} parent{parents.length > 1 ? 's' : ''}</span>
        </div>
      )}
      {hasChildren && (
        <div className="flex items-center gap-1">
          <IconChevronRight className="w-3 h-3" />
          <span>{descendantCount} child{descendantCount > 1 ? 'ren' : ''}</span>
        </div>
      )}
    </div>
  );
};

// Expanded mode for detail modal
interface ExpandedLineageProps {
  parents: WorkItem[];
  children: WorkItem[];
  onNavigate?: (artifactId: string) => void;
}

const ExpandedLineage: React.FC<ExpandedLineageProps> = ({
  parents,
  children,
  onNavigate,
}) => {
  const hasParents = parents.length > 0;
  const hasChildren = children.length > 0;

  if (!hasParents && !hasChildren) {
    return (
      <div className="text-center py-8 text-slate-400">
        <IconLink className="w-8 h-8 mx-auto mb-2 opacity-30" />
        <p className="text-sm">No parent or child artifacts linked</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {hasParents && (
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <IconLink className="w-4 h-4" />
            Parent Artifacts ({parents.length})
          </h4>
          <div className="space-y-2">
            {parents.map((parent) => (
              <LineageItem
                key={parent.id}
                artifact={parent}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}

      {hasChildren && (
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <IconChevronRight className="w-4 h-4" />
            Child Artifacts ({children.length})
          </h4>
          <div className="space-y-2">
            {children.map((child) => (
              <LineageItem
                key={child.id}
                artifact={child}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Individual lineage item
interface LineageItemProps {
  artifact: WorkItem;
  onNavigate?: (artifactId: string) => void;
}

const LineageItem: React.FC<LineageItemProps> = ({ artifact, onNavigate }) => {
  const handleClick = () => {
    if (onNavigate) {
      onNavigate(artifact.id);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        w-full text-left p-3 rounded-lg border border-slate-200 
        bg-white hover:bg-slate-50 hover:border-slate-300
        transition-all duration-200
        ${onNavigate ? 'cursor-pointer' : 'cursor-default'}
      `}
      disabled={!onNavigate}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-slate-900 text-sm truncate">
            {artifact.title}
          </p>
          {artifact.description && (
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {artifact.description}
            </p>
          )}
        </div>
        <div className="flex-shrink-0">
          <Badge type={artifact.type} />
        </div>
      </div>
    </button>
  );
};