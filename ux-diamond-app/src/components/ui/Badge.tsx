import React from 'react';
import type { WorkItemType } from '../../types';
import { ITEM_TYPE_CONFIG } from '../../types';
import {
  IconSearch,
  IconLightbulb,
  IconTarget,
  IconBeaker,
  IconLayout,
  IconFileCheck,
  IconTrendUp,
} from '../icons';

interface BadgeProps {
  type: WorkItemType;
}

/**
 * Badge component - Displays artifact type with icon and color coding
 * Uses existing ITEM_TYPE_CONFIG from types.ts for consistency
 */
export const Badge = ({ type }: BadgeProps) => {
  const config = ITEM_TYPE_CONFIG[type];
  
  // Map icon names to components
  const getIcon = (iconName: string) => {
    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
      'Search': IconSearch,
      'Lightbulb': IconLightbulb,
      'AlertCircle': IconTarget, // Using Target for AlertCircle
      'HelpCircle': IconBeaker, // Using Beaker for HelpCircle (hypothesis)
      'FlaskConical': IconBeaker,
      'Figma': IconLayout, // Using Layout for Figma
      'Target': IconTrendUp, // Using TrendUp for Target (outcomes)
    };
    
    const IconComponent = iconMap[iconName] || IconSearch;
    return <IconComponent className="w-3 h-3 mr-1" />;
  };

  // Color styles for each type
  const styles: Record<WorkItemType, string> = {
    RESEARCH_ACTIVITY: 'bg-blue-50 text-blue-700 border-blue-200',
    INSIGHT: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    PROBLEM_STATEMENT: 'bg-red-50 text-red-700 border-red-200',
    HYPOTHESIS: 'bg-amber-50 text-amber-700 border-amber-200',
    EXPERIMENT: 'bg-pink-50 text-pink-700 border-pink-200',
    DESIGN_ARTIFACT: 'bg-purple-50 text-purple-700 border-purple-200',
    OUTCOME_METRIC: 'bg-green-100 text-green-800 border-green-300',
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${styles[type]}`}>
      {getIcon(config.icon)}
      {config.label}
    </span>
  );
};