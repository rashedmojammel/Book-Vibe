import React from 'react';
import bannerimg from '../../../BannerImg.png'

const Banner = () => {
    return (
        <div>
            <div class="hero bg-base-200 min-h-screen w-11/12 mx-auto mt-5">
  <div class="hero-content flex-col lg:flex-row-reverse w-full justify-between pr-40">
    <img 
      src= {bannerimg}
    />
    <div className='space-y-4 pl-30'>
      <p class="py-6 text-6xl ">
        Books to freshen up
        <br></br> your bookshelf
      </p>
      <button class="btn btn-primary">View the list</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;