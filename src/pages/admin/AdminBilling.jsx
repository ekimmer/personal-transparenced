import React, { useState, useEffect } from 'react';

// Pre-load all icons from assets/layouticons using Vite's glob import
const iconModules = import.meta.glob('../../assets/layouticons/*.{png,jpg,jpeg,svg}', {
  eager: true,
  import: 'default'
})

const temp_data = {
  headers: [
    { title: "Total Revenue", value: "$100,000" },
    { title: "Net Profit", value: "$100,000" },
    { title: "Tutor Payouts", value: "$100,000" },
    { title: "Pending Payouts", value: "$100,000" },
  ]
}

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

function AdminBilling() {
  const [viewPeriod, setViewPeriod] = useState('monthly');
  const [isViewDropdownOpen, setIsViewDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('TUTOR PAYOUTS');

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isViewDropdownOpen && !event.target.closest('.view-dropdown-container')) {
        setIsViewDropdownOpen(false);
      }
    };

    if (isViewDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isViewDropdownOpen]);

  return (
    <div className="min-h-screen bg-white select-none">
      <div className="max-w-7xl mx-auto px-2 py-8">
        {/* Header Row */}
        <div className="mb-6 flex items-center justify-between">
          {/* Left side: BILLING title */}
          <h1 className="text-xl font-semibold text-[#59528C]">
            BILLING
          </h1>

          {/* Right side: Dropdown, Search, Export */}
          <div className="flex items-center gap-3">
            {/* View Period Dropdown */}
            <div className="relative view-dropdown-container">
              <button
                onClick={() => setIsViewDropdownOpen(!isViewDropdownOpen)}
                className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[150px]"
              >
                <span className="flex-1 text-left capitalize">{viewPeriod}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isViewDropdownOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                  {['daily', 'weekly', 'monthly'].map((period, index) => (
                    <button
                      key={period}
                      onClick={() => {
                        setViewPeriod(period);
                        setIsViewDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors capitalize ${index === 0 ? 'rounded-t-lg' : ''
                        } ${index === 2 ? 'rounded-b-lg' : ''
                        } ${viewPeriod === period ? 'bg-gray-100 font-medium' : ''
                        }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-4 py-2 pr-10 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white focus:outline-none focus:border-[#59528C] min-w-[200px]"
              />
              <svg
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#858789] pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Export Data Button */}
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

        {/* Stats Row */}
        <div className="mb-6 grid grid-cols-4 gap-4">
          {temp_data.headers.map((header, index) => (
            <div
              key={index}
              className="border-2 border-[#9993C7] rounded-lg p-4 bg-white"
            >
              <div className="text-xs font-medium text-[#858789] mb-2 uppercase">
                {header.title}
              </div>
              <div className="text-lg font-semibold text-[#0D131C]">
                {header.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs Row */}
        <div className="mb-6 flex items-center">
          <div className="flex items-center gap-6">
            {['TUTOR PAYOUTS', 'STUDENT PAYOUTS'].map((tab) => (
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
        </div>

        {/* Content Area */}
        <div className="mt-8">
          <p className="text-[#0D131C]">Billing content will go here</p>
        </div>
      </div>
    </div>
  );
}

export default AdminBilling;
