import { useState, useEffect } from 'react'
import { fetchOrders } from '../mockApi'

/*
  Skeleton Loading Row
  Shows shimmer placeholders while data is being fetched
*/
function SkeletonRow() {
  return (
    <tr>
      {[40, 130, 180, 90, 80, 90].map((w, i) => (
        <td key={i} style={{ padding: '16px 20px' }}>
          <div
            style={{
              width: w,
              height: 13,
              borderRadius: 6,
              background:
                'linear-gradient(90deg, var(--surface-2) 25%, var(--border) 50%, var(--surface-2) 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.4s infinite',
            }}
          />
        </td>
      ))}
    </tr>
  )
}

/*
  SUCCESS ROW
  Displays actual order data
*/
function OrderRow({ order }) {
  const STATUS_CONFIG = {
    Delivered: { color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    Shipped: { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
    Processing: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
    Pending: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
    Cancelled: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  }

  const s = STATUS_CONFIG[order.status] || STATUS_CONFIG.Pending

  return (
    <tr>
      <td>{order.id}</td>
      <td>{order.customer}</td>
      <td>{order.product}</td>
      <td>₹{order.amount.toLocaleString()}</td>
      <td>
        <span style={{ background: s.bg, color: s.color, padding: '4px 10px', borderRadius: 20 }}>
          {order.status}
        </span>
      </td>
      <td>{order.date}</td>
    </tr>
  )
}

/*
  EMPTY STATE
  When API returns no orders
*/
function EmptyState() {
  return (
    <tr>
      <td colSpan={6}>
        <div style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 40 }}>📭</div>
          <h3>No Orders Found</h3>
          <p>You don’t have any orders yet. Create your first order to get started.</p>
        </div>
      </td>
    </tr>
  )
}

/*
  ERROR STATE
  Shows API failure message + retry option
*/
function ErrorState({ message, onRetry }) {
  return (
    <tr>
      <td colSpan={6}>
        <div style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 40 }}>⚠️</div>
          <h3>Something went wrong</h3>

          {/* Show real error */}
          <p style={{ color: 'red' }}>{message}</p>

          {/* Retry API call */}
          <button onClick={onRetry} style={{ marginTop: 10 }}>
            Retry
          </button>
        </div>
      </td>
    </tr>
  )
}

/*
  MAIN DASHBOARD COMPONENT
  Handles all 4 UX states:
  Loading, Success, Empty, Error
*/
export default function OrdersDashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch orders from mock API
  const loadOrders = () => {
    setLoading(true)
    setError(null)

    fetchOrders()
      .then((data) => {
        setOrders(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    loadOrders()
  }, [])

  return (
    <div style={{ padding: 30 }}>
      <h1>Orders Dashboard</h1>

      <button onClick={loadOrders}>Refresh</button>

      <table border="1" width="100%" style={{ marginTop: 20 }}>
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
          {/* 🔵 LOADING STATE */}
          {loading &&
            [...Array(5)].map((_, i) => <SkeletonRow key={i} />)}

          {/* 🔴 ERROR STATE */}
          {!loading && error && (
            <ErrorState message={error} onRetry={loadOrders} />
          )}

          {/* 🟡 EMPTY STATE */}
          {!loading && !error && orders.length === 0 && <EmptyState />}

          {/* 🟢 SUCCESS STATE */}
          {!loading &&
            !error &&
            orders.length > 0 &&
            orders.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
        </tbody>
      </table>
    </div>
  )
}