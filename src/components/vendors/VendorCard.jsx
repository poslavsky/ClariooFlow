import React from 'react';
import { Badge } from '../shared';

/**
 * Individual Vendor Card
 * Supports selection mode and visual variants based on source
 */
const VendorCard = ({
    vendor,
    isSelected,
    onToggle,
    selectable = false,
    showBadges = false
}) => {
    const { source, reason } = vendor;

    // Determine styles based on source
    const getStyles = () => {
        if (!showBadges) {
            return {
                container: 'border-gray-200 bg-white',
                badge: null
            };
        }

        switch (source) {
            case 'ai-added':
                return {
                    container: 'border-blue-200 bg-blue-50/30',
                    badge: <Badge variant="ai-added">Added by AI</Badge>
                };
            case 'suggested-remove':
                return {
                    container: 'border-orange-200 bg-orange-50/20 opacity-80 border-dashed',
                    badge: <Badge variant="suggested-remove">Suggested remove</Badge>
                };
            case 'template':
            default:
                // Only show "From template" if we are in a context where we want to distinguish inputs
                return {
                    container: 'border-gray-200 bg-white',
                    badge: <Badge variant="from-template">From template</Badge>
                };
        }
    };

    const styles = getStyles();

    // Override border if selected (priority)
    const borderClass = isSelected
        ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50/10'
        : styles.container;

    return (
        <div
            onClick={() => selectable && onToggle(vendor.id)}
            className={`
        relative p-5 rounded-xl border transition-all duration-200 flex flex-col h-full
        ${selectable ? 'cursor-pointer hover:shadow-md' : ''}
        ${borderClass}
        ${selectable && !isSelected && source !== 'suggested-remove' ? 'hover:border-blue-300' : ''}
      `}
        >
            {/* Header Badges */}
            {showBadges && styles.badge && (
                <div className="absolute -top-3 left-4 z-10">
                    {styles.badge}
                </div>
            )}

            {/* Checkbox (only if selectable) */}
            {selectable && (
                <div className="absolute top-4 right-4">
                    <div className={`
            w-5 h-5 rounded border flex items-center justify-center transition-colors
            ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'}
          `}>
                        {isSelected && (
                            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="flex items-start gap-4 mb-3 pt-2">
                {/* Logo placeholder */}
                <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center text-2xl border border-gray-100 flex-shrink-0">
                    {vendor.logo}
                </div>

                <div className="flex-1 min-w-0 pt-0.5">
                    <h3 className="font-semibold text-gray-900 truncate">{vendor.name}</h3>
                </div>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4 flex-grow">
                {vendor.description}
            </p>

            {/* Footer Link */}
            <div className="flex justify-end mt-auto pt-2 border-t border-gray-100/50">
                <span
                    onClick={(e) => {
                        e.stopPropagation();
                    }}
                    className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer transition-colors"
                >
                    View Details
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </span>
            </div>
        </div>
    );
};

export default VendorCard;
