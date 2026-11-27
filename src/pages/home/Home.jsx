import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="main-content">
        <Link className="main-content__btn login-btn" to="auth" target="_self">Login</Link>
    </div>
  )
}

export default Home