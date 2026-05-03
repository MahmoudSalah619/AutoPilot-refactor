"use client";

import React from "react";
import { useProfileStore } from "@/store/useProfileStore";
import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileTabs from "@/components/profile/ProfileTabs";
import EditProfileModal from "@/components/profile/modals/EditProfileModal";
import ChangePasswordModal from "@/components/profile/modals/ChangePasswordModal";
import AddVehicleModal from "@/components/profile/modals/AddVehicleModal";
import styles from "@/components/profile/Profile.module.css";

export default function ProfilePage() {
  const { isEditProfileOpen, isChangePasswordOpen, isAddVehicleOpen, setModal } = useProfileStore();

  return (
    <main className="flex-1 flex flex-col min-h-screen bg-[#f8f6f6]">
      <div className={styles.profileContainer}>
        {/* Profile Header Card */}
        <ProfileHeader />

        {/* Tab Navigation & Content */}
        <ProfileTabs />
      </div>

      {/* Modals */}
      <EditProfileModal 
        open={isEditProfileOpen} 
        onCancel={() => setModal('isEditProfileOpen', false)} 
      />
      <ChangePasswordModal 
        open={isChangePasswordOpen} 
        onCancel={() => setModal('isChangePasswordOpen', false)} 
      />
      <AddVehicleModal 
        open={isAddVehicleOpen} 
        onCancel={() => setModal('isAddVehicleOpen', false)} 
      />
    </main>
  );
}
