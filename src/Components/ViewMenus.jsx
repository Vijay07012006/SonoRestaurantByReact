import React from 'react';

const ViewMenus = () => {
    return (
        <>
            <div className="row m-0 p-0" id="viewMenus">
                <div className="col-sm-12 text-center text-white mt-5">
                    <h2>View Our Menus</h2>

                    <ul className="menu-list d-flex justify-content-center gap-5 mt-4">
                        <li className='menu-list'>
                            <a href="#" className="menu-link">À la Carte</a>
                        </li>

                        <li className='menu-list'>
                            <a href="#" className="menu-link">Banquets & Tasting Courses</a>
                        </li>

                        <li className='menu-list'>
                            <a href="#" className="menu-link">Teppanyaki</a>
                        </li>

                        <li className='menu-list'>
                            <a href="#" className="menu-link">Gluten Free & Vegetarian</a>
                        </li>

                        <li className='menu-list'>
                            <a href="#" className="menu-link">Beverages</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="row text-white m-0 p-0 mt-5" id="aboutUsSection">
                <div className="col-sm-10 mx-auto text-center mt-4">
                    <h1 className='display-4 mb-3'> Sono Japanese Restaurant Brisbane </h1>
                    <h3 className='mb-3'>Traditional Japanese Cuisine at Sono</h3>
                    <p>At Sono, we pride ourselves on offering a truly authentic Japanese dining experience. Our delicious menu showcases the finest traditional Japanese cuisine, crafted with culinary prowess and care from locally-sourced seasonal produce as well as fresh premium imported Japanese meats and seafood. We encapsulate and infuse the essence of Japan throughout everything we do. This ensures that we not only serve the most authentic Japanese food Brisbane has to offer, but that everyone who dines with us leaves with a memorable experience.
                    </p>

                    <p className="d-inline-flex gap-1">
                        <a className="btn btn-primary bg-transparent border-0" data-bs-toggle="collapse" href="#collapseExample" role="button" aria-expanded="false" aria-controls="collapseExample">
                            Read More
                        </a>
                    </p>
                    <div className="collapse" id="collapseExample">
                        <div className="card card-body bg-transparent border-0 text-white">
                            <p>
                                Each dish, from our classic Black Cod Saikyo Yaki and exquisite authentic sashimi and sushi platters to our meticulously prepared Wagyu beef, is designed to celebrate the rich culinary heritage of Japan. Having been a favourite within Brisbane’s dining scene for over 17 years, Sono is renowned for its exceptional quality and is celebrated as one of the best Japanese restaurants Brisbane wide. Discover why our menu and approach to Japanese cuisine make us a standout choice for those seeking an unparalleled fine dining experience.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ViewMenus;
