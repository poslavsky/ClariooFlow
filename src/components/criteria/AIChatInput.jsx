import React from 'react';

const AIChatInput = ({ onSend }) => {
    return (
        <div className="bg-blue-50/50 rounded-xl border border-blue-100 p-6 mb-8">
            <div className="flex gap-4">
                {/* AI Icon */}
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>

                <div className="flex-1">
                    <div className="bg-white border border-blue-100 rounded-lg rounded-tl-none p-3 shadow-sm inline-block mb-4 text-sm text-gray-700">
                        Hello! I have generated a few key criteria for your search. You can modify them, delete or ask for more just by telling me! I can also explain things.
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Would you like to add anything?
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Any additional context, requirements, or specific challenges..."
                                className="w-full border-gray-200 rounded-lg pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all font-light"
                            />
                            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIChatInput;
