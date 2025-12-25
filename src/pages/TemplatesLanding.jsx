import React, { useState, useRef } from 'react';
import { templates } from '../data/templates';
import { TemplateCarousel, CategoryFilter } from '../components/templates';

/**
 * Templates Landing Page (Step 1)
 * Only shows hero + templates carousel
 * Navigation happens via onExplore callback
 */
const TemplatesLanding = ({ onExplore, appliedTemplateId: externalAppliedId }) => {
    // Input states
    const [companyContext, setCompanyContext] = useState('');
    const [solutionNeed, setSolutionNeed] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Animation states
    const [activeTemplateId, setActiveTemplateId] = useState(null);
    const [appliedTemplateId, setAppliedTemplateId] = useState(externalAppliedId || null);
    const [glowColor, setGlowColor] = useState(null);
    const [inputsGlowing, setInputsGlowing] = useState(false);
    const [textVisible, setTextVisible] = useState(false);

    // Refs
    const heroRef = useRef(null);
    const companyInputRef = useRef(null);

    // Handle template selection - autofills inputs but doesn't navigate
    const handleSelectTemplate = (template) => {
        // Reset previous applied state
        setAppliedTemplateId(null);

        // 1. Activate card with glow
        setActiveTemplateId(template.id);
        setGlowColor(template.glowColor);

        // 2. Scroll to Hero after brief delay
        setTimeout(() => {
            heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);

        // 3. Activate inputs glow (synced with card)
        setTimeout(() => {
            setInputsGlowing(true);
        }, 400);

        // 4. Fade in text
        setTimeout(() => {
            setCompanyContext(template.inputCompany);
            setSolutionNeed(template.inputNeed);
            setTextVisible(true);
        }, 600);

        // 5. Remove glow, show applied state
        setTimeout(() => {
            setActiveTemplateId(null);
            setInputsGlowing(false);
            setAppliedTemplateId(template.id);
            setGlowColor(null);
        }, 1200);

        // 6. Reset text visible for next animation
        setTimeout(() => {
            setTextVisible(false);
            companyInputRef.current?.focus();
        }, 1400);
    };

    // Handle explore button click
    const handleExplore = () => {
        if (onExplore && appliedTemplateId) {
            onExplore(appliedTemplateId, {
                company: companyContext,
                need: solutionNeed
            });
        }
    };

    // Filter templates by category
    const filteredTemplates = selectedCategory === 'all'
        ? templates
        : templates.filter(t => t.category === selectedCategory);

    // Dynamic glow style for inputs
    const inputGlowStyle = inputsGlowing && glowColor ? {
        boxShadow: `0 0 0 2px ${glowColor}, 0 0 20px ${glowColor}40`,
        borderColor: 'transparent'
    } : {};

    const canExplore = companyContext || solutionNeed || appliedTemplateId;

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero - Clarioo style */}
            <section ref={heroRef} className="bg-gradient-to-b from-blue-50/50 to-white border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-6 py-12 text-center">
                    {/* Logo */}
                    <div className="inline-block px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl mb-8">
                        <span className="text-white font-bold text-xl">Clarioo</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                        Software Discovery &<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                            Selection Co-pilot
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-gray-500 text-lg mb-10 max-w-2xl mx-auto">
                        Streamline "Needs-to-Decision" buying journey with expert AI and automate 90% of manual work
                    </p>

                    {/* Input Section */}
                    <div
                        className="gap-4 mb-6 text-left"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                        }}
                    >
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Tell me more about you and your company
                            </label>
                            <textarea
                                ref={companyInputRef}
                                value={companyContext}
                                onChange={(e) => setCompanyContext(e.target.value)}
                                placeholder="e.g., We are a digital marketing agency with 45 employees based in Europe..."
                                className={`
                  w-full h-28 p-4 text-sm bg-white border border-gray-200 rounded-xl resize-none 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  placeholder:text-gray-400 transition-all duration-300 shadow-sm
                  ${textVisible ? 'animate-fadeIn' : ''}
                `}
                                style={inputGlowStyle}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Feel free to give examples or specify your need
                            </label>
                            <textarea
                                value={solutionNeed}
                                onChange={(e) => setSolutionNeed(e.target.value)}
                                placeholder="e.g., We use Trello and Google Sheets but it's chaos. We need resource planning..."
                                className={`
                  w-full h-28 p-4 text-sm bg-white border border-gray-200 rounded-xl resize-none 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                  placeholder:text-gray-400 transition-all duration-300 shadow-sm
                  ${textVisible ? 'animate-fadeIn' : ''}
                `}
                                style={inputGlowStyle}
                            />
                        </div>
                    </div>

                    {/* CTA Button - Gradient style */}
                    <button
                        onClick={handleExplore}
                        className={`
              inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg
              ${canExplore
                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:-translate-y-0.5'
                                : 'bg-gray-300 cursor-not-allowed'
                            }
            `}
                        disabled={!canExplore}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        Explore with Clarioo
                    </button>
                </div>
            </section>

            {/* Templates Section - Carousel */}
            <section className="max-w-7xl mx-auto px-6 py-8">
                {/* Section Header */}
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                        Or explore real-world examples
                    </h2>
                    <p className="text-sm text-gray-500">
                        Expert-validated cases from companies like yours
                    </p>
                </div>

                {/* Category Filter - Scrollable pills */}
                <CategoryFilter
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    availableCategories={[...new Set(templates.map(t => t.category))]}
                />

                {/* Template Carousel */}
                <TemplateCarousel
                    templates={filteredTemplates}
                    onSelectTemplate={handleSelectTemplate}
                    activeTemplateId={activeTemplateId}
                    appliedTemplateId={appliedTemplateId}
                />

                {/* Footer hint */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-400">
                        Templates are starting points — customize them to match your situation
                    </p>
                </div>
            </section>

            {/* Global styles */}
            <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0.3;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
        </div>
    );
};

export default TemplatesLanding;
