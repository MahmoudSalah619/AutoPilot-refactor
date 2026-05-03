import { create } from 'zustand';
import { mockUser, mockVehicles } from '../lib/mock-data';
import { UserProfile, Vehicle } from '../types';

interface ProfileState {
  user: UserProfile;
  vehicles: Vehicle[];
  isEditProfileOpen: boolean;
  isChangePasswordOpen: boolean;
  isAddVehicleOpen: boolean;
  
  // Actions
  setModal: (key: 'isEditProfileOpen' | 'isChangePasswordOpen' | 'isAddVehicleOpen', value: boolean) => void;
  setPrimaryVehicle: (id: string) => void;
  updateUser: (data: Partial<UserProfile>) => void;
  addVehicle: (vehicle: Omit<Vehicle, 'id' | 'isPrimary'>) => void;
  deleteVehicle: (id: string) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  user: mockUser,
  vehicles: mockVehicles,
  isEditProfileOpen: false,
  isChangePasswordOpen: false,
  isAddVehicleOpen: false,

  setModal: (key, value) => set((state) => ({ ...state, [key]: value })),

  setPrimaryVehicle: (id) => set((state) => ({
    vehicles: state.vehicles.map((v) => ({
      ...v,
      isPrimary: v.id === id
    }))
  })),

  updateUser: (data) => set((state) => ({
    user: { ...state.user, ...data }
  })),

  addVehicle: (vehicleData) => set((state) => ({
    vehicles: [
      ...state.vehicles,
      {
        ...vehicleData,
        id: `veh-${Math.random().toString(36).substr(2, 9)}`,
        isPrimary: state.vehicles.length === 0
      }
    ]
  })),

  deleteVehicle: (id) => set((state) => ({
    vehicles: state.vehicles.filter((v) => v.id !== id)
  }))
}));
