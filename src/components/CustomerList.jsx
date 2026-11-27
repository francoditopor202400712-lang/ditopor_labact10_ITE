export default function CustomerList({ customers, onRemoveCustomer }) {
  return (
    <ul className="customer-list">
      {customers.map((customer) => (
        <li key={customer.id}>
          <div className="customer-details">
            <span className="customer-avatar" aria-hidden="true">
              {customer.name.charAt(0).toUpperCase()}
            </span>
            <span className="customer-name">{customer.name}</span>
          </div>
          <button
            type="button"
            className="remove-button"
            onClick={() => onRemoveCustomer(customer.id)}
            aria-label={`Remove ${customer.name}`}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}
