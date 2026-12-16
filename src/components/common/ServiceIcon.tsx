import { BrainCircuit, Cloud, Code2, Workflow, type LucideIcon } from 'lucide-react'
import type { ServiceIcon as IconName } from '../../data/services'

const map: Record<IconName, LucideIcon> = { brain: BrainCircuit, workflow: Workflow, code: Code2, cloud: Cloud }

/** Solid brand icon tile. */
export function ServiceIcon({ name, className = '' }: { name: IconName; className?: string }) {
  const Icon = map[name]
  return (
    <span
      className={`relative inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-brand text-white ${className}`}
    >
      <Icon className="relative h-6 w-6" strokeWidth={1.8} aria-hidden />
    </span>
  )
}
