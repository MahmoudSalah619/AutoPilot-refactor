"use client";

import React from 'react';
import { Modal, Form, Input, Button, InputNumber, Switch } from 'antd';
import { useProfileStore } from '@/store/useProfileStore';
import styles from '../Profile.module.css';

interface AddVehicleModalProps {
  open: boolean;
  onCancel: () => void;
}

const AddVehicleModal: React.FC<AddVehicleModalProps> = ({ open, onCancel }) => {
  const [form] = Form.useForm();
  const { addVehicle } = useProfileStore();

  const handleFinish = (values: any) => {
    addVehicle(values);
    onCancel();
    form.resetFields();
  };

  return (
    <Modal
      title="Add New Vehicle"
      open={open}
      onCancel={onCancel}
      footer={null}
      className="font-domine"
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="mt-4"
        initialValues={{ isEv: true }}
      >
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="make" label="Make" rules={[{ required: true }]}>
            <Input size="large" placeholder="e.g. Tesla" />
          </Form.Item>
          <Form.Item name="model" label="Model" rules={[{ required: true }]}>
            <Input size="large" placeholder="e.g. Model 3" />
          </Form.Item>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="year" label="Year" rules={[{ required: true }]}>
            <InputNumber size="large" className="w-full" min={1900} max={new Date().getFullYear() + 1} />
          </Form.Item>
          <Form.Item name="licensePlate" label="License Plate" rules={[{ required: true }]}>
            <Input size="large" placeholder="e.g. ZEN 001" />
          </Form.Item>
        </div>
        <Form.Item name="vin" label="VIN (Vehicle Identification Number)" rules={[{ required: true, len: 17 }]}>
          <Input size="large" className="font-mono" placeholder="17-character VIN" />
        </Form.Item>
        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="mileage" label="Current Odometer (mi)" rules={[{ required: true }]}>
            <InputNumber size="large" className="w-full" min={0} />
          </Form.Item>
          <Form.Item name="isEv" label="Electric Vehicle (EV)" valuePropName="checked">
            <Switch />
          </Form.Item>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <Button onClick={onCancel} className={styles.outlineButton}>Cancel</Button>
          <Button htmlType="submit" className={styles.primaryButton}>Add Vehicle</Button>
        </div>
      </Form>
    </Modal>
  );
};

export default AddVehicleModal;
