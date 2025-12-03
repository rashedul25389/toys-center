import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import SliderOne from '../../assets/s-1.jpg';
import SliderTwo from '../../assets/s-2.jpg';
import SliderThree from '../../assets/s-3.jpg';
import SliderFour from '../../assets/s-4.jpg';
import SliderFive from '../../assets/s-5.jpg';
import SliderSix from '../../assets/s-6.webp';

const slidesData = [
    {
        image: SliderOne,
        heading: 'Discover Fun Toys',
        subtext: 'Explore our wide range of toys for all ages and interests!',
    },
    {
        image: SliderTwo,
        heading: 'Special Offers',
        subtext: 'Grab amazing deals on your favorite toys every week!',
    },
    {
        image: SliderThree,
        heading: 'Educational Toys',
        subtext: 'Boost your child’s learning with fun and interactive toys!',
    },
    {
        image: SliderFour,
        heading: 'Premium Collection',
        subtext: 'Top quality toys that your kids will love to play with.',
    },
    {
        image: SliderFive,
        heading: 'New Arrivals',
        subtext: 'Check out the latest toys added to our collection!',
    },
    {
        image: SliderSix,
        heading: 'Subscribe & Save',
        subtext: 'Sign up for updates and never miss a special offer!',
    },
];

const Slider = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="bg-linear-to-b from-[#9ffef9] to-[#b49ef9] py-15 relative">
            <div className="relative max-w-8/12 mx-auto overflow-hidden rounded-4xl max-h-[400px]">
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
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    className="mySwiper relative">
                    {slidesData.map((slide, index) => (
                        <SwiperSlide key={index} className="relative">
                            <img
                                className="w-full h-[400px] max-md:h-[200px] object-center rounded-4xl"
                                src={slide.image}
                                alt={slide.heading}
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/60 rounded-4xl z-10 flex flex-col justify-center items-center text-center px-6">
                                <AnimatePresence mode="wait">
                                    {activeIndex === index && (
                                        <>
                                            <motion.h2
                                                key={slide.heading}
                                                initial={{ opacity: 0, y: -50 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -50 }}
                                                transition={{
                                                    duration: 1,
                                                    ease: 'easeOut',
                                                }}
                                                className="text-3xl md:text-5xl font-bold text-purple-300 drop-shadow-lg mb-2">
                                                {slide.heading}
                                            </motion.h2>
                                            <motion.p
                                                key={slide.subtext}
                                                initial={{ opacity: 0, y: 50 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 50 }}
                                                transition={{
                                                    duration: 1.2,
                                                    ease: 'easeOut',
                                                    delay: 0.2,
                                                }}
                                                className="text-lg md:text-2xl font-medium text-purple-300 drop-shadow-md">
                                                {slide.subtext}
                                            </motion.p>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default Slider;
