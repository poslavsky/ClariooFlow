/**
 * Mock data for vendors with source information for adaptation logic
 * source: 'template' | 'ai-added' | 'suggested-remove'
 */
export const mockVendors = [
    {
        id: 1,
        name: 'Greenhouse',
        description: 'Greenhouse is a leading Applicant Tracking System (ATS) designed to help companies streamline their hiring process with structured workflows.',
        logo: '🌱',
        url: '#',
        matchScore: 98,
        source: 'template'
    },
    {
        id: 2,
        name: 'Teamtailor',
        description: 'Teamtailor combines an ATS with employer branding tools, offering automated workflows and analytics to enhance recruitment.',
        logo: 'T',
        url: '#',
        matchScore: 95,
        source: 'template'
    },
    {
        id: 3,
        name: 'Breezy HR',
        description: 'Breezy HR is a scalable ATS that includes CRM capabilities and candidate engagement automation, designed for growing agencies.',
        logo: '☁️',
        url: '#',
        matchScore: 92,
        source: 'template'
    },
    {
        id: 4,
        name: 'Manatal',
        description: 'Manatal is an AI-powered ATS that offers CV parsing, automation tools, and CRM functionalities, tailored for high-volume recruitment.',
        logo: 'M',
        url: '#',
        matchScore: 89,
        source: 'template'
    },
    {
        id: 5,
        name: 'SmartRecruiters',
        description: 'Enterprise-grade recruiting platform with strong compliance features suitable for healthcare and finance.',
        logo: 'S',
        url: '#',
        matchScore: 94,
        source: 'ai-added',
        reason: 'Added based on "HIPAA Compliance" requirement'
    },
    {
        id: 6,
        name: 'Recruitee',
        description: 'Collaborative hiring software with easy-to-use interface, perfect for small to mid-sized teams.',
        logo: 'R',
        url: '#',
        matchScore: 65,
        source: 'suggested-remove',
        reason: 'Less suitable for "High Volume" requirement'
    },
    {
        id: 7,
        name: 'Loxo',
        description: 'Loxo is an AI-driven ATS designed for staffing agencies, providing high-volume capacity and integrated CRM functionalities.',
        logo: '🦁',
        url: '#',
        matchScore: 78,
        source: 'template'
    }
];

export const getVendorStats = (vendors) => {
    return {
        kept: vendors.filter(v => v.source === 'template').length,
        added: vendors.filter(v => v.source === 'ai-added').length,
        toRemove: vendors.filter(v => v.source === 'suggested-remove').length
    };
};
