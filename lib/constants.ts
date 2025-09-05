export const STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming'
];

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
];

export const GUIDE_CATEGORIES = [
  'Traffic Stops',
  'Searches',
  'Arrests',
  'Public Interactions',
  'Home Visits',
  'Workplace Rights'
];

export const SAMPLE_GUIDES = [
  {
    guideId: '1',
    title: 'Traffic Stop Rights',
    content: 'During a traffic stop, you have the right to remain silent and the right to refuse searches of your vehicle without a warrant.',
    category: 'Traffic Stops',
    createdAt: '2024-01-01'
  },
  {
    guideId: '2',
    title: 'Search and Seizure',
    content: 'Police need probable cause or a warrant to search your person or property. You can clearly state "I do not consent to searches."',
    category: 'Searches',
    createdAt: '2024-01-01'
  },
  {
    guideId: '3',
    title: 'Arrest Procedures',
    content: 'If arrested, you have the right to remain silent, the right to an attorney, and the right to a phone call.',
    category: 'Arrests',
    createdAt: '2024-01-01'
  }
];

export const SAMPLE_SCRIPTS = [
  {
    scriptId: '1',
    language: 'en',
    scenario: 'Traffic Stop',
    text: 'I am exercising my right to remain silent. I do not consent to any searches. Am I free to go?'
  },
  {
    scriptId: '2',
    language: 'es',
    scenario: 'Traffic Stop',
    text: 'Estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Puedo irme?'
  },
  {
    scriptId: '3',
    language: 'en',
    scenario: 'Search Request',
    text: 'I do not consent to any searches of my person, belongings, or vehicle. I am exercising my Fourth Amendment rights.'
  }
];
