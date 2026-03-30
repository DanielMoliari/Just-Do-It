interface Stats {
  inPot: number
  completed: number
  progress: number
}

export function StatsRow({ stats }: { stats: Stats }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
      <StatCard
        value={stats.inPot}
        label="No Pote"
        color={stats.inPot > 0 ? '#A78BFA' : 'var(--t3)'}
        borderColor={stats.inPot > 0 ? 'rgba(124,58,237,.25)' : 'var(--border)'}
      />
      <StatCard
        value={stats.completed}
        label="Concluídas"
        color={stats.completed > 0 ? '#34D399' : 'var(--t3)'}
        borderColor={stats.completed > 0 ? 'rgba(16,185,129,.25)' : 'var(--border)'}
      />
      <StatCard
        value={stats.progress > 0 ? `${stats.progress}%` : '—'}
        label="Progresso"
        color={stats.progress > 0 ? '#FCD34D' : 'var(--t3)'}
        borderColor={stats.progress > 0 ? 'rgba(245,158,11,.2)' : 'var(--border)'}
      />
    </div>
  )
}

function StatCard({
  value,
  label,
  color,
  borderColor,
}: {
  value: number | string
  label: string
  color: string
  borderColor: string
}) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${borderColor}`,
      borderRadius: 14,
      padding: '14px 12px',
      textAlign: 'center',
      transition: 'border-color .3s',
    }}>
      <div style={{
        fontFamily: 'var(--font-space)', fontSize: 24, fontWeight: 700,
        lineHeight: 1, marginBottom: 4, color,
        transition: 'color .3s',
      }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--t3)', fontWeight: 500, letterSpacing: '.02em' }}>
        {label}
      </div>
    </div>
  )
}
