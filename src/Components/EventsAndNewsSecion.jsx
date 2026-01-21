import React from 'react'

const EventsAndNewsSecion = () => {
    return (
        <>
            <div className="row p-0 m-0" id="eventsAndNews">
                <div className="col-sm-12  text-white my-5 ">
                    <h2 className='text-white text-center'>Join Sono</h2>
                    <p className='text-white text-center'>Be the first to know about Sono’s special events and news.</p>
                    <div className="row">
                        <div className="col-md-4 col-sm-12 mx-auto">
                            <div className="row">
                                <div className="col-sm-5">
                                    <input type="text" id='name' className='bg-transparent border-0 border-bottom border-2 ' />
                                    <br />
                                    <label htmlFor="name" className='fs-5'>Name</label>
                                </div>
                                <div className="col-sm-5">
                                    <input type="text" id='email' className='bg-transparent border-0 border-bottom border-2' />
                                    <br />
                                    <label htmlFor="email" className='fs-5'>Email Address</label>
                                </div>
                                <div className="col-sm-2">
                                    <button className='btn  text-white mt-3'>Submit</button>
                                </div>
                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EventsAndNewsSecion