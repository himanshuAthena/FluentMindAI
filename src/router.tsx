import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import { AppShell } from '@/layouts/AppShell'
import { AuthLayout } from '@/layouts/AuthLayout'
import { RequireAuth } from '@/layouts/RequireAuth'
import LandingPage from '@/pages/landing/LandingPage'
import NotFoundPage from '@/pages/NotFoundPage'

const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'))
const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'))
const CoachPage = lazy(() => import('@/pages/coach/CoachPage'))
const VocabularyLabPage = lazy(() => import('@/pages/vocabulary/VocabularyLabPage'))
const ThinkInEnglishPage = lazy(() => import('@/pages/think-in-english/ThinkInEnglishPage'))
const RoleplayPage = lazy(() => import('@/pages/roleplay/RoleplayPage'))
const RoleplaySessionPage = lazy(() => import('@/pages/roleplay/RoleplaySessionPage'))
const InterviewPage = lazy(() => import('@/pages/interview/InterviewPage'))
const StoryBuilderPage = lazy(() => import('@/pages/story-builder/StoryBuilderPage'))
const MistakeJournalPage = lazy(() => import('@/pages/mistakes/MistakeJournalPage'))
const ProgressPage = lazy(() => import('@/pages/progress/ProgressPage'))
const AchievementsPage = lazy(() => import('@/pages/achievements/AchievementsPage'))
const SettingsPage = lazy(() => import('@/pages/settings/SettingsPage'))

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/app',
        element: <AppShell />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'coach', element: <CoachPage /> },
          { path: 'vocabulary', element: <VocabularyLabPage /> },
          { path: 'think-in-english', element: <ThinkInEnglishPage /> },
          { path: 'roleplay', element: <RoleplayPage /> },
          { path: 'roleplay/:scenarioId', element: <RoleplaySessionPage /> },
          { path: 'interview', element: <InterviewPage /> },
          { path: 'story-builder', element: <StoryBuilderPage /> },
          { path: 'mistakes', element: <MistakeJournalPage /> },
          { path: 'progress', element: <ProgressPage /> },
          { path: 'achievements', element: <AchievementsPage /> },
          { path: 'settings', element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
