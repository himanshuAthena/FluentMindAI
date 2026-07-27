import { Code2, Headset, Landmark, Server, ShoppingCart, TestTube2, UserRound } from 'lucide-react'
import type { InterviewTrack } from '@/types'

export const interviewTracks: InterviewTrack[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    icon: Code2,
    description: 'Technical and behavioral questions for a dev role.',
    systemPrompt:
      'A technical interview for a software engineering position, mixing behavioral and technical questions.',
    sampleQuestions: [
      'Tell me about yourself and your experience as a developer.',
      'Describe a challenging bug you fixed recently. How did you approach it?',
      'How do you stay up to date with new technologies?',
      'Tell me about a time you disagreed with a teammate about a technical decision.',
      'Where do you see yourself in the next few years?',
    ],
  },
  {
    id: 'qa',
    title: 'QA / Testing',
    icon: TestTube2,
    description: 'Quality assurance and testing focused interview.',
    systemPrompt:
      'An interview for a QA/software testing role, covering process, tools, and attention to detail.',
    sampleQuestions: [
      'Walk me through how you would test a new login feature.',
      'What is the difference between manual and automated testing, in your own words?',
      'Tell me about a critical bug you found before release.',
      'How do you prioritize what to test when time is limited?',
      'Why are you interested in quality assurance?',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    icon: Server,
    description: 'Infrastructure, deployment, and reliability questions.',
    systemPrompt:
      'An interview for a DevOps engineering role, covering deployment, monitoring, and incident response.',
    sampleQuestions: [
      'Tell me about your experience with CI/CD pipelines.',
      'Describe a time a production incident happened. What did you do?',
      'How do you approach monitoring and alerting for a new service?',
      'What does "infrastructure as code" mean to you?',
      'Why do you want to work in DevOps?',
    ],
  },
  {
    id: 'hr',
    title: 'HR Round',
    icon: UserRound,
    description: 'General HR round for any role.',
    systemPrompt:
      'A general HR interview round covering background, strengths, and fit for the company.',
    sampleQuestions: [
      'Tell me a little about yourself.',
      'What are your greatest strengths and weaknesses?',
      'Why do you want to work with our company?',
      'Tell me about a time you handled a conflict at work.',
      'What are your salary expectations?',
    ],
  },
  {
    id: 'government',
    title: 'Government Job',
    icon: Landmark,
    description: 'Formal interview style for government positions.',
    systemPrompt:
      'A formal interview for a government job position, emphasizing discipline, ethics, and public service motivation.',
    sampleQuestions: [
      'Why do you want to work in public service?',
      'How would you handle a situation where you had to follow a rule you disagreed with?',
      'Tell me about your understanding of your role and its responsibilities.',
      'How do you handle pressure and tight deadlines?',
      'Where do you see the department improving in the coming years?',
    ],
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    icon: Headset,
    description: 'Handling customers, empathy, and communication.',
    systemPrompt:
      'An interview for a customer support role, focused on communication, patience, and problem-solving with customers.',
    sampleQuestions: [
      'Tell me about a time you dealt with an angry customer.',
      'How do you explain a technical problem to a non-technical customer?',
      'What does great customer service mean to you?',
      'How do you handle multiple customer requests at once?',
      'Why do you want to work in customer support?',
    ],
  },
  {
    id: 'sales',
    title: 'Sales',
    icon: ShoppingCart,
    description: 'Persuasion, targets, and client relationships.',
    systemPrompt:
      'An interview for a sales role, covering persuasion skills, handling objections, and hitting targets.',
    sampleQuestions: [
      'Sell me this pen.',
      'Tell me about a time you missed a target. What did you learn?',
      'How do you handle a client who says "it\'s too expensive"?',
      'What motivates you in a sales role?',
      'How do you build long-term relationships with clients?',
    ],
  },
]
