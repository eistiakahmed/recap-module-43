import React from 'react';
import "./Header.css"
import { Link, NavLink } from 'react-router';
import Spinner from '../Spinner/Spinner';



const Header = () => {
  return (
    <div>
      <nav>
        <NavLink to="/">
        {
          ({isPending}) => (
            <span>Home {isPending && <Spinner/>}</span>
          )
        }
        </NavLink>
        <NavLink to="/mobiles">Mobile</NavLink>
        <NavLink to="/laptops">Laptop</NavLink>
        <NavLink to="/users">User</NavLink>
        <NavLink to="/user2"
        style={({isPending})=> ({ 
          color: isPending ? "gray" : "",
        })}
        >User - 2</NavLink>
        <NavLink to="/posts">Post</NavLink>

      </nav>
    </div>
  );
};

export default Header;
