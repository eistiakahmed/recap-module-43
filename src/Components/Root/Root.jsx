import React from 'react';
import Header from '../Header/Header';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../Footer/Footer';
import SideBar from '../SideBar/SideBar';
import "./Root.css"
import Spinner from '../Spinner/Spinner';

const Root = () => {
  
  const navigation = useNavigation();
  const isNavigation = Boolean(navigation.location)

  return (
    <div>
      <Header></Header>
      <div className='root-main'>
        <div className='bg-color'>
          <SideBar></SideBar>
        </div>
        {isNavigation && <Spinner></Spinner>}
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
