import React from 'react';
import { useLoaderData } from 'react-router';
import Post from '../Post/Post';

const Posts = () => {

  const postData = useLoaderData()
  console.log(postData)
  return (
    <div>
      {
        postData.map(post => <Post post={post}></Post> )
      }
    </div>
  );
};

export default Posts;