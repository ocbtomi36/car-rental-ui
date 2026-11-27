import CustomerItem from "../customer/CustomerItem"
import './UsersList.css'

function UsersList({users, entity}) {

  if(!users || users.length === 0) {
    return <div className="no-data container">
      <p className="hint">There is no {entity} to display</p>
    </div>
  }
  
  return (
    <>
      {entity === 'customers' && (
      <div className="card-container container">
        {users.map((item) => (
          <CustomerItem key={item.iduser} item={item} />
        ))}
      </div>
      )}
      {entity === 'employees' && (
      <div className="card-container container">
        {users.map((item) => (
          <CustomerItem key={item.iduser} item={item} />
        ))}
      </div>
      )}
    </>
  )
}

export default UsersList