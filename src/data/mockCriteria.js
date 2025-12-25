/**
 * Mock criteria data for demonstration
 * Each criterion has: id, name, description, priority, source
 * source: 'template' | 'ai-added' | 'suggested-remove'
 */

export const mockCriteria = {
    feature: [
        {
            id: 'f1',
            name: 'High-Volume Candidate Tracking',
            description: 'The ATS should efficiently handle a high volume of candidates, managing over 3,000 applications per month.',
            priority: 'high',
            source: 'template'
        },
        {
            id: 'f2',
            name: 'CV Parsing Automation',
            description: 'The system must automatically parse CVs into structured data to streamline the candidate evaluation process.',
            priority: 'high',
            source: 'template'
        },
        {
            id: 'f3',
            name: 'Client Relationship Management',
            description: 'Tools for managing relationships with hiring companies, tracking communications and feedback.',
            priority: 'high',
            source: 'template'
        },
        {
            id: 'f4',
            name: 'After-hours Call Handling',
            description: 'Support for handling calls outside business hours, relevant for car dealership operations.',
            priority: 'medium',
            source: 'ai-added'
        },
        {
            id: 'f5',
            name: 'HIPAA Compliance',
            description: 'Healthcare data compliance requirements under US HIPAA regulations.',
            priority: 'high',
            source: 'suggested-remove'
        },
        {
            id: 'f6',
            name: 'LinkedIn Integration',
            description: 'Seamless integration with LinkedIn Recruiter for candidate sourcing and profile sync.',
            priority: 'high',
            source: 'template'
        },
        {
            id: 'f7',
            name: 'Client Portal Access',
            description: 'Dedicated portal for clients to view candidates, provide feedback, and track hiring progress.',
            priority: 'medium',
            source: 'template'
        },
        {
            id: 'f8',
            name: 'Duplicate Detection',
            description: 'Automatic detection and prevention of duplicate candidate submissions to clients.',
            priority: 'high',
            source: 'template'
        },
        {
            id: 'f9',
            name: 'Job Board Integration',
            description: 'Integration with major job boards for posting and candidate aggregation.',
            priority: 'low',
            source: 'template'
        },
        {
            id: 'f10',
            name: 'Interview Scheduling',
            description: 'Automated interview scheduling with calendar integration.',
            priority: 'low',
            source: 'ai-added'
        }
    ],
    technical: [
        {
            id: 't1',
            name: 'EU Data Residency',
            description: 'All data must be stored within EU data centers to comply with GDPR requirements.',
            priority: 'high',
            source: 'template'
        },
        {
            id: 't2',
            name: 'API Access',
            description: 'RESTful API for integration with existing systems and custom workflows.',
            priority: 'high',
            source: 'template'
        }
    ],
    business: [
        {
            id: 'b1',
            name: 'Per-User Pricing',
            description: 'Pricing model based on number of active users/recruiters.',
            priority: 'medium',
            source: 'template'
        },
        {
            id: 'b2',
            name: 'Onboarding Support',
            description: 'Dedicated onboarding support and training for the team.',
            priority: 'medium',
            source: 'template'
        },
        {
            id: 'b3',
            name: 'SLA Guaranteed',
            description: 'Service level agreement with guaranteed uptime and response times.',
            priority: 'medium',
            source: 'template'
        },
        {
            id: 'b4',
            name: 'Data Migration',
            description: 'Support for migrating existing candidate data from current systems.',
            priority: 'low',
            source: 'template'
        }
    ],
    compliance: [
        {
            id: 'c1',
            name: 'GDPR Compliance',
            description: 'Full compliance with EU General Data Protection Regulation requirements.',
            priority: 'high',
            source: 'template'
        },
        {
            id: 'c2',
            name: 'Data Retention Policies',
            description: 'Configurable data retention and deletion policies for candidate information.',
            priority: 'medium',
            source: 'template'
        }
    ]
};

// Category metadata for UI rendering
export const criteriaCategories = [
    { id: 'feature', name: 'Feature', color: 'text-purple-600' },
    { id: 'technical', name: 'Technical', color: 'text-blue-600' },
    { id: 'business', name: 'Business', color: 'text-green-600' },
    { id: 'compliance', name: 'Compliance', color: 'text-orange-600' }
];

// Helper to calculate stats for a category
export const getCategoryStats = (criteria) => {
    const total = criteria.length;
    const high = criteria.filter(c => c.priority === 'high').length;
    const medium = criteria.filter(c => c.priority === 'medium').length;
    const low = criteria.filter(c => c.priority === 'low').length;

    const parts = [];
    if (high > 0) parts.push(`${high} High`);
    if (medium > 0) parts.push(`${medium} Medium`);
    if (low > 0) parts.push(`${low} Low`);

    return `${total} • ${parts.join(', ')}`;
};

// Helper to calculate adaptation stats
export const getAdaptationStats = (criteria) => {
    const all = Object.values(criteria).flat();
    return {
        kept: all.filter(c => c.source === 'template').length,
        added: all.filter(c => c.source === 'ai-added').length,
        toRemove: all.filter(c => c.source === 'suggested-remove').length
    };
};
