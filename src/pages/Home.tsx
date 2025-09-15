import React from 'react';
import Hero from '../components/Hero';
import Faculties from '../components/Faculties';
import Courses from '../components/Courses';
import About from '../components/About';
import PhysicsDemo from '../components/PhysicsDemo';
import Reviews from '../components/Reviews';
import Map from '../components/Map';

const Home = () => {
  return (
    <div>
      <Hero />
      <Faculties />
      <Courses />
      <About />
      <PhysicsDemo />
      <Reviews />
      <Map />
    </div>
  );
};

export default Home;