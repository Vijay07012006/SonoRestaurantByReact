import React from 'react'
import AwardSection from '../Components/AwardSection'
import Information from '../Components/Information'
import Products from '../Components/Products'
import EventsAndNewsSecion from '../Components/EventsAndNewsSecion'
const ÀLaCarte = () => {
    return (
        <div className="row p-0 m-0">
            <div className="col-sm-12 text-white">

                <div className='row ALaCarteImg p-0 m-0 pb-5'>
                    <div className="col-md-4 text-start col-sm-6 pt-4 mx-auto">
                        <h1 className='mt-5 pt-5 ms-5 display-4' style={{ fontWeight: "300" }}>
                            À La Carte
                        </h1>
                        <p className='ms-5' style={{
                            fontSize: "20px",
                            fontWeight: "100",
                            lineHeight: "1.8",
                            color: "goldenrod"
                        }}>
                            Experience true tradition with our vast selection of authentic Japanese dishes made with the finest seasonal ingredients.
                        </p>

                        <br />
                        <a href="#" className='ms-5 mb-5 text-decoration-none border-bottom border-2 submit'
                            style={{ color: "goldenrod", fontSize: "20px", fontWeight: "500" }}>
                            View A La Carte Menu
                        </a>
                        
                    </div>
                </div>
                <AwardSection />
                <Information />
                <Products />
                <EventsAndNewsSecion />
            </div>
        </div>
    )
}

export default ÀLaCarte
