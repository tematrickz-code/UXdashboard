# Task 003: Phase 3 - Advanced Features Plan

**Status:** 📋 Planning
**Started:** 2025-12-12
**Mode:** Code

## Overview

Phase 3 will implement advanced features including enhanced drag-and-drop with animations, artifact lineage visualization, and a comprehensive detail modal for artifact editing. This plan identifies all requirements and assesses design system compliance.

## Design System Assessment

### ✅ Available Components
- **Card** - Base card component (from Phase 1)
- **Badge** - Artifact type badges (from Phase 1)
- **Button** - Primary, secondary, ghost variants (from Phase 1)
- **All 15 Icons** - Complete icon set (from Phase 1)

### 🚫 Missing UI Components (Need Approval)

Based on Phase 3 requirements, we need the following components that don't currently exist in the design system:

#### 1. Input Component
**Purpose:** Form text inputs for modal
**Proposed Implementation:**
```typescript
// src/components/ui/Input.tsx
interface InputProps {
  type?: 'text' | 'email' | 'number';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}
```

#### 2. Textarea Component
**Purpose:** Multi-line text input for descriptions
**Proposed Implementation:**
```typescript
// src/components/ui/Textarea.tsx
interface TextareaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}
```

#### 3. Select Component
**Purpose:** Dropdown for status/type selection
**Proposed Implementation:**
```typescript
// src/components/ui/Select.tsx
interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}
```

#### 4. Modal Component
**Purpose:** Reusable modal wrapper with overlay
**Proposed Implementation:**
```typescript
// src/components/ui/Modal.tsx
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}
```

**Design Patterns to Follow:**
- Use existing Tailwind v4 theme colors
- Consistent border-radius (rounded-lg)
- shadow-sm for subtle elevation
- Proper focus states (ring-2 ring-blue-500)
- Accessible (ARIA attributes, keyboard nav)
- Match existing component styling

---

## Phase 3 Components Breakdown

### 3.1 Enhanced Drag-and-Drop

**Goal:** Improve existing drag-drop with visual feedback and smooth animations.

**Components to Modify:**
1. `src/components/views/BoardView.tsx` - Add visual feedback during drag
2. `src/components/ItemCard.tsx` - Add draggable styling and animations

**New Features:**
- Opacity change during drag (opacity-50)
- Drop zone highlighting (border-2 border-blue-500)
- Smooth transitions (transition-all duration-200)
- Cursor feedback (cursor-grab, cursor-grabbing)
- Invalid drop prevention with visual warning

**Design System Components Used:**
- Existing Card component
- Tailwind animations (built-in)

**Success Criteria:**
- ✅ Smooth 60fps animations
- ✅ Clear visual feedback
- ✅ Prevents invalid drops
- ✅ Works across all browsers

---

### 3.2 Artifact Lineage Visualization

**Goal:** Visual parent-child relationships with navigation.

**Files to Create:**

#### `src/components/LineageGraph.tsx`
**Purpose:** Compact lineage display in cards and expanded view in modal

**Features:**
- Parent artifacts listed above
- Children artifacts listed below
- Click to navigate to related artifact
- Empty states for no parents/children
- Compact mode for cards (icon + count)
- Expanded mode for modal (full list)

**Props:**
```typescript
interface LineageGraphProps {
  artifact: WorkItem;
  mode: 'compact' | 'expanded';
  onNavigate?: (artifactId: string) => void;
}
```

#### `src/utils/lineage.ts`
**Purpose:** Utility functions for relationship management

**Functions:**
- `getArtifactAncestors(artifactId, allArtifacts)` - Get all parents recursively
- `getArtifactDescendants(artifactId, allArtifacts)` - Get all children recursively
- `validateNoCircularDependency(parentId, childId, allArtifacts)` - Prevent cycles
- `getDirectLineage(artifactId, allArtifacts)` - Get immediate parents and children

**Design System Components Used:**
- IconLink for lineage indicator
- Badge for child count
- Card for lineage items
- Button for navigation

**Files to Modify:**
- `src/components/ItemCard.tsx` - Add lineage indicators (icon badge)
- `src/store.ts` - Already has linkArtifacts/unlinkArtifacts methods

**Success Criteria:**
- ✅ Can link/unlink artifacts
- ✅ Lineage displays correctly
- ✅ No circular dependencies possible
- ✅ Navigation smooth and intuitive

---

### 3.3 Comprehensive Detail Modal

**Goal:** Full-featured artifact editing with lineage management.

**File to Create:**

#### `src/components/modals/ArtifactDetailModal.tsx`
**Purpose:** Comprehensive artifact editor

**Modal Sections:**

1. **Header**
   - Phase indicator badge
   - Artifact title (editable Input)
   - Close button (IconX)

2. **Metadata Row**
   - Status Select dropdown
   - Type Badge (read-only, for display)
   - Created/Updated dates

3. **Description**
   - Textarea (auto-grow)
   - Character count
   - Markdown preview (optional Phase 4)

4. **Metrics Section** (conditional)
   - Show for OUTCOME_METRIC types
   - Required for DONE status in DEVELOP/DELIVER phases
   - Textarea for metrics input
   - Validation warning if missing

5. **Lineage Section**
   - Expanded LineageGraph
   - "Link Parent" button
   - "Link Child" button
   - Manage relationships

6. **Footer**
   - Cancel button (secondary)
   - Save button (primary)
   - Delete button (ghost, with confirmation)

**Props:**
```typescript
interface ArtifactDetailModalProps {
  artifact: WorkItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updates: Partial<WorkItem>) => void;
  onDelete?: (artifactId: string) => void;
}
```

**Validation Rules:**
```typescript
- Title required (non-empty)
- Metrics required for:
  - status === 'DONE'
  - phase === 'DEVELOP' || phase === 'DELIVER'
  - type === 'OUTCOME_METRIC'
```

**Keyboard Shortcuts:**
- ESC - Close modal
- Cmd/Ctrl + S - Save
- Cmd/Ctrl + Enter - Save and close

**Design System Components Required:**
- ✅ Modal (NEW - needs approval)
- ✅ Input (NEW - needs approval)
- ✅ Textarea (NEW - needs approval)
- ✅ Select (NEW - needs approval)
- ✅ Button (existing)
- ✅ Badge (existing)
- ✅ Card (existing)
- ✅ IconX (existing)

**Success Criteria:**
- ✅ All fields editable
- ✅ Validation works correctly
- ✅ Lineage management functional
- ✅ Smooth UX with auto-save option
- ✅ Keyboard shortcuts work
- ✅ Accessible (ARIA, keyboard nav)

---

## Implementation Strategy

### Phase 3.0: Design System Components (CURRENT)
**Decision Point:** Need user approval for new components

**Options:**
1. **Create all 4 missing components** (Input, Textarea, Select, Modal)
   - Pros: Complete design system, reusable
   - Cons: More upfront work
   
2. **Use native HTML elements** (input, textarea, select)
   - Pros: Faster implementation
   - Cons: Inconsistent styling, no design system

3. **Hybrid approach** - Create Modal only, use native for form elements
   - Pros: Balanced approach
   - Cons: Partial design system coverage

**Recommendation:** Create all 4 components following existing patterns for complete design system coverage.

### Phase 3.1: Drag-and-Drop Enhancement
- Modify BoardView with animation classes
- Update ItemCard with draggable states
- Test smooth transitions
- Verify 60fps performance

### Phase 3.2: Lineage Implementation
- Create lineage.ts utilities
- Build LineageGraph component
- Update ItemCard with lineage indicators
- Test circular dependency prevention

### Phase 3.3: Detail Modal
- Create new UI components (if approved)
- Build ArtifactDetailModal
- Integrate with store
- Add validation logic
- Test keyboard shortcuts

### Phase 3.4: Testing
- Unit tests for lineage utilities
- Component tests for LineageGraph
- Integration tests for modal workflow
- Drag-drop interaction tests

### Phase 3.5: Documentation
- Update task tracker
- Document new components
- Add usage examples
- Update ARCHITECTURE.md

---

## Required Approvals

Before proceeding with implementation, I need approval for:

### 1. New UI Components
- ✅ Input component design
- ✅ Textarea component design
- ✅ Select component design  
- ✅ Modal component design

**Question:** Should I create these 4 components following the existing design patterns, or would you prefer a different approach?

### 2. Implementation Approach
**Current Plan:** 
- Phase 3.0: Create design system components
- Phase 3.1: Enhance drag-drop
- Phase 3.2: Implement lineage
- Phase 3.3: Build detail modal

**Question:** Does this order and approach sound good to you?

### 3. Feature Scope
**Current Scope:**
- Enhanced drag-drop with animations
- Lineage visualization (parents + children)
- Full detail modal with validation
- No markdown preview (save for Phase 4)

**Question:** Is this the right scope for Phase 3, or should we adjust?

---

## Dependencies & Risks

### Dependencies
- Zustand store methods (already implemented)
- Type system (already extended)
- Icon system (complete)
- Existing UI components (Card, Badge, Button)

### Risks
| Risk | Probability | Mitigation |
|------|-------------|------------|
| Design system compliance issues | Low | Get approval before creating components |
| Drag-drop performance | Low | Use CSS transforms, test thoroughly |
| Circular dependency bugs | Medium | Implement validation before linking |
| Modal UX complexity | Medium | Follow existing patterns, test keyboard nav |
| Form validation edge cases | Medium | Comprehensive validation tests |

---

## Estimated Effort

- Phase 3.0 (Design System): 2-3 hours
- Phase 3.1 (Drag-Drop): 1-2 hours
- Phase 3.2 (Lineage): 2-3 hours
- Phase 3.3 (Detail Modal): 3-4 hours
- Phase 3.4 (Testing): 1-2 hours
- Phase 3.5 (Documentation): 1 hour

**Total:** 10-15 hours

---

## Next Steps

1. **Get User Approval** for new design system components
2. **Implement Phase 3.0** - Create Input, Textarea, Select, Modal components
3. **Proceed with 3.1** - Enhanced drag-drop
4. **Implement 3.2** - Lineage system
5. **Build 3.3** - Detail modal
6. **Test thoroughly** - All features
7. **Document** - Complete task tracker

---

## Questions for User

Before I proceed with implementation:

1. **Do I have approval to create the 4 new UI components** (Input, Textarea, Select, Modal) following the existing design patterns?

2. **Should I implement them all at once** (Phase 3.0), or would you prefer a different approach?

3. **Are there any specific styling preferences** or accessibility requirements beyond what's mentioned?

4. **Is the proposed Phase 3 scope acceptable**, or would you like to add/remove features?

Please confirm and I'll proceed with implementation! 🚀