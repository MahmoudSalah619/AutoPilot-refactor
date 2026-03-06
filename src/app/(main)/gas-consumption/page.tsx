import React from 'react';
import { Row, Col } from 'antd';
import { COLORS } from '@/constants/colors';
import PeriodToggle from '@/components/gas-consumption/PeriodToggle';
import EfficiencyChart from '@/components/gas-consumption/EfficiencyChart';
import ProTipCard from '@/components/gas-consumption/ProTipCard';
import QuickStatsCard from '@/components/gas-consumption/QuickStatsCard';
import HistorySection from '@/components/gas-consumption/HistorySection';
import { mockGasEntries, quickStats, efficiencyChartPoints } from '@/data/mockGasConsumption';

export default function GasConsumptionPage() {
    return (
        <div style={{ paddingBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h2 style={{ margin: 0, fontWeight: 'bold', fontSize: '30px' }}>Gas Consumption</h2>
                    <span style={{ color: COLORS.text.secondary, fontSize: '16px', display: 'block', marginTop: '4px' }}>Track your fuel efficiency</span>
                </div>
                <PeriodToggle />
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <HistorySection initialEntries={mockGasEntries} />
                </Col>

                <Col xs={24} lg={8} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ height: '300px' }}>
                        <EfficiencyChart points={efficiencyChartPoints} avgKmL={11.8} />
                    </div>
                    <QuickStatsCard stats={quickStats} />
                    <ProTipCard />
                </Col>
            </Row>
        </div>
    );
}
