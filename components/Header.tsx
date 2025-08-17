'use client';

import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';

interface HeaderProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  viewMode: string;
  onViewModeChange: (mode: string) => void;
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  teamFilter: string;
  onTeamFilterChange: (team: string) => void;
  showAssigned: boolean;
  onShowAssignedChange: (show: boolean) => void;
  showUnassigned: boolean;
  onShowUnassignedChange: (show: boolean) => void;
}

export default function Header({
  selectedDate,
  onDateChange,
  viewMode,
  onViewModeChange,
  timeRange,
  onTimeRangeChange,
  statusFilter,
  onStatusFilterChange,
  teamFilter,
  onTeamFilterChange,
  showAssigned,
  onShowAssignedChange,
  showUnassigned,
  onShowUnassignedChange,
}: HeaderProps) {
  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    onDateChange(newDate);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Left Section - Date Navigation */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-1 hover:bg-gray-100 rounded transition-colors duration-150"
            >
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 min-w-[140px]">
              {format(selectedDate, 'MMMM yyyy')}
            </h1>
            <button
              onClick={() => navigateMonth('next')}
              className="p-1 hover:bg-gray-100 rounded transition-colors duration-150"
            >
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="hidden md:flex space-x-6">
            {['Events', 'Team View', 'Team Tracking'].map((tab) => (
              <button
                key={tab}
                className={`py-2 px-1 text-sm font-medium border-b-2 transition-colors duration-200 ${
                  tab === 'Team View'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Center Section - Filters */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="text-sm border border-gray-300 rounded px-3 py-1 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150"
            >
              <option value="All">Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={teamFilter}
              onChange={(e) => onTeamFilterChange(e.target.value)}
              className="text-sm border border-gray-300 rounded px-3 py-1 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150"
            >
              <option value="All">Team</option>
              <option value="Team A">Team A</option>
              <option value="Team B">Team B</option>
            </select>

            <select
              value={timeRange}
              onChange={(e) => onTimeRangeChange(e.target.value)}
              className="text-sm border border-gray-300 rounded px-3 py-1 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150"
            >
              <option value="1 hour">1 hour</option>
              <option value="30 minutes">30 minutes</option>
              <option value="2 hours">2 hours</option>
            </select>

            <select
              value={viewMode}
              onChange={(e) => onViewModeChange(e.target.value)}
              className="text-sm border border-gray-300 rounded px-3 py-1 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150"
            >
              <option value="Day">Day</option>
              <option value="Week">Week</option>
              <option value="Month">Month</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-1 hover:bg-gray-100 rounded transition-colors duration-150"
            >
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={goToToday}
              className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors duration-150"
            >
              Today
            </button>
            <button
              onClick={() => navigateMonth('next')}
              className="p-1 hover:bg-gray-100 rounded transition-colors duration-150"
            >
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Right Section - Assignment Filters */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={showAssigned}
                onChange={(e) => onShowAssignedChange(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700">Assigned</span>
            </label>
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={showUnassigned}
                onChange={(e) => onShowUnassignedChange(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700">Unassigned</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}