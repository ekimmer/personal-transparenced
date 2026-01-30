import React, { useState } from 'react';
import { adminStyles } from '../../styles/adminStyles';
import { ExportDataButton } from '../../components/admin/AdminIcons';
import { AdminTabs } from '../../components/admin';

function AdminReports() {
  const [selectedTab, setSelectedTab] = useState('Reports');

  return (
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        {/* Tabs Row */}
        <div className="mb-6 flex items-center justify-between">
          <AdminTabs
            tabs={['INTELLIGENCE', 'METRICS']}
            selectedTab={selectedTab}
            onTabChange={setSelectedTab}
          />
          <div className="flex items-center">
            <ExportDataButton />
          </div>
        </div>

        {/* Content Area */}
        <div className="mt-8">
          {selectedTab === 'INTELLIGENCE' && (
            <div>
              <p className={adminStyles.textDark}>Intelligence content will go here</p>
            </div>
          )}
          {selectedTab === 'METRICS' && (
            <div>
              <p className={adminStyles.textDark}>Metrics content will go here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminReports;
