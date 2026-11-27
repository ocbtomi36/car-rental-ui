import { Outlet } from "react-router-dom";
import SubNavigation from "../../components/subNavigation/SubNavigation";
import { useState } from "react";

function LocationRoot() {

    const navbarHeadlineText = "Location Management";
        const menuItems = [
            {
                id: '1',
                to: '',
                title: 'List All Locations',
                end: true
            },
            {
                id: '2',
                to: 'new',
                title: 'Add New Location'
            },
        ];
        const [menuOpen, setMenuOpen] = useState(false);
            const handleClick = () => {
                setMenuOpen(prev => !prev);
        }

  return (
    <>
        <SubNavigation handleClick={handleClick} navbarHeadlineText={navbarHeadlineText} menuItems={menuItems} menuOpen={menuOpen}/>
        <Outlet />
    </>
  )
}

export default LocationRoot