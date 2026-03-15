'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Edit, Trash2, X, Save, Image as ImageIcon, Loader2, LogOut } from 'lucide-react';

export default function AdminPanel() {
  const router = useRouter();
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentGuide, setCurrentGuide] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: '',
    author: '',
    excerpt: '',
    content: '',
    image: ''
  });

  useEffect(() => {
    fetchGuides();
  }, []);

  const fetchGuides = async () => {
    try {
      const res = await fetch('/api/guides');
      if (res.status === 401) {
        router.push('/login');
        return;
      }
      const data = await res.json();
      if (data.success) {
        setGuides(data.data);
      }
    } catch (error) {
      console.error('Error fetching guides:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        router.push('/login');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      slug: '',
      category: '',
      author: '',
      excerpt: '',
      content: '',
      image: ''
    });
    setIsEditing(false);
    setCurrentGuide(null);
    setShowForm(false);
  };

  const handleEdit = (guide) => {
    setFormData({
      title: guide.title,
      slug: guide.slug,
      category: guide.category,
      author: guide.author,
      excerpt: guide.excerpt,
      content: guide.content,
      image: guide.image
    });
    setCurrentGuide(guide);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this guide?')) return;

    try {
      const res = await fetch(`/api/guides/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setGuides(guides.filter(g => g._id !== id));
      }
    } catch (error) {
      console.error('Error deleting guide:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    const url = isEditing ? `/api/guides/${currentGuide._id}` : '/api/guides';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        fetchGuides();
        resetForm();
      }
    } catch (error) {
      console.error('Error saving guide:', error);
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8 border-l-4 border-blue-500 pl-6">
          <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              <Plus size={20} />
              Add New Guide
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Total Guides</h3>
            <p className="text-3xl font-bold text-white">{guides.length}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Categories</h3>
            <p className="text-3xl font-bold text-white">{new Set(guides.map(g => g.category)).size}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Site Status</h3>
            <p className="text-3xl font-bold text-green-500">Live</p>
          </div>
        </div>

        {/* Guides Table */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-800/50 text-gray-400 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Title</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Author</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {guides.map((guide) => (
                <tr key={guide._id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-gray-800 overflow-hidden flex-shrink-0">
                        {guide.image ? (
                          <img src={guide.image} alt={guide.title} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-full h-full p-2 text-gray-600" />
                        )}
                      </div>
                      <span className="text-white font-medium line-clamp-1">{guide.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{guide.category}</td>
                  <td className="px-6 py-4 text-gray-400">{guide.author}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-3">
                      <button 
                        onClick={() => handleEdit(guide)}
                        className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(guide._id)}
                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {guides.length === 0 && (
            <div className="py-20 text-center text-gray-500">
              No guides found. Click "Add New Guide" to get started.
            </div>
          )}
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-gray-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gray-800 shadow-2xl">
            <div className="sticky top-0 bg-gray-900 px-8 py-6 border-b border-gray-800 flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold text-white">
                {isEditing ? 'Edit Guide' : 'Add New Guide'}
              </h2>
              <button 
                onClick={resetForm}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
                  <input
                    required
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Minecraft Iron Farm Guide"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Slug</label>
                  <input
                    required
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. minecraft-iron-farm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                  <input
                    required
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Minecraft"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Author</label>
                  <input
                    required
                    name="author"
                    value={formData.author}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Author name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Image URL</label>
                <input
                  required
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/image.png"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Excerpt</label>
                <textarea
                  required
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  rows="2"
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Short description for the guide card..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Content (HTML supported)</label>
                <textarea
                  required
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows="8"
                  className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Full guide content..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50"
                >
                  {formLoading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                  {isEditing ? 'Update Guide' : 'Save Guide'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-8 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
