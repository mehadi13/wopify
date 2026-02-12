import React from 'react';
import { TrendingUp } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const TieredThreshold = () => (
    <PromotionPlaceholder
        title="Tiered/Threshold"
        description="Set up tiered discounts that reward customers for spending more."
        icon={TrendingUp}
        features={[
            'Spend X save Y rules',
            'Multi-tier discount levels',
            'Cart total thresholds',
            'Free item at threshold',
            'Progress indicator',
            'Stackable tiers',
        ]}
    />
);

export default TieredThreshold;
