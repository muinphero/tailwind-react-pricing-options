import React from "react";

const Link = ({ item }) => {
  return (
    <li className="mr-10">
      <a href="{item.href}">{item.name}</a>
    </li>
  );
};

export default Link;
