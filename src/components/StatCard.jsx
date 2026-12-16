import Icon from './Icon.jsx'

export default function StatCard({ stat }) {
  return (
    <article className="stat-card">
      <header className="stat-head">
        <span className="stat-label">{stat.label}</span>
        <span className={`stat-icon tone-${stat.tone}`}>
          <Icon name={stat.icon} size={21} filled weight={500} />
        </span>
      </header>
      <p className="stat-value">{stat.value}</p>
      {stat.chips ? (
        <div className="stat-chips">
          {stat.chips.map((chip) => (
            <span key={chip.label} className={`stat-chip is-${chip.tone || 'neutral'}`}>
              {chip.label}
            </span>
          ))}
        </div>
      ) : (
        <p className={`stat-note note-${stat.noteTone}`}>
          {stat.noteIcon && <Icon name={stat.noteIcon} size={15} filled weight={500} />}
          {stat.note}
        </p>
      )}
    </article>
  )
}
