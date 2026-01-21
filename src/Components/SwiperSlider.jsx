import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

import img1 from '../assets/Images/one.png';
import img2 from '../assets/Images/two.png';
import img3 from '../assets/Images/three.png';
import img4 from '../assets/Images/four.png';
import img5 from '../assets/Images/five.png';
import img6 from '../assets/Images/six.png';
import img7 from '../assets/Images/seven.png';
import img8 from '../assets/Images/eight.png';
import img9 from '../assets/Images/nine.png';
import img10 from '../assets/Images/ten.png';
import img11 from '../assets/Images/eleven.png';
import img12 from '../assets/Images/twelve.png';
import img13 from '../assets/Images/thirteen.png';
import img14 from '../assets/Images/fourteen.png';
import img15 from '../assets/Images/fifteen.png';
import img16 from '../assets/Images/sixteen.png';

const SwiperSlider = () => {
    return (
        <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView="auto"
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            loop={true}
            className="logoSwiper"
        >
            {[
                img1, img2, img3, img4, img5, img6, img7, img8,
                img9, img10, img11, img12, img13, img14, img15, img16
            ].map((img, index) => (
                <SwiperSlide key={index} className="logo-slide my-5">
                    <img src={img} alt={`logo-${index}`} />
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default SwiperSlider;
