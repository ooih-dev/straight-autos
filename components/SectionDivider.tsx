interface SectionDividerProps {
  size?: number
  className?: string
}

export default function SectionDivider({ className = '' }: SectionDividerProps) {
  return (
    <div className={`flex items-center gap-4 max-w-7xl mx-auto px-4 py-3 ${className}`}>
      <div
        className="flex-1 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(224,178,58,0.3))' }}
      />
      <div className="flex-shrink-0 flex items-center gap-2" style={{ color: 'rgba(224,178,58,0.5)' }}>
        <span style={{ fontSize: '7px' }}>★</span>
        <span style={{ fontSize: '12px' }}>◆</span>
        <span style={{ fontSize: '7px' }}>★</span>
      </div>
      <div
        className="flex-1 h-px"
        style={{ background: 'linear-gradient(to left, transparent, rgba(224,178,58,0.3))' }}
      />
    </div>
  )
}
