import React from 'react';
import { Gift } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const BogoMultiBuy = () => (
    <PromotionPlaceholder
        title="BOGO & Multi-Buy"
        description="Create buy-one-get-one and multi-buy promotions to increase average order value."
        icon={Gift}
        features={[
            'Buy One Get One Free',
            'Buy X Get Y deals',
            'Multi-buy discounts',
            'Mix & match bundles',
            'Product-specific rules',
            'Automatic cart application',
        ]}
    />
);

export default BogoMultiBuy;
