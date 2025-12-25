import React, { useMemo } from 'react';
import ComparisonView from '../components/comparison/ComparisonView';
import { useFlow } from '../context/FlowContext';
import { mockVendors } from '../data/mockVendors';

const ComparisonPage = () => {
    const { flow, goBack } = useFlow();

    // Get actual vendor objects that match selected IDs
    const selectedVendors = useMemo(() => {
        const selectedIds = new Set(flow.comparisonVendorIds || []);
        // In case IDs are empty or we want to show all for demo if nothing selected (fallback)
        // But logic says flow.comparisonVendorIds should be populated by VendorsView.
        if (selectedIds.size === 0) return [];

        return mockVendors.filter(v => selectedIds.has(v.id));
    }, [flow.comparisonVendorIds]);

    return (
        <ComparisonView
            vendors={selectedVendors}
            onBack={goBack}
        />
    );
};

export default ComparisonPage;
