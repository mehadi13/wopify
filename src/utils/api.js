const api = {
    async fetch(endpoint, options = {}) {
        const { apiUrl, nonce } = window.woopifyData || { apiUrl: '/wp-json/wc/v3/', nonce: '' };

        // Base API URL is usually /wp-json/
        const baseApiUrl = apiUrl.replace('wc/v3/', '');
        const url = endpoint.startsWith('http')
            ? endpoint
            : ((endpoint.includes('wp/v2') || endpoint.includes('woopify/v1')) ? `${baseApiUrl}${endpoint}` : `${apiUrl}${endpoint}`);

        const defaultHeaders = {
            'X-WP-Nonce': nonce,
        };

        if (!(options.body instanceof FormData)) {
            defaultHeaders['Content-Type'] = 'application/json';
        }

        const mergedOptions = {
            ...options,
            credentials: 'include',
            headers: {
                ...defaultHeaders,
                ...(options.headers || {}),
            },
        };

        const response = await fetch(url, mergedOptions);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `API error: ${response.status}`);
        }

        return response.json();
    },

    get(endpoint, options = {}) {
        return this.fetch(endpoint, { ...options, method: 'GET' });
    },

    post(endpoint, data, options = {}) {
        return this.fetch(endpoint, {
            ...options,
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    put(endpoint, data, options = {}) {
        return this.fetch(endpoint, {
            ...options,
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    delete(endpoint, options = {}) {
        return this.fetch(endpoint, { ...options, method: 'DELETE' });
    }
};

export default api;
