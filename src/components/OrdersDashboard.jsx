import { useState, useEffect } from 'react'
import { fetchOrders } from '../mockApi'

// Skeleton Row
function SkeletonRow() {
  return (
    <tr>
      {[40, 130, 180, 90, 80, 90].map((w, i) => (
        <td key={i} style={{ padding: '16px 20px' }}>
          <div style={{
            width: w,
            height: 13,
            borderRadius: 6,
            background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--border) 50%, var(--surface-2) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.4s infinite',
          }} />
        </td>
      ))}
    </tr>
  )
}

// Order Row
function OrderRow({ order }) {
  const STATUS_CONFIG = {
    Delivered:  { color: '#10b981', bg: 'rgba(16,185,129,0.12)', dot: '#10b981' },
    Shipped:    { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', dot: '#3b82f6' },
    Processing: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', dot: '#f59e0b' },
    Pending:    { color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)', dot: '#8b5cf6' },
    Cancelled:  { color: '#ef4444', bg: 'rgba(239,68,68,0.12)', dot: '#ef4444' },
  }

  const s = STATUS_CONFIG[order.status] || STATUS_CONFIG.Pending

  return (
    <tr>
      <td style={{ padding: '15px 20px', fontFamily: 'var(--mono)', color: 'var(--accent)' }}>{order.id}</td>
      <td style={{ padding: '15px 20px' }}>{order.customer}</td>
      <td style={{ padding: '15px 20px' }}>{order.product}</td>
      <td style={{ padding: '15px 20px' }}>₹{order.amount.toLocaleString()}</td>
      <td style={{ padding: '15px 20px' }}>
        <span style={{ background: s.bg, color: s.color, padding: '4px 10px', borderRadius: 20 }}>
          {order.status}
        </span>
      </td>
      <td style={{ padding: '15px 20px' }}>{order.date}</td>
    </tr>
  )
}

// Empty State
function EmptyState() {
  return (
    <tr>
      <td colSpan={6}>
        <div style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 50 }}>📭</div>
          <h3>No Orders Found</h3>
          <p style={{ color: 'gray' }}>
            You don’t have any orders yet. Once customers place orders, they’ll appear here.
          </p>
          <button style={{ marginTop: 10, padding: '10px 20px' }}>
            Create First Order
          </button>
        </div>
      </td>
    </tr>
  )
}

// Error State
function ErrorState({ message, onRetry }) {
  return (
    <tr>
      <td colSpan={6}>
        <div style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 50 }}>⚠️</div>
          <h3>Error Loading Orders</h3>
          <p style={{ color: 'red' }}>{message}</p>
          <button onClick={onRetry} style={{ marginTop: 10, padding: '10px 20px' }}>
            Retry
          </button>
        </div>
      </td>
    </tr>
  )
}

// Main Component
export default function OrdersDashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadOrders = () => {
    setLoading(true)
    setError(null)

    fetchOrders()
      .then(data => {
        setOrders(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadOrders()
  }, [])

  const totalRevenue = orders.reduce((s, o) => s + o.amount, 0)

  return (
    <div style={{ padding: 40 }}>
      <h1>Orders Dashboard</h1>
      <button onClick={loadOrders}>Refresh</button>

      <p>Total Revenue: ₹{loading ? '...' : totalRevenue}</p>

      <table border="1" cellPadding="10" style={{ width: '100%', marginTop: 20 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
          ) : error ? (
            <ErrorState message={error} onRetry={loadOrders} />
          ) : orders.length === 0 ? (
            <EmptyState />
          ) : (
            orders.map(order => (
              <OrderRow key={order.id} order={order} />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}