import { Briefcase, Coffee, Drama, Plane, ShoppingBag, Stethoscope, Users, type LucideIcon } from 'lucide-react'

/** Backend scenarios return `icon` as a plain string slug — map it to a component, falling back to Drama. */
const ROLEPLAY_ICON_MAP: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  coffee: Coffee,
  stethoscope: Stethoscope,
  plane: Plane,
  'shopping-bag': ShoppingBag,
  users: Users,
}

interface RoleplayScenarioIconProps {
  icon: string
  className?: string
}

/**
 * A stable component (rather than resolving+rendering a dynamic component
 * reference inline) so React can always tell it's the same component across
 * renders, even though it displays a different icon per `icon` prop.
 */
export function RoleplayScenarioIcon({ icon, className }: RoleplayScenarioIconProps) {
  const Icon = ROLEPLAY_ICON_MAP[icon] ?? Drama
  return <Icon className={className} />
}
