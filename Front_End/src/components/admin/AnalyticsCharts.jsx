import React from "react";
import { Bar } from "react-chartjs-2";

const AnalyticsCharts = () => {
  const data = {
    labels: ["January", "February", "March", "April"],
    datasets: [
      {
        label: "Sales",
        backgroundColor: "#34D399",
        data: [4000, 3000, 2000, 2700],
      },
    ],
  };

  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="text-xl font-bold mb-4">Monthly Sales</h3>
      <Bar data={data} />
    </div>
  );
};

export default AnalyticsCharts;
