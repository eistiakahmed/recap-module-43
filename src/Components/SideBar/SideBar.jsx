import React from 'react';

import "./SideBar.css"

const SideBar = () => {
  return (
    <aside>
      <nav >
        <p>Inbox</p>
        <p>Starred</p>
        <p>Snoozed</p>
        <p>Sent</p>
        <p>Drafts</p>
      </nav>
    </aside>
  );
};

export default SideBar;