import React, { createContext, useContext, useState } from 'react';

/**
 * Flow context for step-based navigation
 * Steps: templates → criteria → vendors
 * Modes: explore (read-only) | project (editable)
 */
const FlowContext = createContext();

// Generate simple unique ID
const generateId = () => `project-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export function FlowProvider({ children }) {
    const [flow, setFlow] = useState({
        step: 'templates',      // templates | criteria | vendors
        mode: 'explore',        // explore | project
        templateId: null,
        projectId: null,
        comparisonVendorIds: [], // IDs of vendors selected for comparison
        contextData: {          // User context inputs
            company: '',
            need: ''
        }
    });

    // Start exploring a template (read-only criteria view)
    const startExplore = (templateId, contextData = {}) => {
        setFlow(prev => ({
            ...prev,
            step: 'criteria',
            mode: 'explore',
            templateId,
            projectId: null,
            comparisonVendorIds: [],
            contextData: { ...prev.contextData, ...contextData }
        }));
    };

    // Start a project from template (editable criteria view)
    const startProject = (templateId, contextData = {}) => {
        const projectId = generateId();
        setFlow(prev => ({
            ...prev,
            step: 'criteria',
            mode: 'project',
            templateId,
            projectId,
            comparisonVendorIds: [],
            contextData: { ...prev.contextData, ...contextData }
        }));
    };

    // Navigate to vendors step
    const goToVendors = () => {
        setFlow(f => ({ ...f, step: 'vendors' }));
    };

    // Navigate to comparison step
    const goToComparison = (vendorIds) => {
        setFlow(f => ({
            ...f,
            step: 'comparison',
            comparisonVendorIds: vendorIds || []
        }));
    };

    // Navigate back
    const goBack = () => {
        if (flow.step === 'comparison') {
            setFlow(f => ({ ...f, step: 'vendors' }));
        } else if (flow.step === 'vendors') {
            setFlow(f => ({ ...f, step: 'criteria' }));
        } else if (flow.step === 'criteria') {
            setFlow(f => ({
                ...f,
                step: 'templates',
                templateId: null,
                projectId: null,
                mode: 'explore',
                // We keep contextData intentionally so user doesn't lose inputs if they go back
            }));
        }
    };

    // Reset to initial state
    const reset = () => {
        setFlow({
            step: 'templates',
            mode: 'explore',
            templateId: null,
            projectId: null,
            contextData: { company: '', need: '' }
        });
    };

    return (
        <FlowContext.Provider value={{
            flow,
            startExplore,
            startProject,
            goToVendors,
            goToComparison,
            goBack,
            reset
        }}>
            {children}
        </FlowContext.Provider>
    );
}

export function useFlow() {
    const context = useContext(FlowContext);
    if (!context) {
        throw new Error('useFlow must be used within a FlowProvider');
    }
    return context;
}

export default FlowContext;
