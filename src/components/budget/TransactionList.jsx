import { useState } from 'react'
import { CATEGORIES, formatDate } from '../../lib/financeUtils'
import { Trash2 } from 'lucide-react'

export default function TransactionList({ transactions, onDelete }) {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? transactions
    : transactions.filter(t => t.type === filter)

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h4 style={{ fontSize: '0.95rem' }}>Transaction History</h4>
        <div className="tabs" style={{ width: 'auto' }}>
          {['all', 'expense', 'income'].map(f => (
            <button
              key={f}
              className={`tab ${filter === f ? 'tab--active' : ''}`}
              onClick={() => setFilter(f)}
              style={{ padding: '4px 12px', fontSize: '0.75rem' }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxHeight: 400, overflowY: 'auto' }}>
        {filtered.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: 24 }}>
            No transactions found
          </p>
        ) : (
          filtered.slice(0, 20).map(tx => {
            const cat = CATEGORIES[tx.category] || CATEGORIES.other
            return (
              <div className="transaction-item" key={tx.id}>
                <div className="transaction-icon" style={{ background: cat.color + '20' }}>
                  {cat.icon}
                </div>
                <div className="transaction-details">
                  <div className="tx-description">{tx.description}</div>
                  <div className="tx-category">{cat.name} · {formatDate(tx.date)}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className={`transaction-amount ${tx.type}`}>
                    {tx.type === 'income' ? '+' : '-'}₹{new Intl.NumberFormat('en-IN').format(tx.amount)}
                  </div>
                  {onDelete && (
                    <button
                      className="btn--icon"
                      onClick={() => onDelete(tx.id)}
                      style={{ color: 'var(--text-muted)', opacity: 0.5 }}
                      data-tooltip="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
