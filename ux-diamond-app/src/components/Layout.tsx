import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Diamond, Search, TestTube, Target, Settings, Folder } from 'lucide-react';
import clsx from 'clsx';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Project Board', icon: Diamond, path: '/board' },
    { label: 'Research', icon: Search, path: '/research' },
    { label: 'Experiments', icon: TestTube, path: '/experiments' },
    { label: 'Outcomes', icon: Target, path: '/outcomes' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 font-bold text-white text-xl">
            <Diamond className="text-purple-500 fill-purple-500" />
            <span>DiamondFlow</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2 rounded-md transition-colors',
                  isActive
                    ? 'bg-purple-600 text-white'
                    : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                )
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700">
           <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white w-full">
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {children}
      </main>
    </div>
  );
};
