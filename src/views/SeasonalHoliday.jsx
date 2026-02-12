import React from 'react';
import { Calendar } from 'lucide-react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const SeasonalHoliday = () => (
    <PromotionPlaceholder
        title="Seasonal & Holiday Deals"
        description="Launch themed promotions and decorations for holidays and shopping seasons."
        icon={Calendar}
        features={[
            'Holiday-themed site skins',
            'Scheduled event banners',
            'Gift wrapping options',
            'Countdown to holiday end',
            'Seasonal discount rules',
            'Holiday gift guides',
        ]}
    />
);

export default SeasonalHoliday;
