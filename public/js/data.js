// Cardboard Co-Op Mock Data

// Mock user data
const mockUsers = [
  {
    id: 'user-1',
    email: 'john.collector@email.com',
    displayName: 'John Smith',
    username: 'cardcollector89',
    avatar: null,
    location: 'Atlanta, GA',
    bio: 'Lifelong Braves fan collecting modern cards and vintage rookies. Always looking for fair trades!',
    collectingInterests: ['Baseball', 'Basketball'],
    verificationStatus: 'full_verified',
    memberSince: '2023-01-15',
    rating: 4.9,
    totalRatings: 342,
    totalTrades: 234,
    responseTime: '< 1 hour',
    wallet: {
      availableBalance: 242.50,
      escrowBalance: 25.00,
      totalLifetimeValue: 1850.00
    }
  },
  {
    id: 'user-2',
    email: 'mike.hobbyist@email.com',
    displayName: 'Mike Rodriguez',
    username: 'baseballmike23',
    avatar: null,
    location: 'Los Angeles, CA',
    bio: 'Dodgers collector since childhood. Love trading modern rookies and parallels.',
    collectingInterests: ['Baseball'],
    verificationStatus: 'email_verified',
    memberSince: '2023-08-22',
    rating: 4.7,
    totalRatings: 89,
    totalTrades: 67,
    responseTime: '2-4 hours',
    wallet: {
      availableBalance: 156.75,
      escrowBalance: 0.00,
      totalLifetimeValue: 890.25
    }
  },
  {
    id: 'user-3',
    email: 'sarah.cardshop@email.com',
    displayName: 'Sarah Chen',
    username: 'premiumcardssarah',
    avatar: null,
    location: 'Chicago, IL',
    bio: 'Owner of Premium Cards Chicago. Specializing in high-end modern and vintage cards.',
    collectingInterests: ['Baseball', 'Basketball', 'Football'],
    verificationStatus: 'full_verified',
    memberSince: '2022-11-03',
    rating: 4.98,
    totalRatings: 567,
    totalTrades: 445,
    responseTime: '< 30 minutes',
    wallet: {
      availableBalance: 3250.00,
      escrowBalance: 450.00,
      totalLifetimeValue: 12500.00
    }
  }
];

// Mock sports card data
const mockCards = [
  // Featured/Hot Cards
  {
    id: 'card-1',
    sport: 'Baseball',
    setName: '2023 Topps Chrome',
    year: 2023,
    playerName: 'Ronald Acuña Jr.',
    cardNumber: '#1',
    parallelType: 'Base',
    team: 'Atlanta Braves',
    cardType: 'rookie',
    condition: 'mint',
    conditionNotes: 'Light corner wear on bottom left, otherwise excellent condition.',
    price: 15.99,
    marketValue: 16.50,
    sellerId: 'user-1',
    photos: ['acuna_front.jpg', 'acuna_back.jpg', 'acuna_closeup.jpg'],
    listingType: 'buy_now',
    acceptsOffers: true,
    minimumOffer: 12.00,
    acceptsTrades: false,
    tradePreferences: '',
    shippingCost: 1.50,
    handlingTime: 1,
    returnPolicy: '3-day return policy',
    status: 'active',
    viewsCount: 47,
    watchersCount: 12,
    listedDate: '2024-12-05',
    expiresAt: '2024-12-12'
  },
  {
    id: 'card-2',
    sport: 'Baseball',
    setName: '2023 Topps Chrome',
    year: 2023,
    playerName: 'Ronald Acuña Jr.',
    cardNumber: '#1',
    parallelType: 'Refractor',
    team: 'Atlanta Braves',
    cardType: 'parallel',
    condition: 'near_mint',
    conditionNotes: 'Excellent centering, slight edge wear.',
    price: 45.50,
    marketValue: 48.00,
    sellerId: 'user-3',
    photos: ['acuna_refractor_front.jpg', 'acuna_refractor_back.jpg'],
    listingType: 'buy_now',
    acceptsOffers: true,
    minimumOffer: 38.00,
    acceptsTrades: true,
    tradePreferences: 'Similar value Braves cards, vintage, or modern rookies',
    shippingCost: 3.50,
    handlingTime: 1,
    returnPolicy: '7-day return policy',
    status: 'active',
    viewsCount: 23,
    watchersCount: 5,
    listedDate: '2024-12-06',
    expiresAt: '2024-12-13'
  },
  {
    id: 'card-3',
    sport: 'Baseball',
    setName: '2022 Topps Update',
    year: 2022,
    playerName: 'Ronald Acuña Jr.',
    cardNumber: '#US310',
    parallelType: 'Base',
    team: 'Atlanta Braves',
    cardType: 'base',
    condition: 'excellent',
    conditionNotes: 'Minor corner and edge wear, good centering.',
    price: 8.99,
    marketValue: 9.50,
    sellerId: 'user-2',
    photos: ['acuna_update_front.jpg', 'acuna_update_back.jpg'],
    listingType: 'trade_only',
    acceptsOffers: false,
    minimumOffer: 0,
    acceptsTrades: true,
    tradePreferences: 'Looking for similar value Braves cards or vintage rookies',
    shippingCost: 1.50,
    handlingTime: 2,
    returnPolicy: '3-day return policy',
    status: 'active',
    viewsCount: 18,
    watchersCount: 3,
    listedDate: '2024-12-04',
    expiresAt: '2024-12-11'
  },
  {
    id: 'card-4',
    sport: 'Baseball',
    setName: '2023 Topps Chrome',
    year: 2023,
    playerName: 'Ronald Acuña Jr.',
    cardNumber: '#1',
    parallelType: 'Base',
    team: 'Atlanta Braves',
    cardType: 'graded',
    gradingCompany: 'BGS',
    grade: '9.5',
    certNumber: 'BGS 12345678',
    condition: 'gem_mint',
    conditionNotes: 'BGS 9.5 Gem Mint - pristine condition.',
    price: 89.99,
    marketValue: 92.00,
    sellerId: 'user-3',
    photos: ['acuna_bgs_slab.jpg'],
    listingType: 'buy_now',
    acceptsOffers: true,
    minimumOffer: 75.00,
    acceptsTrades: true,
    tradePreferences: 'High-grade modern rookies or vintage HOF',
    shippingCost: 5.50,
    handlingTime: 1,
    returnPolicy: '3-day return policy',
    status: 'active',
    viewsCount: 89,
    watchersCount: 34,
    listedDate: '2024-12-03',
    expiresAt: '2024-12-10'
  },
  // More featured cards
  {
    id: 'card-5',
    sport: 'Baseball',
    setName: '2024 Topps Series 1',
    year: 2024,
    playerName: 'Shohei Ohtani',
    cardNumber: '#1',
    parallelType: 'Base',
    team: 'Los Angeles Dodgers',
    cardType: 'rookie',
    condition: 'mint',
    price: 156.99,
    marketValue: 160.00,
    sellerId: 'user-3',
    listingType: 'buy_now',
    acceptsOffers: true,
    minimumOffer: 140.00,
    viewsCount: 156,
    watchersCount: 67,
    status: 'active'
  },
  {
    id: 'card-6',
    sport: 'Baseball',
    setName: '2023 Panini Prizm',
    year: 2023,
    playerName: 'Aaron Judge',
    cardNumber: '#25',
    parallelType: 'Silver Prizm',
    team: 'New York Yankees',
    cardType: 'autograph',
    condition: 'mint',
    price: 89.50,
    marketValue: 95.00,
    sellerId: 'user-2',
    listingType: 'auction',
    currentBid: 67.50,
    timeLeft: '2h 15m',
    viewsCount: 78,
    watchersCount: 23,
    status: 'active'
  },
  {
    id: 'card-7',
    sport: 'Basketball',
    setName: '2023 Panini Prizm',
    year: 2023,
    playerName: 'Victor Wembanyama',
    cardNumber: '#230',
    parallelType: 'Base',
    team: 'San Antonio Spurs',
    cardType: 'rookie',
    condition: 'mint',
    price: 234.00,
    marketValue: 240.00,
    sellerId: 'user-1',
    listingType: 'buy_now',
    acceptsOffers: false,
    viewsCount: 234,
    watchersCount: 89,
    status: 'active'
  },
  {
    id: 'card-8',
    sport: 'Baseball',
    setName: '2021 Topps Chrome',
    year: 2021,
    playerName: 'Mike Trout',
    cardNumber: '#1',
    parallelType: 'SuperFractor',
    serialNumber: '1/1',
    team: 'Los Angeles Angels',
    cardType: 'parallel',
    condition: 'mint',
    price: 1250.00,
    marketValue: 1300.00,
    sellerId: 'user-3',
    listingType: 'buy_now',
    acceptsOffers: true,
    minimumOffer: 1100.00,
    viewsCount: 445,
    watchersCount: 156,
    status: 'active'
  }
];

// Mock transaction data
const mockTransactions = [
  {
    id: 'txn-1',
    userId: 'user-1',
    type: 'deposit',
    amount: 100.00,
    description: 'Credit Card Deposit',
    status: 'completed',
    referenceId: 'dep-001',
    createdAt: '2024-12-07T11:45:00Z'
  },
  {
    id: 'txn-2',
    userId: 'user-1',
    type: 'fee',
    amount: -2.00,
    description: 'Processing Fee',
    status: 'completed',
    referenceId: 'dep-001',
    createdAt: '2024-12-07T11:45:00Z'
  },
  {
    id: 'txn-3',
    userId: 'user-1',
    type: 'purchase',
    amount: -89.99,
    description: 'Purchase: Mike Trout RC',
    status: 'completed',
    referenceId: 'order-001',
    createdAt: '2024-12-07T10:23:00Z'
  },
  {
    id: 'txn-4',
    userId: 'user-1',
    type: 'fee',
    amount: -2.70,
    description: 'Transaction Fee',
    status: 'completed',
    referenceId: 'order-001',
    createdAt: '2024-12-07T10:23:00Z'
  },
  {
    id: 'txn-5',
    userId: 'user-1',
    type: 'sale',
    amount: 156.00,
    description: 'Sale: Aaron Judge Auto',
    status: 'completed',
    referenceId: 'sale-001',
    createdAt: '2024-12-06T15:30:00Z'
  }
];

// Mock trade data
const mockTrades = [
  {
    id: 'trade-1',
    initiatorId: 'user-2',
    recipientId: 'user-1',
    status: 'proposed',
    initiatorCards: [
      {
        cardId: 'card-temp-1',
        playerName: 'Fernando Tatis Jr.',
        setName: '2024 Topps Chrome',
        condition: 'mint',
        value: 60.00
      }
    ],
    recipientCards: [
      {
        cardId: 'card-temp-2',
        playerName: 'Aaron Judge',
        setName: '2023 Topps Chrome Auto',
        condition: 'mint',
        value: 110.00
      }
    ],
    cashAdjustment: 25.00, // User-2 pays $25 additional
    totalInitiatorDeposit: 85.00,
    totalRecipientDeposit: 110.00,
    tradeMessage: 'Hi! I\'m a big Tatis fan and would love to work out a deal. Hope we can make this trade work!',
    proposedAt: '2024-12-06T14:30:00Z',
    expiresAt: '2024-12-08T14:30:00Z'
  },
  {
    id: 'trade-2',
    initiatorId: 'user-1',
    recipientId: 'user-2',
    status: 'in_progress',
    initiatorCards: [
      {
        cardId: 'card-1',
        playerName: 'Cristian Pache',
        setName: '2021 Bowman Chrome RC',
        condition: 'mint',
        value: 12.00
      }
    ],
    recipientCards: [
      {
        cardId: 'card-1',
        playerName: 'Ronald Acuña Jr.',
        setName: '2023 Topps Chrome',
        condition: 'mint',
        value: 15.99
      }
    ],
    cashAdjustment: 4.00,
    totalInitiatorDeposit: 16.00,
    totalRecipientDeposit: 15.99,
    shippingMethodAgreed: {
      both: 'Bubble Mailer with Tracking'
    },
    evidenceRequired: [
      'Package photos',
      'Address label photos', 
      'Tracking receipt'
    ],
    evidenceStatus: {
      initiator: 'complete',
      recipient: 'complete'
    },
    agreedAt: '2024-12-05T09:15:00Z',
    shippedAt: '2024-12-06T16:30:00Z'
  }
];

// Mock messages data
const mockMessages = [
  {
    id: 'msg-1',
    senderId: 'user-2',
    recipientId: 'user-1',
    threadId: 'trade-1',
    content: 'Hi! I noticed you have that Judge auto card. I collect Yankees and would love to work out a trade. I have a nice Tatis RC that might interest you.',
    messageType: 'trade_negotiation',
    tradeId: 'trade-1',
    sentAt: '2024-12-06T14:15:00Z',
    readAt: null
  },
  {
    id: 'msg-2',
    senderId: 'user-1',
    recipientId: 'user-2', 
    threadId: 'trade-1',
    content: 'Thanks for reaching out! I\'d definitely be interested in seeing the Tatis card. Can you send me some photos?',
    messageType: 'trade_negotiation',
    tradeId: 'trade-1',
    sentAt: '2024-12-06T16:22:00Z',
    readAt: '2024-12-06T16:45:00Z'
  }
];

// Mock reviews data
const mockReviews = [
  {
    id: 'review-1',
    orderId: 'order-001',
    reviewerId: 'user-1',
    revieweeId: 'user-3',
    overallRating: 5,
    conditionRating: 5,
    speedRating: 5,
    communicationRating: 5,
    packagingRating: 5,
    comment: 'Great seller! Card arrived quickly and exactly as described. Excellent packaging with top loader and team bag. Would buy from again!',
    wouldBuyAgain: true,
    wouldRecommend: true,
    createdAt: '2024-12-06T18:30:00Z'
  }
];

// Helper functions to work with mock data
const DataService = {
  // User functions
  getCurrentUser() {
    return mockUsers[0]; // Simulate logged in user
  },
  
  getUserById(userId) {
    return mockUsers.find(user => user.id === userId);
  },
  
  // Card functions
  getFeaturedCards() {
    return mockCards.slice(0, 4);
  },
  
  getRecentCards() {
    return mockCards.slice(4, 8);
  },
  
  searchCards(query, filters = {}) {
    let results = [...mockCards];
    
    if (query) {
      const searchTerm = query.toLowerCase();
      results = results.filter(card => 
        card.playerName.toLowerCase().includes(searchTerm) ||
        card.setName.toLowerCase().includes(searchTerm) ||
        card.team.toLowerCase().includes(searchTerm)
      );
    }
    
    if (filters.sport) {
      results = results.filter(card => card.sport === filters.sport);
    }
    
    if (filters.minPrice) {
      results = results.filter(card => card.price >= filters.minPrice);
    }
    
    if (filters.maxPrice) {
      results = results.filter(card => card.price <= filters.maxPrice);
    }
    
    if (filters.condition) {
      results = results.filter(card => card.condition === filters.condition);
    }
    
    return results;
  },
  
  getCardById(cardId) {
    return mockCards.find(card => card.id === cardId);
  },
  
  // Wallet functions
  getUserTransactions(userId) {
    return mockTransactions.filter(txn => txn.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  
  // Trading functions
  getUserTrades(userId) {
    return mockTrades.filter(trade => 
      trade.initiatorId === userId || trade.recipientId === userId
    );
  },
  
  getTradeById(tradeId) {
    return mockTrades.find(trade => trade.id === tradeId);
  },
  
  // Message functions
  getUserMessages(userId) {
    return mockMessages.filter(msg => 
      msg.senderId === userId || msg.recipientId === userId
    );
  },
  
  getTradeMessages(tradeId) {
    return mockMessages.filter(msg => msg.tradeId === tradeId)
      .sort((a, b) => new Date(a.sentAt) - new Date(b.sentAt));
  },
  
  // Review functions
  getUserReviews(userId) {
    return mockReviews.filter(review => review.revieweeId === userId);
  }
};

// Utility functions
const Utils = {
  formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  },
  
  formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - date) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      if (diffInDays === 1) return '1 day ago';
      if (diffInDays < 7) return `${diffInDays} days ago`;
      return date.toLocaleDateString();
    }
  },
  
  getConditionBadgeClass(condition) {
    const conditionMap = {
      'mint': 'condition-mint',
      'near_mint': 'condition-near-mint', 
      'excellent': 'condition-excellent',
      'good': 'condition-good',
      'poor': 'condition-poor',
      'gem_mint': 'condition-mint'
    };
    return conditionMap[condition] || 'badge-secondary';
  },
  
  getConditionDisplay(condition) {
    const conditionMap = {
      'mint': 'Mint (MT)',
      'near_mint': 'Near Mint (NM)',
      'excellent': 'Excellent (EX)', 
      'good': 'Good (G)',
      'poor': 'Poor (P)',
      'gem_mint': 'Gem Mint'
    };
    return conditionMap[condition] || condition;
  },
  
  calculateShippingCost(method) {
    const shippingRates = {
      'pwe': 0.00,
      'first_class': 1.50,
      'priority': 3.50,
      'express': 25.00
    };
    return shippingRates[method] || 1.50;
  },
  
  calculateTransactionFee(amount) {
    return Math.round(amount * 0.03 * 100) / 100; // 3% fee
  },
  
  generateTradeId() {
    return 'TR-' + new Date().getFullYear() + '-' + 
      String(Date.now()).slice(-6);
  }
};

// Make data available globally
window.DataService = DataService;
window.Utils = Utils;