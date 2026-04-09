import React from 'react';

import { FcRating, FcRatings } from 'react-icons/fc';
import { Link } from 'react-router';

const Bookcard = ({book}) => {
    return (
        <div>
              <Link to ={`/booksdetails/${book.bookId}`} className="card bg-base-100  shadow-sm">
  <figure className=' bg-gray-200'>
    <img
      src={book.image} className='w-[200px] p-6 h-[300px]'
      alt="Shoes" />
  </figure>
  <div className="card-body">

    <div className='flex space-x-2'> 
         {book.tags.map((tag) => 
    <div className="badge bg-green-200 text-green-700 ">{tag}</div>
    )}
    </div>

   
     
    <h2 className="card-title">
      <h2 className='text-bold text-2xl'>{book.bookName}</h2>
     
    </h2>
    <p className='text-gray-700 font-semibold'>By : {book.author}</p>
    <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-5  ">
      <div className="font-bold">{book.category}</div>
      <div className="badge badge-outline">{book.rating} <FcRating></FcRating></div>
    </div>
  </div>
</Link>

            
        </div>
    );
};

export default Bookcard;