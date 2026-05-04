import React from 'react';

const StatCard = ({ icon: Icon, label, value, colorClass, loading }) => (
  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
    <div className="flex items-center">
      <Icon className={`h-8 w-8 ${colorClass} mr-3`} />
      <div>
        <p className="text-sm font-medium text-gray-600">{label}</p>
        <p className="text-3xl font-bold text-gray-900">{loading ? '...' : value}</p>
      </div>
    </div>
  </div>
);

export default StatCard;
