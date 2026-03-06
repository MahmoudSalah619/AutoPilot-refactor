'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Card, Typography, Form, Button, DatePicker, Select, Input } from 'antd';
import { PlusOutlined, BellOutlined } from '@ant-design/icons';
import { ServiceReminder, MaintenanceStatus } from '@/types';
import { COLORS } from '@/constants/colors';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

interface FormData {
    service: string;
    date: dayjs.Dayjs | null;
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
                iconColor: COLORS.primary
            };

            onAdd(entry);
            reset({ service: undefined, date: null, notes: '' });
        }
    };

    return (
        <Card variant="outlined" style={{ borderRadius: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ backgroundColor: COLORS.background.muted, padding: '8px', borderRadius: '8px', display: 'flex' }}>
                    <BellOutlined style={{ color: COLORS.primary, fontSize: '18px' }} />
                </div>
                <div>
                    <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>Add New Reminder</Title>
                    <Text type="secondary">Set up your next service alert</Text>
                </div>
            </div>

            <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <Form.Item
                        label="Service Type"
                        validateStatus={errors.service ? 'error' : ''}
                        help={errors.service?.message}
                        style={{ flex: 2, minWidth: '200px' }}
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
                                    style={{ width: '100%', height: '40px' }}
                                />
                            )}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Date"
                        validateStatus={errors.date ? 'error' : ''}
                        help={errors.date?.message}
                        style={{ flex: 1, minWidth: '150px' }}
                    >
                        <Controller
                            name="date"
                            control={control}
                            rules={{ required: 'Date is required' }}
                            render={({ field }) => (
                                <DatePicker
                                    {...field}
                                    style={{ width: '100%', height: '40px', borderRadius: '8px' }}
                                    format="YYYY-MM-DD"
                                />
                            )}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Notes (Optional)"
                        style={{ flex: 2, minWidth: '200px' }}
                    >
                        <Controller
                            name="notes"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    style={{ width: '100%', height: '40px', borderRadius: '8px' }}
                                    placeholder="Any details to remember..."
                                />
                            )}
                        />
                    </Form.Item>

                    <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '24px' }}>
                        <Button
                            type="primary"
                            htmlType="submit"
                            icon={<PlusOutlined />}
                            style={{ backgroundColor: COLORS.primary, borderRadius: '8px', height: '40px' }}
                        >
                            Set Reminder
                        </Button>
                    </div>
                </div>
            </Form>
        </Card>
    );
}
