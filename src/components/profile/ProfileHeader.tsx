"use client";

import React from 'react';
import { MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useProfileStore } from '@/store/useProfileStore';
import styles from './Profile.module.css';
import clsx from 'clsx';

const ProfileHeader = () => {
  const { user, setModal } = useProfileStore();

  return (
    <div className={styles.profileHeaderCard}>
      {/* Decorative Blur Element */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '20rem',
          height: '20rem',
          backgroundColor: '#ffedd5',
          borderRadius: '9999px',
          filter: 'blur(100px)',
          opacity: 0.3,
          transform: 'translate(50%, -50%)',
          pointerEvents: 'none'
        }}
      ></div>

      <img 
        alt="User Profile" 
        className={styles.avatarImage} 
        src={user.avatarUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=250&h=250&auto=format&fit=crop'}
      />

      <div className={styles.headerContent}>
        <h2 className="text-3xl font-bold text-slate-800 font-domine mb-1">
          {user.fullName}
        </h2>
        <div className="flex items-center flex-wrap gap-4 text-slate-500 mb-4">
          <span className="flex items-center gap-1.5">
            <MailOutlined style={{ fontSize: '14px' }} /> {user.email}
          </span>
          <span className="flex items-center gap-1.5">
            <PhoneOutlined style={{ fontSize: '14px' }} /> {user.phone}
          </span>
        </div>
        <div className={styles.headerActions}>
          <button 
            className={styles.secondaryButton}
            onClick={() => setModal('isEditProfileOpen', true)}
          >
            Edit Profile
          </button>
          <button 
            className={styles.outlineButton}
            onClick={() => setModal('isChangePasswordOpen', true)}
          >
            Change Password
          </button>
        </div>
      </div>

      <div className={styles.headerMeta}>
        <div>
          <div className={styles.detailField}>Account Status</div>
          <div className={styles.accountStatus}>
            {user.accountStatus}
          </div>
        </div>
        <div>
          <div className={styles.detailField}>Member Since</div>
          <div style={{ fontWeight: 600, color: '#1e293b' }}>{user.memberSince}</div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
