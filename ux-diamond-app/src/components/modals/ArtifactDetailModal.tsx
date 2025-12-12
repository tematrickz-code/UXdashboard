import React, { useState, useEffect } from 'react';
import type { WorkItem, WorkItemStatus, WorkItemType, Phase } from '../../types';
import { PHASE_CONFIG, ITEM_TYPE_CONFIG } from '../../types';
import { Modal, Input, Textarea, Select, Button, Badge } from '../ui';
import type { SelectOption } from '../ui';
import { LineageGraph } from '../LineageGraph';
import { useStore } from '../../store';
import { validateArtifact, validateStatusTransition, requiresMetrics, formatValidationMessages, getValidTypesForPhase } from '../../utils/validation';
import type { ValidationResult } from '../../utils/validation';
import { getStatusLabel } from '../../utils/terminology';

interface ArtifactDetailModalProps {
  artifact: WorkItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updates: Partial<WorkItem>) => void;
  onDelete?: (artifactId: string) => void;
}

export const ArtifactDetailModal: React.FC<ArtifactDetailModalProps> = ({
  artifact,
  isOpen,
  onClose,
  onSave,
  onDelete,
}) => {
  const workItems = useStore((state) => state.items);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<WorkItemType>('RESEARCH_ACTIVITY');
  const [status, setStatus] = useState<WorkItemStatus>('TODO');
  const [metrics, setMetrics] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  // Initialize form when artifact changes
  useEffect(() => {
    if (artifact) {
      setTitle(artifact.title);
      setDescription(artifact.description || '');
      setType(artifact.type);
      setStatus(artifact.status);
      setMetrics(artifact.metrics || '');
      setHasChanges(false);
    }
  }, [artifact]);

  // Track changes and validate
  useEffect(() => {
    if (artifact) {
      const changed =
        title !== artifact.title ||
        description !== (artifact.description || '') ||
        type !== artifact.type ||
        status !== artifact.status ||
        metrics !== (artifact.metrics || '');
      setHasChanges(changed);

      // Validate current state
      const updatedArtifact: WorkItem = {
        ...artifact,
        title: title.trim(),
        description: description.trim(),
        type,
        status,
        metrics: metrics.trim() || undefined,
      };
      const result = validateArtifact(updatedArtifact);
      setValidationResult(result);
    }
  }, [title, description, type, status, metrics, artifact]);

  if (!artifact) return null;

  const handleSave = () => {
    // Create updated artifact for validation
    const updatedArtifact: WorkItem = {
      ...artifact,
      title: title.trim(),
      description: description.trim(),
      type,
      status,
      metrics: metrics.trim() || undefined,
    };

    // Comprehensive validation
    const result = validateArtifact(updatedArtifact);

    // Also validate status transition
    if (status !== artifact.status) {
      const transitionResult = validateStatusTransition(artifact, status);
      result.errors.push(...transitionResult.errors);
      result.warnings.push(...transitionResult.warnings);
      result.valid = result.valid && transitionResult.valid;
    }

    if (!result.valid) {
      // Show errors
      alert('Validation Error:\n' + result.errors.join('\n'));
      return;
    }

    // Warn about warnings but allow save
    if (result.warnings.length > 0) {
      const proceed = confirm(
        'Warning:\n' + result.warnings.join('\n') + '\n\nDo you want to continue?'
      );
      if (!proceed) return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      type,
      status,
      metrics: metrics.trim() || undefined,
    });

    onClose();
  };

  const handleDelete = () => {
    if (onDelete && confirm('Are you sure you want to delete this artifact?')) {
      onDelete(artifact.id);
      onClose();
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      if (confirm('You have unsaved changes. Are you sure you want to close?')) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  const showMetricsSection = (): boolean => {
    const updatedArtifact: WorkItem = { ...artifact, type, status };
    return type === 'OUTCOME_METRIC' || requiresMetrics(updatedArtifact);
  };

  // Context-aware status options based on phase
  const statusOptions: SelectOption[] = [
    { value: 'TODO', label: getStatusLabel(artifact.phase, 'TODO') },
    { value: 'IN_PROGRESS', label: getStatusLabel(artifact.phase, 'IN_PROGRESS') },
    { value: 'DONE', label: getStatusLabel(artifact.phase, 'DONE') },
  ];

  // Type options based on phase
  const typeOptions: SelectOption[] = getValidTypesForPhase(artifact.phase).map(typeValue => ({
    value: typeValue,
    label: ITEM_TYPE_CONFIG[typeValue].label,
  }));

  const phaseConfig = PHASE_CONFIG[artifact.phase];
  const typeConfig = ITEM_TYPE_CONFIG[type];

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCancel}
      size="lg"
      showCloseButton={true}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div
              className="px-3 py-1 rounded-md text-sm font-semibold text-white"
              style={{ backgroundColor: phaseConfig.color }}
            >
              {phaseConfig.label}
            </div>
            <Badge type={artifact.type} />
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <Input
              id="title"
              value={title}
              onChange={setTitle}
              placeholder="Enter artifact title..."
              required
            />
          </div>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-2">
              Status
            </label>
            <Select
              id="status"
              value={status}
              onChange={(value) => setStatus(value as WorkItemStatus)}
              options={statusOptions}
            />
          </div>
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-2">
              Type
            </label>
            <Select
              id="type"
              value={type}
              onChange={(value) => setType(value as WorkItemType)}
              options={typeOptions}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-2">
            Description
          </label>
          <Textarea
            id="description"
            value={description}
            onChange={setDescription}
            placeholder="Add a description..."
            rows={4}
          />
        </div>

        {/* Metrics Section (conditional) */}
        {showMetricsSection() && (
          <div>
            <label htmlFor="metrics" className="block text-sm font-medium text-slate-700 mb-2">
              Metrics {requiresMetrics({ ...artifact, type, status }) && <span className="text-red-500">*</span>}
            </label>
            <Textarea
              id="metrics"
              value={metrics}
              onChange={setMetrics}
              placeholder="Enter outcome metrics, KPIs, or success criteria..."
              rows={3}
              required={requiresMetrics({ ...artifact, type, status })}
            />
            {requiresMetrics({ ...artifact, type, status }) && !metrics.trim() && (
              <p className="mt-1 text-xs text-amber-600">
                Metrics are required for completed items in Develop/Deliver phases
              </p>
            )}
          </div>
        )}

        {/* Validation Messages */}
        {validationResult && (validationResult.errors.length > 0 || validationResult.warnings.length > 0) && (
          <div className="space-y-2">
            {validationResult.errors.length > 0 && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-semibold text-red-800 mb-1">Errors:</p>
                <ul className="text-sm text-red-700 space-y-1">
                  {validationResult.errors.map((error, index) => (
                    <li key={index}>❌ {error}</li>
                  ))}
                </ul>
              </div>
            )}
            {validationResult.warnings.length > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm font-semibold text-amber-800 mb-1">Warnings:</p>
                <ul className="text-sm text-amber-700 space-y-1">
                  {validationResult.warnings.map((warning, index) => (
                    <li key={index}>⚠️ {warning}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Lineage Section */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            Artifact Relationships
          </h3>
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <LineageGraph
              artifact={artifact}
              allArtifacts={workItems}
              mode="expanded"
              onNavigate={(id) => {
                console.log('Navigate to artifact:', id);
                // Could implement navigation to different artifact here
              }}
            />
          </div>
        </div>

        {/* Metadata footer */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-200">
          <div>
            Created: {new Date(artifact.createdAt).toLocaleDateString()}
          </div>
          <div>
            Updated: {new Date(artifact.updatedAt).toLocaleDateString()}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          {onDelete && (
            <Button
              variant="ghost"
              onClick={handleDelete}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              Delete
            </Button>
          )}
          <div className="flex items-center gap-3 ml-auto">
            <Button
              variant="secondary"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSave}
              disabled={validationResult?.errors && validationResult.errors.length > 0}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};