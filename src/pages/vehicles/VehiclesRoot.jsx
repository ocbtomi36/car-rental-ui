import { Outlet, useRouteLoaderData } from "react-router-dom"
import { useState } from "react"
import SubNavigation from "../../components/subNavigation/SubNavigation"

function VehiclesRoot() {
    
    const [menuOpen, setMenuOpen] = useState(false);
    const navbarHeadlineText = "Vehicle Management";
    const tokenObj = useRouteLoaderData('root');
    const userRole = tokenObj.user_role;
    const menuItems = userRole !== 'employee' ? [
        {
            id: '1',
            to: '',
            title: 'List All Vehicles',
            end: true
        },
        {
            id: '2',
            to: 'new',
            title: 'Add New Vehicles'
        },
    ] : [
         {
            id: '1',
            to: '',
            title: 'List All Vehicles',
            end: true
        }
    ];
    const handleClick = () => {
                setMenuOpen(prev => !prev);
    }



  return (
        <>
            <SubNavigation handleClick={handleClick} menuOpen={menuOpen} menuItems={menuItems} navbarHeadlineText={navbarHeadlineText}/>
            <Outlet />
        </>
  )
}

export default VehiclesRoot