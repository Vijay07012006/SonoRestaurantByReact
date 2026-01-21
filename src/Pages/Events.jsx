import React from 'react'

import Navbar from '../Components/Navbar'
import AwardSection from '../Components/AwardSection'
import Information from '../Components/Information'
import Products from '../Components/Products'
import EventsAndNewsSecion from '../Components/EventsAndNewsSecion'
const Events = () => {
    return (
        <>
            <div className="row p-0 m-0" >
                <div className="col-sm-12  text-white" >
                    <Navbar />
                    <div className=' row EventsImg p-0 m-0 ' >
                        <div className="col-md-4 text-start col-sm-6 pt-4" >
                            <h1 className='mt-5 pt-5 ms-5 display-4' style={{ fontWeight: "300" }}>Events</h1>
                            <p className='ms-5' style={{ fontSize: "20px", fontWeight: "100", lineHeight: "1.8", color: "goldenrod" }}>
                                Sono is perfect for private functions, with seating for up to 150 guests and cocktail events for up to 200 guests.
                                <br />
                                We invite you to select from a range of delectable Japanese catering and beverage options to suit any occasion.
                                </p>

                            <a href='#' className='ms-5 me-1 mb-5 text-decoration-none border-bottom border-2' style={{ color: "goldenrod", fontSize: "20px", fontWeight: "500" }}>Group Dining
                            </a>|
                            <a href='#' className='ms-1 mb-5 text-decoration-none border-bottom border-2' style={{ color: "goldenrod", fontSize: "20px", fontWeight: "500" }}>Birthdays
                            </a>
                            <br /><br />
                            <a href='#' className='ms-5 mb-5 text-decoration-none border-bottom border-2' style={{ color: "goldenrod", fontSize: "20px", fontWeight: "500" }}>View Function Packages
                            </a>
                        </div>
                    </div>
                    <AwardSection />
                    <Information />
                    <Products />
                    <EventsAndNewsSecion />
                </div>
            </div>
        </>
    )
}

export default Events