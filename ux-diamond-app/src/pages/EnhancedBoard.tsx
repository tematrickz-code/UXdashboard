import React, { useState } from 'react';
import { useStore } from '../store';
import type { Phase, WorkItem } from '../types';
import { PHASE_CONFIG } from '../types';
import { BoardView, TimelineView, OutcomesView } from '../components/views';
import { ProjectSwitcher } from '../components/ProjectSwitcher';
import { NewProjectModal } from '../components/modals/NewProjectModal';
import { ArtifactDetailModal } from '../components/modals/ArtifactDetailModal';
import { IconPlus, IconDiamond } from '../components/icons';
import { Button } from '../components/ui';
import { getWorkspaceTitle, getPhaseDetailedDescription, getArtifactCountLabel } from '../utils/terminology';

export const EnhancedBoard: React.FC = () => {
  const {
    items,
    activeProjectId,
    viewMode,
    setViewMode,
    activePhase,
    setActivePhase,
    selectedArtifactId,
    setSelectedArtifact,
    updateItem,
    addItem,
    getProjectArtifacts,
  } = useStore();

  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isArtifactModalOpen, setIsArtifactModalOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const projectArtifacts = activeProjectId ? getProjectArtifacts(activeProjectId) : [];
  const selectedArtifact = projectArtifacts.find((a) => a.id === selectedArtifactId);

  const handleSelectArtifact = (artifact: WorkItem) => {
    setSelectedArtifact(artifact.id);
    setIsArtifactModalOpen(true);
  };

  const handleCloseArtifactModal = () => {
    setIsArtifactModalOpen(false);
    setSelectedArtifact(null);
  };

  const handleSaveArtifact = (updates: Partial<WorkItem>) => {
    if (selectedArtifact) {
      updateItem(selectedArtifact.id, updates);
    }
    setIsArtifactModalOpen(false);
    setSelectedArtifact(null);
  };

  const handleMoveArtifact = (id: string, newStatus: typeof items[0]['status']) => {
    updateItem(id, { status: newStatus });
  };

  const handleAddArtifact = () => {
    if (!activeProjectId) return;
    
    // Create new artifact with defaults based on active phase
    const newArtifact = {
      projectId: activeProjectId,
      title: '',
      description: '',
      type: getDefaultTypeForPhase(activePhase),
      phase: activePhase,
      status: 'TODO' as const,
      parentIds: [],
      childIds: [],
      tags: [],
      assignees: [],
    };
    
    // Add to store
    addItem(newArtifact);
    
    // Get the newly created artifact (it will be the last one added)
    const updatedArtifacts = getProjectArtifacts(activeProjectId);
    const createdArtifact = updatedArtifacts[updatedArtifacts.length - 1];
    
    // Open detail modal for editing
    if (createdArtifact) {
      setSelectedArtifact(createdArtifact.id);
      setIsArtifactModalOpen(true);
    }
  };

  // Helper function to determine default artifact type based on phase
  const getDefaultTypeForPhase = (phase: Phase): WorkItem['type'] => {
    switch (phase) {
      case 'DISCOVER':
        return 'RESEARCH_ACTIVITY';
      case 'DEFINE':
        return 'INSIGHT';
      case 'DEVELOP':
        return 'HYPOTHESIS';
      case 'DELIVER':
        return 'OUTCOME_METRIC';
      default:
        return 'RESEARCH_ACTIVITY';
    }
  };

  const stats = React.useMemo(() => {
    const counts = { DISCOVER: 0, DEFINE: 0, DEVELOP: 0, DELIVER: 0 };
    projectArtifacts.forEach((a) => {
      if (counts[a.phase] !== undefined) counts[a.phase]++;
    });
    return counts;
  }, [projectArtifacts]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 md:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between sticky top-0 z-30 gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shrink-0">
            <IconDiamond className="w-6 h-6" />
          </div>

          {/* Project Switcher */}
          <ProjectSwitcher onCreateNew={() => setIsNewProjectModalOpen(true)} />
        </div>

        <div className="flex items-center gap-4 self-end md:self-auto">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                viewMode === 'timeline'
                  ? 'bg-white shadow text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setViewMode('board')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                viewMode === 'board'
                  ? 'bg-white shadow text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Board
            </button>
            <button
              onClick={() => setViewMode('outcomes')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                viewMode === 'outcomes'
                  ? 'bg-white shadow text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Outcomes
            </button>
          </div>

          <div className="hidden md:block h-6 w-px bg-slate-200"></div>

          {viewMode === 'board' && (
            <Button variant="primary" size="sm" onClick={handleAddArtifact}>
              <IconPlus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          )}
        </div>
      </header>

      {/* Double Diamond Navigation (Only visible in Board View) */}
      {viewMode === 'board' && (
        <div className="bg-white border-b border-slate-200 px-2 md:px-6 pt-6 pb-0 overflow-x-auto">
          <div className="max-w-6xl mx-auto flex items-stretch min-w-[600px]">
            {(Object.keys(PHASE_CONFIG) as Phase[]).map((phase) => (
              <button
                key={phase}
                onClick={() => setActivePhase(phase)}
                className={`flex-1 relative pb-6 group transition-all outline-none ${
                  activePhase === phase ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 rounded-t-md transition-colors ${
                    activePhase === phase
                      ? PHASE_CONFIG[phase].color.replace('bg-', 'bg-')
                      : 'bg-transparent group-hover:bg-slate-200'
                  }`}
                />
                <div className="flex flex-col items-center text-center px-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Phase {['DISCOVER', 'DEFINE', 'DEVELOP', 'DELIVER'].indexOf(phase) + 1}
                  </span>
                  <h3 className="text-lg font-bold text-slate-800">
                    {PHASE_CONFIG[phase].label}
                  </h3>
                  <p className="hidden md:block text-xs text-slate-500 mt-2 max-w-[150px]">
                    {PHASE_CONFIG[phase].description}
                  </p>
                  <span className="mt-3 text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                    {getArtifactCountLabel(stats[phase], phase)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <main className="flex-1 overflow-auto bg-slate-50 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* View Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 capitalize flex items-center gap-2">
                {viewMode === 'board'
                  ? getWorkspaceTitle(activePhase)
                  : viewMode === 'timeline'
                  ? 'Project Roadmap & Timeline'
                  : 'Outcomes & Success Metrics'}
              </h2>
              <p className="text-slate-500 mt-1 text-sm md:text-base">
                {viewMode === 'board' && getPhaseDetailedDescription(activePhase)}
                {viewMode === 'timeline' &&
                  "A bird's eye view of all artifacts across the entire project lifecycle."}
                {viewMode === 'outcomes' &&
                  'Tracking problem statements against validated results and KPIs.'}
              </p>
            </div>
          </div>

          {/* View Switching Logic */}
          {viewMode === 'board' && (
            <BoardView
              artifacts={projectArtifacts}
              activePhase={activePhase}
              onSelect={handleSelectArtifact}
              onAdd={handleAddArtifact}
              onMoveArtifact={handleMoveArtifact}
            />
          )}

          {viewMode === 'timeline' && (
            <TimelineView artifacts={projectArtifacts} onSelect={handleSelectArtifact} />
          )}

          {viewMode === 'outcomes' && (
            <OutcomesView artifacts={projectArtifacts} onSelect={handleSelectArtifact} />
          )}
        </div>
      </main>

      {/* Modals */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
      />

      {selectedArtifact && (
        <ArtifactDetailModal
          isOpen={isArtifactModalOpen}
          onClose={handleCloseArtifactModal}
          artifact={selectedArtifact}
          onSave={handleSaveArtifact}
        />
      )}
    </div>
  );
};