import React from 'react'
import styles from './ui.module.css'

export interface DataTableColumn<T> {
  key: string
  header: string
  render: (row: T) => React.ReactNode
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  rows: T[]
  getRowKey: (row: T) => string
  renderMobileCard?: (row: T) => React.ReactNode
  emptyState?: React.ReactNode
}

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  renderMobileCard,
  emptyState,
}: DataTableProps<T>) {
  if (rows.length === 0 && emptyState) {
    return <>{emptyState}</>
  }

  return (
    <div className={renderMobileCard ? styles.hasMobileCards : ''}>
      <div className={`ll-table-wrap ${styles.desktopTable}`}>
        <table className="ll-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={getRowKey(row)}>
                {columns.map((col) => (
                  <td key={col.key}>{col.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {renderMobileCard && (
        <div className={styles.mobileCards}>
          {rows.map((row) => (
            <React.Fragment key={getRowKey(row)}>
              {renderMobileCard(row)}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  )
}
