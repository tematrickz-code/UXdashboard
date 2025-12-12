export type Phase = 'DISCOVER' | 'DEFINE' | 'DEVELOP' | 'DELIVER';

export type WorkItemType =
  | 'RESEARCH_ACTIVITY'
  | 'INSIGHT'
  | 'PROBLEM_STATEMENT'
  | 'HYPOTHESIS'
  | 'EXPERIMENT'
  | 'DESIGN_ARTIFACT'
  | 'OUTCOME_METRIC';

export type WorkItemStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

// New types for enhanced features
export type ViewMode = 'board' | 'timeline' | 'outcomes';

// Type aliases for compatibility with reference code
export type ArtifactStatus = WorkItemStatus;
export type Artifact = WorkItem;

export interface WorkItem {
  id: string;
  projectId: string;
  title: string;
  description: string;
  type: WorkItemType;
  phase: Phase;
  status: WorkItemStatus;
  
  // Relationships
  parentIds: string[]; // Upstream dependencies
  childIds: string[];  // Downstream dependencies
  
  tags: string[];
  assignees: string[];
  
  // Optional metrics for outcomes and experiments
  metrics?: string;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
}

// Helper type for creating new work items
export type CreateWorkItemInput = Omit<WorkItem, 'id' | 'createdAt' | 'updatedAt'>;

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// Helpers
export const PHASE_CONFIG: Record<Phase, { label: string; color: string; description: string }> = {
  DISCOVER: { label: 'Discover', color: 'bg-purple-500', description: 'Research & Understand' },
  DEFINE: { label: 'Define', color: 'bg-blue-500', description: 'Synthesize & Strategize' },
  DEVELOP: { label: 'Develop', color: 'bg-amber-500', description: 'Ideate & Experiment' },
  DELIVER: { label: 'Deliver', color: 'bg-emerald-500', description: 'Build & Measure' },
};

export const ITEM_TYPE_CONFIG: Record<WorkItemType, { label: string; icon: string }> = {
  RESEARCH_ACTIVITY: { label: 'Research', icon: 'Search' },
  INSIGHT: { label: 'Insight', icon: 'Lightbulb' },
  PROBLEM_STATEMENT: { label: 'Problem', icon: 'AlertCircle' },
  HYPOTHESIS: { label: 'Hypothesis', icon: 'HelpCircle' },
  EXPERIMENT: { label: 'Experiment', icon: 'FlaskConical' },
  DESIGN_ARTIFACT: { label: 'Design', icon: 'Figma' }, // Using Figma as placeholder
  OUTCOME_METRIC: { label: 'Outcome', icon: 'Target' },
};
