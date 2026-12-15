import portraitUrl from '@/assets/milan-mohan-portrait-cropped.png';

export type ChapterId = 'intro' | 'research' | 'linkedin' | 'github' | 'future';

export type DialogueLine = {
  id: string;
  chapter: ChapterId;
  text: string;
  mood: 'calm' | 'focus' | 'impact' | 'signal';
};

export type Repo = {
  name: string;
  description: string;
  focus: string;
  url: string;
  homepage?: string;
};

export const profile = {
  name: 'Milan Mohan',
  firstName: 'MILAN',
  lastName: 'MOHAN',
  role: 'Student · AI/ML Researcher',
  location: 'Nashua, New Hampshire',
  tagline: 'Building practical AI tools and studying fairness in medical imaging.',
  summary:
    'Nashua High School South senior building accessible AI applications and studying fairness in medical-imaging models.',
  portraitUrl,
  linkedinUrl: 'https://www.linkedin.com/in/milan-mohan/',
  githubUrl: 'https://github.com/MT25MB',
};

export const chapters: Array<{
  id: ChapterId;
  number: string;
  label: string;
  shortLabel: string;
}> = [
  { id: 'intro', number: '01', label: 'FIRST CONTACT', shortLabel: 'INTRO' },
  { id: 'research', number: '02', label: 'RESEARCH RECORD', shortLabel: 'RESEARCH' },
  { id: 'linkedin', number: '03', label: 'PROFILE & CAREER', shortLabel: 'PROFILE' },
  { id: 'github', number: '04', label: 'GITHUB PROJECTS', shortLabel: 'PROJECTS' },
  { id: 'future', number: '05', label: 'NEXT CHAPTER', shortLabel: 'FUTURE' },
];

export const dialogue: DialogueLine[] = [
  {
    id: 'intro-01',
    chapter: 'intro',
    mood: 'calm',
    text: "Hi, I'm Milan Mohan, a Nashua High School South senior building useful AI and software.",
  },
  {
    id: 'intro-02',
    chapter: 'intro',
    mood: 'focus',
    text: 'My work spans accessible computing, local AI, cybersecurity, and fairness in clinical AI.',
  },
  {
    id: 'intro-03',
    chapter: 'intro',
    mood: 'impact',
    text: 'Explore my research and projects, or open my LinkedIn and GitHub from the highlighted actions.',
  },
  {
    id: 'research-01',
    chapter: 'research',
    mood: 'focus',
    text: "I'm first author of a Springer Nature study benchmarking foundation models for pulmonary-embolism diagnosis and prognosis.",
  },
  {
    id: 'research-02',
    chapter: 'research',
    mood: 'impact',
    text: 'Across three models, we found age and sex disparities that overall scores can hide, then tested ways to reduce them.',
  },
  {
    id: 'research-03',
    chapter: 'research',
    mood: 'signal',
    text: 'Open the career file for the paper, measured results, and related conference work.',
  },
  {
    id: 'linkedin-01',
    chapter: 'linkedin',
    mood: 'impact',
    text: 'I balance research with school leadership and more than 170 hours of community service.',
  },
  {
    id: 'linkedin-02',
    chapter: 'linkedin',
    mood: 'calm',
    text: "I'm a senior at Nashua High School South, a varsity alpine ski racing captain, and I take part in Math Team.",
  },
  {
    id: 'github-01',
    chapter: 'github',
    mood: 'focus',
    text: 'My featured GitHub projects are Weightless, Sunny, MurmurAI, and Briefr.',
  },
  {
    id: 'github-02',
    chapter: 'github',
    mood: 'signal',
    text: 'They explore compact language models, accessible desktop help, voice-first computing, and a useful morning digest.',
  },
  {
    id: 'future-01',
    chapter: 'future',
    mood: 'impact',
    text: "I'm interested in building practical, accessible AI and studying how to make high-stakes technology fairer.",
  },
  {
    id: 'future-02',
    chapter: 'future',
    mood: 'calm',
    text: "Thanks for taking a look. I'm glad to connect with people building thoughtful, useful technology.",
  },
];

export const linkedinHighlights = [
  { label: 'FOLLOWERS', value: '7K+', detail: 'LinkedIn profile snapshot' },
  { label: 'CONNECTIONS', value: '500+', detail: 'LinkedIn profile snapshot' },
  { label: 'RECOMMENDATIONS', value: '4', detail: 'received on LinkedIn' },
  { label: 'VOLUNTEER HOURS', value: '170+', detail: 'community service total' },
];

export const education = {
  school: 'Nashua High School South',
  period: '2024—2027',
  status: 'Senior · Nashua, New Hampshire',
  activities: [
    'Varsity Alpine Ski Racing Captain',
    'Varsity Cross Country Captain',
    'Math Team · NEML & SMASH',
    'International Research Olympiad',
    'Spanish Honor Society',
    'Head of the MicroMouse Club Marketing Committee',
  ],
};

export const experience = [
  {
    organization: 'Algoverse AI Research',
    role: 'Student Researcher',
    period: '2026',
    location: 'Remote',
    detail: 'First-authored peer-reviewed research evaluating demographic disparities in pulmonary-embolism foundation models.',
    url: 'https://link.springer.com/chapter/10.1007/978-3-032-35393-1_1',
  },
  {
    organization: 'Community service',
    role: 'Volunteer',
    period: '170+ hours',
    location: 'Nashua, NH',
    detail: 'Service includes the Nashua Soup Kitchen & Shelter and United Way food drives.',
  },
];

export const research = {
  eyebrow: 'SPRINGER NATURE · FIRST AUTHOR',
  title:
    'Benchmarking Foundation Models for Pulmonary Embolism Diagnosis and Prognosis to Reveal Demographic Disparities',
  venue: 'AIiH 2026 · Lecture Notes in Computer Science, volume 16877 · pp. 3–16',
  date: 'First online 12 August 2026',
  url: 'https://link.springer.com/chapter/10.1007/978-3-032-35393-1_1',
  summary:
    'A fairness audit of MedImageInsight, MedSigLIP, and BiomedCLIP on the INSPECT pulmonary embolism dataset. The study compares diagnostic and prognostic performance and reports outcomes across age, sex, and race/ethnicity groups.',
  evidence: [
    { value: '3', label: 'medical imaging models compared', tone: 'violet' },
    { value: '0.83–0.90', label: 'mortality prognosis AUROC', tone: 'lavender' },
    { value: '0.32–0.45', label: 'age-group underdiagnosis gap', tone: 'pink' },
    { value: '79%', label: 'age-gap reduction in one model', tone: 'blue' },
  ],
  findings: [
    'Patients aged 18–40 had underdiagnosis rates of 0.63–0.80, compared with 0.31–0.41 among patients aged 75–90 in the evaluated models.',
    'Female underdiagnosis was statistically significant across all three models.',
    'Age-targeted adversarial debiasing reduced MedImageInsight’s age underdiagnosis gap from 0.333 to 0.069, with an AUROC cost of 0.011.',
  ],
  relatedWork: [
    {
      title: 'A Fairness Audit of Medical Imaging Foundation Models on a Multimodal Structured Clinical Benchmark',
      venue: 'AI4X – Accelerate Conference 2026 · Singapore',
      detail: 'Coauthored research on a multimodal clinical benchmark.',
      url: 'https://openreview.net/pdf/fbd08742b153e59e229ff5abb77457cd59704cb3.pdf',
    },
  ],
};

export const achievements = [
  { title: 'AIiH 2026 Best Paper Award nominee', detail: 'First-author pulmonary-embolism foundation-model study · 2026' },
  { title: 'Research presentation at AIiH 2026', detail: 'Spotlight presentation and poster · London' },
  { title: 'Xerox Award for Innovation and Information Technology', detail: '2026 Junior Book Award · one of 15 Nashua High School South recipients' },
  { title: 'Purple Panther Award', detail: 'Team leadership and school values · Alpine Ski Racing · 2025–2026' },
  { title: 'BAE FOCUS certificate', detail: 'BAE Systems · March 2026' },
  { title: 'LLCipher certificate', detail: 'MIT Lincoln Laboratory · August 2025' },
  { title: '170+ community volunteer hours', detail: 'Nashua Soup Kitchen & Shelter, United Way food drives, and more' },
];

export const featuredProjects: Repo[] = [
  {
    name: 'Weightless',
    description: 'A compact language model for constrained hardware, trained for focused, checkable tasks such as commands, JSON, and regex.',
    focus: 'Compact language models',
    url: 'https://github.com/MT25MB/Weightless',
    homepage: 'https://mt25mb.github.io/Weightless/',
  },
  {
    name: 'Sunny',
    description: 'An accessible desktop assistant for older adults, with voice input, cooking help, medication reminders, and safety confirmations.',
    focus: 'Accessible desktop AI',
    url: 'https://github.com/MT25MB/Sunny',
    homepage: 'https://mt25mb.github.io/Sunny/',
  },
  {
    name: 'MurmurAI',
    description: 'A local-first voice-and-vision desktop assistant designed to help people navigate and operate apps hands-free.',
    focus: 'Voice-first accessibility',
    url: 'https://github.com/MT25MB/MurmurAI',
    homepage: 'https://mt25mb.github.io/MurmurAI/',
  },
  {
    name: 'Briefr',
    description: 'A calm morning digest for local weather, outfit ideas, important news, and messages that need a reply.',
    focus: 'Personal productivity',
    url: 'https://github.com/MT25MB/Briefr',
  },
];
