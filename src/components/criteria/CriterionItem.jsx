import React from 'react';
import { Badge, PriorityIndicator } from '../shared';

/**
 * Single criterion item with 3 visual variants based on source
 * source: 'template' | 'ai-added' | 'suggested-remove'
 */
const CriterionItem = ({
    criterion,
    source,
    onEdit,
    onKeep,
    onRemove,
    readonly = false,
    showBadges = true
}) => {
    // Variant styles based on source
    const getVariantStyles = () => {
        switch (source) {
            case 'ai-added':
                return {
                    container: 'bg-blue-50 border-blue-200 hover:border-blue-300',
                    title: 'text-gray-900',
                    badge: 'ai-added',
                    badgeText: 'Added by AI'
                };
            case 'suggested-remove':
                return {
                    container: 'bg-orange-50/50 border-2 border-dashed border-orange-300 opacity-60 hover:opacity-100',
                    title: 'text-gray-700 line-through decoration-orange-400',
                    badge: 'suggested-remove',
                    badgeText: 'Suggested to remove'
                };
            case 'template':
            default:
                return {
                    container: 'bg-gray-50 border-transparent hover:border-gray-200',
                    title: 'text-gray-900',
                    badge: 'from-template',
                    badgeText: 'From template'
                };
        }
    };

    const styles = getVariantStyles();

    return (
        <div className={`flex items-start gap-3 p-3 rounded-lg border transition-all group ${styles.container}`}>
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <h4 className={`font-medium text-sm ${styles.title}`}>
                        {criterion.name}
                    </h4>
                    {showBadges && (
                        <Badge variant={styles.badge}>
                            {styles.badgeText}
                        </Badge>
                    )}
                </div>
                <p className="text-xs text-gray-500">{criterion.description}</p>
            </div>

            <div className="flex items-center gap-3">
                {/* Special actions for suggested removal */}
                {!readonly && source === 'suggested-remove' && (
                    <div className="flex items-center gap-2 mr-2">
                        <button
                            onClick={() => onKeep?.(criterion)}
                            className="px-2 py-1 text-xs font-medium text-gray-600 bg-white border border-gray-200 hover:text-gray-900 hover:bg-gray-50 rounded transition-all"
                        >
                            Keep
                        </button>
                        <button
                            onClick={() => onRemove?.(criterion)}
                            className="p-1 text-orange-400 hover:text-orange-600 hover:bg-orange-50 rounded transition-all"
                            title="Remove completely"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Priority indicator */}
                <PriorityIndicator priority={criterion.priority} />

                {/* Edit Action */}
                {!readonly && (
                    <button
                        onClick={() => onEdit?.(criterion)}
                        className={`p-1.5 rounded transition-all ${source === 'ai-added'
                            ? 'text-blue-600 hover:bg-blue-100'
                            : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
                            }`}
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
};

export default CriterionItem;
