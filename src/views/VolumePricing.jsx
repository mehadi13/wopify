import React from 'react';
import { Layers } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const VolumePricing = () => (
    <PromotionPlaceholder
        title="Volume Pricing"
        description="Offer tiered discounts based on the quantity purchased to encourage bulk orders."
        icon={Layers}
        features={[
            'Tiered pricing tables',
            'Quantity-based discounts',
            'Bulk-buy incentives',
            'Minimum/Maximum quantity rules',
            'Category-wide volume tiers',
            'Real-time savings display',
        ]}
    />
);

export default VolumePricing;
