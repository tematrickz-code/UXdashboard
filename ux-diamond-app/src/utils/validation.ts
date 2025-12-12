import type { WorkItem, WorkItemStatus, WorkItemType, Phase } from '../types';

/**
 * Validation result interface
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Check if metrics are required for a work item based on its status and phase
 * 
 * @param artifact - The work item to check
 * @returns true if metrics are required, false otherwise
 */
export const requiresMetrics = (artifact: WorkItem): boolean => {
  return (
    artifact.status === 'DONE' &&
    (artifact.phase === 'DEVELOP' || artifact.phase === 'DELIVER')
  );
};

/**
 * Validate if a work item type is appropriate for a given phase
 * 
 * @param type - The work item type
 * @param phase - The phase to check against
 * @returns true if the type is valid for the phase, false otherwise
 */
export const isValidTypeForPhase = (
  type: WorkItemType,
  phase: Phase
): boolean => {
  const validTypes: Record<Phase, WorkItemType[]> = {
    DISCOVER: ['RESEARCH_ACTIVITY'],
    DEFINE: ['INSIGHT', 'PROBLEM_STATEMENT'],
    DEVELOP: ['HYPOTHESIS', 'EXPERIMENT'],
    DELIVER: ['DESIGN_ARTIFACT', 'OUTCOME_METRIC']
  };
  
  return validTypes[phase].includes(type);
};

/**
 * Check if a status transition is allowed
 * 
 * @param from - The current status
 * @param to - The target status
 * @returns true if the transition is allowed, false otherwise
 */
export const canTransitionStatus = (
  from: WorkItemStatus,
  to: WorkItemStatus
): boolean => {
  // Allow staying in the same status
  if (from === to) return true;
  
  const transitions: Record<WorkItemStatus, WorkItemStatus[]> = {
    TODO: ['IN_PROGRESS'],
    IN_PROGRESS: ['TODO', 'DONE'],
    DONE: ['IN_PROGRESS'] // Can reopen
  };
  
  return transitions[from].includes(to);
};

/**
 * Get the list of valid work item types for a given phase
 * 
 * @param phase - The phase to get valid types for
 * @returns Array of valid work item types
 */
export const getValidTypesForPhase = (phase: Phase): WorkItemType[] => {
  const validTypes: Record<Phase, WorkItemType[]> = {
    DISCOVER: ['RESEARCH_ACTIVITY'],
    DEFINE: ['INSIGHT', 'PROBLEM_STATEMENT'],
    DEVELOP: ['HYPOTHESIS', 'EXPERIMENT'],
    DELIVER: ['DESIGN_ARTIFACT', 'OUTCOME_METRIC']
  };
  
  return validTypes[phase];
};

/**
 * Get a user-friendly error message for an invalid type-phase combination
 * 
 * @param type - The work item type
 * @param phase - The phase
 * @returns Error message string
 */
export const getTypePhaseError = (type: WorkItemType, phase: Phase): string => {
  const validTypes = getValidTypesForPhase(phase);
  const typeNames = validTypes.join(', ');
  return `${type} is not valid for ${phase} phase. Valid types: ${typeNames}`;
};

/**
 * Comprehensive validation for a work item
 * 
 * @param artifact - The work item to validate
 * @returns ValidationResult with errors and warnings
 */
export const validateArtifact = (artifact: WorkItem): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Title validation
  if (!artifact.title || artifact.title.trim().length === 0) {
    errors.push('Title is required');
  } else if (artifact.title.trim().length > 200) {
    warnings.push('Title is very long (>200 characters)');
  }
  
  // Description validation
  if (artifact.description && artifact.description.length > 5000) {
    warnings.push('Description is very long (>5000 characters)');
  }
  
  // Metrics validation
  if (requiresMetrics(artifact) && !artifact.metrics) {
    errors.push('Metrics are required for completed items in this phase');
  }
  
  // Type-phase compatibility
  if (!isValidTypeForPhase(artifact.type, artifact.phase)) {
    errors.push(getTypePhaseError(artifact.type, artifact.phase));
  }
  
  // Metrics warning for non-done items
  if (
    artifact.metrics &&
    artifact.status !== 'DONE' &&
    (artifact.phase === 'DEVELOP' || artifact.phase === 'DELIVER')
  ) {
    warnings.push('Metrics are typically added when marking an item as done');
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Validate a status transition for a work item
 * 
 * @param artifact - The work item
 * @param newStatus - The target status
 * @returns ValidationResult with errors and warnings
 */
export const validateStatusTransition = (
  artifact: WorkItem,
  newStatus: WorkItemStatus
): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Check if transition is allowed
  if (!canTransitionStatus(artifact.status, newStatus)) {
    errors.push(`Cannot transition from ${artifact.status} to ${newStatus}`);
  }
  
  // Check if metrics are required for DONE status
  if (newStatus === 'DONE' && requiresMetrics({ ...artifact, status: 'DONE' })) {
    if (!artifact.metrics) {
      errors.push('Metrics must be added before marking this item as done');
    }
  }
  
  // Warning for moving from DONE back to IN_PROGRESS
  if (artifact.status === 'DONE' && newStatus === 'IN_PROGRESS') {
    warnings.push('Reopening a completed item - consider creating a new item instead');
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Validate artifact creation
 * 
 * @param artifact - The work item to create
 * @returns ValidationResult with errors and warnings
 */
export const validateArtifactCreation = (
  artifact: Omit<WorkItem, 'id' | 'createdAt' | 'updatedAt'>
): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Title required
  if (!artifact.title || artifact.title.trim().length === 0) {
    errors.push('Title is required');
  }
  
  // Type-phase compatibility
  if (!isValidTypeForPhase(artifact.type, artifact.phase)) {
    errors.push(getTypePhaseError(artifact.type, artifact.phase));
  }
  
  // New items should typically start in TODO status
  if (artifact.status !== 'TODO') {
    warnings.push('New items typically start in TODO status');
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Get all validation errors and warnings for display
 * 
 * @param result - ValidationResult to format
 * @returns Array of formatted message strings
 */
export const formatValidationMessages = (result: ValidationResult): string[] => {
  const messages: string[] = [];
  
  result.errors.forEach(error => {
    messages.push(`❌ ${error}`);
  });
  
  result.warnings.forEach(warning => {
    messages.push(`⚠️ ${warning}`);
  });
  
  return messages;
};