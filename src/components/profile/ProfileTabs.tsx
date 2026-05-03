"use client";

import React, { useState } from 'react';
import { UserOutlined, CarOutlined, SettingOutlined } from '@ant-design/icons';
import PersonalInfoTab from './PersonalInfoTab';
import PreferencesTab from './PreferencesTab';
import VehicleFleetTab from './VehicleFleetTab';
import styles from './Profile.module.css';
import clsx from 'clsx';

const ProfileTabs = () => {
  const [activeTab, setActiveTab] = useState<'personal' | 'vehicles' | 'preferences'>('personal');

  const tabs = [
    { id: 'personal', label: 'Personal Information', icon: <UserOutlined /> },
    { id: 'vehicles', label: 'My Vehicles', icon: <CarOutlined /> },
    { id: 'preferences', label: 'Preferences', icon: <SettingOutlined /> },
  ];

  return (
    <>
      <div className={styles.tabList}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={clsx(
              styles.tabButton,
              activeTab === tab.id ? styles.activeTab : styles.inactiveTab
            )}
          >
            <span className="text-lg flex items-center">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.tabContent}>
        {activeTab === 'personal' && <PersonalInfoTab />}
        {activeTab === 'vehicles' && <VehicleFleetTab />}
        {activeTab === 'preferences' && <PreferencesTab />}
      </div>
    </>
  );
};

export default ProfileTabs;
