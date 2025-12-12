import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../store';
import { IconFolder, IconChevronDown, IconPlus } from './icons';

interface ProjectSwitcherProps {
  onCreateNew: () => void;
}

export const ProjectSwitcher: React.FC<ProjectSwitcherProps> = ({ onCreateNew }) => {
  const { projects, activeProjectId, switchProject } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeProject = projects.find((p) => p.id === activeProjectId);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleProjectSelect = (projectId: string) => {
    switchProject(projectId);
    setIsOpen(false);
  };

  const handleCreateNew = () => {
    setIsOpen(false);
    onCreateNew();
  };

  if (!activeProject) return null;

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:bg-slate-50 px-2 py-1 rounded-lg -ml-2 transition-colors group"
      >
        <div className="text-left">
          <h1 className="text-xl font-extrabold text-slate-900 leading-none tracking-tight flex items-center gap-2">
            {activeProject.name}
            <IconChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
          </h1>
          <p className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wide">
            Double Diamond OS
          </p>
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
          <div className="px-4 py-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Switch Project
            </span>
          </div>

          <div className="max-h-64 overflow-y-auto">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => handleProjectSelect(project.id)}
                className={`w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-slate-50 transition-colors ${
                  activeProjectId === project.id ? 'bg-blue-50/50' : ''
                }`}
              >
                <IconFolder
                  className={`w-5 h-5 mt-0.5 ${
                    activeProjectId === project.id ? 'text-blue-600' : 'text-slate-400'
                  }`}
                />
                <div className="flex-1">
                  <div
                    className={`font-medium ${
                      activeProjectId === project.id ? 'text-blue-700' : 'text-slate-700'
                    }`}
                  >
                    {project.name}
                  </div>
                  <div className="text-xs text-slate-500 line-clamp-1">{project.description}</div>
                </div>
                {activeProjectId === project.id && (
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-2" />
                )}
              </button>
            ))}
          </div>

          <div className="border-t border-slate-100 mt-1 pt-1">
            <button
              onClick={handleCreateNew}
              className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-slate-50 text-blue-600 font-medium text-sm transition-colors"
            >
              <IconPlus className="w-4 h-4" />
              Create New Project...
            </button>
          </div>
        </div>
      )}
    </div>
  );
};