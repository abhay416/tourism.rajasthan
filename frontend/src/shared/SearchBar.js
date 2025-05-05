import React, { useRef } from 'react'
import './searchbar.css';
import { Col,Form,FormGroup } from 'reactstrap';
import { FaMapMarkerAlt } from "react-icons/fa";
import { RiPinDistanceLine } from "react-icons/ri";
import { MdGroupAdd } from "react-icons/md";
import { IoSearch } from "react-icons/io5";

const SearchBar = () => {
  const locationRef=useRef('');
  const distanceRef=useRef('0');
  const maxGroupSizeRef=useRef('0');

  const searchHanddler=()=>{
    const location=locationRef.current.value;
    const distance=distanceRef.current.value;
    const groupSize=maxGroupSizeRef.current.value;
    if(location==='' || distance==='' || groupSize===''){
      return alert("All fields are required");
    }
  }
  return <Col lg='12'>
    <div className="search_bar">
      <Form className='d-flex align-items-center gap-4'>
      <FormGroup className='d-flex gap-3 form_group form_group-fast'>
        <span><FaMapMarkerAlt /></span>
        <div>
        <h6>Location</h6>
        <input type="text " placeholder='Where are you going?' ref={locationRef} />
        </div>
      </FormGroup>
      <FormGroup className='d-flex gap-3 form_group form_group-fast'>
        <span><RiPinDistanceLine /></span>
        <div>
        <h6>Distance</h6>
        <input type="number " placeholder='Distance k/m?' ref={distanceRef} />
        </div>
      </FormGroup>
      <FormGroup className='d-flex gap-3 form_group form_group-fast'>
        <span><MdGroupAdd /></span>
        <div>
        <h6>Max People</h6>
        <input type="number " placeholder='0' ref={maxGroupSizeRef} />
        </div>
      </FormGroup>

      <span className='search_icon' type="submit" onClick={searchHanddler}><IoSearch /> </span>
      </Form>
    </div>
  </Col>
}

export default SearchBar;
