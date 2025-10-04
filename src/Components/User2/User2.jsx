import React, { use } from 'react';

const User2 = ({userPromise}) => {
  const users = use(userPromise)
  console.log("Data Load",users)
  return (
    <div>
      {
        users.map(user => <p key={user.id}> {user.name}</p>)
      }
    </div>
  );
};

export default User2;