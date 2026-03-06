'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Card, Typography, Form, Button, DatePicker, InputNumber } from 'antd';
import { PlusOutlined, FileTextOutlined } from '@ant-design/icons';
import { GasEntry } from '@/types';
import { COLORS } from '@/constants/colors';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

interface FormData {
    date: dayjs.Dayjs | null;
    kilometers: number | null;
    liters: number | null;
}

interface AddEntryFormProps {
    onAdd: (entry: Omit<GasEntry, 'id'>) => void;
}

export default function AddEntryForm({ onAdd }: AddEntryFormProps) {
    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            date: dayjs(),
            kilometers: null,
            liters: null
        }
    });

    const onSubmit = (data: FormData) => {
        if (data.date && data.kilometers && data.liters) {
            const entry = {
                date: data.date.format('YYYY-MM-DD'),
                kilometers: data.kilometers,
                liters: data.liters,
                efficiency: Number((data.kilometers / data.liters).toFixed(1))
            };

            onAdd(entry);
            reset({ date: dayjs(), kilometers: null, liters: null });
        }
    };

    return (
        <Card variant="outlined" style={{ borderRadius: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ backgroundColor: COLORS.background.muted, padding: '8px', borderRadius: '8px', display: 'flex' }}>
                    <FileTextOutlined style={{ color: COLORS.primary, fontSize: '18px' }} />
                </div>
                <div>
                    <Title level={4} style={{ margin: 0, fontWeight: 'bold' }}>Add New Entry</Title>
                    <Text type="secondary">Record your latest fill-up</Text>
                </div>
            </div>

            <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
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
                                    style={{ width: '100%', borderRadius: '8px' }}
                                    format="YYYY-MM-DD"
                                />
                            )}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Km Driven"
                        validateStatus={errors.kilometers ? 'error' : ''}
                        help={errors.kilometers?.message}
                        style={{ flex: 1, minWidth: '150px' }}
                    >
                        <Controller
                            name="kilometers"
                            control={control}
                            rules={{ required: 'Kilometers is required', min: { value: 0.1, message: 'Must be > 0' } }}
                            render={({ field }) => (
                                <InputNumber
                                    {...field}
                                    style={{ width: '100%', borderRadius: '8px' }}
                                    placeholder="e.g. 450"
                                    min={0.1}
                                />
                            )}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Liters"
                        validateStatus={errors.liters ? 'error' : ''}
                        help={errors.liters?.message}
                        style={{ flex: 1, minWidth: '150px' }}
                    >
                        <Controller
                            name="liters"
                            control={control}
                            rules={{ required: 'Liters is required', min: { value: 0.1, message: 'Must be > 0' } }}
                            render={({ field }) => (
                                <InputNumber
                                    {...field}
                                    style={{ width: '100%', borderRadius: '8px' }}
                                    placeholder="e.g. 35"
                                    min={0.1}
                                />
                            )}
                        />
                    </Form.Item>

                    <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '24px' }}>
                        <Button
                            type="primary"
                            htmlType="submit"
                            icon={<PlusOutlined />}
                            style={{ backgroundColor: COLORS.primary, borderRadius: '8px', height: '32px' }}
                        >
                            Add Entry
                        </Button>
                    </div>
                </div>
            </Form>
        </Card>
    );
}
