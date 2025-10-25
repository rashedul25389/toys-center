import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import SliderOne from '../../assets/s-1.jpg';
import SliderTwo from '../../assets/s-2.jpg';
import SliderThree from '../../assets/s-3.jpg';
import SliderFour from '../../assets/s-4.jpg';
import SliderFive from '../../assets/s-5.jpg';
import SliderSix from '../../assets/s-6.webp';

const Slider = () => {
    return (
        <div className="bg-linear-to-b from-[#9ffef9] to-[#b49ef9] py-15 ">
            <div className="relative max-w-8/12 mx-auto overflow-hidden rounded-4xl">
                {/****** Overlay *******/}
                <div className="absolute inset-0 bg-black/10 backdrop-brightness-90 pointer-events-none z-10  rounded-4xl border-2 border-[#9ffef9] "></div>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={30}
                    loop={true}
                    pagination={{ clickable: true }}
                    navigation={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper z-20 relative">
                    <SwiperSlide>
                        <img
                            className="w-full h-[500px] max-md:h-[200px] object-fill rounded-4xl"
                            src={SliderOne}
                        />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img
                            className="w-full h-[500px] max-md:h-[200px] object-fill rounded-4xl"
                            src={SliderTwo}
                        />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img
                            className="w-full h-[500px] max-md:h-[200px] object-fill rounded-4xl"
                            src={SliderThree}
                        />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img
                            className="w-full h-[500px] max-md:h-[200px] object-fill rounded-4xl"
                            src={SliderFour}
                        />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img
                            className="w-full h-[500px] max-md:h-[200px] object-fill rounded-4xl"
                            src={SliderFive}
                        />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img
                            className="w-full h-[500px] max-md:h-[200px] object-fill rounded-4xl"
                            src={SliderSix}
                        />
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    );
};

export default Slider;
