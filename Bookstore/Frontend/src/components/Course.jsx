import React from 'react';
import { Card } from './Cards'; 
import { Link } from 'react-router-dom';

function Course() {
  // Define the categories that will be displayed
  const categories = [
    {
      id: 1,
      name: "Philosophy",
      title: "Explore timeless wisdom and deep thoughts",
      category: "Genre",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=600&fit=crop",
    },
    {
      id: 2,
      name: "Self-Help",
      title: "Transform your life with practical wisdom",
      category: "Genre",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    },
    {
      id: 3,
      name: "Fantasy",
      title: "Journey to magical worlds and epic adventures",
      category: "Genre",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    },
    {
      id: 4,
      name: "Sci-Fi",
      title: "Explore the future and beyond",
      category: "Genre",
      image: "https://images.unsplash.com/photo-1510906594845-bc082582c8cc?w=400&h=600&fit=crop",
    },
    {
      id: 5,
      name: "Mystery",
      title: "Unravel thrilling mysteries and suspense",
      category: "Genre",
      image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop",
    },
    {
      id: 6,
      name: "Romance",
      title: "Discover heartwarming love stories",
      category: "Genre",
      image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&h=600&fit=crop",
    },
  ];

  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 pt-24'>
        <div className='text-2xl font-semibold py-10 items-center justify-center text-center'>
          <h1 className="text-transparent font-semibold bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
            Browse Books by Genre
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Click on any category to explore our collection
          </p>
          <Link to='/'>
            <button className='mt-12 text-white bg-gradient-to-r from-cyan-500 to-blue-500 
                      hover:bg-gradient-to-bl focus:ring-4 focus:outline-none 
                      focus:ring-cyan-300 dark:focus:ring-cyan-800 
                      font-medium rounded-lg text-sm px-4 py-2.5 text-center'>
              Back
            </button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {categories.map((category) => (
            <Card key={category.id} item={category} isCategory={true} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Course;