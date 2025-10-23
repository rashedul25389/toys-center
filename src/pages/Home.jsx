import React from 'react';
import Activity from '../components/homelayout/Activity';
import Slider from '../components/homelayout/Slider';
import PopularToys from '../components/homelayout/PopularToys';

const Home = () => {
    return (
        <div>
            <Slider></Slider>
            <PopularToys></PopularToys>
            <Activity></Activity>
        </div>
    );
};

export default Home;
