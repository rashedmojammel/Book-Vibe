import React from 'react';
import { use } from 'react';

import Bookcard from '../../Ui/Bookcard';

const bookpromise = fetch('/booksData.json').then((res) => res.json());

const AllBooks = () => {

    const books = use(bookpromise);
    console.log(books);


    return (
        <div className='w-11/12 mx-auto mt-5 grid grid-cols-3 space-y-3 gap-3.5'>

            {
                books.map((book)=>
                {
                    return(
                        <Bookcard book={book}></Bookcard>
                      
                    )
                })
            }


            
        </div>
    );
};

export default AllBooks;