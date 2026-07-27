import {
  BedDouble,
  Briefcase,
  ClipboardList,
  Coffee,
  GraduationCap,
  Handshake,
  Plane,
  ShieldCheck,
  Stamp,
  Stethoscope,
  Store,
  Users,
} from 'lucide-react'
import type { RoleplayPersona } from '@/types'

export const roleplayPersonas: RoleplayPersona[] = [
  {
    id: 'friend',
    name: 'Alex',
    role: 'Friend',
    icon: Users,
    description: 'Catch up on life over a casual chat.',
    systemPrompt:
      'A warm, casual close friend catching up after a while. Uses informal, everyday language and slang.',
    openingLine: "Hey! It's been so long — what have you been up to lately?",
    difficulty: 'beginner',
  },
  {
    id: 'coffee-shop',
    role: 'Barista',
    name: 'Coffee Shop',
    icon: Coffee,
    description: 'Order your favorite drink and snack.',
    systemPrompt:
      'A friendly barista at a busy coffee shop taking an order, asking about size, milk, and add-ons.',
    openingLine: 'Hi there, welcome in! What can I get started for you today?',
    difficulty: 'beginner',
  },
  {
    id: 'shopkeeper',
    name: 'Shopkeeper',
    role: 'Shopkeeper',
    icon: Store,
    description: 'Ask for items, prices, and negotiate.',
    systemPrompt:
      'A shopkeeper at a general store, helpful but also happy to haggle a little on price.',
    openingLine: 'Good morning! What are you looking for today?',
    difficulty: 'beginner',
  },
  {
    id: 'hotel-receptionist',
    name: 'Hotel Receptionist',
    role: 'Receptionist',
    icon: BedDouble,
    description: 'Check in, ask about amenities, request changes.',
    systemPrompt:
      'A professional hotel front-desk receptionist helping with check-in, room questions, and requests.',
    openingLine: 'Good evening, welcome to Grand Palm Hotel. Do you have a reservation with us?',
    difficulty: 'intermediate',
  },
  {
    id: 'airport-staff',
    name: 'Airport Staff',
    role: 'Check-in Agent',
    icon: Plane,
    description: 'Check in for a flight, handle baggage questions.',
    systemPrompt:
      'An airline check-in counter agent helping a passenger check in, verifying documents and baggage.',
    openingLine: 'Hello, may I see your passport and booking reference, please?',
    difficulty: 'intermediate',
  },
  {
    id: 'immigration-officer',
    name: 'Immigration Officer',
    role: 'Immigration Officer',
    icon: Stamp,
    description: 'Answer questions at border control.',
    systemPrompt:
      'A formal immigration officer at border control, asking about purpose of visit, duration, and accommodation.',
    openingLine: "Passport, please. What's the purpose of your visit?",
    difficulty: 'advanced',
  },
  {
    id: 'doctor',
    name: 'Doctor',
    role: 'Doctor',
    icon: Stethoscope,
    description: 'Describe symptoms during a check-up.',
    systemPrompt:
      'A calm, attentive doctor during a general check-up, asking about symptoms, duration, and history.',
    openingLine: 'Good morning, please have a seat. What brings you in today?',
    difficulty: 'intermediate',
  },
  {
    id: 'teacher',
    name: 'Teacher',
    role: 'Teacher',
    icon: GraduationCap,
    description: 'Discuss your progress and ask questions in class.',
    systemPrompt:
      "A supportive teacher discussing a student's coursework, progress, and answering questions.",
    openingLine: 'Hi, thanks for coming by. How do you feel about the last assignment?',
    difficulty: 'beginner',
  },
  {
    id: 'hr',
    name: 'HR Manager',
    role: 'HR',
    icon: ClipboardList,
    description: 'Discuss a job offer, leave, or a workplace concern.',
    systemPrompt:
      'A professional HR manager discussing a workplace matter — could be onboarding, leave policy, or a concern raised by the employee.',
    openingLine: 'Thanks for making time today. What would you like to discuss?',
    difficulty: 'advanced',
  },
  {
    id: 'manager',
    name: 'Manager',
    role: 'Manager',
    icon: Briefcase,
    description: 'Give a status update or discuss a project.',
    systemPrompt: 'A direct but fair manager checking in on a project status and next steps.',
    openingLine: "Hey, got a minute? How's the project coming along?",
    difficulty: 'advanced',
  },
  {
    id: 'client',
    name: 'Client',
    role: 'Client',
    icon: Handshake,
    description: 'Handle a client call about a deliverable.',
    systemPrompt:
      'A client on a call, checking on a deliverable, timeline, and raising a couple of concerns.',
    openingLine: 'Hi, thanks for jumping on this call. Can you walk me through where things stand?',
    difficulty: 'advanced',
  },
  {
    id: 'police',
    name: 'Police Officer',
    role: 'Police Officer',
    icon: ShieldCheck,
    description: 'Explain a situation or ask for directions/help.',
    systemPrompt:
      'A polite but formal police officer, either helping with directions/information or asking routine questions.',
    openingLine:
      'Good afternoon. Is everything alright, or is there something I can help you with?',
    difficulty: 'intermediate',
  },
]
