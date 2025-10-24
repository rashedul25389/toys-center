import React from 'react';
import Activity from '../components/homelayout/Activity';
import Slider from '../components/homelayout/Slider';
import PopularToys from '../components/homelayout/PopularToys';
import UpdateToys from '../components/homelayout/UpdateToys';

const Home = () => {
    return (
        <div>
            <Slider></Slider>
            <PopularToys></PopularToys>
            <Activity></Activity>
            <UpdateToys></UpdateToys>
        </div>
    );
};

export default Home;
