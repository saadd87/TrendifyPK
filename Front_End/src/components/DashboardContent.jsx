import React from 'react';
import SalesChart from './SalesChart';
import OverviewSection from './OverviewSection';

const DashboardContent = () => {
  return (
    <div className="p-4 space-y-4">
      {/* Dashboard Cards */}
      

      {/* Sales Analytics Chart */}
      <div className="mt-6">
        <h2 className="text-2xl text-white">Sales Analytics</h2>
        
        {/* Chart Container with Responsive Width */}
        <div className="w-full h-72 sm:h-96 md:h-[400px] lg:h-[500px] xl:h-[600px] my-6">
          <SalesChart />  {/* Use Sales component here */}
        </div>
      </div>
    </div>
    

  );
};

export default DashboardContent;
