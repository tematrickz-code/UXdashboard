# Phase 4: Polish & Optimization - Planning Document

**Task ID:** 004
**Phase:** 4 (Polish & Optimization)
**Date Created:** 2025-12-12
**Status:** Planning
**Mode:** Code

---

## Overview

Phase 4 is the final polish phase that will add validation, centralized UX terminology, comprehensive testing, and complete documentation to create a production-ready application.

---

## Objectives

1. **Validation & Business Rules** - Enforce Double Diamond workflow rules
2. **UX Terminology System** - Centralized, context-aware labels
3. **Testing Infrastructure** - Set up comprehensive test suite
4. **Documentation** - Complete user and developer documentation
5. **Final Integration** - Ensure all features work seamlessly together

---

## Phase 4.1: Validation & Business Rules

### Goal
Implement validation rules that enforce the Double Diamond methodology and prevent invalid states.

### Files to Create

#### 1. `src/utils/validation.ts` (~120 lines)

**Exports:**
```typescript
// Metrics validation
export const requiresMetrics = (artifact: WorkItem): boolean

// Phase-appropriate types
export const isValidTypeForPhase = (type: WorkItemType, phase: Phase): boolean

// Status transitions
export const canTransitionStatus = (from: WorkItemStatus, to: WorkItemStatus): boolean

// Comprehensive validation
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export const validateArtifact = (artifact: WorkItem): ValidationResult
```

**Validation Rules:**

1. **Metrics Requirement:**
   - Required when `status === 'DONE'` AND `phase === 'DEVELOP' || phase === 'DELIVER'`
   - Error message: "Metrics required for completed items in this phase"

2. **Phase-Type Compatibility:**
   - DISCOVER: Only RESEARCH_ACTIVITY
   - DEFINE: INSIGHT, PROBLEM_STATEMENT
   - DEVELOP: HYPOTHESIS, EXPERIMENT
   - DELIVER: DESIGN_ARTIFACT, OUTCOME_METRIC

3. **Status Transitions:**
   - TODO → IN_PROGRESS
   - IN_PROGRESS → TODO, DONE
   - DONE → IN_PROGRESS (reopen)

4. **Required Fields:**
   - title: Must not be empty
   - phase: Must be valid Phase
   - type: Must match phase

### Integration Points

**Files to Modify:**

1. **`src/components/modals/ArtifactDetailModal.tsx`**
   - Import validation functions
   - Call `validateArtifact()` before save
   - Display validation errors/warnings
   - Prevent save if invalid

2. **`src/store.ts`**
   - Add validation to `updateWorkItem()`
   - Add validation to `createWorkItem()`
   - Log validation warnings to console

3. **`src/components/views/BoardView.tsx`**
   - Validate before drag-drop status change
   - Show error toast if invalid

### Success Criteria
- ✅ All validation rules enforced
- ✅ Clear, user-friendly error messages
- ✅ No invalid states possible
- ✅ Validation runs before all state changes

---

## Phase 4.2: UX Terminology System

### Goal
Create centralized, context-aware terminology that matches UX methodology across all UI.

### Files to Create

#### 1. `src/utils/terminology.ts` (~150 lines)

**Exports:**
```typescript
// Status labels per phase
export const getStatusLabel = (phase: Phase, status: WorkItemStatus): string

// Add item labels per phase
export const getAddItemLabel = (phase: Phase): string

// Phase descriptions
export const getPhaseDescription = (phase: Phase): string

// Artifact type labels
export const getTypeLabel = (type: WorkItemType): string

// Action verbs per phase
export const getActionVerb = (phase: Phase, status: WorkItemStatus): string
```

**Terminology Mapping:**

**Status Labels:**
```typescript
DISCOVER: {
  TODO: 'Research Backlog',
  IN_PROGRESS: 'In Field / Conducting',
  DONE: 'Captured Data'
}
DEFINE: {
  TODO: 'Unsorted Findings',
  IN_PROGRESS: 'Synthesis & Mapping',
  DONE: 'Key Insights'
}
DEVELOP: {
  TODO: 'Ideation / Hypotheses',
  IN_PROGRESS: 'Prototyping & Testing',
  DONE: 'Validated Solutions'
}
DELIVER: {
  TODO: 'Spec Creation',
  IN_PROGRESS: 'Dev Handoff',
  DONE: 'Live / Outcomes'
}
```

**Add Item Labels:**
```typescript
DISCOVER: 'Add Observation'
DEFINE: 'Add Insight'
DEVELOP: 'Add Hypothesis'
DELIVER: 'Add Spec'
```

**Action Verbs:**
```typescript
DISCOVER: { TODO: 'Plan', IN_PROGRESS: 'Conduct', DONE: 'Captured' }
DEFINE: { TODO: 'Review', IN_PROGRESS: 'Synthesize', DONE: 'Identified' }
DEVELOP: { TODO: 'Ideate', IN_PROGRESS: 'Test', DONE: 'Validated' }
DELIVER: { TODO: 'Specify', IN_PROGRESS: 'Handoff', DONE: 'Launched' }
```

### Integration Points

**Files to Modify:**

1. **`src/components/views/BoardView.tsx`**
   - Use `getStatusLabel()` for column headers
   - Use `getAddItemLabel()` for add buttons

2. **`src/components/views/TimelineView.tsx`**
   - Use `getPhaseDescription()` for phase headers
   - Use `getTypeLabel()` for artifact badges

3. **`src/components/modals/ArtifactDetailModal.tsx`**
   - Use `getStatusLabel()` for status dropdown
   - Use `getActionVerb()` for button text

4. **`src/components/modals/NewProjectModal.tsx`**
   - Use phase descriptions

5. **Remove all hardcoded labels** throughout the app

### Success Criteria
- ✅ No hardcoded labels in components
- ✅ Consistent terminology across all views
- ✅ Easy to update centrally
- ✅ Matches UX best practices

---

## Phase 4.3: Testing Infrastructure

### Goal
Set up comprehensive testing with Vitest and React Testing Library.

### Files to Create

#### 1. `vitest.config.ts` (~30 lines)
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'src/test/']
    }
  }
});
```

#### 2. `src/test/setup.ts` (~20 lines)
```typescript
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});
```

#### 3. `src/test/helpers.tsx` (~50 lines)
```typescript
// Mock store wrapper
export const createMockStore = (initialState?: Partial<AppState>)

// Render with providers
export const renderWithStore = (component: ReactElement, initialState?: Partial<AppState>)

// Mock data generators
export const createMockWorkItem = (overrides?: Partial<WorkItem>): WorkItem
export const createMockProject = (overrides?: Partial<Project>): Project
```

### Dependencies to Install
```bash
npm install -D vitest @vitest/ui @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

### Success Criteria
- ✅ Vitest configured correctly
- ✅ Tests can import components
- ✅ Coverage reporting works
- ✅ Helper utilities created

---

## Phase 4.4: Comprehensive Tests

### Goal
Achieve 80%+ test coverage with unit, component, and integration tests.

### Test Files to Create

#### 1. Utility Tests

**`src/utils/__tests__/validation.test.ts`** (~100 lines)
- Test `requiresMetrics()` for all phase/status combinations
- Test `isValidTypeForPhase()` for all types
- Test `canTransitionStatus()` for all transitions
- Test `validateArtifact()` with valid/invalid artifacts

**`src/utils/__tests__/lineage.test.ts`** (~120 lines)
- Test `getArtifactAncestors()` with single/multiple parents
- Test `getArtifactDescendants()` with single/multiple children
- Test `validateNoCircularDependency()` prevents cycles
- Test edge cases (orphans, deep trees)

**`src/utils/__tests__/terminology.test.ts`** (~80 lines)
- Test `getStatusLabel()` returns correct labels
- Test `getAddItemLabel()` for all phases
- Test `getPhaseDescription()` is defined
- Test `getActionVerb()` matches phase

#### 2. Component Tests

**`src/components/ui/__tests__/Button.test.tsx`** (~60 lines)
- Test all variants render correctly
- Test onClick handler
- Test disabled state
- Test className merging

**`src/components/ui/__tests__/Modal.test.tsx`** (~80 lines)
- Test opens/closes correctly
- Test ESC key closes
- Test click outside closes
- Test focus trap works
- Test sizes render correctly

**`src/components/__tests__/ProjectSwitcher.test.tsx`** (~100 lines)
- Test displays all projects
- Test switches active project on click
- Test opens/closes on click
- Test "Create Project" button

**`src/components/modals/__tests__/NewProjectModal.test.tsx`** (~120 lines)
- Test form validation
- Test creates project on submit
- Test closes on cancel
- Test required fields

#### 3. Integration Tests

**`src/__tests__/dragAndDrop.integration.test.tsx`** (~150 lines)
- Test drag artifact between columns
- Test status updates correctly
- Test invalid drops prevented
- Test visual feedback during drag

**`src/__tests__/projectManagement.integration.test.tsx`** (~100 lines)
- Test create new project
- Test switch between projects
- Test artifacts filtered by project
- Test delete project

**`src/__tests__/lineageSystem.integration.test.tsx`** (~120 lines)
- Test link parent to child
- Test navigate through lineage
- Test circular dependency prevention
- Test unlink relationships

### Coverage Goals
- **Utilities:** 90%+
- **Components:** 80%+
- **Store:** 85%+
- **Overall:** 80%+

### Success Criteria
- ✅ All tests passing
- ✅ Coverage goals met
- ✅ No flaky tests
- ✅ Fast execution (<10s total)

---

## Phase 4.5: Documentation Updates

### Goal
Complete and professional documentation for users and developers.

### Files to Update/Create

#### 1. Update `README.md` (~200 lines)
**Sections:**
- Project overview with screenshot
- Features list (all phases)
- Tech stack
- Quick start guide
- Development setup
- Testing instructions
- Deployment guide
- Contributing guidelines

#### 2. Update `ARCHITECTURE.md` (~300 lines)
**Add:**
- View mode system architecture
- State management patterns
- Component hierarchy
- Validation system
- Terminology system
- Testing strategy
- File structure (complete)

#### 3. Create `USER_GUIDE.md` (~250 lines)
**Sections:**
- Introduction to DiamondFlow
- Understanding the Double Diamond
- Creating your first project
- Working with artifacts
- Using the three views
  - Board View guide
  - Timeline View guide
  - Outcomes View guide
- Managing artifact relationships
- Keyboard shortcuts
- Tips and best practices

#### 4. Create `CONTRIBUTING.md` (~150 lines)
**Sections:**
- Code of conduct
- How to contribute
- Development setup
- Code style guide
- Component patterns
- Testing requirements
- PR process
- Issue reporting

#### 5. Update `dev_docs/projectSetup.md`
- Add testing commands
- Add coverage commands
- Add build commands

#### 6. Update `dev_docs/techStack.md`
- Add Vitest
- Add Testing Library
- Update version numbers

### Success Criteria
- ✅ All documentation accurate
- ✅ Screenshots included
- ✅ Step-by-step guides clear
- ✅ Code examples provided
- ✅ No broken links

---

## Phase 4.6: Final Integration & Polish

### Goal
Ensure all features work seamlessly together and polish UX.

### Tasks

#### 1. **Integration Testing**
- Test complete workflow: Create project → Add artifacts → Link lineage → View in all modes
- Test edge cases: Empty states, many artifacts, deep lineage
- Test error states: Network errors, validation failures
- Test accessibility: Keyboard navigation, screen readers

#### 2. **Performance Optimization**
- Memoize expensive computations
- Optimize re-renders with React.memo
- Lazy load heavy components
- Implement virtualization if needed

#### 3. **UX Polish**
- Add loading states
- Add empty states with helpful messages
- Add success/error toasts
- Smooth all animations
- Improve mobile responsiveness

#### 4. **Code Cleanup**
- Remove console.logs
- Remove unused imports
- Fix ESLint warnings
- Format all files consistently
- Add JSDoc comments

#### 5. **Final Checks**
- Run full test suite
- Check TypeScript compilation
- Run ESLint
- Build production bundle
- Test production build
- Lighthouse audit
- Accessibility audit

### Success Criteria
- ✅ Zero console errors/warnings
- ✅ TypeScript strict mode passes
- ✅ ESLint passes
- ✅ All tests passing
- ✅ Production build succeeds
- ✅ Lighthouse score >90
- ✅ WCAG 2.1 AA compliant

---

## Implementation Order

```mermaid
graph TD
    A[4.1: Validation] --> B[4.2: Terminology]
    B --> C[4.3: Test Infrastructure]
    C --> D[4.4: Write Tests]
    D --> E[4.5: Documentation]
    E --> F[4.6: Final Polish]
    
    A --> A1[Create validation.ts]
    A --> A2[Integrate into components]
    
    B --> B1[Create terminology.ts]
    B --> B2[Replace all hardcoded labels]
    
    C --> C1[Configure Vitest]
    C --> C2[Create test helpers]
    
    D --> D1[Utility tests]
    D --> D2[Component tests]
    D --> D3[Integration tests]
    
    E --> E1[Update README]
    E --> E2[Update ARCHITECTURE]
    E --> E3[Create USER_GUIDE]
    E --> E4[Create CONTRIBUTING]
    
    F --> F1[Integration testing]
    F --> F2[Performance optimization]
    F --> F3[UX polish]
    F --> F4[Code cleanup]
```

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Tests break existing features | Comprehensive test coverage before refactoring |
| Validation too strict | User feedback, adjustable rules |
| Performance degradation | Profiling, memoization, lazy loading |
| Documentation outdated | Update docs alongside code changes |

---

## Estimated Time

- **Phase 4.1:** 1 day (validation)
- **Phase 4.2:** 1 day (terminology)
- **Phase 4.3:** 0.5 day (test setup)
- **Phase 4.4:** 2 days (write tests)
- **Phase 4.5:** 1 day (documentation)
- **Phase 4.6:** 1.5 days (polish)

**Total:** ~7 days

---

## Questions for Approval

1. **Validation Rules:** Are the proposed validation rules appropriate? Any additional rules needed?

2. **UX Terminology:** Do the status labels and phase descriptions match your understanding of the Double Diamond methodology?

3. **Testing:** Is 80% coverage sufficient, or should we aim higher?

4. **Documentation:** Any specific sections you'd like to see in the user guide?

5. **Implementation Order:** Should we proceed with all sub-phases, or focus on specific areas first?

---

## Next Steps

Once approved:
1. Start with Phase 4.1 (Validation)
2. Create `validation.ts`
3. Integrate into existing components
4. Test thoroughly
5. Move to Phase 4.2

---

**Status:** Awaiting approval to proceed