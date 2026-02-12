import React from 'react';
import { Star } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const LoyaltyRewards = () => (
    <PromotionPlaceholder
        title="Loyalty & Rewards"
        description="Build customer loyalty by rewarding purchases with points that can be redeemed for discounts."
        icon={Star}
        features={[
            'Points for every dollar spent',
            'Referral bonus points',
            'Birthday reward points',
            'Redemption tiers & rules',
            'VIP membership levels',
            'Loyalty dashboard for customers',
        ]}
    />
);

export default LoyaltyRewards;
