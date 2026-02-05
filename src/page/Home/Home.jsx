import React from 'react';
import Banner from '../../Components/Navbar/Banner/Banner';
import Service from '../../Components/Navbar/Service/Service';
import Aboutus from './About/AboutSection';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <Service></Service>
           <Aboutus></Aboutus>
        </div>
    );
};

export default Home;