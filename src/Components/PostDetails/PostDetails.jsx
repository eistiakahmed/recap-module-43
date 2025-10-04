import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {

  const post = useLoaderData()
  const {title, body} = post

  const navigate = useNavigate();

  const handleBack = () => { 
    navigate(-1)
  }
  return (
    <div style={{border:"2px solid blue" , borderRadius: '10px'}}>
      <h3>{title}</h3>
      <p><small>{body}</small></p>
      <h3>😘 Idiot</h3>
      <button onClick={handleBack}>Go Back</button>
    </div>
  );
};

export default PostDetails;