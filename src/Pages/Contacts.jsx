import React from 'react'
import AwardSection from '../Components/AwardSection'
import Information from '../Components/Information'
import Products from '../Components/Products'
import EventsAndNewsSecion from '../Components/EventsAndNewsSecion'
const Contacts = () => {
    return (
        <div className="row p-0 m-0">
            <div className="col-sm-12 text-white">

                <div className='row ContacsImg p-0 m-0 pb-5'>
                    <div className="col-md-4 text-start col-sm-6 pt-4">
                        <h1 className='mt-5 pt-5 ms-5 display-4' style={{ fontWeight: "300" }}>
                            Contact Us
                        </h1>
                        <p className='ms-5' style={{
                            fontSize: "20px",
                            fontWeight: "100",
                            lineHeight: "1.8",
                            color: "goldenrod"
                        }}>
                            Complete the form below for all enquiries regarding feedback, media, and general questions. If you wish to join the team at Sono, please email your resume, advising the position you are seeking.
                        </p>

                        <input type="text" id='Cname' className='ms-5 text-white border-0 border-bottom border-2 bg-transparent'  />
                        <br />
                        <label htmlFor="Cname" className='text-white ms-5 mt-2 fs-4'>Name</label>
                        <br /><br />

                        <input type="number" id='Cno' className='ms-5 text-white border-0 border-bottom border-2 bg-transparent'  />
                        <br />
                        <label htmlFor="Cno" className='text-white ms-5 mt-2 fs-4'>Phone</label>
                        <br /><br />
                        <input type="email" id='CEmail' className='ms-5 text-white border-0 border-bottom border-2 bg-transparent'  />
                        <br />
                        <label htmlFor="CEmail" className='text-white ms-5 mt-2 fs-4'>Email</label>
                        <br /><br />
                        <textarea name="" id="Cmessage"  className='ms-5 text-white border-0 border-bottom border-2 bg-transparent' ></textarea>
                        <br />
                        <label htmlFor="Cmessage" className='text-white ms-5 mt-2 fs-4'>Message</label>
                        <br />


                        <br />
                        <a href="#" className='ms-5 mb-5 text-decoration-none border-bottom border-2 submit'
                            style={{ color: "goldenrod", fontSize: "20px", fontWeight: "500" }}>
                            Submit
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

export default Contacts
