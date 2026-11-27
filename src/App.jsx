import { useState } from 'react'
import './App.css'
import CustomerList from './components/CustomerList.jsx'
import ReloadPrompt from './components/ReloadPrompt.jsx'

function App() {
  const [customers, setCustomers] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadCustomers() {
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/customers')

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      setCustomers(data)
      setMessage(
        navigator.onLine
          ? 'Sample API data loaded successfully.'
          : 'Loaded from the cached API response while offline.',
      )
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Could not load the sample data.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="app">
      <header className="hero">
        <span className="eyebrow">MOBILE APPLICATION DEVELOPMENT · ITE101</span>
        <h1>React Vite PWA</h1>
        <p>
          This demo can be installed and its app files and sample API response
          are cached for offline use.
        </p>
      </header>

      <section className="demo-card" aria-labelledby="api-heading">
        <div className="directory-heading">
          <div>
            <span className="section-kicker">DIRECTORY</span>
            <h2 id="api-heading">Customers</h2>
          </div>
          <div className="directory-actions">
            <span className="customer-count">
              {customers.length} {customers.length === 1 ? 'customer' : 'customers'}
            </span>
            <button type="button" onClick={loadCustomers} disabled={loading}>
              {loading ? 'Loading…' : 'Load customers'}
            </button>
          </div>
        </div>
        <p className="status" role="status">{message}</p>
        {customers.length > 0 && (
          <CustomerList
            customers={customers}
            onRemoveCustomer={(customerId) =>
              setCustomers((current) =>
                current.filter((customer) => customer.id !== customerId),
              )
            }
          />
        )}
      </section>

      <ReloadPrompt />
    </main>
  )
}

export default App
