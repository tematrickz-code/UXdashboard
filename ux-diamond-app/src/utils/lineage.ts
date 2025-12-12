import type { WorkItem } from '../types';

/**
 * Get all parent artifacts recursively (ancestors)
 */
export const getArtifactAncestors = (
  artifactId: string,
  allArtifacts: WorkItem[]
): WorkItem[] => {
  const artifact = allArtifacts.find((a) => a.id === artifactId);
  if (!artifact || !artifact.parentIds || artifact.parentIds.length === 0) {
    return [];
  }

  const parents = allArtifacts.filter((a) => artifact.parentIds.includes(a.id));
  const ancestors: WorkItem[] = [...parents];

  // Recursively get ancestors of parents
  parents.forEach((parent) => {
    const parentAncestors = getArtifactAncestors(parent.id, allArtifacts);
    parentAncestors.forEach((ancestor) => {
      if (!ancestors.find((a) => a.id === ancestor.id)) {
        ancestors.push(ancestor);
      }
    });
  });

  return ancestors;
};

/**
 * Get all child artifacts recursively (descendants)
 */
export const getArtifactDescendants = (
  artifactId: string,
  allArtifacts: WorkItem[]
): WorkItem[] => {
  const artifact = allArtifacts.find((a) => a.id === artifactId);
  if (!artifact || !artifact.childIds || artifact.childIds.length === 0) {
    return [];
  }

  const children = allArtifacts.filter((a) => artifact.childIds.includes(a.id));
  const descendants: WorkItem[] = [...children];

  // Recursively get descendants of children
  children.forEach((child) => {
    const childDescendants = getArtifactDescendants(child.id, allArtifacts);
    childDescendants.forEach((descendant) => {
      if (!descendants.find((d) => d.id === descendant.id)) {
        descendants.push(descendant);
      }
    });
  });

  return descendants;
};

/**
 * Validate that linking two artifacts won't create a circular dependency
 */
export const validateNoCircularDependency = (
  parentId: string,
  childId: string,
  allArtifacts: WorkItem[]
): boolean => {
  // Can't link an artifact to itself
  if (parentId === childId) {
    return false;
  }

  // Check if the proposed parent is already a descendant of the proposed child
  const childDescendants = getArtifactDescendants(childId, allArtifacts);
  const wouldCreateCycle = childDescendants.some((d) => d.id === parentId);

  return !wouldCreateCycle;
};

/**
 * Get direct parents and children of an artifact
 */
export const getDirectLineage = (
  artifactId: string,
  allArtifacts: WorkItem[]
): { parents: WorkItem[]; children: WorkItem[] } => {
  const artifact = allArtifacts.find((a) => a.id === artifactId);
  
  if (!artifact) {
    return { parents: [], children: [] };
  }

  const parents = allArtifacts.filter(
    (a) => artifact.parentIds && artifact.parentIds.includes(a.id)
  );

  const children = allArtifacts.filter(
    (a) => artifact.childIds && artifact.childIds.includes(a.id)
  );

  return { parents, children };
};

/**
 * Count the total number of descendants for an artifact
 */
export const countDescendants = (
  artifactId: string,
  allArtifacts: WorkItem[]
): number => {
  return getArtifactDescendants(artifactId, allArtifacts).length;
};

/**
 * Check if an artifact has any lineage relationships
 */
export const hasLineage = (artifact: WorkItem): boolean => {
  const hasParents = artifact.parentIds && artifact.parentIds.length > 0;
  const hasChildren = artifact.childIds && artifact.childIds.length > 0;
  return hasParents || hasChildren;
};