import { useMemo, useState } from 'react'
import { tabs, tableConfig } from '../data.js'
import ActionMenu from './ActionMenu.jsx'
import Icon from './Icon.jsx'
import StatusPill from './StatusPill.jsx'

export default function MasterTable({ query, onAction }) {
  const [activeTab, setActiveTab] = useState('posko')
  const config = tableConfig[activeTab]

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return config.rows
    return config.rows.filter((row) =>
      Object.values(row).some((value) => String(value).toLowerCase().includes(term)),
    )
  }, [config.rows, query])

  return (
    <section className="panel table-panel">
      <div className="tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab ${activeTab === tab.id ? 'is-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label} <span className="tab-count">({tab.count})</span>
          </button>
        ))}
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {config.columns.map((column) => (
                <th key={column.key} className={column.className || ''}>
                  {column.label}
                </th>
              ))}
              <th className="col-actions">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                {config.columns.map((column) => (
                  <td key={column.key} className={column.className || ''}>
                    {column.type === 'status' ? (
                      <StatusPill status={row[column.key]} />
                    ) : (
                      row[column.key]
                    )}
                  </td>
                ))}
                <td className="col-actions">
                  <ActionMenu
                    label={`Aksi ${row.id}`}
                    items={[
                      {
                        label: 'Edit',
                        icon: 'edit',
                        onClick: () => onAction(`Membuka formulir edit ${row.id}`),
                      },
                      {
                        label: 'Hapus',
                        icon: 'delete',
                        danger: true,
                        onClick: () => onAction(`Data ${row.id} tidak dapat dihapus`),
                      },
                    ]}
                  />
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="empty-state" colSpan={config.columns.length + 1}>
                  Tidak ada data yang cocok dengan pencarian.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="table-note">
        <Icon name="info" size={17} weight={420} />
        {config.note}
      </p>
    </section>
  )
}
