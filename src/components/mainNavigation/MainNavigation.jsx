import Logo from "../../shared/logo/Logo"
import HamburgerIcon from "../../shared/hamburgerIcon/HamburgerIcon"
import "../Navigation.css"
import { NavLink, Form, useRouteLoaderData } from "react-router-dom"


function MainNavigation({ handleClick , isMainMobileMenuOpen }) {

  const tokenObj = useRouteLoaderData('root');
  const token = tokenObj.token;
  const userRole = tokenObj.user_role;
  return (
    <>
      <div className="navbar">
        <div className="navbar__container">
          <Logo />
          <div className="navbar__menu">
            <ul className="navbar__menu-list">
              {token && 
              <>
                {
                  userRole === 'employee' ? '' : <li className="navbar__menu-item"><NavLink className='navbar__menu-link' to="/employees" target="_self">Employees</NavLink></li>
                }
                <li className="navbar__menu-item"><NavLink className='navbar__menu-link' to="/customers" target="_self">Customers</NavLink></li>
                <li className="navbar__menu-item"><NavLink className='navbar__menu-link' to="/vehicles" target="_self">Vehicle</NavLink></li>
                <li className="navbar__menu-item"><NavLink className='navbar__menu-link' to="/locations" target="_self">Location</NavLink></li>
                {
                   userRole === 'employee' ? '' : <li className="navbar__menu-item"><NavLink className='navbar__menu-link' to="/transactions" target="_self">Transactions</NavLink></li>

                }
                <li className="navbar__menu-item"><NavLink className='navbar__menu-link' to="/"target="_self">Home</NavLink></li>
              </>
              }
              <li>
                  <Form action={token ? '/logout' : '/auth'} method='post'>
                      <button className='btn'>{token ? 'Logout' : 'Login'}</button>
                  </Form>
              </li>
            </ul>
          </div>
          <div className="navbar__mobile-menu">
            <HamburgerIcon handleClick={handleClick}/>
              <div className={isMainMobileMenuOpen ? "navbar__mobile-menu-items active" : "navbar__mobile-menu-items "}>
                  <ul className="navbar__mobile-menu-list">
                    {
                      token && <>
                      <li className="navbar__mobile-menu-item"><NavLink className='navbar__mobile-menu-link'to="/employees" target="_self">Employees</NavLink></li>
                      <li className="navbar__mobile-menu-item"><NavLink className='navbar__mobile-menu-link'to="/customers" target="_self">Customers</NavLink></li>
                      <li className="navbar__mobile-menu-item"><NavLink className='navbar__mobile-menu-link'to="/vehicles" target="_self">Vehicles</NavLink></li>
                      <li className="navbar__mobile-menu-item"><NavLink className='navbar__mobile-menu-link'to="/locations" target="_self">Locations</NavLink></li>
                      <li className="navbar__mobile-menu-item"><NavLink className='navbar__mobile-menu-link'to="/transactions" target="_self">Transactions</NavLink></li>
                      <li className="navbar__mobile-menu-item"><NavLink className='navbar__mobile-menu-link'to="/"target="_self">Home</NavLink></li>     
                      </>
                    }
                      <li>
                        <Form action={token ? '/logout' : '/auth'} method='post'>
                          <button className='btn'>{token ? 'Logout' : 'Login'}</button>
                        </Form>
                      </li>
                  </ul>
              </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MainNavigation