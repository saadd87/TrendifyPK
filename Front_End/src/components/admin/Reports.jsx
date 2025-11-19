import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";

const data = [
  { month: "Jan", sellers: 20, buyers: 150 },
  { month: "Feb", sellers: 25, buyers: 200 },
  { month: "Mar", sellers: 30, buyers: 250 },
  { month: "Apr", sellers: 40, buyers: 300 },
  { month: "May", sellers: 50, buyers: 400 },
];

const Reports = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Reports</h1>
      <LineChart
        width={800}
        height={400}
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="sellers" stroke="#8884d8" />
        <Line type="monotone" dataKey="buyers" stroke="#82ca9d" />
      </LineChart>
    </div>
  );
};

export default Reports;
