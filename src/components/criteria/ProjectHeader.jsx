import React from 'react';

const ProjectHeader = ({ projectName = "Recruitment Automation and Candidate Tracking System" }) => {
    return (
        <div className="bg-white border-b border-gray-100 py-3">
            <div className="max-w-4xl mx-auto px-6 flex items-center gap-2 text-lg">
                <span className="font-bold text-gray-900">My Projects:</span>
                <span className="font-semibold text-blue-600 truncate max-w-xl" title={projectName}>
                    {projectName}
                </span>
                <button className="p-1 rounded-full hover:bg-gray-100 text-gray-400">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default ProjectHeader;
