import React from 'react';
import Nirma from '../../assets/photo.jpg';
import TextChange from '../../TextChange.jsx';

const Home = () => {
  return (
    <div className='text-white flex w-full justify-between item-start p-10 md:-20'>
      <div className='ms:w-2/4 md:pt-10 '>
        <h1 className='text-3xl mx:text-6xl font-bold flex leading-normal tracking-tighter'>
          <TextChange />
        </h1>
        <p className='text-sm md:text-2xl tracking-tight'>
          I am a Front-End Developer specializing in
          <br />
          building modern, responsive web applications
        </p>

        {/* Contact button - opens email */}
        <a href="mailto:nirmasiddh701@gmail.com" className="inline-block mt-5 md:md-10">
          <button className='text-white text-sm md:text-lg py-2 px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]'>
            Contact Me
          </button>
        </a>
      </div>

      <div className='flex justify-center md:justify-center'>
  <img className='w-2/4 rounded-full' src={Nirma} alt="Nirma" />
</div>
    </div>
  );
};

export default Home;
