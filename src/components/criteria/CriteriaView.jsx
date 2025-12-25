import React, { useState, useMemo } from 'react';
import CategorySection from './CategorySection';
import AdaptationSummary from './AdaptationSummary';
import ProjectHeader from './ProjectHeader';
import AIChatInput from './AIChatInput';
import { Badge } from '../shared';
import { criteriaCategories, getAdaptationStats } from '../../data/mockCriteria';

/**
 * Main criteria view container
 * Now accepts mode from props (controlled by FlowContext in parent)
 */
const CriteriaView = ({
    criteria,
    mode = 'readonly',
    adaptationStats,
    onViewVendors,
    onUseTemplate,
    onBack,
    onEdit,
    onKeep,
    onRemove
}) => {
    const [expandedCategory, setExpandedCategory] = useState('feature');
    const [showHighPriorityOnly, setShowHighPriorityOnly] = useState(false);

    const isReadonly = mode === 'readonly';
    const stats = adaptationStats || getAdaptationStats(criteria);

    // Filter criteria logic
    const visibleCriteria = useMemo(() => {
        const filtered = {};

        // Base keys
        const keys = Object.keys(criteria);

        keys.forEach(key => {
            let catCriteria = criteria[key];

            // 1. Filter by mode
            if (isReadonly) {
                // Explore mode: only template items
                catCriteria = catCriteria.filter(c => !c.source || c.source === 'template');
            }

            // 2. Filter by priority toggle (Project Mode only feature usually, but logic is generic)
            if (!isReadonly && showHighPriorityOnly) {
                catCriteria = catCriteria.filter(c => c.priority === 'high');
            }

            filtered[key] = catCriteria;
        });

        return filtered;
    }, [criteria, isReadonly, showHighPriorityOnly]);

    // Calculate totals
    const allVisibleCriteria = Object.values(visibleCriteria).flat();
    const totalCriteria = allVisibleCriteria.length;
    const highPriorityCount = allVisibleCriteria.filter(c => c.priority === 'high').length;

    // Toggle handler
    const handleTogglePriority = () => {
        setShowHighPriorityOnly(!showHighPriorityOnly);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Area */}
            {isReadonly ? (
                // Explore Mode Header
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-4xl mx-auto px-6 py-4">
                        {onBack && (
                            <button
                                onClick={onBack}
                                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back to templates
                            </button>
                        )}

                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                                <span className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                                Criteria Building
                            </div>
                            <span className="text-gray-400">•</span>
                            <Badge variant="expert-validated">Expert Validated</Badge>
                            <div className="ml-auto">
                                <Badge variant="readonly">Read-only preview</Badge>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                // Project Mode Header
                <ProjectHeader />
            )}

            {/* Main Content */}
            <div className={`max-w-4xl mx-auto px-6 py-8 ${!isReadonly ? 'pt-6' : ''}`}>

                {/* AI Interaction Block (Project Mode) */}
                {!isReadonly && <AIChatInput />}

                {/* Criteria Card Container */}
                <div className={`bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden ${!isReadonly ? 'ring-1 ring-gray-100' : ''}`}>

                    {/* List Header */}
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-gray-900">
                                Evaluation Criteria <span className="text-gray-400 font-medium">({totalCriteria})</span>
                            </h3>
                        </div>

                        {/* High Priority Toggle (Project Mode) */}
                        {!isReadonly && (
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-medium text-gray-700">High Priority</span>
                                <button
                                    onClick={handleTogglePriority}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${showHighPriorityOnly ? 'bg-blue-600' : 'bg-gray-200'}`}
                                >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showHighPriorityOnly ? 'translate-x-6' : 'translate-x-1'}`} />
                                </button>
                            </div>
                        )}

                        {/* Explore Mode Stats */}
                        {isReadonly && (
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <span>{highPriorityCount} High Priority</span>
                            </div>
                        )}
                    </div>

                    {/* Criteria List */}
                    <div className="divide-y divide-gray-100">
                        {criteriaCategories.map((cat) => (
                            <CategorySection
                                key={cat.id}
                                category={cat}
                                criteria={visibleCriteria[cat.id] || []}
                                isExpanded={expandedCategory === cat.id}
                                onToggle={() => setExpandedCategory(
                                    expandedCategory === cat.id ? null : cat.id
                                )}
                                readonly={isReadonly}
                                showBadges={!isReadonly}
                                onEdit={onEdit}
                                onKeep={onKeep}
                                onRemove={onRemove}
                            />
                        ))}
                    </div>

                    {/* Add Category Button (Project Mode) */}
                    {!isReadonly && (
                        <div className="p-4 bg-gray-50/50 border-t border-gray-100">
                            <button className="w-full py-3 border border-dashed border-gray-300 rounded-xl text-gray-500 font-medium hover:bg-white hover:border-gray-400 hover:text-gray-700 transition-all flex items-center justify-center gap-2 text-sm">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                Add New Category
                            </button>
                        </div>
                    )}

                    {/* Footer (Explore Mode only - Project Mode has separate footer outside card) */}
                    {isReadonly && (
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                            <div className="text-sm text-gray-500">
                                <span className="font-medium text-gray-700">Summary:</span>
                                <span className="ml-2">{totalCriteria} criteria • 0 vendors selected</span>
                            </div>
                            <div className="flex items-center gap-3">
                                {onUseTemplate && (
                                    <button
                                        onClick={onUseTemplate}
                                        className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-all"
                                    >
                                        Use This Template
                                    </button>
                                )}
                                <button
                                    onClick={onViewVendors}
                                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium text-sm hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center gap-2"
                                >
                                    View Vendors
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Project Mode Footer Actions */}
                {!isReadonly && (
                    <div className="mt-8">
                        <div className="flex items-center justify-center mb-12">
                            <div className="flex gap-4">
                                <button className="px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 shadow-sm flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                    Download or Share
                                </button>
                                <button className="px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 shadow-sm flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                    </svg>
                                    Upload Criteria
                                </button>
                            </div>

                            <div className="flex-1 text-center">
                                {/* Spacer to center buttons if needed, or justify-between */}
                            </div>

                            <button
                                onClick={onViewVendors}
                                className="px-8 py-2.5 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 shadow-sm flex items-center gap-2 ml-auto"
                            >
                                Find Vendors
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                        </div>

                        {/* Request Summary Block */}
                        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
                            <h3 className="text-base font-bold text-gray-900 mb-6">Request Summary</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Category</div>
                                    <div className="font-bold text-gray-900 mt-2 text-lg">Software</div>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Criteria</div>
                                    <div className="font-bold text-gray-900 mt-2 text-lg">{totalCriteria} defined</div>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Vendors</div>
                                    <div className="font-bold text-gray-900 mt-2 text-lg">0 selected</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CriteriaView;
