import React from 'react'
import MenuList from './components/Tree-View-Navigation-Menu/MenuList';
import menus from './components/Tree-View-Navigation-Menu/Menus'; 
import './components/Tree-View-Navigation-Menu/styles.css';
export default function App() {
  return (
    <div className="app-container">
      <div className="tree-view-container">
        <MenuList list={menus} />
      </div>
    </div>
  );
}