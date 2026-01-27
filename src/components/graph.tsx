import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Sample data based on the illustrative graphs in the image: upward trends in loan services
const data = [
  { name: 'Jan', loans: 4000, services: 2400 },
  { name: 'Feb', loans: 3000, services: 1398 },
  { name: 'Mar', loans: 2000, services: 9800 },
  { name: 'Apr', loans: 2780, services: 3908 },
  { name: 'May', loans: 1890, services: 4800 },
  { name: 'Jun', loans: 2390, services: 3800 },
  { name: 'Jul', loans: 3490, services: 4300 },
];

const LoanGrowthChart = () => (
  <div style={{ width: '100%', height: 400, backgroundColor: '#1e3a8a', padding: '20px', borderRadius: '8px' }}>
    <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '20px' }}>
      Продажи облигаций<br />поцатуры для баланса<br />Бизнес
    </h2>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#4b6cb7" />
        <XAxis dataKey="name" stroke="white" />
        <YAxis stroke="white" />
        <Tooltip 
          contentStyle={{ backgroundColor: '#1e40af', border: 'none', color: 'white' }}
          labelStyle={{ color: 'white' }}
        />
        <Bar dataKey="loans" fill="#3b82f6" name="Loans" />
        <Bar dataKey="services" fill="#60a5fa" name="Services" />
      </BarChart>
    </ResponsiveContainer>
    <button 
      style={{ 
        display: 'block', 
        margin: '20px auto', 
        padding: '10px 20px', 
        backgroundColor: '#3b82f6', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px', 
        cursor: 'pointer' 
      }}
      onClick={() => alert('CTA Clicked!')}
    >
      CTA
    </button>
  </div>
);

export default LoanGrowthChart;