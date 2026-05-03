"use client";

import React from 'react';
import { StarOutlined, UnorderedListOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Tag } from 'antd';
import { useProfileStore } from '@/store/useProfileStore';
import styles from './Profile.module.css';

const VehicleFleetTab = () => {
  const { vehicles, setPrimaryVehicle, setModal } = useProfileStore();
  const primaryVehicle = vehicles.find(v => v.isPrimary);
  const otherFleet = vehicles.filter(v => !v.isPrimary);

  return (
    <div className={styles.tabContent} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Primary Vehicle Detail Card */}
      {primaryVehicle && (
        <section className={styles.primaryVehicleSection}>
          <div className={styles.primaryVehicleHeader}>
            <h3 className={styles.sectionTitle} style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
              <StarOutlined className="text-[#EC5B13]" /> Primary Vehicle
            </h3>
            <Tag color="green" style={{ fontWeight: 700, textTransform: 'uppercase' }}>Operational</Tag>
          </div>
          
          <div className={styles.primaryVehicleBody}>
            <div className={styles.primaryVehicleGrid}>
              <div className={styles.vehicleImageContainer}>
                <img 
                  alt={`${primaryVehicle.year} ${primaryVehicle.make} ${primaryVehicle.model}`} 
                  className={styles.vehicleImage} 
                  src={primaryVehicle.carImage || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop'}
                />
              </div>
              
              <div className={styles.vehicleInfoContainer}>
                <div className={styles.vehicleTitleRow}>
                  <h4 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0f172a', fontFamily: 'Domine, serif', margin: 0 }}>
                    {primaryVehicle.year} {primaryVehicle.make} {primaryVehicle.model}
                  </h4>
                  {primaryVehicle.isEv && (
                    <Tag color="blue" style={{ fontWeight: 700 }}>EV</Tag>
                  )}
                </div>
                <p style={{ color: '#64748b', fontFamily: 'monospace', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  VIN: {primaryVehicle.vin}
                </p>
                
                <div className={styles.vehicleStatsGrid}>
                  <div>
                    <div className={styles.detailField}>License Plate</div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1e293b', fontFamily: 'monospace' }}>
                      {primaryVehicle.licensePlate}
                    </div>
                  </div>
                  <div>
                    <div className={styles.detailField}>Last Service</div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1e293b' }}>
                      {new Date(primaryVehicle.lastService).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <div className={styles.detailField}>Current Odometer</div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1e293b' }}>
                      {primaryVehicle.mileage.toLocaleString()} mi
                    </div>
                  </div>
                  <div>
                    <div className={styles.detailField}>Software</div>
                    <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1e293b' }}>
                      {primaryVehicle.softwareVersion}
                    </div>
                  </div>
                </div>
                
                <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem' }}>
                  <Button className={styles.primaryButton}>Vehicle Settings</Button>
                  <Button className={styles.outlineButton}>View Logs</Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Your Fleet Section */}
      <section className={styles.sectionContainer}>
        <div className={styles.fleetHeader}>
          <h3 className={styles.sectionTitle} style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
            <UnorderedListOutlined className="text-[#EC5B13]" /> Your Fleet
          </h3>
          <Button 
            icon={<PlusOutlined />} 
            className={styles.primaryButton}
            onClick={() => setModal('isAddVehicleOpen', true)}
          >
            Add Vehicle
          </Button>
        </div>
        
        <div className={styles.fleetList}>
          {otherFleet.map((vehicle) => (
            <div key={vehicle.id} className={styles.fleetItem}>
              <div className={styles.fleetThumb}>
                <img 
                  alt="Vehicle Thumbnail" 
                  src={vehicle.carImage || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=250&auto=format&fit=crop'}
                />
              </div>
              <div className={styles.fleetInfo}>
                <h5 style={{ fontWeight: 700, color: '#1e293b', margin: 0, fontSize: '1rem' }}>
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h5>
                <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>License: {vehicle.licensePlate}</p>
              </div>
              <Button 
                className={styles.secondaryButton}
                onClick={() => setPrimaryVehicle(vehicle.id)}
                size="small"
              >
                Set as Primary
              </Button>
            </div>
          ))}
          {otherFleet.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: '#94a3b8', border: '2px dashed #f1f5f9', borderRadius: '1rem' }}>
              No other vehicles in your fleet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default VehicleFleetTab;
