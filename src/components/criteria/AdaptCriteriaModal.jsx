import React, { useState } from 'react';

/**
 * Modal to customize company and needs before adapting criteria
 */
const AdaptCriteriaModal = ({
    isOpen,
    onClose,
    template,
    initialCompany = '',
    initialNeed = '',
    onAdapt
}) => {
    const [company, setCompany] = useState(initialCompany);
    const [need, setNeed] = useState(initialNeed);
    const [isAdapting, setIsAdapting] = useState(false);

    // Reset state when opening (optional, could be done via useEffect)
    // for now relying on props being fresh

    const handleAdapt = async () => {
        setIsAdapting(true);
        // Simulate slight delay for "AI thinking" effect if not provided by parent
        await new Promise(resolve => setTimeout(resolve, 800));
        await onAdapt(company, need);
        setIsAdapting(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl p-6 max-w-lg w-full mx-4 shadow-xl transform transition-all scale-100">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-1">
                            Customize for your situation
                        </h2>
                        <p className="text-sm text-gray-500">
                            Based on: <span className="font-medium text-gray-700">{template?.companyType || 'Template'}</span>
                        </p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Form */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Your company
                        </label>
                        <textarea
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="w-full h-24 p-3 text-sm border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="Describe your company, size, industry..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Your specific needs
                        </label>
                        <textarea
                            value={need}
                            onChange={(e) => setNeed(e.target.value)}
                            className="w-full h-24 p-3 text-sm border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="What problems are you trying to solve? Any must-have features?"
                        />
                    </div>
                </div>

                {/* Hint */}
                <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-blue-700">
                        AI will adapt the template criteria to match your specific needs — adding relevant ones and suggesting removals.
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-6 flex gap-3 justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleAdapt}
                        disabled={isAdapting || (!company && !need)}
                        className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm"
                    >
                        {isAdapting ? (
                            <>
                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Adapting...
                            </>
                        ) : (
                            <>
                                Adapt Criteria
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdaptCriteriaModal;
