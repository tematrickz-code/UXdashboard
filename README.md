# DiamondFlow UX Dashboard

**A Double Diamond UX Management Tool** for visualizing and managing the UX design process across all four phases: Discover, Define, Develop, and Deliver.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/react-18.3.1-blue.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.6.2-blue.svg)
![Tailwind](https://img.shields.io/badge/tailwind-4.0.0--alpha.34-blue.svg)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Core Concepts](#core-concepts)
- [Development](#development)
- [Documentation](#documentation)
- [Contributing](#contributing)

---

## 🎯 Overview

DiamondFlow is a comprehensive UX project management tool built around the Double Diamond methodology. It helps UX teams:

- **Track work** across all four phases of the Double Diamond process
- **Visualize relationships** between research, insights, hypotheses, and outcomes
- **Manage artifacts** with context-aware terminology and workflows
- **Validate work** with built-in business rules and metrics tracking
- **Switch views** between Board, Timeline, and Outcomes perspectives

---

## ✨ Features

### 🎨 Complete Design System
- **7 UI Components:** Card, Badge, Button, Input, Textarea, Select, Modal
- **15 Custom Icons:** All SVG, no external dependencies
- **Tailwind v4:** CSS-based configuration with custom design tokens
- **100% Design System Compliance:** Every component follows the system

### 📊 Three View Modes

**1. Board View**
- Kanban-style columns per phase
- Drag-and-drop status management
- Context-aware column labels
- Phase-specific terminology

**2. Timeline View**
- Horizontal timeline across all phases
- Compact artifact cards
- Visual phase separators
- Scroll-optimized for many artifacts

**3. Outcomes View**
- Problem-to-outcome tracking
- Success metrics display
- Summary statistics
- Visual connections between problems and solutions

### 🔗 Artifact Lineage System
- Parent-child relationship tracking
- Circular dependency prevention
- Visual lineage graph (compact & expanded modes)
- Navigate through relationships

### ✅ Validation & Business Rules
- Metrics required for completed items in Develop/Deliver
- Phase-type compatibility enforcement
- Status transition validation
- Real-time form validation with error/warning display

### 🏷️ UX Terminology System
- Context-aware labels per phase
- Double Diamond methodology alignment
- Centralized terminology management
- 12 unique status labels across 4 phases

### 🎯 Project Management
- Multi-project support
- Project switcher with creation flow
- Project-scoped artifact filtering
- Seamless project switching

### 📝 Artifact Detail Modal
- Comprehensive editing interface
- Form validation with change tracking
- Lineage visualization
- Metrics tracking
- Unsaved changes warning

---

## 🛠️ Tech Stack

### Core
- **React 18.3.1** - UI library
- **TypeScript 5.6.2** - Type safety
- **Vite 6.0.1** - Build tool
- **React Router 7.1.1** - Routing

### Styling
- **Tailwind CSS 4.0.0-alpha.34** - Utility-first CSS
- **PostCSS** - CSS processing
- **Custom Design Tokens** - Phase colors, spacing, typography

### State Management
- **Zustand 5.0.2** - Lightweight state management
- **UUID** - Unique ID generation

### Development
- **ESLint** - Code linting
- **TypeScript Strict Mode** - Maximum type safety
- **Vite HMR** - Hot module replacement

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ 
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd UXdashboard/ux-diamond-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
ux-diamond-app/
├── src/
│   ├── components/
│   │   ├── icons/               # 15 custom SVG icons
│   │   ├── ui/                  # 7 design system components
│   │   ├── views/               # 3 view modes (Board, Timeline, Outcomes)
│   │   ├── modals/              # Modal components
│   │   ├── ItemCard.tsx
│   │   ├── LineageGraph.tsx
│   │   ├── ProjectSwitcher.tsx
│   │   └── ...
│   ├── pages/
│   │   └── EnhancedBoard.tsx    # Main application page
│   ├── utils/
│   │   ├── validation.ts        # Business rules & validation
│   │   ├── terminology.ts       # UX terminology system
│   │   └── lineage.ts           # Lineage management
│   ├── types.ts                 # TypeScript types
│   ├── store.ts                 # Zustand state management
│   ├── index.css                # Global styles + Tailwind
│   └── App.tsx                  # Root component
├── dev_docs/                    # Developer documentation
├── public/                      # Static assets
└── package.json
```

---

## 💡 Core Concepts

### Double Diamond Phases

**1. DISCOVER** - Research & Understand
- Focus: Gather raw data, conduct interviews, map landscapes
- Artifacts: Research Activities, Observations
- Status Labels: "Research Backlog" → "In Field / Conducting" → "Captured Data"

**2. DEFINE** - Synthesize & Strategize  
- Focus: Identify patterns, define problem space
- Artifacts: Insights, Problem Statements
- Status Labels: "Unsorted Findings" → "Synthesis & Mapping" → "Key Insights"

**3. DEVELOP** - Ideate & Experiment
- Focus: Generate solutions, test hypotheses
- Artifacts: Hypotheses, Experiments
- Status Labels: "Ideation / Hypotheses" → "Prototyping & Testing" → "Validated Solutions"

**4. DELIVER** - Build & Measure
- Focus: Finalize designs, track outcomes
- Artifacts: Design Artifacts, Outcome Metrics
- Status Labels: "Spec Creation" → "Dev Handoff" → "Live / Outcomes"

### Artifact Types

- **RESEARCH_ACTIVITY** - User research, interviews, observations (Discover)
- **INSIGHT** - Key findings from research (Define)
- **PROBLEM_STATEMENT** - Defined problems to solve (Define)
- **HYPOTHESIS** - Proposed solutions (Develop)
- **EXPERIMENT** - Tests to validate hypotheses (Develop)
- **DESIGN_ARTIFACT** - Designs, prototypes, specs (Deliver)
- **OUTCOME_METRIC** - Success metrics and KPIs (Deliver)

### Validation Rules

1. **Metrics Requirement:** Metrics are required for DONE items in DEVELOP and DELIVER phases
2. **Type-Phase Compatibility:** Each artifact type is valid only in specific phases
3. **Status Transitions:** Only valid transitions allowed (TODO→IN_PROGRESS, IN_PROGRESS→TODO/DONE, DONE→IN_PROGRESS)
4. **Required Fields:** Title required, proper phase/type validation

---

## 💻 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Style

- **TypeScript Strict Mode:** Enabled
- **ESLint:** Configured with React + TypeScript rules
- **Imports:** Use `import type` for type-only imports
- **Components:** Functional components with TypeScript
- **File naming:** PascalCase for components, camelCase for utilities

### Design System Guidelines

All UI components must:
- Use existing design system components from `components/ui/`
- Follow Tailwind v4 design tokens
- Include proper TypeScript types
- Support accessibility (ARIA labels, keyboard navigation)
- Include JSDoc comments

---

## 📚 Documentation

Comprehensive documentation available in `/dev_docs/`:

### Architecture
- `ARCHITECTURE.md` - System architecture and patterns
- `ENHANCEMENT_PLAN.md` - Complete enhancement roadmap

### Implementation Docs
- `task-001-phase1-foundation.md` - Phase 1: Foundation layer
- `task-002-phase2-core-features.md` - Phase 2: Core features
- `task-003-phase3-advanced-features.md` - Phase 3: Advanced features
- `task-004-phase4-plan.md` - Phase 4: Planning
- `task-004-phase4.1-validation.md` - Phase 4.1: Validation system
- `task-004-phase4.2-terminology.md` - Phase 4.2: Terminology system

### Setup Docs
- `projectSetup.md` - Setup instructions
- `techStack.md` - Technology details

---

## 🤝 Contributing

We welcome contributions! Please see `CONTRIBUTING.md` for:
- Code of conduct
- Development setup
- Code style guide
- Testing requirements
- Pull request process

---

## 📈 Project Stats

- **Total Components:** 40+
- **Lines of Code:** ~3,000+
- **Design System Components:** 7
- **Custom Icons:** 15
- **View Modes:** 3
- **Validation Rules:** 10+
- **Terminology Functions:** 10+

---

## 🎯 Future Enhancements

- [ ] Unit & Integration Tests (Vitest + Testing Library)
- [ ] Backend Integration (API ready patterns)
- [ ] Real-time Collaboration
- [ ] Export/Import Functionality
- [ ] Advanced Analytics Dashboard
- [ ] Mobile App

---

## 📄 License

This project is part of a UX dashboard application. See LICENSE file for details.

---

## 👥 Authors

Built with ❤️ by the DiamondFlow team

---

## 🙏 Acknowledgments

- Double Diamond methodology by Design Council
- React & TypeScript communities
- Tailwind CSS team
- Open source contributors

---

**Happy UX Managing! 🎨✨**