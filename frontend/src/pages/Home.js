import React from 'react'
import '../styles/home.css';
import{Container, Row,Col} from 'reactstrap';
import heroImg from '../assets/images/hero-img011.jpg';
import heroImg02 from '../assets/images/hero-img012.jpg';
import heroVideo from '../assets/images/hero-video.mp4';
import worldImg from '../assets/images/world.png';
import experienceImg from '../assets/images/experience.png';
import MasnoryImages from '../components/ImagesGallery/MasnoryImages';
import Testimonial from '../components/Testimonial/Testimonial';

import Subtitle from '../shared/Subtitle';
import SearchBar from '../shared/SearchBar';
import ServiceList from '../services/ServiceList';
import FeaturedTourList from '../components/Featuredtours/FeaturedTourList';
import Newsletter from '../shared/Newsletter';
const Home = () => {
  return <>
  {/* Hero section start */}
    <section>
      <Container>
        <Row>
          <Col lg='6'>
            <div className="hero_content">
              <div className="hero_subtitle d-flex align-items-center">
              <div><Subtitle className='hero-title' subtitle={'Know Before You Go'}/></div>
              <div><img src={worldImg} alt="" /></div>
              </div>
              <h1>Traveling opens the door to creating <span className='highlight'>memories</span></h1>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam quidem voluptatum doloribus molestiae quos obcaecati, inventore, adipisci deleniti beatae consectetur commodi, numquam neque quis ullam a illum. Quis, numquam eligendi.</p>
            </div>
          </Col>

          <Col lg='2'>
            <div className="hero_img_box">
              <img src={heroImg} alt="" />
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero_img_box mt-4">
              <video src={heroVideo} alt="" controls autoPlay/>
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero_img_box mt-5">
              <img src={heroImg02} alt="" />
            </div>
          </Col>

          <SearchBar/>
        </Row>
      </Container>
    </section>

    {/* Hero section end */}
    <section>
      <Container>
        <Row>
          <Col lg='3'>
            <h5 className='services_subtitle'>What we serve</h5>
            <h2 className='services_title'>We offer our best services</h2>
          </Col>

          {/* service list */}
          <ServiceList/>
        </Row>
      </Container>
    </section>

    {/* FEATURE TOUR SECTION START */}
    <section>
      <Container>
        <Row>
          <Col lg='12' className='mb-3'>
            <Subtitle subtitle={'Explore'}/>
            <h2>
              <div className="featured_tour_title">
                Our featured tours
              </div>
            </h2>
          </Col>

          <FeaturedTourList 
          />
        </Row>
      </Container>
    </section>
    {/* FEATURE TOUR SECTION END */}

    {/* Experience Section start */}
    <section>
      <Container>
      <Row>
        <Col lg='6'>
          <div className="experience_content">
            <Subtitle subtitle={'Experience'}/>
            <h2>With our all experience <br />We will serve you</h2>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br /> Ipsam, velit, hic tempora inventore suscript unde</p>
          </div>

          <div className="counter_wrapper d-flex align-items-center gap-3">
            <div className="counter_box">
              <span>12k+</span>
              <h6>Successfull trip</h6>
            </div>
            <div className="counter_box">
              <span>2k+</span>
              <h6>Regular clients</h6>
            </div>
            <div className="counter_box">
              <span>15</span>
              <h6>Years experience</h6>
            </div>
          </div>
        </Col>
        <Col lg='6'>
          <div className="experience_img">
            <img src={experienceImg} alt="" />
          </div>
        </Col>
      </Row>
      </Container>
    </section>
    {/* Experience Section end */}

    {/* gallary section start */}
    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <Subtitle subtitle={'Gallary'}/>
            <h2 className='gallary_title'>Visit our customers tour gallery</h2>
          </Col>

          <Col lg='12'>
            <MasnoryImages/>
          </Col>
        </Row>
      </Container>
    </section>
    {/* gallary section end */}

    {/* testimonial section start */}
    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <Subtitle subtitle={'Fans Love'}/>
            <h2 className='testimonial_title'>What our fans say about us</h2>
          </Col>
          <Col lg='12'>
            <Testimonial/>
          </Col>
        </Row>
      </Container>
    </section>
    {/* testimonial section end */}

    {/* newsletter section start */}
    <Newsletter/>
  </>
}

export default Home
