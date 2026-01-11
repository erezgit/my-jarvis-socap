import React from 'react';

export interface Milestone {
  id: string;
  title: string;
  description: string;
  date: string;
  quarter: string;
  status: 'completed' | 'in-progress' | 'planned';
  features: string[];
}

interface RoadmapTimelineProps {
  milestones: Milestone[];
}

const statusColors = {
  'completed': 'bg-green-500',
  'in-progress': 'bg-blue-500',
  'planned': 'bg-gray-400'
};

const statusIcons = {
  'completed': '✅',
  'in-progress': '🚧',
  'planned': '📋'
};

export function RoadmapTimeline({ milestones }: RoadmapTimelineProps) {
  // Group milestones by quarter
  const quarters = Array.from(new Set(milestones.map(m => m.quarter)));
  
  return (
    <div className="overflow-x-auto pb-4">
      <div className="min-w-[800px]">
        {/* Quarter Headers */}
        <div className="flex mb-8">
          {quarters.map(quarter => (
            <div key={quarter} className="flex-1 text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {quarter}
              </h3>
            </div>
          ))}
        </div>

        {/* Timeline Line */}
        <div className="relative">
          <div className="absolute top-6 left-0 right-0 h-1 bg-gray-300 dark:bg-gray-600" />
          
          {/* Milestones */}
          <div className="relative flex">
            {milestones.map((milestone, index) => {
              const position = (index / (milestones.length - 1)) * 100;
              return (
                <div
                  key={milestone.id}
                  className="absolute transform -translate-x-1/2"
                  style={{ left: `${position}%` }}
                >
                  {/* Milestone Dot */}
                  <div className="relative">
                    <div className={`w-12 h-12 ${statusColors[milestone.status]} rounded-full flex items-center justify-center text-white font-bold shadow-lg`}>
                      <span className="text-lg">{statusIcons[milestone.status]}</span>
                    </div>
                    
                    {/* Milestone Card */}
                    <div className="absolute top-14 left-1/2 transform -translate-x-1/2 w-64">
                      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
                        <div className="mb-2">
                          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                            {milestone.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {milestone.date}
                          </p>
                        </div>
                        
                        <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
                          {milestone.description}
                        </p>
                        
                        {/* Features List */}
                        {milestone.features.length > 0 && (
                          <div className="border-t border-gray-200 dark:border-gray-700 pt-2">
                            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                              Key Features:
                            </p>
                            <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                              {milestone.features.slice(0, 3).map((feature, idx) => (
                                <li key={idx} className="flex items-start">
                                  <span className="mr-1">•</span>
                                  <span className="line-clamp-1">{feature}</span>
                                </li>
                              ))}
                              {milestone.features.length > 3 && (
                                <li className="text-gray-500 dark:text-gray-500 italic">
                                  +{milestone.features.length - 3} more...
                                </li>
                              )}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-48 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full" />
            <span className="text-sm text-gray-600 dark:text-gray-400">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-400 rounded-full" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Planned</span>
          </div>
        </div>
      </div>
    </div>
  );
}