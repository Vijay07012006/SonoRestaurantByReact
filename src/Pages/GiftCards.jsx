import React from 'react'

import Navbar from '../Components/Navbar'
import AwardSection from '../Components/AwardSection'
import Information from '../Components/Information'
import Products from '../Components/Products'
import EventsAndNewsSecion from '../Components/EventsAndNewsSecion'
const GiftCards = () => {
    return (
        <>
            <div className="row p-0 m-0" >
                <div className="col-sm-12  text-white" >
                    <Navbar />
                    <div className=' row giftCardsImg p-0 m-0 ' >
                        <div className="col-md-4 text-start col-sm-6 pt-4" >
                            <h1 className='mt-5 pt-5 ms-5 display-4' style={{ fontWeight: "300" }}>Gift Cards</h1>
                            <p className='ms-5' style={{ fontSize: "20px", fontWeight: "100", lineHeight: "1.8", color: "goldenrod" }}>
                                Share the Sono Experience.
                                <br />
                                A personalised Sono Gift Card can be purchased for any value from $50.
                            </p>

                            <a href='#' className='ms-5 me-1 mb-5 text-decoration-none border-bottom border-2' style={{ color: "goldenrod", fontSize: "20px", fontWeight: "500" }}>Purchase Sono Gift Card
                            </a>|
                           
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

export default GiftCards