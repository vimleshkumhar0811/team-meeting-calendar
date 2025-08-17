'use client';

interface CalendarGridProps {
  selectedDate: Date;
  viewMode: string;
  timeRange: string;
}

const timeSlots = [
  '6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm'
];

const appointments = [
  {
    id: 1,
    member: 'Member 1',
    title: 'Client Name',
    time: '10:20 am - 10:45 am',
    slot: '7am',
    duration: 1
  },
  {
    id: 2,
    member: 'Member 1',
    title: 'Client Name',
    time: '8:00 am - 8:30 am',
    slot: '8am',
    duration: 1
  },
  {
    id: 3,
    member: 'Member 5',
    title: 'Client Name',
    time: '9:30 am - 10:00 am',
    slot: '8am',
    duration: 1
  },
  {
    id: 4,
    member: 'Member 8',
    title: 'Client Name',
    time: '11:30 am - 12:00 pm',
    slot: '9am',
    duration: 1
  },
  {
    id: 5,
    member: 'Member 8',
    title: 'Client Name',
    time: '1:10 pm - 2:00 pm',
    slot: '9am',
    duration: 1
  },
  {
    id: 6,
    member: 'Member 11',
    title: 'Client Name',
    time: '12:30 pm - 1:00 pm',
    slot: '1pm',
    duration: 1
  }
];

const teamMembers = [
  { id: 1, name: 'Member 1', color: 'bg-orange-400' },
  { id: 2, name: 'Member 2', color: 'bg-green-400' },
  { id: 3, name: 'Member 3', color: 'bg-cyan-400' },
  { id: 4, name: 'Member 4', color: 'bg-blue-400' },
  { id: 5, name: 'Member 5', color: 'bg-indigo-400' },
  { id: 6, name: 'Member 6', color: 'bg-green-500' },
  { id: 7, name: 'Member 7', color: 'bg-pink-400' },
  { id: 8, name: 'Member 8', color: 'bg-yellow-400' },
  { id: 9, name: 'Member 9', color: 'bg-red-400' },
  { id: 10, name: 'Member 10', color: 'bg-purple-400' },
  { id: 11, name: 'Member 11', color: 'bg-lime-400' },
];

export default function CalendarGrid({ selectedDate, viewMode, timeRange }: CalendarGridProps) {
  const getAppointmentsForMemberAndSlot = (memberName: string, slot: string) => {
    return appointments.filter(apt => apt.member === memberName && apt.slot === slot);
  };

  return (
    <div className="flex-1 overflow-auto bg-white">
      <div className="min-w-[800px]">
        {/* Time Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
          <div className="flex">
            <div className="w-48 border-r border-gray-200"></div>
            {timeSlots.map((time) => (
              <div
                key={time}
                className="flex-1 min-w-[80px] px-2 py-3 text-center text-sm font-medium text-gray-700 border-r border-gray-200 last:border-r-0"
              >
                {time}
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Body */}
        <div>
          {teamMembers.map((member) => (
            <div key={member.id} className="flex border-b border-gray-200 last:border-b-0">
              {/* Member Name Column */}
              <div className="w-48 flex items-center px-4 py-3 bg-gray-50 border-r border-gray-200">
                <div className={`team-member-dot ${member.color}`}></div>
                <span className="text-sm text-gray-900 font-medium">{member.name}</span>
              </div>
              
              {/* Time Slot Columns */}
              {timeSlots.map((slot) => {
                const memberAppointments = getAppointmentsForMemberAndSlot(member.name, slot);
                return (
                  <div
                    key={slot}
                    className="calendar-grid-cell flex-1 min-w-[80px] relative"
                  >
                    {memberAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="appointment-block text-gray-700 mb-1"
                      >
                        <div className="font-medium">{appointment.title}</div>
                        <div className="text-xs text-gray-600 mt-1">
                          {appointment.time}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}