"use client";

import React from 'react';
import { Modal, Form, Input, Button } from 'antd';
import { useProfileStore } from '@/store/useProfileStore';

interface EditProfileModalProps {
  open: boolean;
  onCancel: () => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ open, onCancel }) => {
  const { user, updateUser } = useProfileStore();
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    updateUser(values);
    onCancel();
  };

  return (
    <Modal
      title="Edit Profile"
      open={open}
      onCancel={onCancel}
      footer={null}
      className="font-domine"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={user}
        onFinish={handleFinish}
        className="mt-4"
      >
        <Form.Item name="fullName" label="Full Name" rules={[{ required: true }]}>
          <Input size="large" />
        </Form.Item>
        <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email' }]}>
          <Input size="large" />
        </Form.Item>
        <Form.Item name="phone" label="Phone Number">
          <Input size="large" />
        </Form.Item>
        <Form.Item name="address" label="Physical Address">
          <Input.TextArea size="large" rows={3} />
        </Form.Item>
        <div className="flex justify-end gap-3 mt-6">
          <Button onClick={onCancel} size="large">Cancel</Button>
          <Button type="primary" htmlType="submit" size="large" className="bg-[#EC5B13]">Save Changes</Button>
        </div>
      </Form>
    </Modal>
  );
};

export default EditProfileModal;
