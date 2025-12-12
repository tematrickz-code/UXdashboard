import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProjectBoard } from './components/ProjectBoard';
import { EnhancedBoard } from './pages/EnhancedBoard';

// Placeholders for other views
const Dashboard = () => <div className="p-8"><h1 className="text-2xl font-bold">Dashboard (Coming Soon)</h1></div>;
const Research = () => <div className="p-8"><h1 className="text-2xl font-bold">Research Repository (Coming Soon)</h1></div>;
const Experiments = () => <div className="p-8"><h1 className="text-2xl font-bold">Experiments (Coming Soon)</h1></div>;
const Outcomes = () => <div className="p-8"><h1 className="text-2xl font-bold">Outcomes (Coming Soon)</h1></div>;

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/board" replace />} />
          {/* New enhanced board with view modes */}
          <Route path="/board" element={<EnhancedBoard />} />
          {/* Keep old board for reference */}
          <Route path="/board-old" element={<ProjectBoard />} />
          <Route path="/research" element={<Research />} />
          <Route path="/experiments" element={<Experiments />} />
          <Route path="/outcomes" element={<Outcomes />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
