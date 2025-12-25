import React, { useState, useMemo } from 'react';
import { useFlow } from '../context';
import { Badge } from '../components/shared';
import { VendorCard } from '../components/vendors';
import { AdaptationSummary } from '../components/criteria'; // Reuse the summary component
import { mockVendors, getVendorStats } from '../data/mockVendors';

/**
 * Vendors View Step
 * Modes: Explore (Read-only) vs Project (Selectable)
 */
const VendorsView = ({ onUseTemplate, onContinue }) => {
    const { flow, goBack } = useFlow();
    const isReadOnly = flow.mode === 'explore';

    // Filter vendors based on mode
    const displayedVendors = useMemo(() => {
        if (isReadOnly) {
            return mockVendors.filter(v => v.source === 'template' || !v.source);
        }
        return mockVendors;
    }, [isReadOnly]);

    // Initial selection
    const [selectedIds, setSelectedIds] = useState(() => {
        const initial = new Set();
        mockVendors.forEach(v => {
            if (v.source !== 'suggested-remove') initial.add(v.id);
        });
        return initial;
    });

    const toggleSelection = (id) => {
        const newSelected = new Set(selectedIds);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedIds(newSelected);
    };

    const stats = getVendorStats(mockVendors);

    return (
        <div className="min-h-screen bg-gray-50 pb-24">

            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <button
                        onClick={goBack}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to criteria
                    </button>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${isReadOnly ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'
                                }`}>
                                <span className={`w-5 h-5 text-white rounded-full flex items-center justify-center text-xs font-bold ${isReadOnly ? 'bg-blue-600' : 'bg-green-600'
                                    }`}>3</span>
                                Vendor Discovery
                            </div>
                            <span className="text-gray-400">•</span>
                            {isReadOnly ? (
                                <Badge variant="readonly">Read-only preview</Badge>
                            ) : (
                                <Badge variant="editable">Your project</Badge>
                            )}
                        </div>

                        {/* Top Right Actions */}

                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-6xl mx-auto px-6 py-8">

                {/* Adaptation Summary (Project Mode) */}
                {!isReadOnly && (
                    <div className="mb-8">
                        <AdaptationSummary
                            kept={stats.kept}
                            added={stats.added}
                            toRemove={stats.toRemove}
                        />
                    </div>
                )}

                <div className="flex items-end justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {isReadOnly ? 'Matching Vendors' : 'Select Your Vendors'}
                        </h2>
                        <p className="text-gray-500 mt-1">
                            Found {displayedVendors.length} vendors. {isReadOnly
                                ? 'These vendors match the template criteria.'
                                : 'Review AI suggestions and select vendors for comparison.'}
                        </p>
                    </div>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {displayedVendors.map((vendor) => (
                        <VendorCard
                            key={vendor.id}
                            vendor={vendor}
                            selectable={!isReadOnly}
                            isSelected={selectedIds.has(vendor.id)}
                            onToggle={toggleSelection}
                            showBadges={!isReadOnly} // Only show badges in project mode
                        />
                    ))}

                    {/* Add Vendor Card */}
                    {!isReadOnly && (
                        <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center min-h-[180px] cursor-pointer hover:border-gray-300 hover:shadow-sm transition-all text-gray-500 hover:text-gray-700">
                            <div className="w-10 h-10 flex items-center justify-center mb-2 text-gray-400">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <span className="font-medium text-sm">Add Vendor</span>
                        </div>
                    )}
                </div>

                {/* Static Footer Section (Both Modes) */}
                <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between shadow-sm">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            {isReadOnly
                                ? `${displayedVendors.length} matching vendors from template`
                                : `${selectedIds.size} of ${displayedVendors.length} vendors selected`
                            }
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            Ready to proceed with detailed comparison analysis
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        {isReadOnly && (
                            <button
                                onClick={onUseTemplate}
                                className="px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm"
                            >
                                Use This Template
                            </button>
                        )}

                        <button
                            onClick={() => onContinue(Array.from(selectedIds))}
                            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
                        >
                            Continue to Comparison
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default VendorsView;
