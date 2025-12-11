# DiamondFlow: Double Diamond UX Management Tool

## 1. Product Concept & Information Architecture

**Concept:** A specialized workflow management tool that visualizes the Double Diamond process, enforcing the relationship between Research -> Insights -> Hypotheses -> Designs -> Outcomes. Unlike Jira, which focuses on engineering tasks, DiamondFlow focuses on the *validation* and *design* lifecycle.

**Information Architecture:**

*   **Global Navigation:**
    *   **Dashboard:** Overview of active projects and key metrics.
    *   **Projects:** List of all UX projects/initiatives.
    *   **Research Repository:** Global view of all research findings (searchable).
    *   **Settings/Integrations:** Jira config, Team management.

*   **Project Context (The Core View):**
    *   **Overview:** Project meta-data, team, timeline.
    *   **The Board (Double Diamond):** A Kanban-like board divided into 4 phases:
        1.  **Discover:** Research Activities, Raw Data.
        2.  **Define:** Insights, Problem Statements, Metrics (KPIs).
        3.  **Develop:** Hypotheses, Wireframes, Experiments.
        4.  **Deliver:** High-fidelity Designs, Release Tracking, Outcome Measurement.
    *   **Traceability View:** A dependency graph showing the lineage from Problem -> Research -> Insight -> Hypothesis -> Solution -> Outcome.

## 2. Data Model (TypeScript Interfaces)

```typescript
// Core Entity Types
export type Phase = 'DISCOVER' | 'DEFINE' | 'DEVELOP' | 'DELIVER';

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// Work Items (The "Cards")
export interface WorkItem {
  id: string;
  projectId: string;
  title: string;
  description: string;
  type: WorkItemType;
  phase: Phase;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  // Links to trace lineage
  parentIds: string[]; // e.g., An Insight comes from Research
  childIds: string[];  // e.g., An Insight leads to a Problem Statement
  tags: string[];
  assignees: string[];
  jiraTicketId?: string; // Integration
}

export type WorkItemType = 
  | 'RESEARCH_ACTIVITY'  // Discover
  | 'INSIGHT'            // Define
  | 'PROBLEM_STATEMENT'  // Define
  | 'HYPOTHESIS'         // Develop
  | 'EXPERIMENT'         // Develop
  | 'DESIGN_ARTIFACT'    // Develop/Deliver
  | 'OUTCOME_METRIC';    // Define/Deliver

// Specific Data Payloads (Extension of WorkItem)
export interface ResearchData {
  method: 'INTERVIEW' | 'SURVEY' | 'OBSERVATION';
  participants: string[];
  findings: string;
}

export interface OutcomeData {
  metricName: string;
  baseline: number;
  target: number;
  current: number;
  status: 'ON_TRACK' | 'AT_RISK' | 'ACHIEVED' | 'MISSED';
}
```

## 3. Main Screens/Views

1.  **Project Board (The Diamond View):**
    *   **Purpose:** The main workspace.
    *   **Layout:** Horizontal scrolling or segmented view of the 4 phases.
    *   **Interaction:** Drag and drop items. Connecting items to show lineage (e.g., dragging an Insight onto a Hypothesis to link them).

2.  **Research Repository (Discover Focused):**
    *   **Purpose:** Deep dive into data collection.
    *   **Features:** List of interviews, recordings, transcribed notes. Tagging system for synthesis.

3.  **Experimentation Lab (Develop Focused):**
    *   **Purpose:** Managing hypotheses and validation.
    *   **Features:** List of hypotheses, linked designs/prototypes, test plans, and test results (Pass/Fail/Inconclusive).

4.  **Outcome Tracker (Deliver/Define Focused):**
    *   **Purpose:** Ensuring value delivery.
    *   **Features:** Dashboard of defined metrics (set in Define phase) vs. actuals (measured in Deliver phase).

## 4. Implementation Plan

1.  **Project Initialization:**
    *   [x] Setup React (Vite) with TypeScript.
    *   [x] Install Tailwind CSS for styling.
    *   [x] Install `zustand` for state management.
    *   [x] Install `react-router-dom` for routing.
    *   [x] Install `dnd-kit` or `react-beautiful-dnd` for drag-and-drop.
    *   [x] Install `lucide-react` for icons.

2.  **State Management:**
    *   [x] Create a `useStore` hook with Zustand to manage Projects and WorkItems.
    *   [x] Implement actions: `addItem`, `moveItem`, `linkItems`, `updateItem`.

3.  **Core Components:**
    *   [x] `Layout`: Sidebar navigation and main content area.
    *   [x] `PhaseColumn`: A column representing one of the 4 phases.
    *   [x] `ItemCard`: A polymorphic card component that renders differently based on `WorkItemType`.

4.  **Feature: The Diamond Board:**
    *   [x] Implement the 4-column layout.
    *   [x] Implement Drag and Drop to move items between status (Todo -> Done) within a phase, or promote to next phase (logic required).

5.  **Refinement:**
    *   [ ] Add modal for Item Details (editing description, adding links).
    *   [ ] Add filtering by type.

## 5. Next Steps
*   Run the application: `npm run dev`.
*   Click on "Project Board" to see the Double Diamond in action.
