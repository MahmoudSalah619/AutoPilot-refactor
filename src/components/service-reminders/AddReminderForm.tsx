'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Card, Typography, Form, Button, DatePicker, Select, Input } from 'antd';
import { PlusOutlined, BellOutlined } from '@ant-design/icons';
import { ServiceReminder, MaintenanceStatus } from '@/types';
import styles from './AddReminderForm.module.css';
import dayjs, { Dayjs } from 'dayjs';

const { Title, Text } = Typography;

interface FormData {
    service: string;
    date: Dayjs | null;
    notes: string;
}

interface AddReminderFormProps {
    onAdd: (reminder: Omit<ServiceReminder, 'id'>) => void;
}

const SERVICE_OPTIONS = [
    { value: 'Oil Change', label: 'Oil Change' },
    { value: 'Tire Rotation & Balance', label: 'Tire Rotation & Balance' },
    { value: 'Brake Inspection', label: 'Brake Inspection' },
    { value: 'Battery Replacement', label: 'Battery Replacement' },
    { value: 'State Inspection', label: 'State Inspection' }
];

export default function AddReminderForm({ onAdd }: AddReminderFormProps) {
    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            service: undefined,
            date: null,
            notes: ''
        }
    });

    const onSubmit = (data: FormData) => {
        if (data.service && data.date) {
            const isOverdue = data.date.isBefore(dayjs(), 'day');
            const status: MaintenanceStatus = isOverdue ? 'Overdue' : 'Upcoming';

            const entry: Omit<ServiceReminder, 'id'> = {
                service: data.service,
                date: data.date.format('YYYY-MM-DD'),
                notes: data.notes || '',
                status,
                iconName: 'BellOutlined',
                iconColor: '#ec5b13' // Using the hex directly since it's a data field
            };

            onAdd(entry);
            reset({ service: undefined, date: null, notes: '' });
        }
    };

    return (
        <Card variant="outlined" className={styles.card}>
            <div className={styles.header}>
                <div className={styles.iconContainer}>
                    <BellOutlined className={styles.icon} />
                </div>
                <div>
                    <Title level={4} className={styles.title}>Add New Reminder</Title>
                    <Text type="secondary">Set up your next service alert</Text>
                </div>
            </div>

            <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
                <div className={styles.formGrid}>
                    <Form.Item
                        label="Service Type"
                        validateStatus={errors.service ? 'error' : ''}
                        help={errors.service?.message}
                        className={styles.serviceItem}
                    >
                        <Controller
                            name="service"
                            control={control}
                            rules={{ required: 'Service is required' }}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={SERVICE_OPTIONS}
                                    placeholder="Select a service"
                                    className={styles.inputField}
                                />
                            )}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Date"
                        validateStatus={errors.date ? 'error' : ''}
                        help={errors.date?.message}
                        className={styles.dateItem}
                    >
                        <Controller
                            name="date"
                            control={control}
                            rules={{ required: 'Date is required' }}
                            render={({ field }) => (
                                <DatePicker
                                    {...field}
                                    className={styles.inputField}
                                    format="YYYY-MM-DD"
                                />
                            )}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Notes (Optional)"
                        className={styles.notesItem}
                    >
                        <Controller
                            name="notes"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    className={styles.inputField}
                                    placeholder="Any details to remember..."
                                />
                            )}
                        />
                    </Form.Item>

                    <div className={styles.submitContainer}>
                        <Button
                            type="primary"
                            htmlType="submit"
                            icon={<PlusOutlined />}
                            className={styles.submitButton}
                        >
                            Set Reminder
                        </Button>
                    </div>
                </div>
            </Form>
        </Card>
    );
}

