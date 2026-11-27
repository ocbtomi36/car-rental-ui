import CustomerForm from "../../../components/customer/CustomerForm"

function NewCustomer() {
  return (
    <>
        <CustomerForm method={"POST"}/>
    </>
  )
}

export default NewCustomer