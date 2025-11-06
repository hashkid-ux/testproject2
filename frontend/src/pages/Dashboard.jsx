import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { FaUser, FaShoppingBag, FaUpload } from 'react-icons/fa';

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('/api/orders');
        if (!response.ok) throw new Error('Failed to fetch orders');
        const data = await response.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchProfile = async () => {
      try {
        const response = await fetch('/api/profile');
        if (!response.ok) throw new Error('Failed to fetch profile');
        const data = await response.json();
        setProfile(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
    fetchProfile();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('arFile', file);

    try {
      const response = await fetch('/api/upload-ar', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Upload failed');
      setUploadSuccess(true);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen bg-gradient-to-br from-pink-500 to-violet-500">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-screen bg-gradient-to-br from-pink-500 to-violet-500 text-red-500">Error: {error}</div>;

  return (
    <div className="bg-gradient-to-br from-pink-500 to-violet-500 min-h-screen">
      <Helmet>
        <title>Dashboard - Local Artisans Marketplace</title>
        <meta name="description" content="Manage your profile, view order history, and upload AR models for your products on our e-commerce marketplace." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <h1 className="text-4xl font-extrabold text-white mb-8">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/30 rounded-lg p-6 shadow-lg backdrop-blur-lg">
            <div className="flex items-center space-x-4">
              <FaUser className="text-2xl text-pink-500" />
              <h2 className="text-lg font-semibold">Profile Management</h2>
            </div>
            <p className="mt-4 text-gray-500">Update your profile information and settings.</p>
            <button className="mt-4 bg-pink-500 hover:bg-pink-600 text-white py-2 px-4 rounded-lg transition duration-300">Edit Profile</button>
          </div>
          <div className="bg-white/30 rounded-lg p-6 shadow-lg backdrop-blur-lg">
            <div className="flex items-center space-x-4">
              <FaShoppingBag className="text-2xl text-pink-500" />
              <h2 className="text-lg font-semibold">Order History</h2>
            </div>
            <p className="mt-4 text-gray-500">View and manage your past orders.</p>
            <button className="mt-4 bg-pink-500 hover:bg-pink-600 text-white py-2 px-4 rounded-lg transition duration-300">View Orders</button>
          </div>
          <div className="bg-white/30 rounded-lg p-6 shadow-lg backdrop-blur-lg">
            <div className="flex items-center space-x-4">
              <FaUpload className="text-2xl text-pink-500" />
              <h2 className="text-lg font-semibold">AR Upload</h2>
            </div>
            <p className="mt-4 text-gray-500">Upload AR models to enhance your product previews.</p>
            <input
              type="file"
              accept=".glb,.gltf"
              className="hidden"
              id="ar-upload"
              onChange={handleFileUpload}
            />
            <label htmlFor="ar-upload" className="mt-4 bg-pink-500 hover:bg-pink-600 text-white py-2 px-4 rounded-lg transition duration-300 cursor-pointer">
              Upload AR Model
            </label>
            {uploadSuccess && <p className="mt-2 text-green-500">Upload successful!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;