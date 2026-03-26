import { useState } from 'react';
import './App.css';
import Blogs from './component/Blogs/Blogs';
import Bookmark from './component/Bookmark/Bookmark';
import Header from './component/Header/Header';

function App() {
    const [bookmarks, setBookmarks] = useState([]);
    const [readingTime, setReadingTime] = useState(0);

    const handleAddToBookmark = blog => {
        // prevent duplicate bookmarks
        if (!bookmarks.find(b => b.id === blog.id)) {
            setBookmarks([...bookmarks, blog]);
        }
    };

    const handleMarkAsRead = time => {
        // add to total readingTime
        setReadingTime(prev => prev + time);
    };

    return (
        <>
            <Header />
            <div className='md:flex max-w-5xl mx-auto'>
                <Blogs 
                    handleAddToBookmark={handleAddToBookmark} 
                    handleMarkAsRead={handleMarkAsRead} 
                />
                <Bookmark 
                    bookmarks={bookmarks} 
                    readingTime={readingTime} 
                />
            </div>
        </>
    );
}

export default App;