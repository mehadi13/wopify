import React from 'react';
import { BarChart3 } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const Analytics = () => (
    <PromotionPlaceholder
        title="Store Analytics"
        description="Get deep insights into your store's performance with advanced reporting and analytics."
        icon={BarChart3}
        features={[
            'Real-time sales tracking',
            'Customer behavior analysis',
            'Conversion rate optimization',
            'Revenue & profit reports',
            'Product performance metrics',
            'Marketing campaign ROI',
        ]}
    />
);

export default Analytics;
