interface Props {
  variant?: 'hero' | 'soft' | 'cta'
  className?: string
}

/** Plain, clean backdrop: the earlier blurred gradient blobs were removed for a crisp, solid look. */
export function LiquidBackground({ className = '' }: Props) {
  return <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 bg-milk ${className}`} />
}
