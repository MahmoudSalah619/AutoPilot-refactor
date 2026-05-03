import { UserProfile, Vehicle } from '../types';

export const mockUser: UserProfile = {
  id: 'user-1',
  fullName: 'Alex Mercer',
  email: 'alex.mercer@example.com',
  phone: '+1 (555) 123-4567',
  address: '123 Innovation Drive, Suite 400, San Francisco, CA 94105',
  avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=250&h=250&auto=format&fit=crop',
  memberSince: 'Oct 2023',
  accountStatus: 'Active'
};

export const mockVehicles: Vehicle[] = [
  {
    id: 'veh-1',
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    vin: '5YJ3E1EA0NFXXXXXX',
    licensePlate: 'ZEN 001',
    mileage: 12450,
    lastService: '2023-10-12',
    softwareVersion: 'v11.1 (2023.38)',
    isEv: true,
    carImage: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=1000&auto=format&fit=crop',
    isPrimary: true
  },
  {
    id: 'veh-2',
    make: 'Rivian',
    model: 'R1S',
    year: 2021,
    vin: '7PDSG1AB5MEXXXXXX',
    licensePlate: 'ADVENTR1',
    mileage: 8200,
    lastService: '2023-08-20',
    softwareVersion: 'v2023.34',
    isEv: true,
    carImage: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1000&auto=format&fit=crop',
    isPrimary: false
  },
  {
    id: 'veh-3',
    make: 'Porsche',
    model: 'Taycan',
    year: 2022,
    vin: 'WP0AA2Y13NLXXXXXX',
    licensePlate: 'ELCTR911',
    mileage: 5600,
    lastService: '2023-09-05',
    softwareVersion: 'v2.1',
    isEv: true,
    carImage: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1000&auto=format&fit=crop',
    isPrimary: false
  }
];
