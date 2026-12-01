import React, { useState } from "react";
import MenuList from "./MenuList";

export default function MenuItem({ item }) {
  const [displayCurrentChildren, setDisplayCurrentChildren] = useState({});

  function handleToggleChildren(getCurrentLabel) {
    setDisplayCurrentChildren({
      ...displayCurrentChildren,
      [getCurrentLabel]: !displayCurrentChildren[getCurrentLabel],
    });
  }
  const hasChildren = item && item.children && item.children.length > 0;
  const isExpanded = displayCurrentChildren[item.label];
  return (
    <li className="menu-item-wrapper">
      <div className="menu-item">
        <p>{item.label}</p>

        {hasChildren ? (
          <span
            className="toggle-icon"
            onClick={() => handleToggleChildren(item.label)}
          >
            {isExpanded ? "-" : "+"}
          </span>
        ) : null}
      </div>
      {hasChildren && isExpanded ? (
        <MenuList list={item.children} />
      ) : null}
    </li>
  );
}
