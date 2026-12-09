import './Home.css';
import { Link, useRouteLoaderData } from 'react-router-dom';

function Home() {

  const token = useRouteLoaderData('root');

  return (
    <div className="main-content">
        {
          !token && 
            <Link className="main-content__btn login-btn" to="auth" target="_self">Login</Link>
        }
    </div>
  )
}

export default Home