import React from 'react';
import PromotionPlaceholder from '../components/PromotionPlaceholder';

const ComingSoon = ({ title, description, features, icon }) => {
    const defaultFeatures = [
        `Real-time ${title ? title.toLowerCase() : 'feature'} customization`,
        'Custom display conditions & triggers',
        'Advanced scheduling & urgency timers',
        'Mobile-responsive design & styling',
        'Detailed performance analytics',
        'Seamless WooCommerce integration'
    ];

    return (
        <PromotionPlaceholder
            title={title || 'Feature'}
            description={description || `Manage and configure ${title ? title.toLowerCase() : 'feature'} settings for your store.`}
            icon={icon}
            features={features || defaultFeatures}
        />
    );
};

export default ComingSoon;
