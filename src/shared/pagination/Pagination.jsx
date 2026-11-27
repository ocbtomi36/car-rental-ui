import './Pagination.css';
import { Link } from 'react-router-dom';

function Pagination({ setCurrentPage ,currentPage, totalPages }) {

  return (
    <div className='arrows container'>
        <button className='btn' disabled={currentPage == 1} onClick={() => setCurrentPage(currentPage - 1)}>Prev</button>
        <button className='btn' disabled={currentPage == totalPages } onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
    </div>
  )
}

export default Pagination