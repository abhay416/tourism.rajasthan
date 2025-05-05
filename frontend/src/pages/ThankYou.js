import React from 'react'
import {Container, Row,Col,Button} from 'reactstrap';
import { Link } from 'react-router-dom';
import '../styles/thank-you.css';
import { FaCheckCircle } from "react-icons/fa";
const ThankYou = () => {
  return (
    <div className="section">
      <Container>
        <Row>
          <Col lg='12' className='pt-5 text-center'>
            <div className="thank_you">
              <span><FaCheckCircle/></span>
              <h1 className="mb-3 fw-semibold">Thank You</h1>
              <h3 className="mb-3">Your tour is booked.</h3>
              <Button className='btn primary_btn w-25'><Link to='/home'>Back to Home</Link></Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default ThankYou
