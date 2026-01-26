import React from 'react'
import AwardSection from '../Components/AwardSection'
import Information from '../Components/Information'
import Products from '../Components/Products'
import EventsAndNewsSecion from '../Components/EventsAndNewsSecion'
const Reservation = () => {
  return (
    <div className="row p-0 m-0">
      <div className="col-sm-12 text-white">

        <div className='row reservationImg p-0 m-0'>
          <div className="col-md-4 text-start col-sm-6 pt-4">
            <h1 className='mt-5 pt-5 ms-5 display-4' style={{ fontWeight: "300" }}>
              Reservations
            </h1>

            <p className='ms-5' style={{
              fontSize: "20px",
              fontWeight: "100",
              lineHeight: "1.8",
              color: "goldenrod"
            }}>
              We highly recommended making a booking.
              <br />
              Click the link below or call <a href="tel:0732686655" className='text-white inf'>07 3268 6655</a>
              <br />
              Please note teppanyaki bookings can only be made via phone.
            </p>

            <a href="#" className='ms-5 mb-5 text-decoration-none border-bottom border-2'
               style={{ color: "goldenrod", fontSize: "20px", fontWeight: "500" }}>
              Make a Reservation
            </a>
          </div>
        </div>

        <AwardSection/>
        <Information/>
        <Products/>
        <EventsAndNewsSecion/>
      </div>
    </div>
  )
}

export default Reservation
