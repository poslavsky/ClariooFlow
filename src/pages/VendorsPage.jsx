import React, { useState } from 'react';
import { useFlow } from '../context';
import VendorsView from './VendorsView';
import { AdaptCriteriaModal } from '../components/criteria';
import { templates } from '../data/templates';

/**
 * VendorsPage wrapper that connects VendorsView to FlowContext
 * and handles the Adaptation Modal similar to CriteriaPage
 */
const VendorsPage = () => {
    const { flow, startProject } = useFlow();
    const [showModal, setShowModal] = useState(false);

    // Find current template details
    const template = templates.find(t => t.id === flow.templateId) || {};

    const handleAdapt = async (company, need) => {
        // Start project with updated context
        // This transitions flow mode to 'project'
        // Note: In real app we might want to stay on vendors step but reload data?
        // FlowContext startProject resets step to criteria by default in my implementation?
        // Let's check FlowContext. startProject sets step to 'criteria'.
        // If we want to stay on vendors, we might need a flag or manual setFlow.
        // But functionally, if we adapt, maybe we SHOULD go back to criteria to review changes?
        // Let's assume for now we go back to criteria project mode (default behavior), 
        // user can click "View Vendors" to come back.
        await startProject(flow.templateId, { company, need });
        setShowModal(false);
    };

    return (
        <>
            <VendorsView
                onUseTemplate={() => setShowModal(true)}
                onContinue={(ids) => goToComparison(ids)}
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

export default VendorsPage;
