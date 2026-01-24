import React, { useState } from 'react';

// Pre-load all icons from assets/layouticons using Vite's glob import
const iconModules = import.meta.glob('../../assets/layouticons/*.{png,jpg,jpeg,svg}', {
  eager: true,
  import: 'default'
})

/**
 * Helper function to get icon path
 * @param {string} iconName - Name of the icon file (e.g., 'Home.svg')
 * @returns {string|null} - Path to the icon or null if not found
 */
const getIconPath = (iconName) => {
  if (!iconName) return null

  const iconKey = `../../assets/layouticons/${iconName.trim()}`
  const iconModule = iconModules[iconKey]

  if (!iconModule) return null

  // Handle both direct URL strings and module objects
  return typeof iconModule === 'string' ? iconModule : (iconModule?.default || iconModule)
}

function AdminReports() {
  const [selectedTab, setSelectedTab] = useState('Reports');

  return (
    <div className="min-h-screen bg-white select-none">
      <div className="max-w-7xl mx-auto px-2 py-8">
        {/* Tabs Row */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {['INTELLIGENCE', 'METRICS'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`font-medium transition-colors ${selectedTab === tab
                  ? 'text-[#59528C] underline decoration-2 underline-offset-2'
                  : 'text-[#9993C7]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Export Data Button - Far Right */}
          <div className="flex items-center">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#322C5D] text-white rounded-xl hover:opacity-90 transition-opacity">
              {getIconPath('Documents.svg') && (
                <img
                  src={getIconPath('Documents.svg')}
                  alt="Export"
                  className="w-4 h-4"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
              )}
              <span className="text-sm font-medium">Export Data</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="mt-8">
          {selectedTab === 'Reports' && (
            <div>
              <p className="text-[#0D131C]">Reports content will go here</p>
            </div>
          )}
          {selectedTab === 'Metrics' && (
            <div>
              <p className="text-[#0D131C]">Metrics content will go here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminReports;
