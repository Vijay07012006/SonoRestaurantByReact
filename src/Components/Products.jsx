import React from 'react'
import firstImg from '../assets/Images/1.webp'
import secondImg from '../assets/Images/2.webp'
import thirdImg from '../assets/Images/3.webp'
import fourthImg from '../assets/Images/4.webp'
import fifthImg from '../assets/Images/5.webp'
import sixthImg from '../assets/Images/6.webp'
import { FaInstagram } from "react-icons/fa";

const Products = () => {
    return (
        <>
            <div className="row p-0 m-0" style={{ backgroundColor: "#1d0606ff" }}>
                <div className="col-sm-12 text-center mt-2">
                    <div className="row p-0 m-0 g-3 justify-content-center">
                        <div className="col-lg-2 col-md-4 col-sm-6 ">
                            <img src={firstImg} alt="Product 1" className=" rounded" style={{ height: "200px", width: "200px" }} />
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6 ">
                            <img src={secondImg} alt="Product 2" className=" rounded" style={{ height: "200px", width: "200px" }} />
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6">
                            <img src={thirdImg} alt="Product 3" className=" rounded" style={{ height: "200px", width: "200px" }} />
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6">
                            <img src={fourthImg} alt="Product 4" className=" rounded" style={{ height: "200px", width: "200px" }} />
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6">
                            <img src={fifthImg} alt="Product 5" className=" rounded" style={{ height: "200px", width: "200px" }} />
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6">
                            <img src={sixthImg} alt="Product 6" className=" rounded" style={{ height: "200px", width: "200px" }} />
                        </div>
                    </div>
                    <div className="row py-4">
                        <div className="col-sm-12">
                            <p id="products" className='d-flex justify-content-center text-white gap-2'><FaInstagram className="icon instagram" />
                                See more @sono_restaurant </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Products