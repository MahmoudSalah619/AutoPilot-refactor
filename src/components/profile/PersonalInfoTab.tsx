"use client";

import React from 'react';
import { UserOutlined } from '@ant-design/icons';
import { useProfileStore } from '@/store/useProfileStore';
import styles from './Profile.module.css';

const PersonalInfoTab = () => {
  const { user } = useProfileStore();

  return (
    <section className={styles.sectionContainer}>
      <h3 className={styles.sectionTitle}>
        <UserOutlined className="text-[#EC5B13]" /> Personal Details
      </h3>
      <div className={styles.detailsGrid}>
        <div className={styles.detailItemFull}>
          <label className={styles.detailField}>Full Name</label>
          <div className={styles.detailValue}>{user.fullName}</div>
        </div>
        <div>
          <label className={styles.detailField}>Email Address</label>
          <div className={styles.detailValue}>{user.email}</div>
        </div>
        <div>
          <label className={styles.detailField}>Phone Number</label>
          <div className={styles.detailValue}>{user.phone}</div>
        </div>
        <div className={styles.detailItemFull}>
          <label className={styles.detailField}>Physical Address</label>
          <div className={styles.detailValue} style={{ lineHeight: 1.6, height: 'auto', minHeight: '5rem' }}>
            {user.address}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalInfoTab;
