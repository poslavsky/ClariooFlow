import React, { useState } from 'react';
import { useFlow } from '../context';
import { CriteriaView, AdaptCriteriaModal } from '../components/criteria';
import { mockCriteria, getAdaptationStats } from '../data/mockCriteria';
import { templates } from '../data/templates';

/**
 * CriteriaPage wrapper that connects CriteriaView to FlowContext
 */
const CriteriaPage = () => {
    const { flow, startProject, goToVendors, goBack } = useFlow();
    const [showModal, setShowModal] = useState(false);

    const isReadonly = flow.mode === 'explore';
    const adaptationStats = getAdaptationStats(mockCriteria);

    // Find current template details
    const template = templates.find(t => t.id === flow.templateId) || {};

    const handleAdapt = async (company, need) => {
        // Start project with updated context
        // This transitions to 'project' mode (editable)
        await startProject(flow.templateId, { company, need });
        setShowModal(false);
    };

    return (
        <>
            <CriteriaView
                criteria={mockCriteria}
                mode={isReadonly ? 'readonly' : 'editable'}
                adaptationStats={adaptationStats}
                onBack={goBack}
                onViewVendors={goToVendors}
                onUseTemplate={() => setShowModal(true)}
                onEdit={(criterion) => console.log('Edit criterion:', criterion)}
                onKeep={(criterion) => console.log('Keep criterion:', criterion)}
                onRemove={(criterion) => console.log('Remove criterion:', criterion)}
            />

            <AdaptCriteriaModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                template={template}
                initialCompany={flow.contextData?.company || template.inputCompany}
                initialNeed={flow.contextData?.need || template.inputNeed}
                onAdapt={handleAdapt}
            />
        </>
    );
};

export default CriteriaPage;
