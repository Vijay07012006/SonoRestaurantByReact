import React from 'react'
import SwiperSlider from '../Components/SwiperSlider'

const AwardSection = () => {
  return (
    <>
        <div className="row p-0 m-0" id="awardSection">
            <div className="col-sm-10 mx-auto text-center mt-5 ">
                <h1>Awards</h1>
                <p>Brisbane’s most awarded Authentic Japanese Restaurant</p>
                <div className="row mt-4">
                    <SwiperSlider />
                </div>
            </div>
        </div>
    </>
  )
}

export default AwardSection