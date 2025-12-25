import React from 'react';

/**
 * Priority indicator with 3 vertical bars
 * high: 3 red bars
 * medium: 2 amber bars + 1 gray
 * low: 1 gray bar + 2 gray (lighter)
 */
const PriorityIndicator = ({ priority }) => {
    const getBarColors = () => {
        switch (priority) {
            case 'high':
                return ['bg-red-400', 'bg-red-400', 'bg-red-400'];
            case 'medium':
                return ['bg-amber-400', 'bg-amber-400', 'bg-gray-300'];
            case 'low':
                return ['bg-gray-400', 'bg-gray-300', 'bg-gray-300'];
            default:
                return ['bg-gray-300', 'bg-gray-300', 'bg-gray-300'];
        }
    };

    const colors = getBarColors();

    return (
        <div className="flex gap-0.5" title={`${priority} priority`}>
            {colors.map((color, index) => (
                <div
                    key={index}
                    className={`w-1 h-3 ${color} rounded-full`}
                />
            ))}
        </div>
    );
};

export default PriorityIndicator;
