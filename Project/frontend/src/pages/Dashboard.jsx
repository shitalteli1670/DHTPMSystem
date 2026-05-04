import React, { useEffect, useState } from "react";
import { getBatches, getDashboardData, createBatch, updateBatch, deleteBatch } from "../services/api";
import { Package, Clock, CheckCircle, Activity, Plus } from 'lucide-react';
import StatCard from "../components/StatCard";
import BatchTable from "../components/BatchTable";
import BatchModal from "../components/BatchModal";
import ChartsSection from "../components/ChartsSection";

function Dashboard() {
  const [batches, setBatches] = useState([]);
  const [dashboardData, setDashboardData] = useState({});
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);
  const [formData, setFormData] = useState({
    batchNumber: '',
    furnaceNumber: '',
    status: 'PENDING',
    startTime: '',
    endTime: ''
  });

  const fetchData = () => {
    setLoading(true);
    Promise.all([getBatches(), getDashboardData()])
      .then(([batchesRes, dashboardRes]) => {
        setBatches(batchesRes.data);
        setDashboardData(dashboardRes.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setLoading(false);
        notify('Failed to fetch data', 'error');
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const notify = (message, type = 'success') => {
    // In a real OJT project, we'd use a library like react-toastify
    alert(`${type.toUpperCase()}: ${message}`);
  };

  const statusData = [
    { name: 'Pending', value: dashboardData.pendingBatches || 0, color: '#fbbf24' },
    { name: 'Completed', value: dashboardData.completedBatches || 0, color: '#10b981' },
    { name: 'In Progress', value: dashboardData.inProgressBatches || 0, color: '#3b82f6' },
  ];

  const furnaceData = dashboardData.furnaceUtilization ? Object.entries(dashboardData.furnaceUtilization).map(([furnace, count]) => ({
    name: `Furnace ${furnace}`,
    batches: count,
  })) : [];

  const openModal = (batch = null) => {
    if (batch) {
      setEditingBatch(batch);
      setFormData({
        batchNumber: batch.batchNumber || '',
        furnaceNumber: batch.furnaceNumber || '',
        status: batch.status || 'PENDING',
        startTime: batch.startTime ? new Date(batch.startTime).toISOString().slice(0, 16) : '',
        endTime: batch.endTime ? new Date(batch.endTime).toISOString().slice(0, 16) : ''
      });
    } else {
      setEditingBatch(null);
      setFormData({
        batchNumber: '',
        furnaceNumber: '',
        status: 'PENDING',
        startTime: '',
        endTime: ''
      });
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingBatch(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const batchData = {
      ...formData,
      startTime: formData.startTime ? new Date(formData.startTime).toISOString() : null,
      endTime: formData.endTime ? new Date(formData.endTime).toISOString() : null
    };

    const apiCall = editingBatch ? updateBatch(editingBatch.id, batchData) : createBatch(batchData);

    apiCall
      .then(() => {
        fetchData();
        closeModal();
        notify(editingBatch ? 'Batch updated successfully!' : 'Batch created successfully!');
      })
      .catch((error) => {
        console.error('Error saving batch:', error);
        const errorMsg = error.response?.data?.message || 'Error saving batch';
        notify(errorMsg, 'error');
      });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this batch?')) {
      deleteBatch(id)
        .then(() => {
          fetchData();
          notify('Batch deleted successfully!');
        })
        .catch((error) => {
          console.error('Error deleting batch:', error);
          notify('Error deleting batch', 'error');
        });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Jyoti Heat Treatment Pvt. Ltd
          </h1>
          <p className="text-gray-600">Heat-Treatment Tracking & Analytics Dashboard</p>
        </div>

        {/* Add Batch Button */}
        <div className="mb-6">
          <button
            onClick={() => openModal()}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Batch
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={Package} label="Total Batches" value={dashboardData.totalBatches} colorClass="text-blue-500" loading={loading} />
          <StatCard icon={Clock} label="Pending" value={dashboardData.pendingBatches} colorClass="text-yellow-500" loading={loading} />
          <StatCard icon={CheckCircle} label="Completed" value={dashboardData.completedBatches} colorClass="text-green-500" loading={loading} />
          <StatCard icon={Activity} label="In Progress" value={dashboardData.inProgressBatches} colorClass="text-orange-500" loading={loading} />
        </div>

        <ChartsSection statusData={statusData} furnaceData={furnaceData} />

        <BatchTable 
          batches={batches.sort((a, b) => b.id - a.id).slice(0, 10)} 
          onEdit={openModal} 
          onDelete={handleDelete} 
        />

        <BatchModal 
          isOpen={modalOpen} 
          editingBatch={editingBatch} 
          formData={formData} 
          setFormData={setFormData} 
          onClose={closeModal} 
          onSubmit={handleSubmit} 
        />
      </div>
    </div>
  );
}

export default Dashboard;
