import type { Phase, WorkItemStatus, WorkItemType } from '../types';

/**
 * Get context-aware status label based on phase
 * 
 * @param phase - The current phase
 * @param status - The status to get label for
 * @returns Contextual label for the status
 */
export const getStatusLabel = (phase: Phase, status: WorkItemStatus): string => {
  const labels: Record<Phase, Record<WorkItemStatus, string>> = {
    DISCOVER: {
      TODO: 'Research Backlog',
      IN_PROGRESS: 'In Field / Conducting',
      DONE: 'Captured Data',
    },
    DEFINE: {
      TODO: 'Unsorted Findings',
      IN_PROGRESS: 'Synthesis & Mapping',
      DONE: 'Key Insights',
    },
    DEVELOP: {
      TODO: 'Ideation / Hypotheses',
      IN_PROGRESS: 'Prototyping & Testing',
      DONE: 'Validated Solutions',
    },
    DELIVER: {
      TODO: 'Spec Creation',
      IN_PROGRESS: 'Dev Handoff',
      DONE: 'Live / Outcomes',
    },
  };
  
  return labels[phase][status];
};

/**
 * Get phase-specific label for add item button
 * 
 * @param phase - The current phase
 * @returns Label for add button
 */
export const getAddItemLabel = (phase: Phase): string => {
  const labels: Record<Phase, string> = {
    DISCOVER: 'Observation',
    DEFINE: 'Insight',
    DEVELOP: 'Hypothesis',
    DELIVER: 'Spec',
  };
  
  return labels[phase];
};

/**
 * Get phase description
 * 
 * @param phase - The phase to get description for
 * @returns Phase description
 */
export const getPhaseDescription = (phase: Phase): string => {
  const descriptions: Record<Phase, string> = {
    DISCOVER: 'Research & Understand',
    DEFINE: 'Synthesize & Strategize',
    DEVELOP: 'Ideate & Experiment',
    DELIVER: 'Build & Measure',
  };
  
  return descriptions[phase];
};

/**
 * Get detailed phase description
 * 
 * @param phase - The phase to get detailed description for
 * @returns Detailed phase description
 */
export const getPhaseDetailedDescription = (phase: Phase): string => {
  const descriptions: Record<Phase, string> = {
    DISCOVER: 'Gather raw data, conduct interviews, and map existing landscapes.',
    DEFINE: 'Synthesize findings, identify patterns, and define the problem space.',
    DEVELOP: 'Generate ideas, prototype solutions, and test hypotheses.',
    DELIVER: 'Finalize designs, handoff to development, and measure outcomes.',
  };
  
  return descriptions[phase];
};

/**
 * Get human-readable label for work item type
 * 
 * @param type - The work item type
 * @returns Human-readable label
 */
export const getTypeLabel = (type: WorkItemType): string => {
  const labels: Record<WorkItemType, string> = {
    RESEARCH_ACTIVITY: 'Research',
    INSIGHT: 'Insight',
    PROBLEM_STATEMENT: 'Problem',
    HYPOTHESIS: 'Hypothesis',
    EXPERIMENT: 'Experiment',
    DESIGN_ARTIFACT: 'Design',
    OUTCOME_METRIC: 'Outcome',
  };
  
  return labels[type];
};

/**
 * Get action verb for phase and status combination
 * 
 * @param phase - The current phase
 * @param status - The current status
 * @returns Action verb describing the work
 */
export const getActionVerb = (phase: Phase, status: WorkItemStatus): string => {
  const verbs: Record<Phase, Record<WorkItemStatus, string>> = {
    DISCOVER: {
      TODO: 'Plan',
      IN_PROGRESS: 'Conduct',
      DONE: 'Captured',
    },
    DEFINE: {
      TODO: 'Review',
      IN_PROGRESS: 'Synthesize',
      DONE: 'Identified',
    },
    DEVELOP: {
      TODO: 'Ideate',
      IN_PROGRESS: 'Test',
      DONE: 'Validated',
    },
    DELIVER: {
      TODO: 'Specify',
      IN_PROGRESS: 'Handoff',
      DONE: 'Launched',
    },
  };
  
  return verbs[phase][status];
};

/**
 * Get workspace title for phase
 * 
 * @param phase - The phase
 * @returns Workspace title
 */
export const getWorkspaceTitle = (phase: Phase): string => {
  const titles: Record<Phase, string> = {
    DISCOVER: 'Discover Workspace',
    DEFINE: 'Define Workspace',
    DEVELOP: 'Develop Workspace',
    DELIVER: 'Deliver Workspace',
  };
  
  return titles[phase];
};

/**
 * Get artifact count label
 * 
 * @param count - Number of artifacts
 * @param phase - The phase (for context)
 * @returns Formatted count label
 */
export const getArtifactCountLabel = (count: number, phase: Phase): string => {
  if (count === 0) return 'No artifacts';
  if (count === 1) return '1 Artifact';
  return `${count} Artifacts`;
};

/**
 * Get empty state message for phase
 * 
 * @param phase - The phase
 * @returns Empty state message
 */
export const getEmptyStateMessage = (phase: Phase): string => {
  const messages: Record<Phase, string> = {
    DISCOVER: 'Start by adding research activities and observations',
    DEFINE: 'Add insights and problem statements from your research',
    DEVELOP: 'Create hypotheses and experiments to test solutions',
    DELIVER: 'Add specifications and track outcome metrics',
  };
  
  return messages[phase];
};

/**
 * Get call-to-action text for add button
 * 
 * @param phase - The phase
 * @returns CTA text
 */
export const getAddItemCTA = (phase: Phase): string => {
  const ctas: Record<Phase, string> = {
    DISCOVER: 'Add Observation',
    DEFINE: 'Add Insight',
    DEVELOP: 'Add Hypothesis',
    DELIVER: 'Add Spec',
  };
  
  return ctas[phase];
};