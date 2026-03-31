import React, { useState, useEffect } from 'react';
import { getAdminStats, getProperties, createProperty, updateProperty, deleteProperty } from '../services/api';
import { toast } from 'react-toastify';
import { LayoutDashboard, Users, House, Plus, Pencil, Trash2, X, Save } from 'lucide-react';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    location: '',
    image: '',
    description: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, propsRes] = await Promise.all([
        getAdminStats(),
        getProperties()
      ]);
      setStats(statsRes.data);
      setProperties(propsRes.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (property = null) => {
    if (property) {
      setEditingId(property._id);
      setFormData({
        name: property.name,
        price: property.price,
        location: property.location,
        image: property.image,
        description: property.description || ''
      });
      setFilePreview(property.image);
    } else {
      setEditingId(null);
      setFormData({ name: '', price: '', location: '', image: '', description: '' });
      setFilePreview(null);
    }
    setSelectedFile(null);
    setShowModal(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Use FormData for file upload support
    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('location', formData.location);
    data.append('description', formData.description);
    
    if (selectedFile) {
      data.append('image', selectedFile);
    } else {
      data.append('image', formData.image);
    }

    try {
      if (editingId) {
        await updateProperty(editingId, data);
        toast.success('Property updated!');
      } else {
        await createProperty(data);
        toast.success('Property created!');
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await deleteProperty(id);
        toast.success('Property deleted');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete property');
      }
    }
  };

  if (loading && !stats) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="font-bold text-slate-400 text-lg">Initializing Admin Portal...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold mb-2 uppercase tracking-widest text-xs">
            <LayoutDashboard size={14} />
            <span>Management Console</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Admin Dashboard</h1>
        </div>

        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95 text-sm"
        >
          <Plus size={18} />
          Create New Listing
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
            <Users size={24} />
          </div>
          <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-1">Total Users</h3>
          <p className="text-4xl font-black text-slate-900">{stats?.userCount || 0}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
            <House size={24} />
          </div>
          <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-1">Total Listings</h3>
          <p className="text-4xl font-black text-slate-900">{stats?.propertyCount || 0}</p>
        </div>
      </div>

      {/* User Analytics Table */}
      <div className="mb-12">
        <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
          User Engagement
          <span className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full uppercase tracking-tighter">Live</span>
        </h2>
        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-sm font-black text-slate-800 uppercase tracking-widest">User Email</th>
                <th className="px-8 py-5 text-sm font-black text-slate-800 uppercase tracking-widest">Saved Properties</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {Object.entries(stats?.userSavedSummary || {}).map(([email, saved]) => (
                <tr key={email} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5 font-bold text-slate-700">{email}</td>
                  <td className="px-8 py-5">
                    <div className="flex flex-wrap gap-2">
                      {saved.map((prop, idx) => (
                        <span key={idx} className="bg-white border border-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                          {prop.name}
                        </span>
                      ))}
                      {saved.length === 0 && <span className="text-slate-400 italic text-sm">No properties saved yet</span>}
                    </div>
                  </td>
                </tr>
              ))}
              {Object.keys(stats?.userSavedSummary || {}).length === 0 && (
                <tr>
                  <td colSpan="2" className="px-8 py-20 text-center text-slate-400 font-bold">No active user data found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Property Management Table */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 mb-6">Manage Listings</h2>
        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          {properties.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">Property</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">Location</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">Price</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {properties.map((property) => (
                  <tr key={property._id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img src={property.image} className="w-12 h-12 rounded-xl object-cover shadow-sm bg-slate-100" />
                        <span className="font-bold text-slate-900">{property.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 font-bold text-slate-500">{property.location}</td>
                    <td className="px-8 py-5 font-black text-indigo-600">${property.price}</td>
                    <td className="px-8 py-5 text-right space-x-2">
                      <button 
                        onClick={() => handleOpenModal(property)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      >
                        <Pencil size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(property._id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-400 font-bold italic">No listings available. Click "Create New Listing" to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-10 pt-10 pb-4 flex items-center justify-between border-b border-slate-50">
              <h3 className="text-2xl font-black text-slate-900">
                {editingId ? 'Update Listing' : 'New Listing'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-10 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Property Name</label>
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Modern Villa"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 font-bold text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Price</label>
                  <input 
                    required
                    type="text"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    placeholder="e.g. 450,000"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 font-bold text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Location</label>
                <input 
                  required
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="e.g. Malibu, CA"
                  className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 font-bold text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none"
                />
              </div>

              {/* Image Selection Section */}
              <div className="space-y-4 pt-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Property Image</label>
                
                {/* Preview */}
                {filePreview && (
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden border-4 border-slate-50 shadow-inner group/preview">
                    <img src={filePreview} className="w-full h-full object-cover" alt="Preview" />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center">
                      <p className="text-white text-xs font-black uppercase tracking-widest">Image Preview</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Option 1: Upload File</p>
                    <div className="relative">
                      <input 
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="w-full bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-2xl px-5 py-4 font-bold text-indigo-600 text-center flex items-center justify-center gap-2 hover:bg-indigo-100 transition-colors">
                        <Plus size={18} />
                        {selectedFile ? selectedFile.name : 'Choose Local File'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative flex items-center">
                    <div className="flex-grow h-px bg-slate-100"></div>
                    <span className="px-4 text-[10px] font-black text-slate-300 uppercase">OR</span>
                    <div className="flex-grow h-px bg-slate-100"></div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Option 2: Image URL</p>
                    <input 
                      type="text"
                      value={formData.image}
                      onChange={(e) => {
                        setFormData({...formData, image: e.target.value});
                        setFilePreview(e.target.value);
                        setSelectedFile(null); // Clear file if URL is typed
                      }}
                      placeholder="Paste Unsplash URL here"
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 font-bold text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Description</label>
                <textarea 
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 font-bold text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none resize-none"
                  placeholder="Describe the property..."
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-5 rounded-[1.5rem] transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 active:scale-95 touch-manipulation sticky bottom-0"
              >
                <Save size={20} />
                {editingId ? 'Save Changes' : 'Publish Listing'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
