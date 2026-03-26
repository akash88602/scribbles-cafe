import React from 'react';
import profile from '../../assets/profile.png'
const Header = () => {
    return (
        <div className=' flex justify-between items-center max-w-5xl border-b-2 mx-auto p-4'>
            <h1 className='text-4xl font-bold'>Scribbles Cafe</h1>
            <img src={profile} alt="" />
        </div>
    );
};

export default Header;