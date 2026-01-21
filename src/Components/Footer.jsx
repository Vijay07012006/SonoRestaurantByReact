import React from 'react'
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <>
            <div className="row pt-3 m-0" style={{backgroundColor:"black"}}>
                <div className="col-sm-8 text-white ">
                    <p className="">© Sono Restaurant - Brisbane’s most awarded authentic Japanese restaurant</p>
                </div>
                <div className="col-sm-4 text-end pe-3 text-white">
                    <div className="social-icons">
                        <FaFacebookF className="icon facebook" />
                        <FaInstagram className="icon instagram" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer