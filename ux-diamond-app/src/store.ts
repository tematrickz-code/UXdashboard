import { create } from 'zustand';
import type { Phase, WorkItemStatus, Project, WorkItem, WorkItemType, ViewMode } from './types';
import { v4 as uuidv4 } from 'uuid';
import { validateArtifact } from './utils/validation';

interface AppState {
  // Existing state
  projects: Project[];
  items: WorkItem[];
  activeProjectId: string | null;
  
  // New state for Phase 2
  viewMode: ViewMode;
  selectedArtifactId: string | null;
  activePhase: Phase;
  
  // Existing actions
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  addItem: (item: Omit<WorkItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateItem: (id: string, updates: Partial<WorkItem>) => void;
  moveItem: (id: string, newPhase: Phase, newStatus?: WorkItemStatus) => void;
  setActiveProject: (id: string) => void;
  
  // New actions for Phase 2
  setViewMode: (mode: ViewMode) => void;
  setSelectedArtifact: (id: string | null) => void;
  setActivePhase: (phase: Phase) => void;
  createProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  switchProject: (projectId: string) => void;
  linkArtifacts: (parentId: string, childId: string) => void;
  unlinkArtifacts: (parentId: string, childId: string) => void;
  
  // Computed selectors
  getProjectArtifacts: (projectId: string) => WorkItem[];
  getArtifactChildren: (artifactId: string) => WorkItem[];
  getArtifactParents: (artifactId: string) => WorkItem[];
}

const MOCK_PROJECT_ID = 'proj-1';

const INITIAL_ITEMS: WorkItem[] = [
  {
    id: '1',
    projectId: MOCK_PROJECT_ID,
    title: 'User Interviews: Nurses',
    description: 'Interview 5 nurses about medication ordering pain points.',
    type: 'RESEARCH_ACTIVITY',
    phase: 'DISCOVER',
    status: 'DONE',
    parentIds: [],
    childIds: ['2'],
    tags: ['research', 'qualitative'],
    assignees: ['me'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    projectId: MOCK_PROJECT_ID,
    title: 'Insight: High Cognitive Load',
    description: 'Nurses are overwhelmed by too many alerts during ordering.',
    type: 'INSIGHT',
    phase: 'DEFINE',
    status: 'DONE',
    parentIds: ['1'],
    childIds: ['3'],
    tags: ['pain-point'],
    assignees: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    projectId: MOCK_PROJECT_ID,
    title: 'Hypothesis: Consolidated Alerts',
    description: 'Grouping alerts by category will reduce time to order by 20%.',
    type: 'HYPOTHESIS',
    phase: 'DEVELOP',
    status: 'IN_PROGRESS',
    parentIds: ['2'],
    childIds: ['4'],
    tags: [],
    assignees: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    projectId: MOCK_PROJECT_ID,
    title: 'Prototype: Grouped Alert UI',
    description: 'Figma prototype showing the new alert grouping interaction.',
    type: 'DESIGN_ARTIFACT',
    phase: 'DEVELOP',
    status: 'TODO',
    parentIds: ['3'],
    childIds: [],
    tags: ['figma'],
    assignees: ['designer'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    projectId: MOCK_PROJECT_ID,
    title: 'Outcome: Order Time Reduction',
    description: 'Target: 20% reduction in time on screen.',
    type: 'OUTCOME_METRIC',
    phase: 'DELIVER',
    status: 'TODO',
    parentIds: [],
    childIds: [],
    tags: ['kpi'],
    assignees: ['pm'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const useStore = create<AppState>((set, get) => ({
  // Existing state
  projects: [
    {
      id: MOCK_PROJECT_ID,
      name: 'Medication Ordering Redesign',
      description: 'Improving the UX for hospital staff ordering meds.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ],
  items: INITIAL_ITEMS,
  activeProjectId: MOCK_PROJECT_ID,

  // New state
  viewMode: 'board',
  selectedArtifactId: null,
  activePhase: 'DISCOVER',

  // Existing actions
  addProject: (project) => set((state) => ({
    projects: [...state.projects, {
      ...project,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }]
  })),

  addItem: (item) => set((state) => ({
    items: [...state.items, {
      ...item,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }]
  })),

  updateItem: (id, updates) => set((state) => {
    const updatedItems = state.items.map((item) => {
      if (item.id === id) {
        const updated = { ...item, ...updates, updatedAt: new Date().toISOString() };
        
        // Validate the updated item
        const validation = validateArtifact(updated);
        if (!validation.valid) {
          console.warn(`Validation errors for item ${id}:`, validation.errors);
        }
        if (validation.warnings.length > 0) {
          console.warn(`Validation warnings for item ${id}:`, validation.warnings);
        }
        
        return updated;
      }
      return item;
    });
    
    return { items: updatedItems };
  }),

  moveItem: (id, newPhase, newStatus) => set((state) => ({
    items: state.items.map((item) =>
      item.id === id ? {
        ...item,
        phase: newPhase,
        status: newStatus || item.status,
        updatedAt: new Date().toISOString()
      } : item
    )
  })),

  setActiveProject: (id) => set({ activeProjectId: id }),

  // New actions for Phase 2
  setViewMode: (mode) => set({ viewMode: mode }),
  
  setSelectedArtifact: (id) => set({ selectedArtifactId: id }),
  
  setActivePhase: (phase) => set({ activePhase: phase }),
  
  createProject: (project) => {
    const newProject = {
      ...project,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((state) => ({
      projects: [...state.projects, newProject],
      activeProjectId: newProject.id,
    }));
  },
  
  switchProject: (projectId) => set({ activeProjectId: projectId }),
  
  linkArtifacts: (parentId, childId) => set((state) => ({
    items: state.items.map((item) => {
      if (item.id === parentId) {
        return {
          ...item,
          childIds: [...item.childIds, childId],
          updatedAt: new Date().toISOString(),
        };
      }
      if (item.id === childId) {
        return {
          ...item,
          parentIds: [...item.parentIds, parentId],
          updatedAt: new Date().toISOString(),
        };
      }
      return item;
    }),
  })),
  
  unlinkArtifacts: (parentId, childId) => set((state) => ({
    items: state.items.map((item) => {
      if (item.id === parentId) {
        return {
          ...item,
          childIds: item.childIds.filter((id) => id !== childId),
          updatedAt: new Date().toISOString(),
        };
      }
      if (item.id === childId) {
        return {
          ...item,
          parentIds: item.parentIds.filter((id) => id !== parentId),
          updatedAt: new Date().toISOString(),
        };
      }
      return item;
    }),
  })),
  
  // Computed selectors
  getProjectArtifacts: (projectId) => {
    return get().items.filter((item) => item.projectId === projectId);
  },
  
  getArtifactChildren: (artifactId) => {
    const artifact = get().items.find((item) => item.id === artifactId);
    if (!artifact) return [];
    return get().items.filter((item) => artifact.childIds.includes(item.id));
  },
  
  getArtifactParents: (artifactId) => {
    const artifact = get().items.find((item) => item.id === artifactId);
    if (!artifact) return [];
    return get().items.filter((item) => artifact.parentIds.includes(item.id));
  },
}));
