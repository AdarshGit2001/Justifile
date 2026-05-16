import React from 'react';
import FIRTrendChart from './FIRTrendChart';
import CrimeCategoryChart from './CrimeCategoryChart';

export default function DashboardChartsRow() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="xl:col-span-2">
        <FIRTrendChart />
      </div>
      <div className="xl:col-span-1">
        <CrimeCategoryChart />
      </div>
    </div>
  );
}