import React from 'react';
import { useLoaderData } from 'react-router';
import User from '../User/User';

const Users = () => {
  const user = useLoaderData();
  // console.log(user);
  return (
  <div>
    {
      user.map((u ,index)=> <User key={index} data={u}></User>)
    }
  </div>
);
};

export default Users;
