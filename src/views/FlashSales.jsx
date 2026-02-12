import React from 'react';
import { Zap } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const FlashSales = () => (
    <PromotionPlaceholder
        title="Flash Sales"
        description="Run time-limited flash sales to create urgency and drive quick conversions."
        icon={Zap}
        features={[
            'Time-limited offers',
            'Countdown timer integration',
            'Automatic start/stop',
            'Category-wide flash sales',
            'Sale badge display',
            'Email notification triggers',
        ]}
    />
);

export default FlashSales;
