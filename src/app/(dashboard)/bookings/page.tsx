'use client';

import { useState } from 'react';
import { Plus, Calendar, DollarSign, Clock, CheckCircle, AlertCircle, MoreHorizontal, User } from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Mock Data ---
const INITIAL_BOOKINGS = [
  { id: 1, event: 'Corporate Gala', client: 'Acme Corp', artist: 'Brass & Rhythm', date: '2026-05-20', amount: '$4,500', status: 'Inquiry' },
  { id: 2, event: 'Summer Wedding', client: 'Smith Family', artist: 'Sarah Jenkins', date: '2026-06-12', amount: '$2,800', status: 'Inquiry' },
  { id: 3, event: 'Tech Conference', client: 'GlobalNet', artist: 'DJ Pulse', date: '2026-04-30', amount: '$6,000', status: 'Negotiating' },
  { id: 4, event: 'City Festival', client: 'City Council', artist: 'The Midnight Echo', date: '2026-07-04', amount: '$12,000', status: 'Confirmed' },
  { id: 5, event: 'Private Birthday', client: 'J. Doe', artist: 'Sarah Jenkins', date: '2026-04-15', amount: '$1,500', status: 'Confirmed' },
];

const COLUMNS = [
  { id: 'Inquiry', title: 'New Inquiries', icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-100', border: 'border-orange-200' },
  { id: 'Negotiating', title: 'Negotiating', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-100', border: 'border-blue-200' },
  { id: 'Confirmed', title: 'Confirmed', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100', border: 'border-green-200' },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [activeMenuId, setActiveMenuId] = useState<number | null>(null);

  // Move a booking to a new status
  const updateStatus = (id: number, newStatus: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
    setActiveMenuId(null);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Booking Pipeline</h1>
          <p className="text-sm text-gray-500">Track and manage artist bookings from inquiry to confirmation.</p>
        </div>
        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          New Booking
        </button>
      </div>

      {/* Kanban Board Container */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max h-full items-start">
          
          {COLUMNS.map((column) => {
            const ColumnIcon = column.icon;
            const columnBookings = bookings.filter(b => b.status === column.id);
            
            return (
              <div key={column.id} className="w-80 flex flex-col gap-4">
                {/* Column Header */}
                <div className={cn("p-4 rounded-xl border flex items-center justify-between", column.bg, column.border)}>
                  <div className="flex items-center gap-2">
                    <ColumnIcon className={cn("w-5 h-5", column.color)} />
                    <h3 className="font-bold text-gray-900">{column.title}</h3>
                  </div>
                  <span className="bg-white/60 text-gray-700 px-2.5 py-0.5 rounded-full text-sm font-semibold">
                    {columnBookings.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="flex flex-col gap-3">
                  {columnBookings.map((booking) => (
                    <div key={booking.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative group">
                      
                      {/* Card Action Menu */}
                      <div className="absolute top-3 right-3">
                        <button 
                          onClick={() => setActiveMenuId(activeMenuId === booking.id ? null : booking.id)}
                          className="p-1 text-gray-400 hover:text-gray-700 rounded-md hover:bg-gray-100"
                        >
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                        
                        {/* Dropdown Menu */}
                        {activeMenuId === booking.id && (
                          <div className="absolute right-0 mt-1 w-36 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-10">
                            <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">Move to</div>
                            {COLUMNS.map(col => col.id !== booking.status && (
                              <button 
                                key={col.id} 
                                onClick={() => updateStatus(booking.id, col.id)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                              >
                                {col.title}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Content */}
                      <h4 className="font-bold text-gray-900 mb-1 pr-6">{booking.event}</h4>
                      
                      <div className="flex flex-col gap-2 mt-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <User className="w-4 h-4 text-gray-400" />
                          <span>{booking.client}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-purple-700 font-medium bg-purple-50 px-2 py-1 rounded-md w-fit">
                          <User className="w-4 h-4 text-purple-500" />
                          {booking.artist}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                        <div className="flex items-center gap-1 text-sm font-bold text-gray-900">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          {booking.amount}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Empty State for Column */}
                  {columnBookings.length === 0 && (
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center text-gray-400">
                      <p className="text-sm">No bookings in this stage</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Invisible backdrop to close menu when clicking outside */}
      {activeMenuId !== null && (
        <div className="fixed inset-0 z-0" onClick={() => setActiveMenuId(null)} />
      )}
    </div>
  );
}