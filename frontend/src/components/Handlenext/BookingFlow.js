

// // import React, { useState } from "react";
// // import "./bookingflow.css"; // External CSS link

// // const BookingFlow = () => {
// //   const [step, setStep] = useState(1);
// //   const [contactDetails, setContactDetails] = useState({
// //     firstName: "",
// //     lastName: "",
// //     email: "",
// //     phone: "",
// //   });

// //   const handleChange = (e) => {
// //     setContactDetails({
// //       ...contactDetails,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleNext = () => {
// //     setStep(2);
// //   };

// //   const handleEdit = () => {
// //     setStep(1);
// //   };

// //   return (
// //     <div className="booking-container1">
// //       {/* Contact Details */}
// //       <div className="section">
// //         <div className="section-header">
// //           <div className="section-number">1</div>
// //           <h2>Contact Details</h2>
// //           {step === 2 && <button className="edit-button" onClick={handleEdit}>Edit</button>}
// //         </div>

// //         {step === 1 ? (
// //           <div className="contact-form">
// //             <p>We'll use this information to send you confirmation and updates about your booking.</p>
// //             <div className="form-group">
// //               <label>First Name *</label>
// //               <input
// //                 type="text"
// //                 name="firstName"
// //                 value={contactDetails.firstName}
// //                 onChange={handleChange}
// //                 required
// //               />
// //               <label>Last Name *</label>
// //               <input
// //                 type="text"
// //                 name="lastName"
// //                 value={contactDetails.lastName}
// //                 onChange={handleChange}
// //                 required
// //               />
// //             </div>
// //             <div className="form-group">
// //               <label>Email *</label>
// //               <input
// //                 type="email"
// //                 name="email"
// //                 value={contactDetails.email}
// //                 onChange={handleChange}
// //                 required
// //               />
// //             </div>
// //             <div className="form-group">
// //               <label>Phone Number *</label>
// //               <div className="phone-input">
// //                 <span>+91</span>
// //                 <input
// //                   type="text"
// //                   name="phone"
// //                   value={contactDetails.phone}
// //                   onChange={handleChange}
// //                   required
// //                 />
// //               </div>
// //             </div>
// //             <button className="next-button" onClick={handleNext}>Next</button>
// //           </div>
// //         ) : (
// //           <div className="contact-summary">
// //             <p><strong>{contactDetails.firstName} {contactDetails.lastName}</strong></p>
// //             <p>Email: {contactDetails.email}</p>
// //             <p>Phone: {contactDetails.phone}</p>
// //           </div>
// //         )}
// //       </div>

// //       {/* Payment Details */}
// //       {step === 2 && (
// //         <div className="section">
// //           <div className="section-header">
// //             <div className="section-number">2</div>
// //             <h2>Payment Details</h2>
// //           </div>

// //           <div className="payment-methods">
// //             <label>
// //               <input type="radio" name="payment" /> Credit/Debit Card
// //             </label>
// //             <label>
// //               <input type="radio" name="payment" /> Google Pay
// //             </label>
// //           </div>

// //           <div className="total-price">
// //             <h3>Total Price: ₹5,249.74</h3>
// //             <p>🕒 Free cancellation before 9:00 am on 12 May (tour local time)</p>
// //           </div>

// //           <button className="book-button">Book Now</button>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default BookingFlow;

// import React, { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import "./bookingflow.css";

// const BookingFlow = () => {
//   const { state } = useLocation();
//   const { totalPerPerson, selectedOption, total } = state || {};

//   const [step, setStep] = useState(1);
//   const [contactDetails, setContactDetails] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//   });

//   const handleChange = (e) => {
//     setContactDetails({
//       ...contactDetails,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleNext = () => {
//     setStep(2);
//   };

//   const handleEdit = () => {
//     setStep(1);
//   };

//   return (
//     <div className="booking-container1">
//       {/* Contact Details */}
//       <div className="section">
//         <div className="section-header">
//           <div className="section-number">1</div>
//           <h2>Contact Details</h2>
//           {step === 2 && <button className="edit-button" onClick={handleEdit}>Edit</button>}
//         </div>

//         {step === 1 ? (
//           <div className="contact-form">
//             <p>We'll use this information to send you confirmation and updates about your booking.</p>
//             <div className="form-group">
//               <label>First Name *</label>
//               <input
//                 type="text"
//                 name="firstName"
//                 value={contactDetails.firstName}
//                 onChange={handleChange}
//                 required
//               />
//               <label>Last Name *</label>
//               <input
//                 type="text"
//                 name="lastName"
//                 value={contactDetails.lastName}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="form-group">
//               <label>Email *</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={contactDetails.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="form-group">
//               <label>Phone Number *</label>
//               <div className="phone-input">
//                 <span>+91</span>
//                 <input
//                   type="text"
//                   name="phone"
//                   value={contactDetails.phone}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>
//             <button className="next-button" onClick={handleNext}>Next</button>
//           </div>
//         ) : (
//           <div className="contact-summary">
//             <p><strong>{contactDetails.firstName} {contactDetails.lastName}</strong></p>
//             <p>Email: {contactDetails.email}</p>
//             <p>Phone: {contactDetails.phone}</p>
//           </div>
//         )}
//       </div>

//       {/* Payment Details */}
//       {step === 2 && (
//         <div className="section">
//           <div className="section-header">
//             <div className="section-number">2</div>
//             <h2>Payment Details</h2>
//           </div>

//           <div className="payment-methods">
//             <label>
//               <input type="radio" name="payment" /> Credit/Debit Card
//             </label>
//             <label>
//               <input type="radio" name="payment" /> Google Pay
//             </label>
//           </div>

//           {/* Price breakdown */}
//           <div className="booking-price-breakdown">
//             {/* <p>₹{totalPerPerson.toLocaleString("en-IN")} × {selectedOption ? selectedOption.label : 'N/A'} = ₹{totalPerPerson.toLocaleString("en-IN")}</p>
//             <p>Vehicle Rent: ₹{selectedOption ? selectedOption.rent.toLocaleString("en-IN") : 'N/A'}</p> */}
//             <p><strong>Total Price: ₹{total.toLocaleString("en-IN")}</strong></p>
//           </div>

//           <button className="book-button">Book Now</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BookingFlow;

// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
// import { format } from "date-fns";
// import "./bookingflow.css";

// const BookingFlow = () => {
//   const { state } = useLocation();
//   const { totalPerPerson, selectedOption, total, selectedDate, travellers, selectedTime } = state || {};

//   const [step, setStep] = useState(1);
//   const [contactDetails, setContactDetails] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//   });

//   const handleChange = (e) => {
//     setContactDetails({
//       ...contactDetails,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleNext = () => {
//     setStep(2);
//   };

//   const handleEdit = () => {
//     setStep(1);
//   };

//   if (!state) {
//     return <div>Invalid Booking. Please start again.</div>;
//   }

//   return (
//     <div className="booking-flow-wrapper">
//       {/* Left Side: Booking Steps */}
//       <div className="booking-container1">
//         {/* Contact Details */}
//         <div className="section">
//           <div className="section-header">
//             <div className="section-number">1</div>
//             <h2>Contact Details</h2>
//             {step === 2 && (
//               <button className="edit-button" onClick={handleEdit}>
//                 Edit
//               </button>
//             )}
//           </div>

//           {step === 1 ? (
//             <div className="contact-form">
//               <p>We'll use this information to send you confirmation and updates about your booking.</p>
//               <div className="form-group">
//                 <label>First Name *</label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={contactDetails.firstName}
//                   onChange={handleChange}
//                   required
//                 />
//                 <label>Last Name *</label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={contactDetails.lastName}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Email *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={contactDetails.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Phone Number *</label>
//                 <div className="phone-input">
//                   <span>+91</span>
//                   <input
//                     type="text"
//                     name="phone"
//                     value={contactDetails.phone}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>
//               </div>
//               <button className="next-button" onClick={handleNext}>
//                 Next
//               </button>
//             </div>
//           ) : (
//             <div className="contact-summary">
//               <p><strong>{contactDetails.firstName} {contactDetails.lastName}</strong></p>
//               <p>Email: {contactDetails.email}</p>
//               <p>Phone: {contactDetails.phone}</p>
//             </div>
//           )}
//         </div>

//         {/* Payment Details */}
//         {step === 2 && (
//           <div className="section">
//             <div className="section-header">
//               <div className="section-number">2</div>
//               <h2>Payment Details</h2>
//             </div>

//             <div className="payment-methods">
//               <label>
//                 <input type="radio" name="payment" /> Credit/Debit Card
//               </label>
//               <label>
//                 <input type="radio" name="payment" /> Google Pay
//               </label>
//             </div>

//             <div className="payment-summary">
//               <h3>Total Price: ₹{total.toLocaleString("en-IN")}</h3>
//               <p>🕒 Free cancellation before {selectedDate ? format(new Date(selectedDate), "dd MMM") : "-"}</p>
//             </div>

//             <button className="book-button">Book Now</button>
//           </div>
//         )}
//       </div>

//       {/* Right Side: Booking Summary Card */}
//       <div className="booking-summary-card">
//         <h3>Your Booking Summary</h3>
//         <div className="summary-item">
//           <strong>Date:</strong> {selectedDate ? format(new Date(selectedDate), "dd MMM yyyy") : "-"}
//         </div>
//         <div className="summary-item">
//           <strong>Travellers:</strong> {travellers || "-"}
//         </div>
//         <div className="summary-item">
//           <strong>Vehicle:</strong> {selectedOption?.label || "-"}
//         </div>
//         <div className="summary-item">
//           <strong>Time Slot:</strong> {selectedTime || "-"}
//         </div>
//         <div className="summary-item">
//           <strong>Tour Price:</strong> ₹{totalPerPerson?.toLocaleString("en-IN")}
//         </div>
//         <div className="summary-item">
//           <strong>Vehicle Rent:</strong> ₹{selectedOption?.rent?.toLocaleString("en-IN")}
//         </div>
//         <div className="summary-item total">
//           <strong>Total:</strong> ₹{total?.toLocaleString("en-IN")}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingFlow;

import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { format } from "date-fns";
import "./bookingflow.css";

const BookingFlow = () => {
  const { state } = useLocation();
  const { photo, totalPerPerson, selectedOption, total, selectedDate, travellers, selectedTime } = state || {};

  const [step, setStep] = useState(1);
  const [contactDetails, setContactDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setContactDetails({
      ...contactDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    setStep(2);
  };

  const handleEdit = () => {
    setStep(1);
  };

  if (!state) {
    return <div>Invalid Booking. Please start again.</div>;
  }

  return (
    <div className="booking-flow-wrapper">
      {/* Left Side: Booking Steps */}
      <div className="booking-container1">
        {/* Contact Details Section */}
        <div className="section">
          <div className="section-header">
            <div className="section-number">1</div>
            <h2>Contact Details</h2>
            {step === 2 && (
              <button className="edit-button" onClick={handleEdit}>
                Edit
              </button>
            )}
          </div>

          {step === 1 ? (
            <div className="contact-form">
              <p>We'll use this information to send you confirmation and updates about your booking.</p>
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={contactDetails.firstName}
                  onChange={handleChange}
                  required
                />
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={contactDetails.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={contactDetails.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <div className="phone-input">
                  <span>+91</span>
                  <input
                    type="text"
                    name="phone"
                    value={contactDetails.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <button className="next-button" onClick={handleNext}>
                Next
              </button>
            </div>
          ) : (
            <div className="contact-summary">
              <p><strong>{contactDetails.firstName} {contactDetails.lastName}</strong></p>
              <p>Email: {contactDetails.email}</p>
              <p>Phone: {contactDetails.phone}</p>
            </div>
          )}
        </div>

        {/* Payment Details */}
        {step === 2 && (
          <div className="section">
            <div className="section-header">
              <div className="section-number">2</div>
              <h2>Payment Details</h2>
            </div>

            <div className="payment-methods">
              <label>
                <input type="radio" name="payment" /> Credit/Debit Card
              </label>
              <label>
                <input type="radio" name="payment" /> Google Pay
              </label>
            </div>

            <div className="payment-summary">
              <h3>Total Price: ₹{total.toLocaleString("en-IN")}</h3>
              <p>🕒 Free cancellation before {selectedDate ? format(new Date(selectedDate), "dd MMM") : "-"}</p>
            </div>

            <button className="book-button">Book Now</button>
          </div>
        )}
      </div>

      {/* Right Side: Booking Summary Card */}
      <div className="booking-summary-card">
        <h3>Your Booking Summary</h3>

        <div className="summary-item">
          <strong>Date:</strong> {selectedDate ? format(new Date(selectedDate), "dd MMM yyyy") : "-"}
        </div>
        <div className="summary-item">
          <strong>Travellers:</strong> {travellers || "-"}
        </div>
        <div className="summary-item">
          <strong>Vehicle:</strong> {selectedOption?.label || "-"}
        </div>
        <div className="summary-item">
          <strong>Time Slot:</strong> {selectedTime || "-"}
        </div>
        <div className="summary-item">
          <strong>Tour Price:</strong> ₹{totalPerPerson?.toLocaleString("en-IN")}
        </div>
        <div className="summary-item">
          <strong>Vehicle Rent:</strong> ₹{selectedOption?.rent?.toLocaleString("en-IN")}
        </div>
        <div className="summary-item total">
          <strong>Total:</strong> ₹{total?.toLocaleString("en-IN")}
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
