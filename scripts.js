/**
 * WATCH SHOP - Advanced Search and Filter System
 * Complete e-commerce solution for watch shop
 * Version 1.0.0
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('🕐 Watch Shop - Advanced Search System Initializing...');
    
    // =================== CONFIGURATION ===================
    const CONFIG = {
        watchesPerPage: 8,
        searchDebounceDelay: 300,
        minSearchLength: 2,
        defaultSort: 'featured',
        currency: '$',
        ratingScale: 5
    };
    
    // =================== DATA STORAGE ===================
    const WATCHES_DATABASE = [
        // ===== MEN'S WATCHES =====
        {
            id: 1,
            name: "Carlington Classic",
            brand: "Carlington",
            category: "mens",
            type: "analog",
            price: 89.99,
            originalPrice: 119.99,
            rating: 4.5,
            reviews: 128,
            image: "https://m.media-amazon.com/images/I/81DNqgUkQLL._SX679_.jpg",
            description: "Carlington Analog Watch for Men Stainless Steel Dial with Date and Leather Band",
            features: ["Leather Strap", "Date Display", "Water Resistant", "Scratch Resistant"],
            specifications: {
                dialColor: "black",
                strapMaterial: "leather",
                strapColor: "brown",
                waterResistance: "50m",
                movement: "quartz",
                caseMaterial: "stainless steel",
                caseSize: "46mm",
                warranty: "1 year"
            },
            stock: 15,
            isFeatured: true,
            isNew: false,
            discount: 25,
            tags: ["classic", "business", "formal", "leather"]
        },
        {
            id: 2,
            name: "Fastrack Minimalist Black",
            brand: "Fastrack",
            category: "mens",
            type: "analog",
            price: 59.99,
            originalPrice: 79.99,
            rating: 4.3,
            reviews: 89,
            image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
            description: "Fastrack Analog Black Dial Men's Casual Watch with Metal Strap",
            features: ["Metal Strap", "Minimalist Design", "Luminous Hands", "Date Function"],
            specifications: {
                dialColor: "black",
                strapMaterial: "metal",
                strapColor: "silver",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "stainless steel",
                caseSize: "42mm",
                warranty: "2 years"
            },
            stock: 22,
            isFeatured: true,
            isNew: true,
            discount: 25,
            tags: ["minimalist", "casual", "modern", "metal"]
        },
        {
            id: 3,
            name: "Fastrack Redux Blue-Grey",
            brand: "Fastrack",
            category: "mens",
            type: "analog",
            price: 64.99,
            rating: 4.2,
            reviews: 45,
            image: "https://images.unsplash.com/photo-1547996160-81bc1c494b0f?w-400&h=400&fit=crop",
            description: "Redux Analog Blue-Grey Dial Men's Casual Watch with Leather Band",
            features: ["Blue Dial", "Leather Band", "Chronograph", "Tachymeter"],
            specifications: {
                dialColor: "blue",
                strapMaterial: "leather",
                strapColor: "blue",
                waterResistance: "50m",
                movement: "quartz",
                caseMaterial: "stainless steel",
                caseSize: "44mm",
                warranty: "1 year"
            },
            stock: 18,
            isFeatured: false,
            isNew: false,
            discount: 0,
            tags: ["sports", "chronograph", "blue", "leather"]
        },
        {
            id: 4,
            name: "NIBOSI Professional",
            brand: "NIBOSI",
            category: "mens",
            type: "analog",
            price: 49.99,
            originalPrice: 69.99,
            rating: 4.0,
            reviews: 156,
            image: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=400&h=400&fit=crop",
            description: "NIBOSI Men's Watch Analog Quartz Black Dial Professional Wrist Watch",
            features: ["Professional", "Business", "Date Window", "Mineral Glass"],
            specifications: {
                dialColor: "black",
                strapMaterial: "leather",
                strapColor: "black",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "alloy",
                caseSize: "40mm",
                warranty: "1 year"
            },
            stock: 30,
            isFeatured: true,
            isNew: false,
            discount: 29,
            tags: ["professional", "business", "affordable", "black"]
        },
        {
            id: 5,
            name: "TIMEX Expedition",
            brand: "TIMEX",
            category: "mens",
            type: "analog",
            price: 129.99,
            rating: 4.7,
            reviews: 234,
            image: "https://m.media-amazon.com/images/I/61GeqMe3NZL._SX679_.jpg",
            description: "TIMEX Men Leather Automatic Analog Black Dial Expedition Series",
            features: ["Automatic Movement", "Leather Strap", "Indiglo Backlight", "Weekday Calendar"],
            specifications: {
                dialColor: "black",
                strapMaterial: "leather",
                strapColor: "brown",
                waterResistance: "100m",
                movement: "automatic",
                caseMaterial: "brass",
                caseSize: "42mm",
                warranty: "3 years"
            },
            stock: 8,
            isFeatured: true,
            isNew: false,
            discount: 0,
            tags: ["expedition", "automatic", "premium", "outdoor"]
        },
        {
            id: 6,
            name: "LONGBO Chronograph",
            brand: "LONGBO",
            category: "mens",
            type: "chronograph",
            price: 79.99,
            originalPrice: 99.99,
            rating: 4.4,
            reviews: 67,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
            description: "LONGBO Analog Business Casual Stainless Steel Decorative Subdials Chronograph",
            features: ["Chronograph", "Subdials", "Stainless Steel", "Tachymeter"],
            specifications: {
                dialColor: "silver",
                strapMaterial: "metal",
                strapColor: "silver",
                waterResistance: "50m",
                movement: "quartz",
                caseMaterial: "stainless steel",
                caseSize: "45mm",
                warranty: "2 years"
            },
            stock: 12,
            isFeatured: false,
            isNew: true,
            discount: 20,
            tags: ["chronograph", "sports", "metal", "subdials"]
        },
        {
            id: 7,
            name: "Noise Pulse 2 Max",
            brand: "Noise",
            category: "mens",
            type: "smartwatch",
            price: 149.99,
            originalPrice: 199.99,
            rating: 4.6,
            reviews: 892,
            image: "https://m.media-amazon.com/images/I/41gBhLWS0EL._SX300_SY300_QL70_FMwebp_.jpg",
            description: "Noise Pulse 2 Max 1.85\" Display, Bluetooth Calling Smart Watch, 10 Days Battery",
            features: ["Bluetooth Calling", "Heart Rate Monitor", "SpO2", "100+ Sports Modes"],
            specifications: {
                dialColor: "black",
                strapMaterial: "silicone",
                strapColor: "black",
                waterResistance: "IP68",
                movement: "digital",
                caseMaterial: "plastic",
                caseSize: "46mm",
                warranty: "1 year"
            },
            stock: 45,
            isFeatured: true,
            isNew: false,
            discount: 25,
            tags: ["smartwatch", "fitness", "bluetooth", "health"]
        },
        {
            id: 8,
            name: "Fire-Boltt Gladiator",
            brand: "Fire-Boltt",
            category: "mens",
            type: "smartwatch",
            price: 119.99,
            rating: 4.5,
            reviews: 567,
            image: "https://images.unsplash.com/photo-1579586337278-3f7e7f5e7c6a?w=400&h=400&fit=crop",
            description: "Fire-Boltt Gladiator 1.96\" Biggest Display Smart Watch with Bluetooth Calling",
            features: ["1.96\" Display", "Voice Assistant", "123 Sports Modes", "SpO2 Monitoring"],
            specifications: {
                dialColor: "black",
                strapMaterial: "silicone",
                strapColor: "black",
                waterResistance: "IP67",
                movement: "digital",
                caseMaterial: "metal",
                caseSize: "48mm",
                warranty: "1 year"
            },
            stock: 32,
            isFeatured: false,
            isNew: true,
            discount: 0,
            tags: ["smartwatch", "large display", "fitness", "voice"]
        },
        {
            id: 9,
            name: "Timewear Slim Leather",
            brand: "Timewear",
            category: "mens",
            type: "analog",
            price: 74.99,
            rating: 4.1,
            reviews: 34,
            image: "https://images.unsplash.com/photo-1547996160-81bc1c494b0f?w=400&h=400&fit=crop",
            description: "TIMEWEAR Analog Slim Two Hands Leather Strap Watches for Men",
            features: ["Slim Design", "Two Hands", "Minimalist", "Leather Strap"],
            specifications: {
                dialColor: "white",
                strapMaterial: "leather",
                strapColor: "brown",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "stainless steel",
                caseSize: "38mm",
                warranty: "1 year"
            },
            stock: 20,
            isFeatured: false,
            isNew: false,
            discount: 0,
            tags: ["slim", "minimalist", "leather", "formal"]
        },
        {
            id: 10,
            name: "SKMEI Creative Design",
            brand: "SKMEI",
            category: "mens",
            type: "digital",
            price: 39.99,
            originalPrice: 59.99,
            rating: 3.9,
            reviews: 89,
            image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=400&h=400&fit=crop",
            description: "SKMEI Men's Watch New Wheels Rolling Creative Fashion Wristwatch",
            features: ["Creative Design", "Digital Display", "Alarm", "Stopwatch"],
            specifications: {
                dialColor: "black",
                strapMaterial: "rubber",
                strapColor: "black",
                waterResistance: "50m",
                movement: "digital",
                caseMaterial: "plastic",
                caseSize: "44mm",
                warranty: "6 months"
            },
            stock: 25,
            isFeatured: false,
            isNew: false,
            discount: 33,
            tags: ["digital", "creative", "casual", "youth"]
        },
        
        // ===== WOMEN'S WATCHES =====
        {
            id: 11,
            name: "Fire-Boltt Phoenix Luxury",
            brand: "Fire-Boltt",
            category: "womens",
            type: "smartwatch",
            price: 129.99,
            originalPrice: 169.99,
            rating: 4.7,
            reviews: 432,
            image: "https://m.media-amazon.com/images/I/51w6VCsZ6GL._SX300_SY300_QL70_FMwebp_.jpg",
            description: "Fire-Boltt Phoenix Ultra Luxury Stainless Steel Bluetooth Calling Smartwatch",
            features: ["Stainless Steel", "Bluetooth Calling", "AI Voice Assistant", "120 Sports Modes"],
            specifications: {
                dialColor: "gold",
                strapMaterial: "metal",
                strapColor: "gold",
                waterResistance: "IP68",
                movement: "digital",
                caseMaterial: "stainless steel",
                caseSize: "40mm",
                warranty: "1 year"
            },
            stock: 28,
            isFeatured: true,
            isNew: false,
            discount: 24,
            tags: ["luxury", "smartwatch", "women", "gold"]
        },
        {
            id: 12,
            name: "Imperious Rose Gold",
            brand: "Imperious",
            category: "womens",
            type: "analog",
            price: 79.99,
            rating: 4.4,
            reviews: 156,
            image: "https://m.media-amazon.com/images/I/51LTJjshaIL._SX679_.jpg",
            description: "Women's Rose Gold Dial Stainless Steel Diamond Studded Watch",
            features: ["Rose Gold", "Diamond Studded", "Stainless Steel", "Elegant Design"],
            specifications: {
                dialColor: "gold",
                strapMaterial: "metal",
                strapColor: "gold",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "stainless steel",
                caseSize: "34mm",
                warranty: "1 year"
            },
            stock: 16,
            isFeatured: true,
            isNew: true,
            discount: 0,
            tags: ["rose gold", "diamond", "elegant", "fashion"]
        },
        {
            id: 13,
            name: "Fastrack Vyb Lilac",
            brand: "Fastrack",
            category: "womens",
            type: "analog",
            price: 69.99,
            rating: 4.3,
            reviews: 98,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
            description: "Fastrack Vyb Quartz Analog Lilac Dial Stainless Steel Strap Watch",
            features: ["Lilac Dial", "Stainless Steel", "Minimalist", "Fashionable"],
            specifications: {
                dialColor: "purple",
                strapMaterial: "metal",
                strapColor: "silver",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "stainless steel",
                caseSize: "32mm",
                warranty: "1 year"
            },
            stock: 24,
            isFeatured: false,
            isNew: false,
            discount: 0,
            tags: ["lilac", "fashion", "minimalist", "women"]
        },
        {
            id: 14,
            name: "NIBOSI Diamond Rose",
            brand: "NIBOSI",
            category: "womens",
            type: "analog",
            price: 54.99,
            originalPrice: 74.99,
            rating: 4.2,
            reviews: 201,
            image: "https://m.media-amazon.com/images/I/61BkvqJ28NL._SX679_.jpg",
            description: "NIBOSI Women Watches Analogue Rose Gold Dial with Stylish Diamond Studded",
            features: ["Diamond Studded", "Rose Gold", "Elegant", "Gift Box"],
            specifications: {
                dialColor: "gold",
                strapMaterial: "metal",
                strapColor: "gold",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "alloy",
                caseSize: "30mm",
                warranty: "1 year"
            },
            stock: 35,
            isFeatured: false,
            isNew: false,
            discount: 27,
            tags: ["diamond", "rose gold", "gift", "elegant"]
        },
        {
            id: 15,
            name: "Sonata Poze Pink",
            brand: "Sonata",
            category: "womens",
            type: "analog",
            price: 44.99,
            rating: 4.0,
            reviews: 87,
            image: "https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=400&h=400&fit=crop",
            description: "Sonata Poze Quartz Analog Pink Dial Metal Strap Watch for Women",
            features: ["Pink Dial", "Metal Strap", "Slim Design", "Affordable"],
            specifications: {
                dialColor: "pink",
                strapMaterial: "metal",
                strapColor: "silver",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "brass",
                caseSize: "28mm",
                warranty: "1 year"
            },
            stock: 40,
            isFeatured: false,
            isNew: true,
            discount: 0,
            tags: ["pink", "affordable", "slim", "casual"]
        },
        {
            id: 16,
            name: "Casio Baby-G Pink",
            brand: "Casio",
            category: "womens",
            type: "digital",
            price: 89.99,
            rating: 4.6,
            reviews: 312,
            image: "https://images.unsplash.com/photo-1579586337278-3f7e7f5e7c6a?w=400&h=400&fit=crop",
            description: "Casio Baby-G Analog-Digital Pink Resin Strap Sports Watch",
            features: ["Analog-Digital", "Shock Resistant", "World Time", "5 Alarms"],
            specifications: {
                dialColor: "pink",
                strapMaterial: "resin",
                strapColor: "pink",
                waterResistance: "100m",
                movement: "digital",
                caseMaterial: "resin",
                caseSize: "42mm",
                warranty: "2 years"
            },
            stock: 18,
            isFeatured: true,
            isNew: false,
            discount: 0,
            tags: ["casio", "sports", "pink", "digital"]
        },
        {
            id: 17,
            name: "Titan Raga Gold",
            brand: "Titan",
            category: "womens",
            type: "analog",
            price: 149.99,
            originalPrice: 199.99,
            rating: 4.8,
            reviews: 189,
            image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
            description: "Titan Raga Analog Gold Dial Gold Plated Bracelet Watch for Women",
            features: ["Gold Plated", "Mother of Pearl Dial", "Diamond Markers", "Elegant"],
            specifications: {
                dialColor: "white",
                strapMaterial: "metal",
                strapColor: "gold",
                waterResistance: "30m",
                movement: "quartz",
                caseMaterial: "brass",
                caseSize: "26mm",
                warranty: "2 years"
            },
            stock: 12,
            isFeatured: true,
            isNew: false,
            discount: 25,
            tags: ["titan", "luxury", "gold", "elegant"]
        },
        {
            id: 18,
            name: "Apple Watch Series 9",
            brand: "Apple",
            category: "womens",
            type: "smartwatch",
            price: 399.99,
            rating: 4.9,
            reviews: 1245,
            image: "https://images.unsplash.com/photo-1579586337278-3f7e7f5e7c6a?w=400&h=400&fit=crop",
            description: "Apple Watch Series 9 GPS 41mm Midnight Aluminum Case with Sport Band",
            features: ["Always-On Display", "ECG App", "Blood Oxygen", "GPS"],
            specifications: {
                dialColor: "black",
                strapMaterial: "silicone",
                strapColor: "black",
                waterResistance: "50m",
                movement: "digital",
                caseMaterial: "aluminum",
                caseSize: "41mm",
                warranty: "1 year"
            },
            stock: 15,
            isFeatured: true,
            isNew: true,
            discount: 0,
            tags: ["apple", "premium", "health", "fitness"]
        }
    ];
    
    // =================== STATE MANAGEMENT ===================
    let state = {
        currentPage: 1,
        totalPages: 1,
        filteredWatches: [],
        allWatches: [...WATCHES_DATABASE],
        activeFilters: new Map(),
        currentView: 'grid',
        sortBy: CONFIG.defaultSort,
        searchHistory: [],
        favorites: new Set()
    };
    
    // =================== DOM ELEMENTS ===================
    const elements = {
        // Search & Filter
        searchInput: document.getElementById('searchInput'),
        searchBtn: document.getElementById('searchBtn'),
        categoryFilter: document.getElementById('categoryFilter'),
        brandFilter: document.getElementById('brandFilter'),
        priceFilter: document.getElementById('priceFilter'),
        colorFilter: document.getElementById('colorFilter'),
        typeFilter: document.getElementById('typeFilter'),
        waterResistanceFilter: document.getElementById('waterResistanceFilter'),
        strapFilter: document.getElementById('strapFilter'),
        sortFilter: document.getElementById('sortFilter'),
        
        // Toggles & Buttons
        toggleAdvancedFilters: document.getElementById('toggleAdvancedFilters'),
        advancedFilters: document.getElementById('advancedFilters'),
        clearFiltersBtn: document.getElementById('clearFilters'),
        resetSearchBtn: document.getElementById('resetSearch'),
        
        // Display Elements
        watchesContainer: document.getElementById('watchesContainer'),
        activeFiltersContainer: document.getElementById('activeFilters'),
        resultsCount: document.getElementById('resultsCount'),
        noResults: document.getElementById('noResults'),
        loadingIndicator: document.getElementById('loadingIndicator'),
        pagination: document.getElementById('pagination'),
        
        // View Controls
        viewButtons: document.querySelectorAll('.view-btn'),
        
        // Navigation
        menuToggle: document.querySelector('.menu-toggle'),
        navMenu: document.querySelector('.nav-menu')
    };
    
    // =================== UTILITY FUNCTIONS ===================
    const utils = {
        formatPrice(price) {
            return `${CONFIG.currency}${price.toFixed(2)}`;
        },
        
        calculateDiscount(original, current) {
            return Math.round(((original - current) / original) * 100);
        },
        
        generateRatingStars(rating) {
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            let stars = '';
            
            for (let i = 0; i < fullStars; i++) {
                stars += '<i class="fas fa-star"></i>';
            }
            
            if (hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            }
            
            const emptyStars = CONFIG.ratingScale - Math.ceil(rating);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<i class="far fa-star"></i>';
            }
            
            return stars;
        },
        
        debounce(func, delay) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, delay);
            };
        },
        
        getPriceRange(min, max) {
            if (min === 0 && max === 50) return 'Under $50';
            if (min === 50 && max === 100) return '$50 - $100';
            if (min === 100 && max === 200) return '$100 - $200';
            if (min === 200 && max === 500) return '$200 - $500';
            if (min === 500) return 'Over $500';
            return 'All Prices';
        },
        
        saveToLocalStorage(key, value) {
            try {
                localStorage.setItem(`watchShop_${key}`, JSON.stringify(value));
            } catch (e) {
                console.warn('LocalStorage not available:', e);
            }
        },
        
        loadFromLocalStorage(key) {
            try {
                const item = localStorage.getItem(`watchShop_${key}`);
                return item ? JSON.parse(item) : null;
            } catch (e) {
                console.warn('LocalStorage not available:', e);
                return null;
            }
        }
    };
    
    
    // =================== INITIALIZATION ===================
    function initializeApp() {
        console.log('🚀 Initializing Watch Shop Application...');
        
        // Load saved state
        loadSavedState();
        
        // Initialize filters
        initializeFilters();
        
        // Render initial watches
        filterAndRenderWatches();
        
        // Setup event listeners
        setupEventListeners();
        
        // Show welcome message
        showWelcomeMessage();
        
        console.log('✅ Application initialized successfully');
        console.log(`📊 Total watches: ${state.allWatches.length}`);
    }
    
    function loadSavedState() {
        const savedFilters = utils.loadFromLocalStorage('filters');
        const savedFavorites = utils.loadFromLocalStorage('favorites');
        const savedView = utils.loadFromLocalStorage('view');
        
        if (savedFilters) {
            Object.entries(savedFilters).forEach(([key, value]) => {
                const element = elements[key];
                if (element && value) {
                    element.value = value;
                }
            });
        }
        
        if (savedFavorites) {
            state.favorites = new Set(savedFavorites);
        }
        
        if (savedView) {
            state.currentView = savedView;
            updateViewControls();
        }
    }
    
    function saveFiltersState() {
        const filters = {
            searchInput: elements.searchInput.value,
            categoryFilter: elements.categoryFilter.value,
            brandFilter: elements.brandFilter.value,
            priceFilter: elements.priceFilter.value,
            colorFilter: elements.colorFilter.value,
            typeFilter: elements.typeFilter.value,
            waterResistanceFilter: elements.waterResistanceFilter.value,
            strapFilter: elements.strapFilter.value,
            sortFilter: elements.sortFilter.value
        };
        
        utils.saveToLocalStorage('filters', filters);
    }
    
    // =================== FILTER INITIALIZATION ===================
    function initializeFilters() {
        // Populate brand filter
        populateBrandFilter();
        
        // Set initial active filters
        updateActiveFilters();
    }
    
    function populateBrandFilter() {
        const brands = new Set(state.allWatches.map(watch => watch.brand));
        const sortedBrands = Array.from(brands).sort();
        
        // Clear existing options except "All Brands"
        while (elements.brandFilter.options.length > 1) {
            elements.brandFilter.remove(1);
        }
        
        // Add brands
        sortedBrands.forEach(brand => {
            const option = document.createElement('option');
            option.value = brand.toLowerCase();
            option.textContent = brand;
            elements.brandFilter.appendChild(option);
        });
    }
    
    // =================== SEARCH & FILTER FUNCTIONS ===================
    function filterWatches() {
        const searchTerm = elements.searchInput.value.toLowerCase().trim();
        const category = elements.categoryFilter.value;
        const brand = elements.brandFilter.value;
        const priceRange = elements.priceFilter.value;
        const color = elements.colorFilter.value;
        const type = elements.typeFilter.value;
        const waterResistance = elements.waterResistanceFilter.value;
        const strapMaterial = elements.strapFilter.value;
        const sortBy = elements.sortFilter.value;
        
        // Start with all watches
        let filtered = [...state.allWatches];
        
        // Apply search
        if (searchTerm.length >= CONFIG.minSearchLength) {
            filtered = filtered.filter(watch => {
                const searchableText = `
                    ${watch.name} 
                    ${watch.brand} 
                    ${watch.description} 
                    ${watch.category}
                    ${watch.type}
                    ${watch.features.join(' ')}
                    ${watch.tags.join(' ')}
                `.toLowerCase();
                
                return searchableText.includes(searchTerm);
            });
            
            // Add to search history
            if (searchTerm && !state.searchHistory.includes(searchTerm)) {
                state.searchHistory.push(searchTerm);
                if (state.searchHistory.length > 10) {
                    state.searchHistory.shift();
                }
            }
        }
        
        // Apply category filter
        if (category !== 'all') {
            filtered = filtered.filter(watch => watch.category === category);
        }
        
        // Apply brand filter
        if (brand !== 'all') {
            filtered = filtered.filter(watch => 
                watch.brand.toLowerCase() === brand
            );
        }
        
        // Apply price filter
        if (priceRange !== 'all') {
            const [min, max] = priceRange.split('-').map(val => {
                if (val.endsWith('+')) return parseFloat(val);
                return val ? parseFloat(val) : (priceRange === '0-50' ? 0 : Infinity);
            });
            
            filtered = filtered.filter(watch => {
                if (priceRange === '500+') {
                    return watch.price >= 500;
                }
                return watch.price >= min && watch.price <= max;
            });
        }
        
        // Apply color filter
        if (color !== 'all') {
            filtered = filtered.filter(watch => 
                watch.specifications.dialColor === color
            );
        }
        
        // Apply type filter
        if (type !== 'all') {
            filtered = filtered.filter(watch => watch.type === type);
        }
        
        // Apply water resistance filter
        if (waterResistance !== 'all') {
            filtered = filtered.filter(watch => 
                watch.specifications.waterResistance === waterResistance
            );
        }
        
        // Apply strap material filter
        if (strapMaterial !== 'all') {
            filtered = filtered.filter(watch => 
                watch.specifications.strapMaterial === strapMaterial
            );
        }
        
        // Sort results
        filtered = sortWatches(filtered, sortBy);
        
        // Update state
        state.filteredWatches = filtered;
        state.sortBy = sortBy;
        state.currentPage = 1;
        
        // Update active filters
        updateActiveFilters();
        
        // Save filters state
        saveFiltersState();
        
        return filtered;
    }
    
    function sortWatches(watches, sortBy) {
        const sorted = [...watches];
        
        switch (sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
                
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
                
            case 'name-asc':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
                
            case 'name-desc':
                return sorted.sort((a, b) => b.name.localeCompare(a.name));
                
            case 'newest':
                return sorted.sort((a, b) => {
                    if (a.isNew && !b.isNew) return -1;
                    if (!a.isNew && b.isNew) return 1;
                    return 0;
                });
                
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
                
            case 'featured':
            default:
                return sorted.sort((a, b) => {
                    if (a.isFeatured && !b.isFeatured) return -1;
                    if (!a.isFeatured && b.isFeatured) return 1;
                    if (a.isNew && !b.isNew) return -1;
                    if (!a.isNew && b.isNew) return 1;
                    return b.rating - a.rating;
                });
        }
    }
    
    function updateActiveFilters() {
        const activeFilters = [];
        elements.activeFiltersContainer.innerHTML = '';
        
        // Check each filter
        const filters = [
            { id: 'categoryFilter', name: 'Category', element: elements.categoryFilter },
            { id: 'brandFilter', name: 'Brand', element: elements.brandFilter },
            { id: 'priceFilter', name: 'Price', element: elements.priceFilter },
            { id: 'colorFilter', name: 'Color', element: elements.colorFilter },
            { id: 'typeFilter', name: 'Type', element: elements.typeFilter },
            { id: 'waterResistanceFilter', name: 'Water Resistance', element: elements.waterResistanceFilter },
            { id: 'strapFilter', name: 'Strap', element: elements.strapFilter }
        ];
        
        filters.forEach(filter => {
            if (filter.element && filter.element.value !== 'all') {
                const value = filter.element.options[filter.element.selectedIndex].text;
                activeFilters.push({
                    id: filter.id,
                    name: filter.name,
                    value: value
                });
            }
        });
        
        // Add search term if present
        const searchTerm = elements.searchInput.value.trim();
        if (searchTerm.length >= CONFIG.minSearchLength) {
            activeFilters.push({
                id: 'searchInput',
                name: 'Search',
                value: `"${searchTerm}"`
            });
        }
        
        // Display active filters
        if (activeFilters.length > 0) {
            activeFilters.forEach(filter => {
                const filterTag = document.createElement('div');
                filterTag.className = 'active-filter-tag';
                filterTag.innerHTML = `
                    ${filter.name}: ${filter.value}
                    <span class="remove-filter" data-filter-id="${filter.id}">
                        <i class="fas fa-times"></i>
                    </span>
                `;
                elements.activeFiltersContainer.appendChild(filterTag);
            });
            
            elements.activeFiltersContainer.style.display = 'flex';
        } else {
            elements.activeFiltersContainer.style.display = 'none';
        }
    }
    
    // =================== RENDERING FUNCTIONS ===================
    function filterAndRenderWatches() {
        // Show loading
        showLoading(true);
        
        // Filter watches
        const filteredWatches = filterWatches();
        
        // Calculate pagination
        state.totalPages = Math.ceil(filteredWatches.length / CONFIG.watchesPerPage);
        
        // Get watches for current page
        const startIndex = (state.currentPage - 1) * CONFIG.watchesPerPage;
        const endIndex = startIndex + CONFIG.watchesPerPage;
        const watchesToShow = filteredWatches.slice(startIndex, endIndex);
        
        // Render watches
        renderWatches(watchesToShow);
        
        // Update results count
        updateResultsCount(filteredWatches.length);
        
        // Update pagination
        updatePagination();
        
        // Hide loading
        showLoading(false);
        
        // Show/hide no results message
        elements.noResults.style.display = filteredWatches.length === 0 ? 'block' : 'none';
    }
    
    function renderWatches(watches) {
        elements.watchesContainer.innerHTML = '';
        
        if (watches.length === 0) {
            elements.watchesContainer.innerHTML = `
                <div class="no-watches-found">
                    <i class="fas fa-search fa-3x"></i>
                    <h3>No watches match your criteria</h3>
                    <p>Try adjusting your filters or search term</p>
                </div>
            `;
            return;
        }
        
        watches.forEach(watch => {
            const watchCard = createWatchCard(watch);
            elements.watchesContainer.appendChild(watchCard);
        });
        
        // Update container class for view mode
        elements.watchesContainer.className = state.currentView === 'list' ? 
            'watches-grid list-view' : 'watches-grid';
    }
    
    function createWatchCard(watch) {
        const card = document.createElement('div');
        card.className = `watch-card ${state.currentView === 'list' ? 'list-view' : ''}`;
        card.dataset.id = watch.id;
        card.dataset.category = watch.category;
        card.dataset.brand = watch.brand.toLowerCase();
        
                // Generate discount badge HTML
        const discountBadge = watch.discount > 0 ? 
            `<span class="discount-badge">-${watch.discount}%</span>` : '';
        
        // Generate original price HTML
        const originalPrice = watch.originalPrice ? 
            `<span class="original-price">${utils.formatPrice(watch.originalPrice)}</span>` : '';
        
        // Generate stock status
        const stockStatus = watch.stock < 10 ? 
            `<span class="low-stock">Only ${watch.stock} left</span>` : 
            `<span class="in-stock">In Stock</span>`;
        
        // Generate rating HTML
        const ratingStars = utils.generateRatingStars(watch.rating);
        
        card.innerHTML = `
            <div class="watch-image-container">
                <img src="${watch.image}" alt="${watch.name}" class="watch-image" loading="lazy">
                ${discountBadge}
                ${watch.isNew ? '<span class="new-badge">NEW</span>' : ''}
                ${watch.isFeatured ? '<span class="featured-badge">FEATURED</span>' : ''}
                <button class="favorite-btn ${state.favorites.has(watch.id) ? 'active' : ''}" 
                        data-watch-id="${watch.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="watch-info">
                <div class="watch-header">
                    <h3>${watch.name}</h3>
                    <span class="watch-brand">${watch.brand}</span>
                </div>
                <p class="watch-description">${watch.description}</p>
                
                <div class="watch-features">
                    ${watch.features.slice(0, 3).map(feature => 
                        `<span class="feature-tag">${feature}</span>`
                    ).join('')}
                </div>
                
                <div class="watch-meta">
                    <div class="price-section">
                        <span class="watch-price">${utils.formatPrice(watch.price)}</span>
                        ${originalPrice}
                    </div>
                    <div class="rating-section">
                        ${ratingStars}
                        <span class="rating-count">(${watch.reviews})</span>
                    </div>
                </div>
                
                <div class="watch-specs">
                    <span><i class="fas fa-tint"></i> ${watch.specifications.waterResistance}</span>
                    <span><i class="fas fa-expand-alt"></i> ${watch.specifications.caseSize}</span>
                    <span><i class="fas fa-shield-alt"></i> ${watch.specifications.warranty}</span>
                </div>
                
                <div class="watch-actions">
                    <button class="view-details" data-watch-id="${watch.id}">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    <button class="add-to-cart" data-watch-id="${watch.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
                
                <div class="watch-footer">
                    ${stockStatus}
                    <span class="watch-type">${watch.type}</span>
                </div>
            </div>
        `;
        
        return card;
    }
    
    function updateResultsCount(count) {
        elements.resultsCount.textContent = `Showing ${count} watches`;
    }
    
    function updatePagination() {
        elements.pagination.innerHTML = '';
        
        if (state.totalPages <= 1) return;
        
        // Previous button
        const prevButton = document.createElement('button');
        prevButton.className = 'pagination-btn prev-btn';
        prevButton.innerHTML = '<i class="fas fa-chevron-left"></i> Previous';
        prevButton.disabled = state.currentPage === 1;
        prevButton.addEventListener('click', () => {
            if (state.currentPage > 1) {
                state.currentPage--;
                filterAndRenderWatches();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
        elements.pagination.appendChild(prevButton);
        
        // Page numbers
        const pageNumbers = document.createElement('div');
        pageNumbers.className = 'pagination-numbers';
        
        const maxVisiblePages = 5;
        let startPage = Math.max(1, state.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(state.totalPages, startPage + maxVisiblePages - 1);
        
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        
        for (let i = startPage; i <= endPage; i++) {
            const pageButton = document.createElement('button');
            pageButton.className = `pagination-number ${i === state.currentPage ? 'active' : ''}`;
            pageButton.textContent = i;
            pageButton.addEventListener('click', () => {
                state.currentPage = i;
                filterAndRenderWatches();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            pageNumbers.appendChild(pageButton);
        }
        elements.pagination.appendChild(pageNumbers);
        
        // Next button
        const nextButton = document.createElement('button');
        nextButton.className = 'pagination-btn next-btn';
        nextButton.innerHTML = 'Next <i class="fas fa-chevron-right"></i>';
        nextButton.disabled = state.currentPage === state.totalPages;
        nextButton.addEventListener('click', () => {
            if (state.currentPage < state.totalPages) {
                state.currentPage++;
                filterAndRenderWatches();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
        elements.pagination.appendChild(nextButton);
    }
    
    function updateViewControls() {
        elements.viewButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.view === state.currentView) {
                btn.classList.add('active');
            }
        });
        
        utils.saveToLocalStorage('view', state.currentView);
    }
    
    // =================== MODAL FUNCTIONS ===================
    function showWatchModal(watchId) {
        const watch = state.allWatches.find(w => w.id === watchId);
        if (!watch) return;
        
        // Create or get modal
        let modal = document.querySelector('.watch-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'watch-modal modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <button class="modal-close"><i class="fas fa-times"></i></button>
                    <div class="modal-body" id="modalBody"></div>
                </div>
            `;
            document.body.appendChild(modal);
            
            // Add close event
            modal.querySelector('.modal-close').addEventListener('click', () => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
            
            // Close on background click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        }
        
        // Populate modal content
        const modalBody = modal.querySelector('#modalBody');
        modalBody.innerHTML = generateModalContent(watch);
        
        // Show modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    function generateModalContent(watch) {
        const discountBadge = watch.discount > 0 ? 
            `<span class="modal-discount">-${watch.discount}% OFF</span>` : '';
        
        const originalPrice = watch.originalPrice ? 
            `<span class="modal-original-price">${utils.formatPrice(watch.originalPrice)}</span>` : '';
        
        return `
            <div class="modal-image-section">
                <img src="${watch.image}" alt="${watch.name}" class="modal-main-image">
                <div class="modal-image-badges">
                    ${discountBadge}
                    ${watch.isNew ? '<span class="modal-new">NEW ARRIVAL</span>' : ''}
                    ${watch.isFeatured ? '<span class="modal-featured">FEATURED</span>' : ''}
                </div>
            </div>
            
            <div class="modal-details-section">
                <div class="modal-header">
                    <h2>${watch.name}</h2>
                    <span class="modal-brand">${watch.brand}</span>
                </div>
                
                <div class="modal-price-section">
                    <span class="modal-current-price">${utils.formatPrice(watch.price)}</span>
                    ${originalPrice}
                </div>
                
                <div class="modal-rating">
                    <div class="stars">
                        ${utils.generateRatingStars(watch.rating)}
                    </div>
                    <span class="reviews">${watch.reviews} reviews</span>
                    <span class="stock-status ${watch.stock < 10 ? 'low' : 'in-stock'}">
                        ${watch.stock < 10 ? `Only ${watch.stock} left in stock` : 'In Stock'}
                    </span>
                </div>
                
                <div class="modal-description">
                    <h3>Description</h3>
                    <p>${watch.description}</p>
                </div>
                
                <div class="modal-features">
                    <h3>Key Features</h3>
                    <ul>
                        ${watch.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="modal-specifications">
                    <h3>Specifications</h3>
                    <div class="specs-grid">
                        <div class="spec-item">
                            <span class="spec-label"><i class="fas fa-palette"></i> Dial Color</span>
                            <span class="spec-value">${watch.specifications.dialColor}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label"><i class="fas fa-layer-group"></i> Strap Material</span>
                            <span class="spec-value">${watch.specifications.strapMaterial}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label"><i class="fas fa-tint"></i> Water Resistance</span>
                            <span class="spec-value">${watch.specifications.waterResistance}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label"><i class="fas fa-cogs"></i> Movement</span>
                            <span class="spec-value">${watch.specifications.movement}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label"><i class="fas fa-expand-alt"></i> Case Size</span>
                            <span class="spec-value">${watch.specifications.caseSize}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label"><i class="fas fa-shield-alt"></i> Warranty</span>
                            <span class="spec-value">${watch.specifications.warranty}</span>
                        </div>
                    </div>
                </div>
                
                <div class="modal-actions">
                    <button class="modal-add-to-cart" data-watch-id="${watch.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="modal-buy-now" data-watch-id="${watch.id}">
                        <i class="fas fa-bolt"></i> Buy Now
                    </button>
                </div>
            </div>
        `;
    }
    
    // =================== EVENT HANDLERS ===================
    function setupEventListeners() {
        // Search input with debounce
        const debouncedSearch = utils.debounce(filterAndRenderWatches, CONFIG.searchDebounceDelay);
        elements.searchInput.addEventListener('input', debouncedSearch);
        elements.searchBtn.addEventListener('click', filterAndRenderWatches);
        
        // Filter changes
        const filterElements = [
            elements.categoryFilter,
            elements.brandFilter,
            elements.priceFilter,
            elements.colorFilter,
            elements.typeFilter,
            elements.waterResistanceFilter,
            elements.strapFilter,
            elements.sortFilter
        ];
        
        filterElements.forEach(filter => {
            if (filter) {
                filter.addEventListener('change', filterAndRenderWatches);
            }
        });
        
        // Advanced filters toggle
        if (elements.toggleAdvancedFilters) {
            elements.toggleAdvancedFilters.addEventListener('click', () => {
                elements.advancedFilters.style.display = 
                    elements.advancedFilters.style.display === 'grid' ? 'none' : 'grid';
                
                elements.toggleAdvancedFilters.innerHTML = 
                    elements.advancedFilters.style.display === 'grid' ?
                    '<i class="fas fa-sliders-h"></i> Hide Advanced Filters' :
                    '<i class="fas fa-sliders-h"></i> Advanced Filters';
            });
        }
        
        // Clear all filters
        if (elements.clearFiltersBtn) {
            elements.clearFiltersBtn.addEventListener('click', clearAllFilters);
        }
        
        // Reset search
        if (elements.resetSearchBtn) {
            elements.resetSearchBtn.addEventListener('click', resetSearch);
        }
        
        // View controls
        elements.viewButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                state.currentView = btn.dataset.view;
                updateViewControls();
                filterAndRenderWatches();
            });
        });
        
        // Remove active filter
        elements.activeFiltersContainer.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-filter');
            if (removeBtn) {
                const filterId = removeBtn.dataset.filterId;
                clearFilter(filterId);
            }
        });
        
        // Mobile menu toggle
        if (elements.menuToggle && elements.navMenu) {
            elements.menuToggle.addEventListener('click', () => {
                elements.navMenu.classList.toggle('show');
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.nav-container') && elements.navMenu.classList.contains('show')) {
                    elements.navMenu.classList.remove('show');
                }
            });
        }
        
        // Watch card events (delegated)
        elements.watchesContainer.addEventListener('click', handleWatchCardClick);
        
        // Keyboard shortcuts
        document.addEventListener('keydown', handleKeyboardShortcuts);
        
        // Save state before leaving
        window.addEventListener('beforeunload', () => {
            utils.saveToLocalStorage('favorites', Array.from(state.favorites));
        });
    }
    
    function handleWatchCardClick(e) {
        const target = e.target;
        
        // View details button
        const viewDetailsBtn = target.closest('.view-details');
        if (viewDetailsBtn) {
            const watchId = parseInt(viewDetailsBtn.dataset.watchId);
            showWatchModal(watchId);
            return;
        }
        
        // Add to cart button
        const addToCartBtn = target.closest('.add-to-cart');
        if (addToCartBtn) {
            const watchId = parseInt(addToCartBtn.dataset.watchId);
            addToCart(watchId);
            return;
        }
        
        // Favorite button
        const favoriteBtn = target.closest('.favorite-btn');
        if (favoriteBtn) {
            const watchId = parseInt(favoriteBtn.dataset.watchId);
            toggleFavorite(watchId, favoriteBtn);
            return;
        }
    }
    
    function handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + F to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            elements.searchInput.focus();
        }
        
        // Escape to close modal
        if (e.key === 'Escape') {
            const modal = document.querySelector('.watch-modal');
            if (modal && modal.style.display === 'flex') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
    }
    
    // =================== ACTION FUNCTIONS ===================
    function clearAllFilters() {
        // Reset all filter elements
        elements.searchInput.value = '';
        elements.categoryFilter.value = 'all';
        elements.brandFilter.value = 'all';
        elements.priceFilter.value = 'all';
        elements.colorFilter.value = 'all';
        elements.typeFilter.value = 'all';
        elements.waterResistanceFilter.value = 'all';
        elements.strapFilter.value = 'all';
        elements.sortFilter.value = CONFIG.defaultSort;
        
        // Hide advanced filters
        if (elements.advancedFilters) {
            elements.advancedFilters.style.display = 'none';
            elements.toggleAdvancedFilters.innerHTML = 
                '<i class="fas fa-sliders-h"></i> Advanced Filters';
        }
        
        // Apply filters
        filterAndRenderWatches();
        
        // Show confirmation
        showNotification('All filters have been cleared');
    }
    
    function clearFilter(filterId) {
        const element = elements[filterId];
        if (element) {
            element.value = 'all';
            filterAndRenderWatches();
        }
    }
    
    function resetSearch() {
        elements.searchInput.value = '';
        filterAndRenderWatches();
        showNotification('Search has been reset');
    }
    
    function addToCart(watchId) {
        const watch = state.allWatches.find(w => w.id === watchId);
        if (!watch) return;
        
        // In a real app, you would add to cart via API
        showNotification(`Added "${watch.name}" to cart`, 'success');
        
        // Animation
        const btn = document.querySelector(`.add-to-cart[data-watch-id="${watchId}"]`);
        if (btn) {
            btn.innerHTML = '<i class="fas fa-check"></i> Added';
            btn.classList.add('added');
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
                btn.classList.remove('added');
            }, 2000);
        }
    }
    
    function toggleFavorite(watchId, button) {
        if (state.favorites.has(watchId)) {
            state.favorites.delete(watchId);
            button.classList.remove('active');
            button.innerHTML = '<i class="far fa-heart"></i>';
            showNotification('Removed from favorites');
        } else {
            state.favorites.add(watchId);
            button.classList.add('active');
            button.innerHTML = '<i class="fas fa-heart"></i>';
            showNotification('Added to favorites', 'success');
        }
        
        // Save favorites
        utils.saveToLocalStorage('favorites', Array.from(state.favorites));
    }
    
    // =================== UI HELPERS ===================
    function showLoading(show) {
        elements.loadingIndicator.style.display = show ? 'block' : 'none';
        elements.watchesContainer.style.opacity = show ? '0.5' : '1';
    }
    
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Show with animation
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }
    
    function showWelcomeMessage() {
        const savedState = utils.loadFromLocalStorage('filters');
        if (!savedState) {
            showNotification('Welcome to Watch Shop! Use the filters to find your perfect watch', 'info');
        }
    }
    
    // =================== INITIALIZE APP ===================
    initializeApp();
    
    // =================== EXPOSE DEBUG METHODS ===================
    window.watchShop = {
        debug: {
            getState: () => ({ ...state }),
            getWatches: () => [...state.allWatches],
            getFiltered: () => [...state.filteredWatches],
            clearAll: clearAllFilters,
            addTestWatch: () => {
                const newWatch = {
                    id: Date.now(),
                    name: "Test Watch",
                    brand: "Test Brand",
                    category: "mens",
                    type: "analog",
                    price: 99.99,
                    rating: 4.5,
                    reviews: 0,
                    image: "https://via.placeholder.com/300x300?text=Test+Watch",
                    description: "This is a test watch added via debug",
                    features: ["Test Feature 1", "Test Feature 2"],
                    specifications: {
                        dialColor: "black",
                        strapMaterial: "leather",
                        strapColor: "brown",
                        waterResistance: "50m",
                        movement: "quartz",
                        caseMaterial: "stainless steel",
                        caseSize: "42mm",
                        warranty: "1 year"
                    },
                    stock: 10,
                    isFeatured: false,
                    isNew: true,
                    discount: 0,
                    tags: ["test", "debug"]
                };
                
                state.allWatches.push(newWatch);
                populateBrandFilter();
                filterAndRenderWatches();
                showNotification('Test watch added successfully', 'success');
            }
        }
    };
    
    console.log('🎉 Watch Shop Application Ready!');
    console.log('🔧 Debug methods available at window.watchShop.debug');
});