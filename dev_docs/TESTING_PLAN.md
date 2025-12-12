# DiamondFlow Application - Comprehensive Testing Plan

**Date Created:** 2025-12-12  
**Status:** Pending Execution  
**Purpose:** Complete manual testing checklist for all application features

---

## Test Environment

- **URL:** http://localhost:5173
- **Browser:** Chrome/Safari (test in primary browser)
- **Dev Server:** Must be running (`npm run dev`)
- **Initial State:** Fresh page load with default project

---

## Known Issues Before Testing

### Critical Bugs to Fix:
1. ❌ **Add Item Button** (Lines 56-60 in EnhancedBoard.tsx) - Not implemented, only logs to console
2. ✅ **ArtifactDetailModal** - Fixed during testing session

---

## Test Cases

### 1. Initial Load & Navigation (CRITICAL)

#### Test 1.1: Application Loads
- [ ] Navigate to http://localhost:5173
- [ ] **Expected:** App loads without errors
- [ ] **Expected:** DiamondFlow logo visible in top left
- [ ] **Expected:** Default project "Medication Ordering Redesign" is active
- [ ] **Expected:** Board view is default
- [ ] **Expected:** DISCOVER phase is active
- [ ] **Verify:** Check browser console for errors (should be zero)

#### Test 1.2: Phase Navigation
- [ ] Click on DEFINE phase tab
- [ ] **Expected:** Phase indicator (colored underline) moves to DEFINE
- [ ] **Expected:** Workspace title changes to "Define Workspace"
- [ ] **Expected:** Description updates to define-specific text
- [ ] **Expected:** Column labels update (Unsorted Findings, Synthesis & Mapping, Key Insights)
- [ ] **Expected:** Artifact count shows "1 Artifact"

- [ ] Click on DEVELOP phase tab
- [ ] **Expected:** Phase indicator moves to DEVELOP
- [ ] **Expected:** Workspace title changes to "Develop Workspace"
- [ ] **Expected:** Columns update (Ideation / Hypotheses, Prototyping & Testing, Validated Solutions)
- [ ] **Expected:** Shows "2 Artifacts"

- [ ] Click on DELIVER phase tab
- [ ] **Expected:** Phase indicator moves to DELIVER
- [ ] **Expected:** Workspace title changes to "Deliver Workspace"
- [ ] **Expected:** Columns update (Spec Creation, Dev Handoff, Live / Outcomes)
- [ ] **Expected:** Shows "1 Artifact"

- [ ] Click back to DISCOVER phase
- [ ] **Expected:** Returns to Discover workspace with correct labels

### 2. View Mode Switching (CRITICAL)

#### Test 2.1: Timeline View
- [ ] From Board view, click "Timeline" toggle button
- [ ] **Expected:** View changes to horizontal timeline layout
- [ ] **Expected:** Title changes to "Project Roadmap & Timeline"
- [ ] **Expected:** Description: "A bird's eye view of all artifacts across the entire project lifecycle."
- [ ] **Expected:** Shows artifacts organized in phase columns (Discover, Define, Develop, Deliver)
- [ ] **Expected:** Artifacts display with type badges (RESEARCH, INSIGHT, HYPOTHESIS, DESIGN)
- [ ] **Expected:** "Linked" indicators visible on artifacts with relationships
- [ ] **Expected:** "Add Item" button disappears (timeline is read-only)

#### Test 2.2: Board View
- [ ] From Timeline view, click "Board" toggle button
- [ ] **Expected:** Returns to Kanban board layout
- [ ] **Expected:** Shows current active phase's workspace
- [ ] **Expected:** "Add Item" button visible in header
- [ ] **Expected:** Drag-and-drop enabled

#### Test 2.3: Outcomes View
- [ ] Click "Outcomes" toggle button
- [ ] **Expected:** View changes to outcomes dashboard
- [ ] **Expected:** Title changes to "Outcomes & Success Metrics"
- [ ] **Expected:** Description: "Tracking problem statements against validated results and KPIs."
- [ ] **Expected:** Three metric cards visible:
  - "0 PROBLEMS DEFINED"
  - "1 OUTCOMES ACHIEVED"
  - "0% SUCCESS RATE"
- [ ] **Expected:** "Original Problems" section visible (may be empty)
- [ ] **Expected:** "Measured Results & Outcomes" section visible
- [ ] **Expected:** "Add Item" button disappears

### 3. Artifact Card Interactions (CRITICAL)

#### Test 3.1: Click to Open Detail Modal
- [ ] Return to Board view
- [ ] Navigate to DISCOVER phase
- [ ] Click on "User Interviews: Nurses" artifact card
- [ ] **Expected:** Detail modal opens
- [ ] **Expected:** Modal displays:
  - Full-screen backdrop
  - Centered card
  - "Research" type badge
  - Title: "User Interviews: Nurses"
  - Status dropdown: "Captured Data"
  - Type field: "Research"
  - Description with content
  - "Artifact Relationships" section
  - "Child Artifacts (1)" section

#### Test 3.2: Modal Interactions
- [ ] Try scrolling within modal
- [ ] **Expected:** Modal content scrolls if needed
- [ ] Click X button in top-right
- [ ] **Expected:** Modal closes
- [ ] **Expected:** Returns to board view

- [ ] Open modal again
- [ ] Click outside modal (on backdrop)
- [ ] **Expected:** Modal should close (or stay open - verify desired behavior)

### 4. Artifact Detail Modal Functionality (HIGH PRIORITY)

#### Test 4.1: View Artifact Details
- [ ] Open any artifact's detail modal
- [ ] **Expected:** All fields populated with data:
  - Title (text input)
  - Status (dropdown with phase-specific labels)
  - Type (display only, shows artifact type)
  - Description (textarea)

#### Test 4.2: Edit Artifact
- [ ] In detail modal, modify the title
- [ ] Change the status via dropdown
- [ ] Edit the description
- [ ] **Expected:** Changes are visible in form
- [ ] Look for Save/Cancel buttons
- [ ] **Expected:** Buttons should be visible (verify implementation)
- [ ] Click Save (if button exists)
- [ ] **Expected:** Modal closes
- [ ] **Expected:** Changes persist on board

#### Test 4.3: Artifact Relationships
- [ ] Open "User Interviews: Nurses" (has child)
- [ ] Look for "Child Artifacts" section
- [ ] **Expected:** Shows "Child Artifacts (1)"
- [ ] Try to expand/view lineage
- [ ] **Expected:** Should show connected artifacts or lineage visualization

### 5. Context-Aware Terminology (CRITICAL)

#### Test 5.1: DISCOVER Phase Labels
- [ ] Navigate to DISCOVER phase in Board view
- [ ] **Verify columns labeled:**
  - "Research Backlog" (TODO column)
  - "In Field / Conducting" (IN_PROGRESS column)
  - "Captured Data" (DONE column)
- [ ] **Verify "+

 button text:**
  - Should say "+ Add Observation" or similar

#### Test 5.2: DEFINE Phase Labels
- [ ] Navigate to DEFINE phase
- [ ] **Verify columns labeled:**
  - "Unsorted Findings"
  - "Synthesis & Mapping"
  - "Key Insights"
- [ ] **Verify "+ button text:**
  - Should say "+ Add Insight" or similar

#### Test 5.3: DEVELOP Phase Labels
- [ ] Navigate to DEVELOP phase
- [ ] **Verify columns labeled:**
  - "Ideation / Hypotheses"
  - "Prototyping & Testing"
  - "Validated Solutions"
- [ ] **Verify "+ button text:**
  - Should say "+ Add Solution" or "+ Add Prototype" or similar

#### Test 5.4: DELIVER Phase Labels
- [ ] Navigate to DELIVER phase
- [ ] **Verify columns labeled:**
  - "Spec Creation"
  - "Dev Handoff"
  - "Live / Outcomes"
- [ ] **Verify "+ button text:**
  - Should say "+ Add Deliverable" or similar

### 6. Drag-and-Drop Functionality (HIGH PRIORITY)

#### Test 6.1: Drag Artifact Between Columns
- [ ] Navigate to DISCOVER phase
- [ ] Find an artifact in "Research Backlog" column
- [ ] Click and hold on artifact card
- [ ] **Expected:** Cursor changes to grabbing
- [ ] **Expected:** Card opacity reduces (visual feedback)
- [ ] Drag card to "In Field / Conducting" column
- [ ] **Expected:** Column highlights (blue background/ring)
- [ ] Release mouse
- [ ] **Expected:** Artifact moves to new column
- [ ] **Expected:** Status updates to IN_PROGRESS
- [ ] **Verify:** Check that artifact count updates in both columns

#### Test 6.2: Drag Validation
- [ ] Try to drag an artifact to an invalid status
- [ ] **Expected:** Should show validation error or warning
- [ ] **Expected:** Artifact should not move if invalid

#### Test 6.3: Drag Animation
- [ ] Drag an artifact
- [ ] **Expected:** Smooth animation during drag
- [ ] **Expected:** Column hover effects visible
- [ ] **Expected:** Card returns smoothly if dropped in invalid area

### 7. Add Item Functionality (CRITICAL - KNOWN BUG)

#### Test 7.1: Add Item Button (Header)
- [ ] Ensure Board view is active
- [ ] Click "Add Item" button in header (blue button with + icon)
- [ ] **Current Behavior:** Only logs to console (BUG)
- [ ] **Expected Behavior:** Should open modal or create new artifact
- [ ] **Status:** ❌ NOT IMPLEMENTED

#### Test 7.2: Add Button in Column (TODO column)
- [ ] Look for "+ Add [Item]" button in TODO column of current phase
- [ ] Click the button
- [ ] **Expected:** Should create new artifact or open creation modal
- [ ] **Verify:** Same handler as header button (currently broken)

### 8. Project Switching (MEDIUM PRIORITY)

#### Test 8.1: Project Dropdown
- [ ] Click on project name dropdown in header
- [ ] **Expected:** Dropdown opens with project list
- [ ] **Expected:** Current project "Medication Ordering Redesign" is highlighted
- [ ] **Expected:** "Create New Project" option visible at bottom

#### Test 8.2: Create New Project
- [ ] Click "Create New Project" in dropdown
- [ ] **Expected:** NewProjectModal opens
- [ ] **Expected:** Form with fields:
  - Project Name (required)
  - Description (optional)
- [ ] Try creating project with empty name
- [ ] **Expected:** Validation error shown
- [ ] Fill in valid project name and description
- [ ] Click Create/Save button
- [ ] **Expected:** Modal closes
- [ ] **Expected:** New project becomes active
- [ ] **Expected:** Board shows empty state (no artifacts yet)

### 9. Validation & Business Rules (HIGH PRIORITY)

#### Test 9.1: Required Fields in Modal
- [ ] Open artifact detail modal
- [ ] Clear the title field
- [ ] Try to save
- [ ] **Expected:** Validation error for required field
- [ ] **Expected:** Cannot save with empty title

#### Test 9.2: Metrics Requirement for Outcomes
- [ ] Create or edit an OUTCOME_METRIC type artifact
- [ ] **Expected:** Metrics field should be required
- [ ] **Expected:** Warning if metrics are missing

#### Test 9.3: Phase-Type Compatibility
- [ ] Try to create wrong type in wrong phase (if possible)
- [ ] **Expected:** Validation warning or error
- [ ] **Example:** RESEARCH_ACTIVITY should only be in DISCOVER

### 10. UI/UX Polish (MEDIUM PRIORITY)

#### Test 10.1: Design System Consistency
- [ ] Verify all buttons use consistent styling
- [ ] **Check:** Primary buttons are blue
- [ ] **Check:** Secondary buttons are gray/outlined
- [ ] **Check:** Hover states work correctly
- [ ] **Check:** Focus states visible for accessibility

#### Test 10.2: Animations & Transitions
- [ ] Phase switching
- [ ] **Expected:** Smooth transition, no janky movements
- [ ] Modal opening/closing
- [ ] **Expected:** Fade-in animation
- [ ] View mode switching
- [ ] **Expected:** Smooth content transition

#### Test 10.3: Responsive Behavior
- [ ] Resize browser window to narrow width
- [ ] **Expected:** Layout adjusts gracefully
- [ ] **Expected:** No horizontal scroll (unless intended)
- [ ] **Expected:** Mobile-friendly controls visible

### 11. Error Handling (LOW PRIORITY)

#### Test 11.1: Console Errors
- [ ] Keep browser console open during all testing
- [ ] **Expected:** Zero errors throughout all interactions
- [ ] **Expected:** Zero TypeScript errors
- [ ] **Expected:** Only intentional console.log statements (if any)

#### Test 11.2: Network Errors (Not applicable - no backend)
- [ ] N/A - application uses local state only

---

## Test Execution Checklist

### Before Testing
- [ ] Pull latest code
- [ ] Run `npm install` (if dependencies changed)
- [ ] Start dev server: `cd UXdashboard/ux-diamond-app && npm run dev`
- [ ] Open browser to http://localhost:5173
- [ ] Open browser console
- [ ] Clear browser cache/localStorage if needed

### During Testing
- [ ] Execute each test case in order
- [ ] Mark pass/fail for each test
- [ ] Document any bugs found with:
  - Test case number
  - Steps to reproduce
  - Expected vs actual behavior
  - Screenshots if relevant
  - Browser console errors

### After Testing
- [ ] Compile list of bugs found
- [ ] Prioritize bugs by severity:
  - **Critical:** Breaks core functionality
  - **High:** Major feature doesn't work as expected
  - **Medium:** Minor issue, workaround exists
  - **Low:** Polish/cosmetic issue
- [ ] Create bug fix plan
- [ ] Update documentation with findings

---

## Bug Report Template

```markdown
### Bug #[number]: [Short Description]

**Severity:** Critical | High | Medium | Low
**Test Case:** [Test case number from plan]
**File:** [Relevant source file if known]

**Steps to Reproduce:**
1. Step one
2. Step two
3. Step three

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Console Errors:**
[Any errors from browser console]

**Screenshot:**
[If applicable]

**Proposed Fix:**
[If known]
```

---

## Success Criteria

Testing is complete when:
- [ ] All test cases have been executed
- [ ] All bugs have been documented
- [ ] Critical bugs have been fixed
- [ ] Test results have been documented in TESTING_RESULTS.md
- [ ] Application functions as expected for all core workflows

---

## Notes

- Some features may be partially implemented - document as bugs if functionality is missing
- Console logging is acceptable in development but should be noted
- TODO comments in code should be documented as known issues
