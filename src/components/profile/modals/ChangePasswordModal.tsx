"use client";

import React from 'react';
import { Modal, Form, Input, Button, message } from 'antd';

interface ChangePasswordModalProps {
  open: boolean;
  onCancel: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ open, onCancel }) => {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    // Mock password change logic
    message.success('Password updated successfully');
    onCancel();
    form.resetFields();
  };

  return (
    <Modal
      title="Change Password"
      open={open}
      onCancel={onCancel}
      footer={null}
      className="font-domine"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        className="mt-4"
      >
        <Form.Item 
          name="current_password" 
          label="Current Password" 
          rules={[{ required: true }]}
        >
          <Input.Password size="large" />
        </Form.Item>
        <Form.Item 
          name="new_password" 
          label="New Password" 
          rules={[
            { required: true },
            { min: 8, message: 'Password must be at least 8 characters' }
          ]}
        >
          <Input.Password size="large" />
        </Form.Item>
        <Form.Item 
          name="confirm_password" 
          label="Confirm New Password" 
          dependencies={['new_password']}
          rules={[
            { required: true },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('new_password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('The two passwords do not match!'));
              },
            }),
          ]}
        >
          <Input.Password size="large" />
        </Form.Item>
        <div className="flex justify-end gap-3 mt-6">
          <Button onClick={onCancel} size="large">Cancel</Button>
          <Button type="primary" htmlType="submit" size="large" className="bg-[#EC5B13]">Update Password</Button>
        </div>
      </Form>
    </Modal>
  );
};

export default ChangePasswordModal;
