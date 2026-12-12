// src/components/PrintReport.jsx
import { useMemo } from 'react';

const PrintReport = ({ data, isDark }) => {
  // Generate report metadata
  const reportDate = new Date().toLocaleDateString('id-ID', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  // Calculate summary stats
  const totalRevenue = useMemo(() => 
    data.reduce((sum, item) => sum + (item.revenue || 0), 0), 
  [data]);

  const avgUsers = useMemo(() => {
    const users = data.filter(d => d.users).map(d => d.users);
    return users.length ? Math.round(users.reduce((a, b) => a + b, 0) / users.length) : 0;
  }, [data]);

  return (
    <div className="print-report-container p-8 bg-white text-black">
      {/* Report Header */}
      <div className="border-b-2 border-gray-800 pb-4 mb-8">
        <h1 className="text-3xl font-bold mb-2">SaaS Analytics Report</h1>
        <p className="text-gray-600">Generated on {reportDate}</p>
      </div>

      {/* Executive Summary */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Executive Summary</h2>
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="border p-4 rounded">
            <p className="text-sm text-gray-600">Total Revenue</p>
            <p className="text-2xl font-bold">${totalRevenue.toLocaleString()}</p>
          </div>
          <div className="border p-4 rounded">
            <p className="text-sm text-gray-600">Avg. Active Users</p>
            <p className="text-2xl font-bold">{avgUsers.toLocaleString()}</p>
          </div>
          <div className="border p-4 rounded">
            <p className="text-sm text-gray-600">Reporting Period</p>
            <p className="text-2xl font-bold">Jan - Dec 2026</p>
          </div>
        </div>
      </div>

      {/* Data Table for Print */}
      <div className="page-break-after">
        <h2 className="text-xl font-bold mb-4">Monthly Performance Data</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Month</th>
              <th className="border p-2 text-right">Revenue</th>
              <th className="border p-2 text-right">Profit</th>
              <th className="border p-2 text-right">Users</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                <td className="border p-2">{item.name}</td>
                <td className="border p-2 text-right">${(item.revenue || 0).toLocaleString()}</td>
                <td className="border p-2 text-right">${(item.profit || 0).toLocaleString()}</td>
                <td className="border p-2 text-right">{(item.users || 0).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-4 border-t text-center text-sm text-gray-500">
        <p>Confidential - For Internal Use Only</p>
        <p className="mt-1">Page 1 of 1</p>
      </div>
    </div>
  );
};

export default PrintReport;