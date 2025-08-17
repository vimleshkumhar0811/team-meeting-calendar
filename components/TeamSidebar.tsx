'use client';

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

export default function TeamSidebar() {
  return (
    <div className="w-48 bg-white border-r border-gray-200 flex-shrink-0">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-gray-900">Team</h2>
      </div>
      
      <div className="overflow-y-auto">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors duration-150 border-b border-gray-100 last:border-b-0"
          >
            <div className={`team-member-dot ${member.color}`}></div>
            <span className="text-sm text-gray-900 font-medium">{member.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}