import React from 'react'
import drinksImage from '../assets/Images/Drinks.jpg'
import foodImage from '../assets/Images/foodImage.png'
const FoodCard = () => {
    return (
        <>
            <div className="row p-0 m-0" >
                <div className="col-sm-11 mx-auto text-center">
                    <div className="row">
                        <div className="col-sm-6 my-5">
                            <img src={drinksImage} alt="Drinks Item" className='img-fluid' />
                        </div>
                        <div className="col-sm-6 my-4 text-white  flex-column justify-content-end align-items-start">
                            <h1 className='mb-5'>
                                Our Carefully Curated Beverage Selection
                            </h1>
                            <p style={{ fontSize: '18px' }}>At Sono, we pride ourselves on offering a truly authentic Japanese dining experience. Our delicious menu showcases the finest traditional Japanese cuisine, crafted with culinary prowess and care from locally-sourced seasonal produce as well as fresh premium imported Japanese meats and seafood. We encapsulate and infuse the essence of Japan throughout everything we do. This ensures that we not only serve the most authentic Japanese food Brisbane has to offer, but that everyone who dines with us leaves with a memorable experience.
                            </p>

                            <p className="d-inline-flex gap-1">
                                <a className="btn btn-primary bg-transparent border-0" data-bs-toggle="collapse" href="#collapseExample2" role="button" aria-expanded="false" aria-controls="collapseExample2">
                                    Read More
                                </a>
                            </p>
                            <div className="collapse" id="collapseExample2">
                                <div className="card card-body bg-transparent border-0 text-white">
                                    <p>
                                        Each dish, from our classic Black Cod Saikyo Yaki and exquisite authentic sashimi and sushi platters to our meticulously prepared Wagyu beef, is designed to celebrate the rich culinary heritage of Japan. Having been a favourite within Brisbane’s dining scene for over 17 years, Sono is renowned for its exceptional quality and is celebrated as one of the best Japanese restaurants Brisbane wide. Discover why our menu and approach to Japanese cuisine make us a standout choice for those seeking an unparalleled fine dining experience.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-sm-6 my-5 text-white  flex-column justify-content-end align-items-start">
                            <h1 className='mb-5'>Authentic Japanese Dining Brisbane
                            </h1>
                            <p style={{ fontSize: '18px' }}>
                                For an unparalleled Japanese dining experience in Brisbane, Sono offers an exceptional setting that blends traditional charm with modern comfort. Our tatami private dining rooms provide an authentic and intimate atmosphere, perfect for a romantic date night or special event. Whether you’re seeking a relaxed atmosphere or the vibrant energy of our teppanyaki bar, Sono Japanese Brisbane Portside delivers an ambiance that caters to every occasion.
                            </p>

                            <p className="d-inline-flex gap-1">
                                <a className="btn btn-primary bg-transparent border-0" data-bs-toggle="collapse" href="#collapseExample3" role="button" aria-expanded="false" aria-controls="collapseExample3">
                                    Read More
                                </a>
                            </p>
                            <div className="collapse" id="collapseExample3">
                                <div className="card card-body bg-transparent border-0 text-white">
                                    <p>
                                        As a Brisbane Japanese Restaurant loved by locals and visitors alike, we pride ourselves on offering a versatile space that makes us the perfect spot for both casual gatherings and elegant celebrations. Discover why Sono is celebrated among Brisbane Japanese restaurants for its unique blend of traditional dining and contemporary flair, ensuring every meal leaves a lasting impression.

                                    </p>
                                </div>
                            </div>
                            <p><a href="#" className='text-decoration-none text-white border-bottom border-2 makeAReservation'>Make A Reservation </a></p>

                        </div>
                        <div className="col-sm-6 my-5">
                            <img src={foodImage} alt="Food Item" className='img-fluid' />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FoodCard