/* The project catalogue: single source of truth for the hub grid and for the
 * previous / next navigation on every project page. Order = display order. */
window.UIUX_PROJECTS = [
  {
    slug: 'pulsegrid', name: 'Pulsegrid', summary: 'Patient-flow command centre', sector: 'Hospital operations',
    palette: ['#FFFFFF', '#0F2A44', '#1A9E8F', '#D64545'], bg: '#0F2A44', fg: '#FFFFFF',
    theme: { accent: '#0F2A44', onAccent: '#FFFFFF', ink: '#0F2A44', surface: '#FFFFFF', line: '#D5DCE3', font: '"Public Sans", system-ui, sans-serif', radius: '12px' },
    reveal: ['.top', '.kpis .kpi', '.grid > .card', '.lower > .card']
  },
  {
    slug: 'qirsh', name: 'Qirsh', summary: 'Freelancer earnings wallet', sector: 'Fintech',
    palette: ['#FFF8EE', '#0E3B2E', '#E2603C', '#F2B84B'], bg: '#0E3B2E', fg: '#FFF8EE',
    theme: { accent: '#E2603C', onAccent: '#FFFFFF', ink: '#0E3B2E', surface: '#FFFFFF', line: '#E8DCC8', font: '"Bricolage Grotesque", system-ui, sans-serif', radius: '20px' },
    reveal: ['header.top', '.hello', '.grid > .card']
  },
  {
    slug: 'saqia', name: 'Saqia', summary: 'Offline irrigation planner', sector: 'AgriTech',
    palette: ['#EFE4CF', '#4F6B2D', '#A0522D', '#1F5673'], bg: '#EFE4CF', fg: '#1E1A14',
    theme: { accent: '#1E1A14', onAccent: '#EFE4CF', ink: '#1E1A14', surface: '#FBF6EC', line: '#1E1A14', font: '"Rubik", "Noto Sans Arabic", system-ui, sans-serif', radius: '20px' },
    reveal: ['.intro', '.phone', '.side > .panel']
  },
  {
    slug: 'wayline', name: 'Wayline OS', summary: 'EV in-car interface', sector: 'Automotive HMI',
    palette: ['#E9E7E2', '#2A2A28', '#FF5A1F', '#3F8F5A'], bg: '#FF5A1F', fg: '#1A1A18',
    theme: { accent: '#FF5A1F', onAccent: '#1A1A18', ink: '#1A1A18', surface: '#F6F5F2', line: '#C9C6BE', font: '"Barlow", system-ui, sans-serif', radius: '14px' },
    reveal: ['.chrome', '.dash', '.dockbar', '.note']
  },
  {
    slug: 'hearthline', name: 'Hearthline', summary: 'Family elder-care hub', sector: 'CareTech',
    palette: ['#FFFDF8', '#5B2A4C', '#FCEFC7', '#8FA98F'], bg: '#5B2A4C', fg: '#FFFDF8',
    theme: { accent: '#5B2A4C', onAccent: '#FFFFFF', ink: '#2B1D27', surface: '#FFFDF8', line: '#EADFCF', font: '"Atkinson Hyperlegible", system-ui, sans-serif', radius: '18px' },
    reveal: ['.top', '.hello', '.status .st', '.cols .box', '.tablet']
  },
  {
    slug: 'qaylula', name: 'Qaylula', summary: 'Heat-stress safety', sector: 'Workplace safety',
    palette: ['#FFD400', '#111111', '#E4002B', '#0072CE'], bg: '#FFD400', fg: '#111111',
    theme: { accent: '#111111', onAccent: '#FFD400', ink: '#111111', surface: '#FFFFFF', line: '#111111', font: '"Archivo", system-ui, sans-serif', radius: '0px' },
    reveal: ['.hero', '.main > .pn', '.lower > .pn']
  },
  {
    slug: 'plinth', name: 'Plinth', summary: 'Spatial design review', sector: 'Architecture · visionOS',
    palette: ['#FAF8F4', '#D8D4CC', '#7A1F2B', '#222222'], bg: '#D8D4CC', fg: '#222222',
    theme: { accent: '#222222', onAccent: '#FAF8F4', ink: '#222222', surface: '#FAF8F4', line: '#CFC9BE', font: '"Instrument Sans", system-ui, sans-serif', radius: '24px' },
    /* Plinth's panels are fixed and already transformed, so they only fade in. */
    reveal: ['.head', '.left', '.right', '.orn'], revealMode: 'fade'
  },
  {
    slug: 'clausewise', name: 'Clausewise', summary: 'Contract negotiation', sector: 'LegalTech',
    palette: ['#FBFAF7', '#14171F', '#2346D8', '#FFE58A'], bg: '#FBFAF7', fg: '#14171F',
    theme: { accent: '#2346D8', onAccent: '#FFFFFF', ink: '#14171F', surface: '#FFFFFF', line: '#E4E1DA', font: '"Schibsted Grotesk", system-ui, sans-serif', radius: '10px' },
    reveal: ['.top', '.pipe', '.outline', 'article', '.ai > *']
  },
  {
    slug: 'mendwell', name: 'Mendwell', summary: 'Accident claim companion', sector: 'InsurTech',
    palette: ['#F3F1FA', '#1B1838', '#5A4FCF', '#2E9E6A'], bg: '#5A4FCF', fg: '#FFFFFF',
    theme: { accent: '#5A4FCF', onAccent: '#FFFFFF', ink: '#1B1838', surface: '#FFFFFF', line: '#DEDAEE', font: '"Figtree", system-ui, sans-serif', radius: '20px' },
    reveal: ['.intro', '.phone', '.side > .panel']
  }
];
