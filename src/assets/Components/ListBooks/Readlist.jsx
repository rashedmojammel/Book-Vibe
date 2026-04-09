import React, { useContext } from 'react';
import { BooksContext } from '../../Context/BooksContext';
import Bookcard from '../../Ui/Bookcard';

const Readlist = () => {

    const {storedbooks , Wishlist } = useContext(BooksContext);
    console.log(storedbooks,Wishlist , "bookcontext");
if (storedbooks.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center bg-base-200">
      <svg width="80" height="64" viewBox="0 0 80 64" fill="none"
        className="mb-5 opacity-60">
        <rect x="2" y="8" width="12" height="44" rx="2" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
        <rect x="17" y="14" width="9" height="38" rx="2" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
        <rect x="29" y="4" width="14" height="48" rx="2" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
        <rect x="46" y="10" width="10" height="42" rx="2" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
        <rect x="59" y="16" width="8" height="36" rx="2" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
        <rect x="70" y="8" width="8" height="44" rx="2" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1"/>
        <line x1="0" y1="53.5" x2="80" y2="53.5" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="36" cy="28" r="11" fill="white" stroke="#d1d5db" strokeWidth="1.2"/>
        <line x1="31" y1="23" x2="41" y2="33" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="41" y1="23" x2="31" y2="33" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
      <h2 className="text-sm font-medium text-gray-700 mb-1">No books found</h2>
      <p className="text-xs text-gray-400 mb-4">Nothing on your shelf yet.</p>
      <div className="flex items-center gap-2 text-xs text-gray-300">
        <div className="w-6 h-px bg-gray-200" />
        <span>your list is empty</span>
        <div className="w-6 h-px bg-gray-200" />
      </div>
    </div>
  );
}

    return (
        <div className='grid grid-cols-3 gap-4'>
            {
                storedbooks.map((book,ind) => <Bookcard key={ind} book={book}>

                </Bookcard>)
            }
        </div>
    );
};

export default Readlist;