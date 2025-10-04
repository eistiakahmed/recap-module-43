import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
  
  const {name, username}= use(userPromise)
  console.log(name, username)

  return (
    <div>
      <h2><small>username: {username}</small></h2>
      <h2><small> {name}</small></h2>
    </div>
  );
};

export default UserDetails2;