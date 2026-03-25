import React from 'react';
import MeetingScheduler from '../meetingscheduler/MeetingScheduler';
import { Check, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Calendar: React.FC = () => {

  const { user } = useAuth();
    const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Existing Header/Stats could go here */}
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome back, Nexus User</h1>
          <p className="text-slate-400 mt-2">Manage your collaborations and upcoming meetings.</p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Calendar Section */}
          <div className="xl:col-span-2">
            <MeetingScheduler />
          </div>

          {/* Sidebar for Action Items */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-4">Pending Requests</h3>
              <div className="space-y-4">
                <div className="p-3 bg-slate-800 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Investor: Sarah Chen</p>
                    <p className="text-xs text-slate-400">March 25, 2:00 PM</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-1 hover:bg-green-500/20 text-green-500 rounded"><Check size={18}/></button>
                    <button className="p-1 hover:bg-red-500/20 text-red-500 rounded"><X size={18}/></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;