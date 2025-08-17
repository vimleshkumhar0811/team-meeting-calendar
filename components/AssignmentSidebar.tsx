'use client';

const assignments = [
  {
    id: 1,
    name: 'Cameron Williamson',
    jobNumber: 'JOB106731',
    address: '4140 Parker Rd.',
    city: 'Allentown, New Mexico 31134'
  },
  {
    id: 2,
    name: 'Cameron Williamson',
    jobNumber: 'JOB106731',
    address: '4140 Parker Rd.',
    city: 'Allentown, New Mexico 31134'
  },
  {
    id: 3,
    name: 'Cameron Williamson',
    jobNumber: 'JOB106731',
    address: '4140 Parker Rd.',
    city: 'Allentown, New Mexico 31134'
  },
  {
    id: 4,
    name: 'Cameron Williamson',
    jobNumber: 'JOB106731',
    address: '4140 Parker Rd.',
    city: 'Allentown, New Mexico 31134'
  }
];

export default function AssignmentSidebar() {
  return (
    <div className="w-80 bg-white border-l border-gray-200 flex-shrink-0 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-150 flex items-center">
          Assign All
          <span className="ml-1 text-blue-400">+</span>
        </button>
      </div>

      {/* Assignment List */}
      <div className="flex-1 overflow-y-auto">
        {assignments.map((assignment) => (
          <div
            key={assignment.id}
            className="px-4 py-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors duration-150"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900 truncate">
                    {assignment.name}
                  </h3>
                  <span className="text-xs font-medium text-gray-500 ml-2">
                    {assignment.jobNumber}
                  </span>
                </div>
                
                <div className="text-xs text-gray-600 mb-3">
                  <div>{assignment.address}</div>
                  <div>{assignment.city}</div>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-3 rounded transition-colors duration-150">
              Assign
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}