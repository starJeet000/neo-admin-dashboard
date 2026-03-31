'use client';

import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, AlertCircle, Calendar as CalendarIcon, MapPin, Ticket } from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Mock Data ---
const INITIAL_EVENTS = [
  { id: 1, name: 'Neon Nights Festival', artist: 'DJ Pulse', date: '2026-04-15', time: '21:00', location: 'Downtown Arena', status: 'Upcoming', tickets: '4,500 / 5,000' },
  { id: 2, name: 'Acoustic Sunset', artist: 'Sarah Jenkins', date: '2026-04-18', time: '18:30', location: 'Pier 34 Amphitheater', status: 'Upcoming', tickets: '850 / 1,000' },
  { id: 3, name: 'Indie Rock Showcase', artist: 'The Midnight Echo', date: '2026-03-29', time: '20:00', location: 'The Underground Club', status: 'Completed', tickets: '300 / 300' },
  { id: 4, name: 'Jazz & Dine', artist: 'Brass & Rhythm', date: '2026-04-05', time: '19:00', location: 'Grand Hotel Lounge', status: 'Cancelled', tickets: '0 / 150' },
];

const DEFAULT_FORM_STATE = { name: '', artist: '', date: '', time: '', location: '', status: 'Upcoming', tickets: '' };

export default function EventsPage() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal & Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);
  const [eventToDelete, setEventToDelete] = useState<number | null>(null);

  // --- Handlers ---
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(DEFAULT_FORM_STATE);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (event: typeof INITIAL_EVENTS[0]) => {
    setEditingId(event.id);
    setFormData({
      name: event.name,
      artist: event.artist,
      date: event.date,
      time: event.time,
      location: event.location,
      status: event.status,
      tickets: event.tickets,
    });
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (eventToDelete !== null) {
      setEvents(events.filter(e => e.id !== eventToDelete));
      setEventToDelete(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId !== null) {
      setEvents(events.map(ev => ev.id === editingId ? { ...ev, ...formData } : ev));
    } else {
      const newId = events.length > 0 ? Math.max(...events.map(ev => ev.id)) + 1 : 1;
      setEvents([{ ...formData, id: newId }, ...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    }
    setIsModalOpen(false);
  };

  // Filter based on search
  const filteredEvents = events.filter(event => 
    event.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    event.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Helper to format date
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Event Schedule</h1>
          <p className="text-sm text-gray-500">Track upcoming shows, festivals, and artist appearances.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Create Event
        </button>
      </div>

      {/* Toolbar (Search) */}
      <div className="flex items-center justify-between bg-white p-4 rounded-t-xl border border-gray-100 border-b-0">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search events, artists, or locations..."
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
                <th className="py-3 px-6 font-medium">Event Details</th>
                <th className="py-3 px-6 font-medium">Date & Time</th>
                <th className="py-3 px-6 font-medium">Featured Artist</th>
                <th className="py-3 px-6 font-medium">Status</th>
                <th className="py-3 px-6 font-medium">Tickets</th>
                <th className="py-3 px-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredEvents.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-900">{event.name}</span>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <MapPin className="w-3 h-3" />
                        {event.location}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1 text-sm text-gray-900 font-medium">
                        <CalendarIcon className="w-4 h-4 text-purple-600" />
                        {formatDate(event.date)}
                      </div>
                      <span className="text-xs text-gray-500 ml-5">{event.time}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-700 font-medium">{event.artist}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-full border",
                      event.status === 'Upcoming' ? "bg-blue-50 text-blue-700 border-blue-200" : 
                      event.status === 'Completed' ? "bg-gray-100 text-gray-600 border-gray-200" :
                      "bg-red-50 text-red-700 border-red-200"
                    )}>
                      {event.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Ticket className="w-4 h-4 text-gray-400" />
                      {event.tickets}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => handleOpenEdit(event)} className="p-1 text-gray-400 hover:text-blue-600 transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setEventToDelete(event.id)} className="p-1 text-gray-400 hover:text-red-600 transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500 text-sm">
                    No events found matching "{searchQuery}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                {editingId !== null ? 'Edit Event' : 'Create New Event'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
                  <input 
                    type="text" required value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g. Summer Music Fest"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Featured Artist</label>
                  <input 
                    type="text" required value={formData.artist} 
                    onChange={e => setFormData({...formData, artist: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g. DJ Pulse"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input 
                    type="date" required value={formData.date} 
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  <input 
                    type="time" required value={formData.time} 
                    onChange={e => setFormData({...formData, time: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location / Venue</label>
                  <input 
                    type="text" required value={formData.location} 
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g. Downtown Arena"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tickets Sold / Cap</label>
                  <input 
                    type="text" required value={formData.tickets} 
                    onChange={e => setFormData({...formData, tickets: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g. 100 / 500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select 
                    value={formData.status} 
                    onChange={e => setFormData({...formData, status: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
                  >
                    <option>Upcoming</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors shadow-sm">
                  {editingId !== null ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {eventToDelete !== null && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Cancel / Delete Event?</h2>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to remove this event from the schedule?
            </p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setEventToDelete(null)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors w-full">
                Keep Event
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