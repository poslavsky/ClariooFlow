import React from 'react';
import { Badge } from '../shared';

/**
 * Template card component displaying a single template
 */
const TemplateCard = ({ template, onClick, isActive, isApplied }) => {
    return (
        <div
            onClick={() => !isApplied && onClick(template)}
            className={`
        group relative bg-white rounded-xl overflow-hidden cursor-pointer 
        border shadow-sm transition-all duration-300 flex flex-col flex-shrink-0
        ${isActive
                    ? 'border-transparent scale-[1.02]'
                    : isApplied
                        ? 'border-gray-200 opacity-90'
                        : 'border-gray-200 hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5'
                }
      `}
            style={{
                width: '340px',
                minHeight: '380px',
                boxShadow: isActive
                    ? `0 0 0 2px ${template.glowColor}, 0 0 30px ${template.glowColor}40, 0 20px 40px -10px rgba(0,0,0,0.15)`
                    : undefined
            }}
        >
            {/* Color accent bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${template.categoryColor}`} />

            {/* Applied badge */}
            {isApplied && (
                <div className="absolute top-3 right-3 z-10">
                    <Badge variant="applied">Applied</Badge>
                </div>
            )}

            {/* Main content */}
            <div className="p-5 pl-6 flex-1 flex flex-col">
                {/* Top row: Category + Expert Validated badge */}
                <div className="flex items-center justify-between mb-3">
                    <div className={`text-xs font-semibold uppercase tracking-wide ${template.textColor}`}>
                        {template.category}
                    </div>
                    {/* Expert Validated Badge */}
                    {!isApplied && (
                        <Badge variant="expert-validated">
                            Expert Validated
                        </Badge>
                    )}
                </div>

                {/* Company Type - black */}
                <h3 className="font-semibold text-gray-900 text-lg mb-1">
                    {template.companyType}
                </h3>

                {/* Company Details */}
                <p className="text-sm text-gray-500 mb-4">
                    {template.companyDetails}
                </p>

                {/* Currently label + badge */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-medium text-gray-400 uppercase">Currently:</span>
                    <span className="px-2.5 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                        {template.currentTool}
                    </span>
                </div>

                {/* Pain Quote - short, with left border */}
                <div className="border-l-2 border-gray-200 pl-3 mb-4">
                    <p className="text-gray-600 text-sm italic">
                        "{template.painQuote}"
                    </p>
                </div>

                {/* Looking For - chips */}
                <div className="mt-auto">
                    <div className="text-xs font-medium text-gray-400 uppercase mb-2">Looking for:</div>
                    <div className="flex flex-wrap gap-1.5">
                        {template.lookingFor.map((item, index) => (
                            <span
                                key={index}
                                className="px-2.5 py-1 bg-gray-100 rounded-full text-xs text-gray-600"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer CTA - shows value */}
            <div className={`
        px-5 pl-6 py-3 border-t border-gray-100 flex items-center justify-between transition-colors
        ${isApplied ? 'bg-green-50' : 'bg-gray-50 group-hover:bg-blue-50'}
      `}>
                <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium transition-colors ${isApplied ? 'text-green-600' : 'text-gray-600 group-hover:text-blue-600'}`}>
                        {isApplied ? 'Template applied' : `Explore ${template.criteriaCount} criteria`}
                    </span>
                    {!isApplied && (
                        <span className="text-xs text-gray-400 group-hover:text-blue-400 transition-colors">
                            → Compare vendors
                        </span>
                    )}
                </div>
                {!isApplied && (
                    <svg
                        className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                )}
            </div>
        </div>
    );
};

export default TemplateCard;
