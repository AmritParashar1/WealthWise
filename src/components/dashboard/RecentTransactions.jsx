import { CATEGORIES, formatDate } from '../../lib/financeUtils'

export default function RecentTransactions({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="card">
        <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Recent Transactions</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No transactions yet</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h4 style={{ marginBottom: 8, fontSize: '0.95rem' }}>Recent Transactions</h4>
      <div>
        {transactions.slice(0, 6).map((tx) => {
          const cat = CATEGORIES[tx.category] || CATEGORIES.other
          return (
            <div className="transaction-item" key={tx.id}>
              <div className="transaction-icon" style={{ background: cat.color + '20' }}>
                {cat.icon}
              </div>
              <div className="transaction-details">
                <div className="tx-description">{tx.description}</div>
                <div className="tx-category">{cat.name}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className={`transaction-amount ${tx.type}`}>
                  {tx.type === 'income' ? '+' : '-'}₹{new Intl.NumberFormat('en-IN').format(tx.amount)}
                </div>
                <div className="transaction-date">{formatDate(tx.date)}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
