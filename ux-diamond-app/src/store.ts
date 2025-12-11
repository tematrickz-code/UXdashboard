import { create } from 'zustand';
import { Project, WorkItem, WorkItemType, Phase, WorkItemStatus } from './types';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
  projects: Project[];
  items: WorkItem[];
  activeProjectId: string | null;
  
  // Actions
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  addItem: (item: Omit<WorkItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateItem: (id: string, updates: Partial<WorkItem>) => void;
  moveItem: (id: string, newPhase: Phase, newStatus?: WorkItemStatus) => void;
  setActiveProject: (id: string) => void;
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

export const useStore = create<AppState>((set) => ({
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

  updateItem: (id, updates) => set((state) => ({
    items: state.items.map((item) => 
      item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
    )
  })),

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
}));
