'use client';

import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, AlertCircle, Star, Music } from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Mock Data ---
const INITIAL_ARTISTS = [
  { id: 1, name: 'The Midnight Echo', genre: 'Indie Rock', rating: 4.8, status: 'On Tour', events: 142 },
  { id: 2, name: 'DJ Pulse', genre: 'Electronic', rating: 4.9, status: 'Available', events: 310 },
  { id: 3, name: 'Sarah Jenkins', genre: 'Acoustic Pop', rating: 4.5, status: 'Recording', events: 56 },
  { id: 4, name: 'Brass & Rhythm', genre: 'Jazz/Funk', rating: 4.7, status: 'Available', events: 89 },
];

const DEFAULT_FORM_STATE = { name: '', genre: '', rating: 5.0, status: 'Available' };

export default function ArtistsPage() {
  const [artists, setArtists] = useState(INITIAL_ARTISTS);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal & Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);
  const [artistToDelete, setArtistToDelete] = useState<number | null>(null);

  // --- Handlers ---
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(DEFAULT_FORM_STATE);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (artist: typeof INITIAL_ARTISTS[0]) => {
    setEditingId(artist.id);
    setFormData({
      name: artist.name,
      genre: artist.genre,
      rating: artist.rating,
      status: artist.status,
    });
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (artistToDelete !== null) {
      setArtists(artists.filter(a => a.id !== artistToDelete));
      setArtistToDelete(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId !== null) {
      setArtists(artists.map(a => 
        a.id === editingId ? { ...a, ...formData, rating: Number(formData.rating) } : a
      ));
    } else {
      const newId = artists.length > 0 ? Math.max(...artists.map(a => a.id)) + 1 : 1;
      setArtists([{ ...formData, rating: Number(formData.rating), events: 0, id: newId }, ...artists]);
    }
    setIsModalOpen(false);
  };

  // Filter based on search
  const filteredArtists = artists.filter(artist => 
    artist.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    artist.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Artist Roster</h1>
          <p className="text-sm text-gray-500">Manage your talent pool, genres, and availability.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Artist
        </button>
      </div>

      {/* Toolbar (Search) */}
      <div className="flex items-center justify-between bg-white p-4 rounded-t-xl border border-gray-100 border-b-0">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search artists or genres..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-gray-100 rounded-b-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500">
                <th className="py-3 px-6 font-medium">Artist Name</th>
                <th className="py-3 px-6 font-medium">Genre</th>
                <th className="py-3 px-6 font-medium">Rating</th>
                <th className="py-3 px-6 font-medium">Status</th>
                <th className="py-3 px-6 font-medium">Total Events</th>
                <th className="py-3 px-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredArtists.map((artist) => (
                <tr key={artist.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                      <Music className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{artist.name}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">{artist.genre}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium text-gray-700">{artist.rating.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-full border",
                      artist.status === 'Available' ? "bg-green-50 text-green-700 border-green-200" : 
                      artist.status === 'On Tour' ? "bg-blue-50 text-blue-700 border-blue-200" :
                      "bg-orange-50 text-orange-700 border-orange-200"
                    )}>
                      {artist.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600 font-medium">
                    {artist.events}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => handleOpenEdit(artist)} className="p-1 text-gray-400 hover:text-blue-600 transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setArtistToDelete(artist.id)} className="p-1 text-gray-400 hover:text-red-600 transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredArtists.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500 text-sm">
                    No artists found matching "{searchQuery}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Artist Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                {editingId !== null ? 'Edit Artist' : 'Add New Artist'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Artist Name</label>
                <input 
                  type="text" required value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="e.g. The Rockers"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
                <input 
                  type="text" required value={formData.genre} 
                  onChange={e => setFormData({...formData, genre: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="e.g. Electronic"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating (0-5)</label>
                  <input 
                    type="number" step="0.1" min="0" max="5" required value={formData.rating} 
                    onChange={e => setFormData({...formData, rating: Number(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select 
                    value={formData.status} 
                    onChange={e => setFormData({...formData, status: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
                  >
                    <option>Available</option>
                    <option>On Tour</option>
                    <option>Recording</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors shadow-sm">
                  {editingId !== null ? 'Save Changes' : 'Add Artist'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {artistToDelete !== null && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Delete Artist?</h2>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to remove this artist from the roster? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setArtistToDelete(null)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors w-full">
                Cancel
              </button>
              <button onClick={confirmDelete} className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm w-full">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}