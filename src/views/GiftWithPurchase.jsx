import React from 'react';
import { Gift } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const GiftWithPurchase = () => (
    <PromotionPlaceholder
        title="Gift with Purchase (GWP)"
        description="Reward customers with free gifts when they reach a certain spending threshold or buy specific items."
        icon={Gift}
        features={[
            'Spend-threshold gifts',
            'Buy X Get Gift Y',
            'Multiple gift selection',
            'Automatic gift addition to cart',
            'Progress bar for gift eligibility',
            'Inventory-managed gifts',
        ]}
    />
);

export default GiftWithPurchase;
