import React, { useMemo, useState, useEffect } from 'react';
import {
  AdminPageHeader,
  AdminSearchInput,
  AdminDropdown,
  AdminTabs,
  AdminStatsCard,
  TutorPayoutCard,
  StudentPayoutCard
} from '../../components/admin';
import { ExportDataButton } from '../../components/admin/AdminIcons';
import { adminStyles } from '../../styles/adminStyles';
import { useURLState } from '../../hooks/useURLState';

// ============================================
// TEMP DATA - TO BE REPLACED WITH REAL API
// ============================================
// TODO: Replace this with actual API call to fetch billing stats
const temp_data = {
  headers: [
    { title: "Total Revenue", value: "$100,000" },
    { title: "Net Profit", value: "$100,000" },
    { title: "Tutor Payouts", value: "$100,000" },
    { title: "Pending Payouts", value: "$100,000" },
    { title: "ACTIVE STUDENTS", value: "0" },
    { title: "ACTIVE TUTORS", value: "0" },
  ]
}
// ============================================

function AdminBilling() {
  const [viewPeriod, setViewPeriod] = useState('monthly');
  const [isViewDropdownOpen, setIsViewDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // ======================================================
  // URL + localStorage state for the Billing tab selection
  // - URL is the source of truth when present (shareable)
  // - localStorage is a fallback default when URL is absent
  // ======================================================
  const STORAGE_KEY = 'admin.billing.tab';
  const [tabParam, setTabParam] = useURLState('tab', null);

  const tabFromStorage = useMemo(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }, []);

  const selectedTab = useMemo(() => {
    const normalized = (typeof tabParam === 'string' ? tabParam : '').toLowerCase();
    if (normalized === 'students') return 'STUDENT PAYOUTS';
    if (normalized === 'tutors') return 'TUTOR PAYOUTS';

    const stored = (typeof tabFromStorage === 'string' ? tabFromStorage : '').toLowerCase();
    if (stored === 'students') return 'STUDENT PAYOUTS';
    if (stored === 'tutors') return 'TUTOR PAYOUTS';

    return 'TUTOR PAYOUTS';
  }, [tabParam, tabFromStorage]);

  const setSelectedTab = (nextLabel) => {
    const normalized = nextLabel === 'STUDENT PAYOUTS' ? 'students' : 'tutors';
    setTabParam(normalized);
    try {
      localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // ignore storage failures (private mode, blocked, etc.)
    }
  };

  // If URL doesn't specify a tab, promote the localStorage/default into the URL
  useEffect(() => {
    const normalized = (typeof tabParam === 'string' ? tabParam : '').toLowerCase();
    if (normalized === 'students' || normalized === 'tutors') return;

    const fallback = selectedTab === 'STUDENT PAYOUTS' ? 'students' : 'tutors';
    setTabParam(fallback);
  }, [tabParam, selectedTab, setTabParam]);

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
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        {/* Header Row */}
        <AdminPageHeader
          title="BILLING"
          rightContent={
            <>
              <AdminDropdown
                value={viewPeriod}
                options={['daily', 'weekly', 'monthly'].map(p => ({ value: p, label: p }))}
                onChange={setViewPeriod}
                containerClass="view-dropdown-container"
                isOpen={isViewDropdownOpen}
                onToggle={() => setIsViewDropdownOpen(!isViewDropdownOpen)}
                minWidth="150px"
              />
              <AdminSearchInput
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <ExportDataButton />
            </>
          }
        />

        {/* Stats Row */}
        <div className="mb-6 grid grid-cols-6 gap-4">
          {/* TEMP DATA - Replace temp_data with real API response */}
          {temp_data.headers.map((header, index) => (
            <AdminStatsCard
              key={index}
              title={header.title}
              value={header.value}
            />
          ))}
        </div>

        {/* Tabs Row */}
        <AdminTabs
          tabs={['TUTOR PAYOUTS', 'STUDENT PAYOUTS']}
          selectedTab={selectedTab}
          onTabChange={setSelectedTab}
        />

        {/* Content Area - Payout Cards in Grid of 2 */}
        <div className="mt-8">
          {selectedTab === 'TUTOR PAYOUTS' && (
            <div className="grid grid-cols-2 gap-4">
              {/* TEMP DATA - Replace with real API response */}
              {/* Example Tutor Payout Cards */}
              <TutorPayoutCard
                tutorName="John Doe"
                isActive={true}
                email="john.doe@example.com"
                amountPerSession={50.00}
                sessionsPerWeek={5}
                totalEarned={1250.00}
                alreadyPaid={750.00}
                amountDue={500.00}
                lastPaymentDate={new Date(2025, 10, 12)}
              />
              <TutorPayoutCard
                tutorName="Jane Smith"
                isActive={false}
                email="jane.smith@example.com"
                amountPerSession={45.50}
                sessionsPerWeek={3}
                totalEarned={850.00}
                alreadyPaid={850.00}
                amountDue={0}
                lastPaymentDate={new Date(2025, 9, 28)}
              />
              <TutorPayoutCard
                tutorName="Bob Johnson"
                isActive={true}
                email="bob.johnson@example.com"
                amountPerSession={60.00}
                sessionsPerWeek={8}
                totalEarned={2100.00}
                alreadyPaid={1200.00}
                amountDue={900.00}
                lastPaymentDate={new Date(2025, 10, 5)}
              />
              <TutorPayoutCard
                tutorName="Alice Williams"
                isActive={true}
                email="alice.williams@example.com"
                amountPerSession={55.75}
                sessionsPerWeek={4}
                totalEarned={650.00}
                alreadyPaid={400.00}
                amountDue={250.00}
                lastPaymentDate={new Date(2025, 10, 15)}
              />
            </div>
          )}

          {selectedTab === 'STUDENT PAYOUTS' && (
            <div className="grid grid-cols-2 gap-4">
              {/* TEMP DATA - Replace with real API response */}
              {/* Example Student Payout Cards */}
              <StudentPayoutCard
                studentName="Student A"
                isActive={true}
                email="student.a@example.com"
                sessionsPurchased={20}
                sessionsRemaining={12}
                totalPaid={1000.00}
                lastPaymentDate={new Date(2025, 10, 10)}
              />
              <StudentPayoutCard
                studentName="Student B"
                isActive={false}
                email="student.b@example.com"
                sessionsPurchased={15}
                sessionsRemaining={0}
                totalPaid={750.00}
                lastPaymentDate={new Date(2025, 9, 25)}
              />
              <StudentPayoutCard
                studentName="Student C"
                isActive={true}
                email="student.c@example.com"
                sessionsPurchased={30}
                sessionsRemaining={18}
                totalPaid={1500.00}
                lastPaymentDate={new Date(2025, 10, 8)}
              />
              <StudentPayoutCard
                studentName="Student D"
                isActive={true}
                email="student.d@example.com"
                sessionsPurchased={10}
                sessionsRemaining={7}
                totalPaid={500.00}
                lastPaymentDate={new Date(2025, 10, 14)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminBilling;
