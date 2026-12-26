// Open roles shown on /careers. Delete a role when it is filled; with an empty list the
// page goes back to the open invitation to send a resume.
export const CAREERS_EMAIL = 'people@ssccontrol.com';

const QUALIFICATION = "Bachelor's degree in Engineering, Business Administration, Commerce, or a related field.";

export const OPENINGS = [
  {
    id: 'customer-success-executive',
    title: 'Customer Success Executive',
    line: 'Be the trusted link between our customers and our teams.',
    locations: ['Ahmedabad', 'Baroda'],
    experience: '1 to 7 years',
    type: 'Full-time',
    responsibilities: [
      'Own customer onboarding, queries, and post-sales support.',
      'Act as the primary contact for customer queries and concerns.',
      'Coordinate with sales, purchase, dispatch, and accounts for quick resolution.',
      'Track orders and ensure on-time delivery to customers.',
      'Follow up on outstanding payments as per agreed terms.',
      'Build strong customer relationships and improve satisfaction.',
      'Turn customer feedback into upsell and cross-sell opportunities.',
    ],
    qualification: QUALIFICATION,
    background: '1 to 7 years in Customer Success, Account Management, or Customer Service. B2B industrial or electrical exposure is a plus.',
    skills: ['Communication and relationship management.', 'Problem-solving and coordination.', 'MS Excel and CRM tools.'],
  },
  {
    id: 'growth-sales-executive',
    title: 'Growth Sales Executive',
    line: 'Drive new business in industrial automation across Gujarat.',
    locations: ['Ahmedabad', 'Baroda'],
    experience: '1 to 7 years',
    type: 'Full-time',
    responsibilities: [
      'Identify and develop new customers across target industries.',
      'Conduct client visits and generate qualified leads.',
      'Present products, prepare quotations, and close sales.',
      'Coordinate order processing and timely material delivery.',
      'Build lasting customer relationships and provide after-sales support.',
      'Follow up on outstanding payments as per agreed terms.',
      'Achieve monthly and annual sales targets.',
    ],
    qualification: QUALIFICATION,
    background: '1 to 7 years in sales or business development. Exposure to electrical or automation products is a plus.',
    skills: ['Communication and negotiation.', 'Eagerness to learn technical products.', 'Willingness to travel for client visits.'],
  },
];
