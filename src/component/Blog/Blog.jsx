import React from 'react';
import PropTypes from 'prop-types';
import { CiBookmark } from "react-icons/ci";

const Blog = ({ blog, handleAddToBookmark, handleMarkAsRead }) => {
    const { title, cover, readingTime, hashtag, author, authorImg, postDate } = blog;

    const timeNumber = parseInt(readingTime); 

    return (
        <div className='mt-10'>
            <img 
                className='rounded-2xl mb-4 w-full h-64 object-cover' 
                src={cover} 
                alt={title} 
            />
            
            <div className='flex justify-between mb-4'>
                <div className='flex'>
                    <img className='w-14 h-14 rounded-full' src={authorImg} alt={author} />
                    <div className='ml-6'>
                        <h3 className='text-2xl'>{author}</h3>
                        <p>{postDate}</p>
                    </div>
                </div>
                <div>
                    <span>{readingTime}</span>
                    <button onClick={() => handleAddToBookmark(blog)}
                        className='ml-2'><CiBookmark /></button>
                </div>
            </div>

            <p className='mb-4'>
                {Array.isArray(hashtag) 
                    ? hashtag.map((has, idx) => (
                        <span key={idx} className="mr-2 text-blue-500 hover:underline">
                            {has}
                        </span>
                    ))
                    : <span>{hashtag}</span> 
                }
            </p>

            <button 
                onClick={() => handleMarkAsRead(timeNumber)}
                className='text-purple-400 hover:underline'>
                Mark As Read
            </button>
        </div>
    );
};

Blog.propTypes = {
    blog: PropTypes.shape({
        title: PropTypes.string.isRequired,
        cover: PropTypes.string.isRequired,
        readingTime: PropTypes.string.isRequired,
        hashtag: PropTypes.oneOfType([
            PropTypes.arrayOf(PropTypes.string),
            PropTypes.string
        ]).isRequired,
        author: PropTypes.string.isRequired,
        authorImg: PropTypes.string.isRequired,
        postDate: PropTypes.string.isRequired
    }).isRequired,
    handleAddToBookmark: PropTypes.func.isRequired,
    handleMarkAsRead: PropTypes.func.isRequired
};

export default Blog;