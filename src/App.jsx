import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './pages/RootLayout';
import CustomerRootLayout from './pages/users/customers/CustomerRoot';
import EmployeesRootLayout from './pages/users/employees/EmployeeRoot';
import VehiclesRootLayout from './pages/vehicles/VehiclesRoot';
import TransactionsRootLayout from './pages/transactions/TransactionsRoot';
import LocationsRootLayout from './pages/locations/LocationRoot';
import Authentication, {action as authAction} from './pages/authentication/Authentication';
import CustomerPage, {loader as customerLoader} from './pages/users/customers/Customers';
import CustomerDetail, {loader as customerDetailLoader} from './pages/users/customers/CustomerDetail';
import NewCustomerPage from './pages/users/customers/NewCustomer';
import { action as manipulateCustomerAction } from './components/customer/CustomerForm'
import EmployeePage, {loader as employeeLoader} from './pages/users/employees/Employees';
import EmployeeDetail, {loader as employeeDetailLoader} from './pages/users/employees/EmployeeDetail';
import NewEmployeePage from './pages/users/employees/NewEmployee';
import { action as manipulateEmployeeAction } from './components/employee/EmployeeForm'
import VehiclesPage, {loader as vehicleLoader} from './pages/vehicles/Vehicles';
import VehicleDetail, {loader as vehicleDetailLoader} from './pages/vehicles/VehicleDetail';
import NewVehiclePage from './pages/vehicles/NewVehicle';
import { action as manipulateVechicleAction } from './components/vehicle/VehicleForm';
import TransactionsPage, {loader as transactionLoader} from './pages/transactions/Transactions';
import LocationPage, {loader as locationLoader} from './pages/locations/Locations';
import LocationDetail, {loader as locationDetailLoader} from './pages/locations/LocationDetail';
import NewLocationPage from './pages/locations/NewLocation'
import { action as manipulateLocationAction } from './components/location/LocationForm'
import HomePage from './pages/home/Home';
import ErrorPage from './pages/Error';
import EditCustomer from './pages/users/customers/EditCustomer';
import EditEmployee from './pages/users/employees/EditEmployee';
import EditVehicle from './pages/vehicles/EditVehicle';
import EditLocation from './pages/locations/EditLocation';
import { action as manipulateTransactionAction } from './components/transaction/TransActionVehicle';
import NewTransaction from './pages/transactions/NewTransaction';
import { action as logoutAction } from '../util/auth';
import { tokenLoader } from '../util/auth';



 
const router = createBrowserRouter([
  { path: '/', 
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    loader: tokenLoader,
    id:'root',
    children: [
      { index: true, element: <HomePage />},
      {
        path:'auth',
        element:<Authentication />,
        action: authAction
      },
      {
        path:'logout',
        action: logoutAction
      },
      {
        path:'customers',
        element:<CustomerRootLayout />,
        children: [
          {index: true, element: <CustomerPage />, loader: customerLoader},
          {
            path: ':customerId',
            id: 'customer-detail',
            loader: customerDetailLoader,
            children: [
              { index: true, element: <CustomerDetail /> },
              { path: 'edit', element: <EditCustomer />, action: manipulateCustomerAction}
            ]
          },
          {
            path:'new', element: <NewCustomerPage />, action: manipulateCustomerAction
          }
        ]
      },
      {
        path:'employees',
        element:<EmployeesRootLayout />,
        children: [
          {index: true, element: <EmployeePage />, loader: employeeLoader},
          {
            path: ':employeeId',
            id: 'employee-detail',
            loader: employeeDetailLoader,
            children: [
              { index: true, element: <EmployeeDetail />},
              { path: 'edit', element: <EditEmployee />, action: manipulateEmployeeAction}
            ]
          },
          {
            path:'new', element: <NewEmployeePage />, action: manipulateEmployeeAction
          }
        ]
      },
      {
        path:'vehicles',
        element:<VehiclesRootLayout />,
        children: [
          {index: true, element: <VehiclesPage />, loader: vehicleLoader},
          {
            path: ':idcar',
            loader: vehicleDetailLoader,
            id: 'vehicle-detail',
            children: [
              {index: true, element: <VehicleDetail />},
              {path:'edit', element: <EditVehicle />, loader: locationLoader, action: manipulateVechicleAction},
              {path:'options', element: <NewTransaction />, action: manipulateTransactionAction }
            ]
          },
          {
            path:'new', element: <NewVehiclePage />, loader: locationLoader, action: manipulateVechicleAction
          }
        ]
      },
      {
        path:'transactions',
        element:<TransactionsRootLayout />,
        children: [
          {index: true, element: <TransactionsPage />, loader: transactionLoader}
        ]
      },
      {
        path:'locations',
        element:<LocationsRootLayout />,
        children: [
          {index: true, element: <LocationPage />, loader: locationLoader},
          {
            path:':locationId',
            loader: locationDetailLoader,
            id: 'location-detail',
            children: [
              { index: true, element: <LocationDetail /> },
              { path: 'edit', element: <EditLocation />, action: manipulateLocationAction}
            ]
          },
          {
            path:'new', element: <NewLocationPage />, action: manipulateLocationAction
          }
        ]
      }
    ]},

])

function App() {
  
  return (
    <RouterProvider router={router} />
  )
}
export default App
