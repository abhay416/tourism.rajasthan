import React,{useRef,useState} from 'react'
import '../styles/tourdetails.css';
import { Container,Row,Col,Form,ListGroup } from 'reactstrap';
import { useParams } from 'react-router-dom';
// import tourData from '../assets/data/tours';
import tourData from '../assets/data/tours';
import calAvgRating from './../utils/AvgRating';
import { FaStar } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineMapsHomeWork } from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
import avatar from '../assets/images/avatar.jpg';
// import { GiPathDistance } from "react-icons/gi";
import Booking from '../components/Booking/BookingPage';
import Newsletter from '../shared/Newsletter';

const TourDetails = () => {
  const {id}=useParams();
  const reviewmsgRef=useRef();
  const [tourRating,setTourRating]=useState(null);
  //this is static data we will call our API and load our data from database
  const tour=tourData.find(tour=>tour.id===id);

  //destructure properties from our object
  const {photo,title,desc,price,mapsrc,address,reviews,city,distance,maxGroupSize}=tour;

  const {totalRating,avgRating}=calAvgRating(reviews);

  const options={Day:'numeric',month:'long',year:'numeric'};

  //submit request to the server
  const submitHandler=(e)=>{
    e.preventDefault();
    const reviewText=reviewmsgRef.current.value;
    alert(`${reviewText},${tourRating}`);
    // later will call api
  }
  return (
    <>
      <section>
        <Container>
          <Row>
            <Col lg='8'>
              <div className="tour_content">
                <img src={photo} alt="" />
              </div>
              <div className="tour_info">
                <h2>{title}</h2>

                <div className="d-flex align-items-center gap-5">
                  <span className='tour_rating d-flex align-items-center gap-1' style={{"color":'#faa935'}}><FaStar />{avgRating===0?null:avgRating} 
                    {totalRating===0?"Not rated":<span>({reviews.length})</span>}
                  </span>

                  <span ><FaMapMarkerAlt className='icon'/>{address}</span>
                </div>

                <div className="tour_extra-details">
                  <span ><MdOutlineMapsHomeWork className='icon'/>{city}</span>
                  <span ><FaRupeeSign className='icon'/>{price} Per person</span>
                  {/* <span ><GiPathDistance className='icon'/>{distance} k/m</span> */}
                  <span ><FaUserGroup className='icon'/>{maxGroupSize} People</span>
                </div>

                <h5>Description</h5>
                <p>{desc}</p>
                <div className="map mt-3">
                {mapsrc && (
                  <iframe
                    src={mapsrc}
                    width="100%"
                    height="400"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Tour Location Map"
                    style={{ border: 0, borderRadius: "10px" }}
                  ></iframe>
                )}
                </div>
              </div>
              {/* tour review section start */}
                <div className="tour_review">
                  <h4>Reviews ({reviews.length}reviews)</h4>
                </div>

                <Form onSubmit={submitHandler}>
                  <div className="d-flex align-items-center gap-3 mb-4 rating_group">
                    <span onClick={()=>setTourRating(1)}><FaStar /></span>
                    <span onClick={()=>setTourRating(2)}><FaStar /></span>
                    <span onClick={()=>setTourRating(3)}><FaStar /></span>
                    <span onClick={()=>setTourRating(4)}><FaStar /></span>
                    <span onClick={()=>setTourRating(5)}><FaStar /></span>
                  </div>
                  <div className="review_input">
                    <input type="text" ref={reviewmsgRef} placeholder='Share your thoughts' required/>
                    <button className='btn primary_btn' type='submit'>Submit</button>
                  </div>
                </Form>

                <ListGroup className='user_reviews'>
                  {reviews.map(review=>( <div className='review_item'>
                    <img src={avatar} alt="" />
                    <div className="w-100">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                        <h5>Muhib</h5>
                        <p>{new Date('07-04-2025').toLocaleDateString('en-US',options)}</p>
                        </div>
                        <span className='d-flex align-items-center'>5 <FaStar /></span>
                      </div>
                      <h6>Amazing Tour</h6>
                    </div>
                  </div>
                  ))}
                </ListGroup>
              {/* tour review section end */}
            </Col>

            
            <Col lg='4'>
              <Booking tour={tour} avgRating={avgRating} price={price}/>
            </Col>
          </Row>
        </Container>
        <Newsletter/>
      </section>
    </>
  )
};

export default TourDetails;
