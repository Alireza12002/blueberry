import a from '../assets/image.png' 
import './card.css'
const Card = () => {
  return (
    <div className='card'>
        <img className='card-image' src={a}/>
    </div>
  )
}

export default Card