'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import TeamSidebar from '@/components/TeamSidebar';
import CalendarGrid from '@/components/CalendarGrid';
import AssignmentSidebar from '@/components/AssignmentSidebar';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(new Date(2024, 10, 1)); // November 2024
  const [viewMode, setViewMode] = useState('Day');
  const [timeRange, setTimeRange] = useState('1 hour');
  const [statusFilter, setStatusFilter] = useState('All');
  const [teamFilter, setTeamFilter] = useState('All');
  const [showAssigned, setShowAssigned] = useState(true);
  const [showUnassigned, setShowUnassigned] = useState(true);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        teamFilter={teamFilter}
        onTeamFilterChange={setTeamFilter}
        showAssigned={showAssigned}
        onShowAssignedChange={setShowAssigned}
        showUnassigned={showUnassigned}
        onShowUnassignedChange={setShowUnassigned}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <TeamSidebar />
        <CalendarGrid 
          selectedDate={selectedDate}
          viewMode={viewMode}
          timeRange={timeRange}
        />
        <AssignmentSidebar />
      </div>
    </div>
  );
}