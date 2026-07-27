import { Mic, MicOff } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MicButtonProps {
  isListening: boolean
  onClick: () => void
  disabled?: boolean
  size?: 'default' | 'lg'
  label?: string
}

export function MicButton({
  isListening,
  onClick,
  disabled,
  size = 'default',
  label,
}: MicButtonProps) {
  const dimension = size === 'lg' ? 'size-24' : 'size-14'
  const iconSize = size === 'lg' ? 'size-9' : 'size-6'

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center">
        <AnimatePresence>
          {isListening && (
            <>
              <motion.span
                className="absolute rounded-full bg-primary/30"
                initial={{ width: '100%', height: '100%', opacity: 0.6 }}
                animate={{ width: '160%', height: '160%', opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.span
                className="absolute rounded-full bg-primary/20"
                initial={{ width: '100%', height: '100%', opacity: 0.5 }}
                animate={{ width: '200%', height: '200%', opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
              />
            </>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          aria-pressed={isListening}
          aria-label={isListening ? 'Stop recording' : 'Start recording'}
          className={cn(
            'relative z-10 flex items-center justify-center rounded-full shadow-lg transition-colors disabled:cursor-not-allowed disabled:opacity-50',
            dimension,
            isListening
              ? 'bg-status-critical text-white shadow-status-critical/30 hover:bg-status-critical/90'
              : 'bg-primary text-primary-foreground shadow-primary/30 hover:bg-primary/90',
          )}
        >
          {isListening ? <MicOff className={iconSize} /> : <Mic className={iconSize} />}
        </button>
      </div>
      {label && <span className="text-sm font-medium text-muted-foreground">{label}</span>}
    </div>
  )
}
