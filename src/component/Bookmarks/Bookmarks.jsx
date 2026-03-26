import React from 'react';

const Bookmarks = ({ bookmark }) => {
    const { title } = bookmark;

    return (
        <div className='bg-slate-200 p-4 my-2 rounded-xl'>
            <h3 className='text-xl font-semibold'>{title}</h3>
        </div>
    );
};

export default Bookmarks;