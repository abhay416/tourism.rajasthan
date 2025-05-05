import React from 'react'
import './tourcard.css';
import { Card,CardBody,Button } from 'reactstrap';
import {Link} from 'react-router-dom';
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaRupeeSign } from "react-icons/fa";
import calAvgRating from '../utils/AvgRating';
const TourCard = ({tour}) => {
  const {id,title,city,photo,price,featured,reviews}=tour;
 const{totalRating,avgRating}=calAvgRating(reviews);
  return (
    <div className='tour_card'>
      <Card>
        <div className="tour_img">
          <img src={photo} alt="tour-img" />
          {featured && <span>Featured</span>}
        </div>
        <CardBody>
        <div className="card_top d-flex align-items-center justify-content-between">
          <span className='tour_location d-flex align-items-center gap-1'><FaMapMarkerAlt />{city}</span>
          <span className='tour_rating d-flex align-items-center gap-1'><FaStar />{avgRating===0?null:avgRating} 
            {totalRating===0?"Not rated":<span>({reviews.length})</span>}
          </span>
        </div>

        <h5 className="tour_title">
          <Link to={`/tour/${id}`}>{title}</Link>
        </h5>
        <div className="card_bottom d-flex align-items-center justify-content-between mt-3">
          <h5><FaRupeeSign className='icon'/>{price} <span>/Per person</span></h5>
          <button className="btn booking_btn"><Link to={`/tour/${id}`}>Book Now</Link>
          </button>
        </div>
      </CardBody>
      </Card>
      
    </div>
  )
}

export default TourCard
