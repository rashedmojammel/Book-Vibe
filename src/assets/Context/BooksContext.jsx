import React, {  createContext, useState } from 'react';
import { toast } from 'react-toastify';


// eslint-disable-next-line react-refresh/only-export-components
export const BooksContext = createContext();

const BooksProvider = ({children}) => {

    const [storedbooks,setstoredbooks] = useState([]);
    const [Wishlist , setWishlist ] = useState([]);
    
        const handleMarkAsRead = (currentbook) =>
        {
            const isExistBook = storedbooks.find((book) => book.bookId === currentbook.bookId);
            if(isExistBook)
            {
                 toast("Books is exits");
    
            }
            else
            {
                setstoredbooks([...storedbooks,currentbook]);
                toast("Added Succesfully");
            }
            console.log(currentbook,storedbooks,"books")
    
        }
        const handleWishList = (currentbook) =>
        {
            const isExisInReadlist = storedbooks.find((book) => book.bookId === currentbook.bookId);

            if(isExisInReadlist)
            {
                toast.error("This books already in read list");
            }
            const isExistBook = Wishlist.find(
                (book) => book.bookId === currentbook.bookId,
            );

            if(isExistBook)
            {
                toast.error("The book is already Exists")
                return;
            }
            else
            {
                setWishlist([...Wishlist,currentbook]);
                toast.success(`${currentbook.bookname} is added to list`)
            }
        }

    const data = {
        storedbooks,
        setstoredbooks,
        handleMarkAsRead,
        Wishlist,
        setWishlist,
        handleWishList,
    };

    return <BooksContext.Provider value={data} >
        {children}
    </BooksContext.Provider>
};

export default BooksProvider;