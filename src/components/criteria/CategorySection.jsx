import React from 'react';
import CriterionItem from './CriterionItem';
import { getCategoryStats } from '../../data/mockCriteria';

/**
 * Expandable category section with criteria list
 */
const CategorySection = ({
    category,
    criteria,
    isExpanded,
    onToggle,
    readonly = false,
    showBadges = true,
    onEdit,
    onKeep,
    onRemove,
    maxPreviewItems = 5
}) => {
    const stats = getCategoryStats(criteria);

    return (
        <div className={isExpanded ? 'p-6' : ''}>
            {/* Category header */}
            <div
                onClick={onToggle}
                className={`flex items-center justify-between cursor-pointer ${isExpanded ? 'mb-4' : 'px-6 py-4 hover:bg-gray-50'
                    }`}
            >
                <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold ${category.color}`}>
                        {category.name}
                    </span>
                    <span className="text-xs text-gray-400">{stats}</span>
                </div>
                <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>

            {/* Criteria list - only shown when expanded */}
            {isExpanded && (
                <div className="space-y-3">
                    {criteria.slice(0, maxPreviewItems).map((criterion) => (
                        <CriterionItem
                            key={criterion.id}
                            criterion={criterion}
                            source={criterion.source}
                            readonly={readonly}
                            showBadges={showBadges}
                            onEdit={onEdit}
                            onKeep={onKeep}
                            onRemove={onRemove}
                        />
                    ))}

                    {/* Show more hint */}
                    {criteria.length > maxPreviewItems && (
                        <div className="text-center py-2">
                            <span className="text-sm text-gray-400">
                                + {criteria.length - maxPreviewItems} more criteria{readonly ? ' in this category' : ''}
                            </span>
                        </div>
                    )}

                    {!readonly && (
                        <button className="w-full py-2.5 mt-2 border border-dashed border-gray-200 text-gray-400 rounded-lg hover:border-gray-300 hover:text-gray-600 transition-colors text-sm flex items-center justify-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Add Feature Criterion
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default CategorySection;
