import React from 'react';

/**
 * Adaptation summary banner showing kept/added/removed stats
 */
const AdaptationSummary = ({ kept, added, toRemove }) => {
    return (
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 via-white to-green-50 rounded-xl border border-gray-200">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">Criteria adapted to your request</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                        <span className="text-gray-600">{kept} kept</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span className="text-gray-600">{added} added</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                        <span className="text-gray-600">{toRemove} to remove</span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AdaptationSummary;
