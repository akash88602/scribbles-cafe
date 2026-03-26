import React from 'react';
import Bookmarks from '../Bookmarks/Bookmarks';

const Bookmark = ({ bookmarks, readingTime }) => {
    return (
        <div className='md:w-1/3 bg-gray-100 ml-4 mt-10 rounded-2xl p-4'>
            <h1 className='text-xl font-medium mb-4'>
                Spent time on read: {readingTime} min
            </h1>

            <h2 className='text-3xl font-bold mb-4'>
                Bookmark: {bookmarks?.length || 0}
            </h2>

            {bookmarks?.map((bookmark, idx) => (
                <Bookmarks key={idx} bookmark={bookmark} />
            ))}
        </div>
    );
};

export default Bookmark;