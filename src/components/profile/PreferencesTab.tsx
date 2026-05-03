"use client";

import React from 'react';
import { SettingOutlined } from '@ant-design/icons';
import { Switch } from 'antd';
import styles from './Profile.module.css';

const PreferencesTab = () => {
  return (
    <section className={styles.sectionContainer}>
      <h3 className={styles.sectionTitle}>
        <SettingOutlined className="text-[#EC5B13]" /> Notification Preferences
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', backgroundColor: '#f8fafc', borderRadius: '1rem', border: '1px solid #f1f5f9' }}>
          <div>
            <h4 style={{ fontWeight: 700, color: '#1e293b', margin: '0 0 0.25rem 0' }}>Push Notifications</h4>
            <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>Real-time alerts for vehicle health, charging status, and maintenance.</p>
          </div>
          <Switch defaultChecked style={{ backgroundColor: '#EC5B13' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', backgroundColor: '#f8fafc', borderRadius: '1rem', border: '1px solid #f1f5f9' }}>
          <div>
            <h4 style={{ fontWeight: 700, color: '#1e293b', margin: '0 0 0.25rem 0' }}>Email Summaries</h4>
            <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>Weekly reports detailing your fleet's efficiency and environmental impact.</p>
          </div>
          <Switch />
        </div>
      </div>
    </section>
  );
};

export default PreferencesTab;
