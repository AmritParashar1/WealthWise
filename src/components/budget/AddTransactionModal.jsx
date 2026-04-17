import { useState } from 'react'
import Modal from '../common/Modal'
import { CATEGORIES, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../lib/financeUtils'

export default function AddTransactionModal({ isOpen, onClose, onAdd }) {
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  function handleSubmit(e) {
    e.preventDefault()
    if (!amount || !category) return
    onAdd({
      type,
      amount: parseFloat(amount),
      category,
      description: description || CATEGORIES[category].name,
      date,
    })
    // Reset
    setAmount('')
    setDescription('')
    setCategory(type === 'expense' ? 'food' : 'salary')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Transaction">
      <form className="auth-form" onSubmit={handleSubmit}>
        {/* Type Toggle */}
        <div className="tabs">
          <button
            type="button"
            className={`tab ${type === 'expense' ? 'tab--active' : ''}`}
            onClick={() => { setType('expense'); setCategory('food') }}
          >
            💸 Expense
          </button>
          <button
            type="button"
            className={`tab ${type === 'income' ? 'tab--active' : ''}`}
            onClick={() => { setType('income'); setCategory('salary') }}
          >
            💰 Income
          </button>
        </div>

        {/* Amount */}
        <div className="input-group">
          <label>Amount (₹)</label>
          <input
            className="input"
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            min="1"
            required
            autoFocus
            style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem' }}
          />
        </div>

        {/* Category */}
        <div className="input-group">
          <label>Category</label>
          <select className="select" value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{CATEGORIES[cat].icon} {CATEGORIES[cat].name}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="input-group">
          <label>Description (optional)</label>
          <input
            className="input"
            type="text"
            placeholder="e.g., Lunch at cafe"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        {/* Date */}
        <div className="input-group">
          <label>Date</label>
          <input
            className="input"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: 8 }}>
          {type === 'expense' ? '💸' : '💰'} Add {type === 'expense' ? 'Expense' : 'Income'}
        </button>
      </form>
    </Modal>
  )
}
