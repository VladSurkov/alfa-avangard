type Weight = 'duotone' | 'bold' | 'fill'

/** Іконки Phosphor (вебшрифт). name — назва з phosphoricons.com, напр. "wrench" */
export function Icon({ name, weight = 'duotone', className = '' }: { name: string; weight?: Weight; className?: string }) {
  return <i aria-hidden="true" className={`ph-${weight} ph-${name} ${className}`} />
}

export function Go({ tone = 'lime' }: { tone?: 'lime' | 'ink' }) {
  return (
    <span className={`circle go ${tone}`}>
      <Icon name="arrow-up-right" weight="bold" />
    </span>
  )
}
