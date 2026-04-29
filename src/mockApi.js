// Simulates API behavior
export const SIMULATE = 'success'

const MOCK_ORDERS = [
  { id: 'ORD-1', customer: 'Anika', product: 'Keyboard', amount: 5000, status: 'Delivered', date: '2024-12-01' },
]

export function fetchOrders() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (SIMULATE === 'success') resolve(MOCK_ORDERS)
      if (SIMULATE === 'empty') resolve([])
      if (SIMULATE === 'error') reject(new Error('Server Error'))
    }, 1500)
  })
}