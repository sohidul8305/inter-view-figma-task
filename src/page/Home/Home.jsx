import React from 'react';
import Banner from '../../Components/Navbar/Banner/Banner';
import Services from '../../Components/Navbar/Service/Service';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <Services></Services>
           {/* <About></About> */}
        </div>
    );
};

export default Home;