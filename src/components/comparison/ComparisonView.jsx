import React from 'react';
import ProjectHeader from '../criteria/ProjectHeader';
import ComparisonTable from './ComparisonTable';

const ComparisonView = ({ vendors = [], onBack }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <ProjectHeader />

            <div className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
                {/* Navigation and Header */}
                <div className="mb-8">
                    {onBack && (
                        <button
                            onClick={onBack}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Back to Vendor Selection
                        </button>
                    )}

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Detailed Comparison</h1>
                            <p className="text-gray-500 mt-1">Comparing {vendors.length} selected vendors against your requirements</p>
                        </div>
                        <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Export Analysis
                        </button>
                    </div>
                </div>

                {/* Main Content: Comparison Table */}
                {vendors.length > 0 ? (
                    <ComparisonTable vendors={vendors} />
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed">
                        <p className="text-gray-500">No vendors selected for comparison.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ComparisonView;
