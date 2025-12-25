/**
 * Mock data for detailed vendor comparison
 */

export const comparisonCriteria = [
    { id: 'c1', name: 'High-Volume Candidate Tracking', category: 'feature' },
    { id: 'c2', name: 'CV Parsing Automation', category: 'feature' },
    { id: 'c3', name: 'Client Relationship Management', category: 'feature' },
    { id: 't1', name: 'API Availability', category: 'technical' },
    { id: 't2', name: 'GDPR Compliance', category: 'compliance' },
    { id: 'b1', name: 'Pricing Transparency', category: 'business' },
];

export const vendorComparisonData = {
    'v1': {
        scores: { 'c1': 9, 'c2': 8, 'c3': 9, 't1': 10, 't2': 10, 'b1': 7 },
        comments: {
            'c1': 'Excellent handling of large databases.',
            't1': 'Robust REST & GraphQL APIs.'
        }
    },
    'v2': {
        scores: { 'c1': 7, 'c2': 9, 'c3': 8, 't1': 8, 't2': 10, 'b1': 8 },
        comments: {
            'c2': 'Best-in-class parsing engine.',
        }
    },
    'v3': {
        scores: { 'c1': 8, 'c2': 7, 'c3': 9, 't1': 6, 't2': 9, 'b1': 9 },
        comments: {
            'b1': 'Clear pricing tiers published.'
        }
    }
    // ... add more if needed
};

export const getVendorScore = (vendorId, criterionId) => {
    return vendorComparisonData[vendorId]?.scores?.[criterionId] || 0;
};
