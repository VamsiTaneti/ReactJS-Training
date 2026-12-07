import React,{useState} from 'react';
import './styles.css';

export default function CustomTabs() {
  const tabsData = [
    {
      label: 'Profile',
      content: 'Welcome to your Profile! Here you can see your personal details.'
    },
    {
      label: 'Settings',
      content: 'Manage your account preferences, password, and notifications here.'
    },
    {
      label: 'Messages',
      content: 'You have 3 unread messages in your inbox.'
    }
  ];
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  return (
    <div className="tabs-container">
      <h2>Custom Tabs Example</h2>
      <div className="tab-buttons">
        {tabsData.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTabIndex(index)}
            className={`tab-btn ${activeTabIndex === index ? 'active' : ''}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-content">
        <p>{tabsData[activeTabIndex].content}</p>
      </div>
    </div>
  );
}
