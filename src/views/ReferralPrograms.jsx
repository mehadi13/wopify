import React from 'react';
import { UserPlus } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const ReferralPrograms = () => (
    <PromotionPlaceholder
        title="Referral Programs"
        description="Turn your customers into brand advocates with a powerful refer-a-friend program."
        icon={UserPlus}
        features={[
            'Personalized referral links',
            'Referrer & Friend rewards',
            'Social sharing integration',
            'Referral tracking dashboard',
            'Fraud detection & prevention',
            'Automated reward delivery',
        ]}
    />
);

export default ReferralPrograms;
