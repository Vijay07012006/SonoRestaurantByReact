import React from 'react'

const Information = () => {
    return (
        <>
            <div className="row p-0 m-0" id='Infomationsection'>
                <div className="col-sm-8 mx-auto text-start  mt-5 text-white">
                    <div className="row">
                        <div className="col-sm-4">
                            <span style={{ fontSize: "18px" }}>
                                Sono Japanese Restaurant Portside
                                Level 1, Portside Wharf
                                39 Hercules St, Hamilton QLD
                                (opposite Dendy Cinemas)
                            </span>
                            <br />
                            <span>
                                <a href="#" className='text-decoration-none text-white inf'>(07) 3268 6655</a>
                                <br />
                                <a href="#" className='text-decoration-none text-white inf'>contact@sonorestaurant.com.au</a>
                                <br />
                                <a href="#" className='text-decoration-none text-white inf'>Blog</a>
                            </span>
                        </div>
                        <div className="col-sm-4">
                            <h3>
                                LUNCH
                            </h3>
                            <h5 className='text-warning'>
                                Friday-Sunday
                            </h5>
                            <p>

                                Bookings from 12:00 pm, kitchen closes at 2:30 pm.
                                Teppanyaki from 12:30 pm on Saturday & Sunday
                                <br /> <br />
                                Sono is closed Mondays and all public holidays.
                            </p>
                        </div>
                        <div className="col-sm-4">
                            <h3>DINNER</h3>
                            <h5 className='text-warning'>
                                Tuesday-Thursday
                            </h5>
                            <p>
                                Bookings from 5:30 pm, kitchen closes at 9:30 pm.
                            </p>
                            <h5 className='text-warning'>
                                Friday & Saturday
                            </h5>
                            <p>
                                Bookings from 5:30 pm, kitchen closes 10:00 pm
                                Teppanyaki seatings at 5:30 pm and 8:00 pm
                            </p>
                            <h5 className='text-warning'>
                                Sunday
                            </h5>
                            <p>
                                Bookings from 5:30 pm, kitchen closes 9:30 pm
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Information