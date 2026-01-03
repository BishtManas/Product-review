/**
 * API Configuration and Helper Functions
 */

// API Base URL - Change this to your backend URL
const API_BASE_URL = 'http://127.0.0.1:8000';

/**
 * Make API request
 */
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };
    
    // Add auth token if exists
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        return {
            success: response.ok,
            status: response.status,
            data: data
        };
    } catch (error) {
        console.error('API Request Error:', error);
        return {
            success: false,
            status: 0,
            data: {
                success: false,
                message: 'Network error. Please check your connection.'
            }
        };
    }
}

/**
 * Auth API Functions
 */
const AuthAPI = {
    /**
     * Login user
     */
    login: async (email, password) => {
        return await apiRequest('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    },
    
    /**
     * Register user
     */
    register: async (email, password, full_name) => {
        return await apiRequest('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password, full_name })
        });
    },
    
    /**
     * Get user profile
     */
    getProfile: async () => {
        return await apiRequest('/api/auth/profile', {
            method: 'GET'
        });
    },
    
    /**
     * Update user profile
     */
    updateProfile: async (full_name) => {
        return await apiRequest('/api/auth/profile', {
            method: 'PUT',
            body: JSON.stringify({ full_name })
        });
    },
    
    /**
     * Change password
     */
    changePassword: async (old_password, new_password) => {
        return await apiRequest('/api/auth/change-password', {
            method: 'POST',
            body: JSON.stringify({ old_password, new_password })
        });
    },
    
    /**
     * Delete account
     */
    deleteAccount: async (password) => {
        return await apiRequest('/api/auth/delete-account', {
            method: 'POST',
            body: JSON.stringify({ password })
        });
    }
};

/**
 * Local Storage Helper Functions
 */
const Storage = {
    setToken: (token) => {
        localStorage.setItem('access_token', token);
    },
    
    getToken: () => {
        return localStorage.getItem('access_token');
    },
    
    removeToken: () => {
        localStorage.removeItem('access_token');
    },
    
    setUser: (user) => {
        localStorage.setItem('user', JSON.stringify(user));
    },
    
    getUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },
    
    removeUser: () => {
        localStorage.removeItem('user');
    },
    
    clear: () => {
        localStorage.clear();
    }
};


/**
 * Products API Functions
 */

const ProductsAPI = {
    /**
     * Search products across platforms
     */
    // search: async (query, platforms = ['amazon', 'flipkart', 'myntra']) => {
    //     return await apiRequest('/products/search', {
    //         method: 'POST',
    //         body: JSON.stringify({ query, platforms })
    //     });
    // },
    
    // /**
    //  * Compare products
    //  */
    // compare: async (product_ids) => {
    //     return await apiRequest('/products/compare', {
    //         method: 'POST',
    //         body: JSON.stringify({ product_ids })
    //     });
    // },
    
    // /**
    //  * Get product details
    //  */
    // getDetails: async (product_id) => {
    //     return await apiRequest(`/products/details/${product_id}`, {
    //         method: 'GET'
    //     });
    // }
    searchProduct: async (query) => {
    return await apiRequest(`/api/search/search?q=${query}`, {
        method: 'GET'
    });
}

};