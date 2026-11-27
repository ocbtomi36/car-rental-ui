import './Detail.css'
import DetailItem from './DetailItem'
import { Link } from 'react-router-dom'

function DetailComponent({title, detailItems}) {
  return (
    <article className="card-detail container">
        <div className="card-detail__header">
            <h2>{title}</h2>
        </div>
        <div className="card-detail__data">
            {detailItems.map((item, index) => (
                <DetailItem key={index} label={item.label} data={item.value}/>
            ))}
        </div>
        <Link to="edit" className="card-detail__btn login-btn"><p>Edit</p></Link>
    </article>
  )
}

export default DetailComponent