

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { format } from "date-fns";
// import "./booking.css";
// import { HiUserGroup } from "react-icons/hi2";

// export default function BookingPage({ price }) {
//   const navigate = useNavigate();
//   const [date, setDate] = useState(new Date());
//   const [travellers, setTravellers] = useState(1);
//   const [selectedOption, setSelectedOption] = useState("suv");
//   const [showMoreTimes, setShowMoreTimes] = useState({});
//   const [showAllOptions, setShowAllOptions] = useState(false);
//   const [selectedTime, setSelectedTime] = useState({});
//   const [errorMessage, setErrorMessage] = useState("");

//   const effectivePrice = price || 2386; // Use passed price or fallback

//   const options = [
//     {
//       id: "sedan",
//       label: "Sedan Car (1–3 pax) with Guide",
//       rent: 3800,
//       description: "Toyota Etios Car (3+1 pax): AC Toyota Etios",
//       timeSlots: ["9:00 am"],
//     },
//     {
//       id: "suv",
//       label: "SUV Car (4–6 pax) with Guide",
//       rent: 5300,
//       description: "Toyota Innova Car (4-6 pax): AC SUV Innova",
//       timeSlots: ["9:00 am"],
//     },
//     {
//       id: "van",
//       label: "Tempo Traveller (7–12 pax) with Guide",
//       rent: 7500,
//       description: "12 Seater AC Tempo Traveller with Guide",
//       timeSlots: ["9:00 am"],
//     },
//   ];

//   const toggleShowMore = (id) => {
//     setShowMoreTimes((prev) => ({ ...prev, [id]: !prev[id] }));
//   };

//   const toggleShowAllOptions = () => {
//     setShowAllOptions((prev) => !prev);
//   };

//   const filteredOptions = options.filter((opt) => {
//     if (travellers <= 3) return opt.id === "sedan";
//     if (travellers <= 6) return opt.id === "suv";
//     return opt.id === "van";
//   });

//   const visibleOptions = showAllOptions ? options : filteredOptions;

//   useEffect(() => {
//     if (travellers <= 3) setSelectedOption("sedan");
//     else if (travellers <= 6) setSelectedOption("suv");
//     else setSelectedOption("van");
//   }, [travellers]);

//   const handleTimeSelect = (optionId, time) => {
//     setSelectedTime((prev) => ({ ...prev, [optionId]: time }));
//   };

//   const handleReserve = () => {
//     const selectedTimeSlot = selectedTime[selectedOption];
//     if (!selectedTimeSlot) {
//       setErrorMessage("Please select a time slot before proceeding.");
//       return;
//     }

//     const totalPerPerson = effectivePrice * travellers;
//     const selectedOptionObj = options.find(opt => opt.id === selectedOption);
//     const total = totalPerPerson + selectedOptionObj.rent;

//     navigate("/booking-flow", {
//       state: {
//         totalPerPerson,
//         selectedOption: selectedOptionObj,
//         total
//       }
//     });
//   };

//   const freeCancellationDate = new Date(date);
//   freeCancellationDate.setDate(date.getDate() - 1);

//   return (
//     <>
//       <div className="booking-container">
//         <div className="booking-title">
//           <h1 className="booking-heading">From ₹{effectivePrice.toLocaleString("en-IN")}.00</h1>
//           <p className="booking-subheading">per adult</p>
//         </div>

//         <div className="booking-input-group">
//           <h6 className="booking-label">Select date and travellers</h6>
//           <div className="booking-inputs">
//             <div className="booking-date-travellers">
//               <input
//                 type="date"
//                 value={format(date, "yyyy-MM-dd")}
//                 onChange={(e) => setDate(new Date(e.target.value))}
//                 required
//               />
//               <div className="group">
//                 <div className="book-icon">
//                   <HiUserGroup />
//                 </div>
//                 <input
//                   type="number"
//                   min="1"
//                   max="12"
//                   value={travellers}
//                   onChange={(e) => {
//                     const val = parseInt(e.target.value);
//                     if (val >= 1 && val <= 12) setTravellers(val);
//                   }}
//                   className="traveller-input"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div
//           className="booking-cancellation-box"
//           onClick={() =>
//             alert(`Cancellation policy\n\nCancel before ${format(freeCancellationDate, "dd MMM")} for full refund.`)
//           }
//         >
//           🔄 <strong>Free Cancellation</strong> • Cancel anytime before {format(freeCancellationDate, "dd MMM")} for full refund.
//         </div>

//         <h4 className="booking-options-heading">{visibleOptions.length} options available</h4>

//         {visibleOptions.map((opt) => {
//           const totalPerPerson = effectivePrice * travellers;
//           const total = totalPerPerson + opt.rent;

//           return (
//             <div key={opt.id} className="booking-option-card">
//               <div className="booking-option-header">
//                 <label htmlFor={opt.id} className="booking-option-label">{opt.label}</label>
//                 <input
//                   type="radio"
//                   name="vehicle"
//                   value={opt.id}
//                   checked={selectedOption === opt.id}
//                   onChange={() => setSelectedOption(opt.id)}
//                   className="custom-radio"
//                 />
//               </div>

//               <h6 className="booking-option-desc">Duration: 9 hours</h6>
//               <p className="booking-option-desc">{opt.description}</p>

//               <div className="booking-price-breakdown">
//                 <p>₹{effectivePrice.toLocaleString("en-IN")} × {travellers} = ₹{totalPerPerson.toLocaleString("en-IN")}</p>
//                 <p>Vehicle Rent: ₹{opt.rent.toLocaleString("en-IN")}</p>
//                 <p><strong>Total: ₹{total.toLocaleString("en-IN")}</strong></p>
//               </div>

//               <div className="booking-times">
//                 {(showMoreTimes[opt.id] ? opt.timeSlots : opt.timeSlots.slice(0, 3)).map((time) => (
//                   <button
//                     key={time}
//                     onClick={() => handleTimeSelect(opt.id, time)}
//                     className={`booking-time-btn ${selectedTime[opt.id] === time ? "selected" : ""}`}
//                   >
//                     {time}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           );
//         })}

//         {errorMessage && <div className="booking-error-msg">{errorMessage}</div>}

//         <div className="booking-toggle-options">
//           <a onClick={toggleShowAllOptions} className="booking-toggle-link">
//             {showAllOptions ? "See less tour options" : `See all ${options.length} tour options`}
//           </a>
//         </div>

//         <div className="booking-reserve-button">
//           <button onClick={handleReserve}>Reserve Now</button>
//         </div>

//         <div className="booking-help-box">
//           <h5>Have booking questions?</h5>
//           <div className="booking-help-links">
//             <a href="tel:000-800-050-1077">📞 000-800-050-1077</a>
//             <a href="#">💬 Chat now</a>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import "./booking.css";
import { HiUserGroup } from "react-icons/hi2";

export default function BookingPage({ price }) {
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date());
  const [travellers, setTravellers] = useState(1);
  const [selectedOption, setSelectedOption] = useState("suv");
  const [showMoreTimes, setShowMoreTimes] = useState({});
  const [showAllOptions, setShowAllOptions] = useState(false);
  const [selectedTime, setSelectedTime] = useState({});
  const [errorMessage, setErrorMessage] = useState("");

  const effectivePrice = price || 2386; // Use passed price or fallback

  const options = [
    {
      id: "sedan",
      label: "Sedan Car (1–3 pax) with Guide",
      rent: 3800,
      description: "Toyota Etios Car (3+1 pax): AC Toyota Etios",
      timeSlots: ["9:00 am", "12:00 pm", "3:00 pm"],
    },
    {
      id: "suv",
      label: "SUV Car (4–6 pax) with Guide",
      rent: 5300,
      description: "Toyota Innova Car (4-6 pax): AC SUV Innova",
      timeSlots: ["9:00 am", "12:00 pm", "3:00 pm"],
    },
    {
      id: "van",
      label: "Tempo Traveller (7–12 pax) with Guide",
      rent: 7500,
      description: "12 Seater AC Tempo Traveller with Guide",
      timeSlots: ["9:00 am", "12:00 pm", "3:00 pm"],
    },
  ];

  const toggleShowMore = (id) => {
    setShowMoreTimes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleShowAllOptions = () => {
    setShowAllOptions((prev) => !prev);
  };

  const filteredOptions = options.filter((opt) => {
    if (travellers <= 3) return opt.id === "sedan";
    if (travellers <= 6) return opt.id === "suv";
    return opt.id === "van";
  });

  const visibleOptions = showAllOptions ? options : filteredOptions;

  useEffect(() => {
    if (travellers <= 3) setSelectedOption("sedan");
    else if (travellers <= 6) setSelectedOption("suv");
    else setSelectedOption("van");
  }, [travellers]);

  const handleTimeSelect = (optionId, time) => {
    setSelectedTime((prev) => ({ ...prev, [optionId]: time }));
  };

  const handleReserve = () => {
    const selectedTimeSlot = selectedTime[selectedOption];
    if (!selectedTimeSlot) {
      setErrorMessage("Please select a time slot before proceeding.");
      return;
    }

    const totalPerPerson = effectivePrice * travellers;
    const selectedOptionObj = options.find(opt => opt.id === selectedOption);
    const total = totalPerPerson + selectedOptionObj.rent;

    navigate("/booking-flow", {
      state: {
        totalPerPerson,
        selectedOption: selectedOptionObj,
        total,
        selectedDate: date,  // Pass selected date
        travellers,           // Pass number of travellers
        selectedTime: selectedTimeSlot, // Pass selected time slot
      }
    });
  };

  const freeCancellationDate = new Date(date);
  freeCancellationDate.setDate(date.getDate() - 1);

  return (
    <div className="booking-container">
      <div className="booking-title">
        <h1 className="booking-heading">From ₹{effectivePrice.toLocaleString("en-IN")}.00</h1>
        <p className="booking-subheading">per adult</p>
      </div>

      <div className="booking-input-group">
        <h6 className="booking-label">Select date and travellers</h6>
        <div className="booking-inputs">
          <div className="booking-date-travellers">
            <input
              type="date"
              value={format(date, "yyyy-MM-dd")}
              onChange={(e) => setDate(new Date(e.target.value))}
              required
            />
            <div className="group">
              <div className="book-icon">
                <HiUserGroup />
              </div>
              <input
                type="number"
                min="1"
                max="12"
                value={travellers}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  if (val >= 1 && val <= 12) setTravellers(val);
                }}
                className="traveller-input"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className="booking-cancellation-box"
        onClick={() =>
          alert(`Cancellation policy\n\nCancel before ${format(freeCancellationDate, "dd MMM")} for full refund.`)
        }
      >
        🔄 <strong>Free Cancellation</strong> • Cancel anytime before {format(freeCancellationDate, "dd MMM")} for full refund.
      </div>

      <h4 className="booking-options-heading">{visibleOptions.length} options available</h4>

      {visibleOptions.map((opt) => {
        const totalPerPerson = effectivePrice * travellers;
        const total = totalPerPerson + opt.rent;

        return (
          <div key={opt.id} className="booking-option-card">
            <div className="booking-option-header">
              <label htmlFor={opt.id} className="booking-option-label">{opt.label}</label>
              <input
                type="radio"
                name="vehicle"
                value={opt.id}
                checked={selectedOption === opt.id}
                onChange={() => setSelectedOption(opt.id)}
                className="custom-radio"
              />
            </div>

            <h6 className="booking-option-desc">Duration: 9 hours</h6>
            <p className="booking-option-desc">{opt.description}</p>

            <div className="booking-price-breakdown">
              <p>₹{effectivePrice.toLocaleString("en-IN")} × {travellers} = ₹{totalPerPerson.toLocaleString("en-IN")}</p>
              <p>Vehicle Rent: ₹{opt.rent.toLocaleString("en-IN")}</p>
              <p><strong>Total: ₹{total.toLocaleString("en-IN")}</strong></p>
            </div>

            <div className="booking-times">
              {(showMoreTimes[opt.id] ? opt.timeSlots : opt.timeSlots.slice(0, 3)).map((time) => (
                <button
                  key={time}
                  onClick={() => handleTimeSelect(opt.id, time)}
                  className={`booking-time-btn ${selectedTime[opt.id] === time ? "selected" : ""}`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        );
      })}

      {errorMessage && <div className="booking-error-msg">{errorMessage}</div>}

      <div className="booking-toggle-options">
        <a onClick={toggleShowAllOptions} className="booking-toggle-link">
          {showAllOptions ? "See less tour options" : `See all ${options.length} tour options`}
        </a>
      </div>

      <div className="booking-reserve-button">
        <button onClick={handleReserve}>Reserve Now</button>
      </div>

      <div className="booking-help-box">
        <h5>Have booking questions?</h5>
        <div className="booking-help-links">
          <a href="tel:000-800-050-1077">📞 000-800-050-1077</a>
          <a href="#">💬 Chat now</a>
        </div>
      </div>
    </div>
  );
}
