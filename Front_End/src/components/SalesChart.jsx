import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, Title, Tooltip, Legend } from 'chart.js';

// Registering chart.js components
ChartJS.register(CategoryScale, LinearScale, LineElement, Title, Tooltip, Legend);

const SalesChart = () => {
  // Chart data
  const data = {
    labels: ['January', 'February', 'March', 'April', 'May'],
    datasets: [
      {
        label: 'Sales',
        data: [500, 700, 600, 800, 950],
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        fill: true, // Fill the area under the line
        tension: 0.4, // Smooth line
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Sales Analytics',
      },
    },
    scales: {
      y: {
        beginAtZero: true, // Start the Y-axis at 0
      },
    },
  };

  return (
    <div className="chart-container bg-gray-800 p-6 rounded-md shadow-md">
      <h3 className="text-2xl text-white mb-4">Sales Performance</h3>
      <Line data={data} options={options} />
    </div>
  );
};

export default SalesChart;
