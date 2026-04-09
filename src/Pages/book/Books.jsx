import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Readlist from '../../assets/Components/ListBooks/Readlist';
import Wishlist from '../../assets/Components/ListBooks/Wishlist';

const Books = () => {
    return (
    <div className='w-11/12 mx-auto mt-5'>
        <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
      <Readlist></Readlist>
    </TabPanel>
    <TabPanel>
      <Wishlist></Wishlist>
    </TabPanel>
  </Tabs>

    </div>
    
    );
};

export default Books;