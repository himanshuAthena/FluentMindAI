import { Settings } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { AppearanceSection } from '@/features/settings/AppearanceSection'
import { BackendSection } from '@/features/settings/BackendSection'
import { AIModelSection } from '@/features/settings/AIModelSection'
import { SpeechSection } from '@/features/settings/SpeechSection'
import { AccountSection } from '@/features/settings/AccountSection'
import { DataSection } from '@/features/settings/DataSection'

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Settings"
        description="Backend, model, voice, theme, and your data."
        icon={<Settings className="size-5" />}
      />

      <BackendSection />
      <AIModelSection />
      <SpeechSection />
      <AppearanceSection />
      <AccountSection />
      <DataSection />
    </div>
  )
}
