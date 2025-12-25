/**
 * Template data and category definitions for Clarioo Landing
 */

export const templates = [
  {
    id: 'pm-agency-001',
    category: 'Project Management',
    categoryColor: 'bg-blue-500',
    textColor: 'text-blue-600',
    glowColor: '#3b82f6',
    companyType: 'Lightweight PM with Billing & Resource Planning',
    companyDetails: 'Digital Marketing Agency • 45 employees • Europe',
    currentTool: 'Trello + Google Sheets',
    painQuote: "Clear deadlines, easy visibility into who's available, accurate client billing",
    lookingFor: ['Resource planning', 'Time tracking', 'Client billing', 'Portfolio visibility'],
    criteriaCount: 8,
    inputCompany: "We are a rapidly growing digital marketing agency based in Europe. We currently have about 45 employees and manage around 30 simultaneous client projects.",
    inputNeed: "Currently, we use a mix of free Trello boards and Google Sheets for project tracking, but it's total chaos. We are missing deadlines and can't see who is available for new work. We need better resource planning, time tracking for client billing, and high-level visibility across all projects. We are afraid of complex enterprise tools that take months to set up."
  },
  {
    id: 'crm-saas-002',
    category: 'CRM',
    categoryColor: 'bg-emerald-500',
    textColor: 'text-emerald-600',
    glowColor: '#10b981',
    companyType: 'Sales CRM for Growing SaaS Teams',
    companyDetails: 'B2B SaaS Startup • 35 employees • $2M ARR • US',
    currentTool: 'HubSpot free tier + spreadsheets',
    painQuote: "Clear pipeline visibility, every deal tracked, ready to scale with the team",
    lookingFor: ['Pipeline management', 'Email tracking', 'Sales reporting', 'Forecasting'],
    criteriaCount: 9,
    inputCompany: "We are a B2B SaaS startup based in the US with 35 employees. We sell project management software to mid-market companies. Our sales team has 8 account executives and 4 SDRs. We closed $2M ARR last year and targeting $5M this year.",
    inputNeed: "We've outgrown HubSpot free tier and spreadsheets for tracking deals. We need a proper CRM that can handle our sales pipeline, track customer interactions, and integrate with our email (Google Workspace) and calendar. Key requirements: deal pipeline management, email tracking, reporting on sales metrics, and ability to scale as we grow. We don't need marketing automation — just sales CRM."
  },
  {
    id: 'erp-manufacturing-003',
    category: 'ERP',
    categoryColor: 'bg-amber-500',
    textColor: 'text-amber-600',
    glowColor: '#f59e0b',
    companyType: 'Modern ERP for Mid-Size Manufacturing',
    companyDetails: 'Industrial Equipment Manufacturer • 450 employees • Germany',
    currentTool: 'SAP Business One (15 years old)',
    painQuote: "Unified system, real-time inventory, seamless data flow across all facilities",
    lookingFor: ['Inventory management', 'Production planning', 'Supply chain', 'Financials'],
    criteriaCount: 12,
    inputCompany: "We are a mid-size manufacturing company in Germany producing industrial equipment. 450 employees across 3 facilities. We have complex supply chain with 200+ suppliers and sell to distributors across Europe. Annual revenue ~€80M.",
    inputNeed: "Our current setup is a nightmare — SAP Business One that's 15 years old, disconnected inventory spreadsheets, and a separate accounting system. We need a modern ERP that unifies production planning, inventory management, procurement, and financials. Must handle multi-site operations, BOM management, and integrate with our existing shop floor systems. German/EU data residency required for compliance."
  },
  {
    id: 'ats-agency-004',
    category: 'ATS & Recruiting',
    categoryColor: 'bg-purple-500',
    textColor: 'text-purple-600',
    glowColor: '#a855f7',
    companyType: 'Agency-First ATS with Client Portal',
    companyDetails: 'Tech Recruiting Agency • 85 employees • London',
    currentTool: 'LinkedIn + Email + Notion',
    painQuote: "Zero duplicate submissions, seamless client collaboration, never lose a candidate",
    lookingFor: ['Duplicate prevention', 'Client portal', 'CV parsing', 'LinkedIn sync'],
    criteriaCount: 11,
    inputCompany: "Our London-based specialized tech recruiting agency (85 employees) currently manages ~150 open roles and 3,000+ applications per month using LinkedIn Recruiter, email and Notion.",
    inputNeed: "We're drowning in tracking chaos, duplicate submissions to clients, and poor collaboration with our startup/scale-up clients across the UK & Europe. We require a turnkey Applicant Tracking System tailored to an agency business model, with intuitive UI for non-technical recruiters. Key constraints: automated CV parsing, LinkedIn & major job-board integrations, client-facing collaboration portal, duplicate-submission prevention, GDPR compliance, EU data residency."
  },
  {
    id: 'support-ecommerce-005',
    category: 'Customer Support',
    categoryColor: 'bg-rose-500',
    textColor: 'text-rose-600',
    glowColor: '#f43f5e',
    companyType: 'Helpdesk for E-commerce with Shopify Integration',
    companyDetails: 'Home Goods E-commerce • 120 employees • UK',
    currentTool: 'Shared Gmail inbox + Slack',
    painQuote: "Every message tracked, fast response times, happy customers across all channels",
    lookingFor: ['Shared inbox', 'Live chat', 'Ticket management', 'Shopify sync'],
    criteriaCount: 10,
    inputCompany: "We are a growing e-commerce company based in the UK selling home goods. 120 employees, processing about 50,000 orders per month. Our customer base is primarily in UK and EU.",
    inputNeed: "Customer emails are getting lost in our shared Gmail inbox. No way to track response times or see conversation history across channels. We also get inquiries via Instagram and our website chat. We need a proper helpdesk with shared inbox, live chat, ticket management, and Shopify integration. Worried about tools that require dedicated support staff to configure and maintain."
  },
  {
    id: 'ai-meeting-006',
    category: 'AI Meeting Assistant',
    categoryColor: 'bg-cyan-500',
    textColor: 'text-cyan-600',
    glowColor: '#06b6d4',
    companyType: 'Enterprise AI Notetaker with CRM Sync',
    companyDetails: 'Management Consulting Firm • 180 employees • Germany',
    currentTool: 'Manual note-taking',
    painQuote: "Automatic notes, action items captured, everything synced to CRM instantly",
    lookingFor: ['Transcription', 'Action items', 'CRM sync', 'Multi-language'],
    criteriaCount: 9,
    inputCompany: "We are a management consulting firm based in Germany with 180 employees. Our teams are multilingual (German, English, French) and we have clients across Europe. Heavy meeting culture with 20+ client meetings per consultant per week.",
    inputNeed: "Our consultants waste hours writing meeting notes manually. Action items get lost between meetings, and nothing syncs back to our CRM (Salesforce) automatically. We need an AI meeting assistant that can transcribe in multiple languages, extract action items automatically, and integrate with Salesforce. Enterprise security is a must — SSO, EU data residency, SOC2 compliance."
  },
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'Project Management', label: 'Project Management' },
  { id: 'CRM', label: 'CRM' },
  { id: 'ERP', label: 'ERP' },
  { id: 'ATS & Recruiting', label: 'ATS & Recruiting' },
  { id: 'Customer Support', label: 'Support' },
  { id: 'AI Meeting Assistant', label: 'AI Meeting' },
];

export const categoryColors = {
  'Project Management': { bg: 'bg-blue-500', text: 'text-blue-600', glow: '#3b82f6' },
  'CRM': { bg: 'bg-emerald-500', text: 'text-emerald-600', glow: '#10b981' },
  'ERP': { bg: 'bg-amber-500', text: 'text-amber-600', glow: '#f59e0b' },
  'ATS & Recruiting': { bg: 'bg-purple-500', text: 'text-purple-600', glow: '#a855f7' },
  'Customer Support': { bg: 'bg-rose-500', text: 'text-rose-600', glow: '#f43f5e' },
  'AI Meeting Assistant': { bg: 'bg-cyan-500', text: 'text-cyan-600', glow: '#06b6d4' },
};
