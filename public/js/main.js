// Cardboard Co-Op Main JavaScript

// Global state management
const AppState = {
  currentUser: null,
  isLoggedIn: false,
  currentPage: 'home',
  searchQuery: '',
  searchFilters: {},
  selectedCards: [],
  currentModal: null
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Check if user is logged in (simulate for demo)
  AppState.currentUser = DataService.getCurrentUser();
  AppState.isLoggedIn = !!AppState.currentUser;
  
  // Initialize components
  initializeNavigation();
  initializeFeaturedCards();
  initializeEventListeners();
  updateUIForAuthState();
  
  console.log('Cardboard Co-Op initialized successfully');
}

// Navigation functionality
function initializeNavigation() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenuOverlay = document.getElementById('mobileMenu');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');
  
  if (mobileMenuBtn && mobileMenuOverlay) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuOverlay.classList.add('active');
    });
  }
  
  if (mobileMenuClose && mobileMenuOverlay) {
    mobileMenuClose.addEventListener('click', () => {
      mobileMenuOverlay.classList.remove('active');
    });
  }
  
  // Close mobile menu when clicking overlay
  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', (e) => {
      if (e.target === mobileMenuOverlay) {
        mobileMenuOverlay.classList.remove('active');
      }
    });
  }
  
  // Handle navigation clicks
  document.addEventListener('click', (e) => {
    if (e.target.matches('[href^="#"]')) {
      e.preventDefault();
      const targetId = e.target.getAttribute('href').substring(1);
      handleNavigation(targetId);
    }
  });
}

function handleNavigation(targetId) {
  switch(targetId) {
    case 'browse':
      showBrowsePage();
      break;
    case 'sell':
      showSellPage();
      break;
    case 'trade':
      showTradePage();
      break;
    case 'wallet':
      showWalletPage();
      break;
    default:
      // Scroll to section if it exists
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
  }
  
  // Close mobile menu if open
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu && mobileMenu.classList.contains('active')) {
    mobileMenu.classList.remove('active');
  }
}

// Featured cards functionality
function initializeFeaturedCards() {
  const featuredCardsContainer = document.getElementById('featuredCards');
  if (!featuredCardsContainer) return;
  
  const featuredCards = DataService.getFeaturedCards();
  featuredCardsContainer.innerHTML = '';
  
  featuredCards.forEach(card => {
    const cardElement = createCardElement(card);
    featuredCardsContainer.appendChild(cardElement);
  });
}

function createCardElement(card) {
  const seller = DataService.getUserById(card.sellerId);
  
  // Determine status badge
  let statusBadge = 'FS'; // Default: For Sale
  let statusClass = 'fs';
  
  if (card.acceptsTrades && card.listingType !== 'trade_only') {
    statusBadge = 'FS/FT';
    statusClass = 'fs-ft';
  } else if (card.acceptsTrades) {
    statusBadge = 'FT';
    statusClass = 'ft';
  }
  
  const cardDiv = document.createElement('div');
  cardDiv.className = 'card-item';
  cardDiv.setAttribute('data-card-id', card.id);
  
  cardDiv.innerHTML = `
    <div class="card-image">
      <div class="card-status-badge ${statusClass}">${statusBadge}</div>
      <div class="card-placeholder">🏠</div>
    </div>
    <div class="card-content">
      <div class="card-title">${card.playerName}</div>
      <div class="card-subtitle">${card.setName} ${card.cardNumber}</div>
      <div class="card-price">${Utils.formatPrice(card.price)}</div>
      <div class="card-stats">
        <span>👁 ${card.viewsCount}</span>
        <span>🔔 ${card.watchersCount}</span>
      </div>
      <div class="card-actions" style="display: flex; flex-direction: column; gap: 0.5rem;">
        ${card.listingType !== 'trade_only' ? `
          <button class="btn btn-primary btn-small" style="width: 100%;" onclick="handleBuyNow('${card.id}')">
            Buy Now
          </button>
        ` : ''}
        ${card.listingType === 'trade_only' ? `
          <button class="btn btn-trade-ft btn-small" style="width: 100%;" onclick="handleTrade('${card.id}')">
            Trade
          </button>
        ` : `
          <div style="display: flex; gap: 0.5rem;">
            ${card.acceptsOffers ? `
              <button class="btn btn-secondary btn-small" style="flex: 1;" onclick="handleMakeOffer('${card.id}')">
                Offer
              </button>
            ` : ''}
            ${card.acceptsTrades ? `
              <button class="btn btn-trade-fs-ft btn-small" style="flex: 1;" onclick="handleTrade('${card.id}')">
                Trade
              </button>
            ` : ''}
          </div>
        `}
      </div>
    </div>
  `;
  
  // Add click handler for card detail view
  cardDiv.addEventListener('click', (e) => {
    if (!e.target.matches('button, .btn')) {
      showCardDetail(card.id);
    }
  });
  
  return cardDiv;
}

// Event listeners
function initializeEventListeners() {
  // Main CTA buttons
  const getStartedBtn = document.getElementById('getStartedBtn');
  const browseCardsBtn = document.getElementById('browseCardsBtn');
  const loginBtn = document.getElementById('loginBtn');
  const tryTradingBtn = document.getElementById('tryTradingBtn');
  
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', () => {
      if (AppState.isLoggedIn) {
        showBrowsePage();
      } else {
        showAuthModal('signup');
      }
    });
  }
  
  if (browseCardsBtn) {
    browseCardsBtn.addEventListener('click', () => {
      showBrowsePage();
    });
  }
  
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      if (AppState.isLoggedIn) {
        showUserMenu();
      } else {
        showAuthModal('login');
      }
    });
  }
  
  if (tryTradingBtn) {
    tryTradingBtn.addEventListener('click', () => {
      if (AppState.isLoggedIn) {
        showTradePage();
      } else {
        showAuthModal('signup');
      }
    });
  }
  
  // Category cards
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const sport = card.getAttribute('data-sport');
      showBrowsePage({ sport });
    });
  });
  
  // Wallet balance click
  document.querySelector('.wallet-balance')?.addEventListener('click', () => {
    showWalletPage();
  });
  
  // Trading demo steps
  document.querySelectorAll('.trade-demo-step').forEach((step, index) => {
    step.addEventListener('click', () => {
      activateTradingStep(index + 1);
    });
  });
  
  // Modal close
  document.addEventListener('click', (e) => {
    if (e.target.matches('.modal-overlay')) {
      closeModal();
    }
  });
  
  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

// Authentication state management
function updateUIForAuthState() {
  const loginBtn = document.getElementById('loginBtn');
  const walletBalance = document.querySelector('.wallet-balance');
  
  if (AppState.isLoggedIn && AppState.currentUser) {
    // Update login button to show user
    if (loginBtn) {
      loginBtn.textContent = AppState.currentUser.displayName;
      loginBtn.classList.remove('btn-primary');
      loginBtn.classList.add('btn-ghost');
    }
    
    // Show wallet balance
    if (walletBalance) {
      walletBalance.style.display = 'flex';
      walletBalance.querySelector('.balance').textContent = 
        Utils.formatPrice(AppState.currentUser.wallet.availableBalance);
    }
  } else {
    // Show login button
    if (loginBtn) {
      loginBtn.textContent = 'Sign In';
      loginBtn.classList.add('btn-primary');
      loginBtn.classList.remove('btn-ghost');
    }
    
    // Hide wallet balance
    if (walletBalance) {
      walletBalance.style.display = 'none';
    }
  }
}

// Trading demo animation
function activateTradingStep(stepNumber) {
  document.querySelectorAll('.trade-demo-step').forEach(step => {
    step.classList.remove('active');
  });
  
  const activeStep = document.querySelector(`[data-step="${stepNumber}"]`);
  if (activeStep) {
    activeStep.classList.add('active');
  }
}

// Modal management
function showModal(type, data = {}) {
  const modalOverlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('authModal');
  
  if (!modalOverlay || !modal) return;
  
  AppState.currentModal = type;
  
  switch(type) {
    case 'auth':
      modal.innerHTML = createAuthModalContent(data.mode || 'login');
      break;
    case 'card-detail':
      modal.innerHTML = createCardDetailContent(data.cardId);
      break;
    case 'wallet':
      modal.innerHTML = createWalletModalContent();
      break;
    case 'trade':
      modal.innerHTML = createTradeModalContent(data.cardId);
      break;
    default:
      return;
  }
  
  modalOverlay.classList.add('active');
  
  // Initialize modal-specific functionality
  initializeModalFunctionality(type, data);
}

function closeModal() {
  const modalOverlay = document.getElementById('modalOverlay');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    AppState.currentModal = null;
  }
}

function showAuthModal(mode = 'login') {
  showModal('auth', { mode });
}

function showCardDetail(cardId) {
  showModal('card-detail', { cardId });
}

function showWalletModal() {
  showModal('wallet');
}

function showTradeModal(cardId) {
  showModal('trade', { cardId });
}

// Page navigation functions
function showBrowsePage(filters = {}) {
  AppState.currentPage = 'browse';
  AppState.searchFilters = filters;
  
  // For demo, we'll create a simple browse page
  const modal = document.getElementById('authModal');
  const modalOverlay = document.getElementById('modalOverlay');
  
  if (modal && modalOverlay) {
    modal.innerHTML = createBrowsePageContent();
    modalOverlay.classList.add('active');
    AppState.currentModal = 'browse';
    
    // Initialize browse page functionality
    initializeBrowsePage();
  }
}

function showSellPage() {
  AppState.currentPage = 'sell';
  
  if (!AppState.isLoggedIn) {
    showAuthModal('signup');
    return;
  }
  
  const modal = document.getElementById('authModal');
  const modalOverlay = document.getElementById('modalOverlay');
  
  if (modal && modalOverlay) {
    modal.innerHTML = createSellPageContent();
    modalOverlay.classList.add('active');
    AppState.currentModal = 'sell';
    
    initializeSellPage();
  }
}

function showTradePage() {
  AppState.currentPage = 'trade';
  
  if (!AppState.isLoggedIn) {
    showAuthModal('signup');
    return;
  }
  
  const modal = document.getElementById('authModal');
  const modalOverlay = document.getElementById('modalOverlay');
  
  if (modal && modalOverlay) {
    modal.innerHTML = createTradePageContent();
    modalOverlay.classList.add('active');
    AppState.currentModal = 'trade';
    
    initializeTradePage();
  }
}

function showWalletPage() {
  AppState.currentPage = 'wallet';
  
  if (!AppState.isLoggedIn) {
    showAuthModal('login');
    return;
  }
  
  const modal = document.getElementById('authModal');
  const modalOverlay = document.getElementById('modalOverlay');
  
  if (modal && modalOverlay) {
    modal.innerHTML = createWalletPageContent();
    modalOverlay.classList.add('active');
    AppState.currentModal = 'wallet';
    
    initializeWalletPage();
  }
}

function showUserMenu() {
  // Simple user menu for demo
  const options = [
    'View Profile',
    'My Wallet',
    'My Listings', 
    'Active Trades',
    'Settings',
    'Sign Out'
  ];
  
  const choice = prompt('User Menu:\n' + options.map((opt, i) => `${i + 1}. ${opt}`).join('\n'));
  
  switch(choice) {
    case '2':
      showWalletPage();
      break;
    case '4':
      showTradePage();
      break;
    case '6':
      handleSignOut();
      break;
    default:
      // Handle other options
      break;
  }
}

// Action handlers
function handleBuyNow(cardId) {
  if (!AppState.isLoggedIn) {
    showAuthModal('login');
    return;
  }
  
  const card = DataService.getCardById(cardId);
  if (!card) return;
  
  // For demo, show purchase confirmation
  const confirmed = confirm(
    `Purchase ${card.playerName} ${card.setName} for ${Utils.formatPrice(card.price)}?\n\n` +
    `Your wallet balance: ${Utils.formatPrice(AppState.currentUser.wallet.availableBalance)}\n` +
    `Balance after purchase: ${Utils.formatPrice(AppState.currentUser.wallet.availableBalance - card.price)}`
  );
  
  if (confirmed) {
    // Simulate purchase
    AppState.currentUser.wallet.availableBalance -= card.price;
    updateUIForAuthState();
    
    showToast('Purchase successful! Card will be shipped within 1 business day.', 'success');
  }
}

function handleMakeOffer(cardId) {
  if (!AppState.isLoggedIn) {
    showAuthModal('login');
    return;
  }
  
  const card = DataService.getCardById(cardId);
  if (!card || !card.acceptsOffers) return;
  
  const offerAmount = prompt(
    `Make an offer for ${card.playerName} ${card.setName}\n\n` +
    `Asking price: ${Utils.formatPrice(card.price)}\n` +
    `Minimum offer: ${Utils.formatPrice(card.minimumOffer)}\n\n` +
    `Enter your offer amount:`
  );
  
  if (offerAmount) {
    const amount = parseFloat(offerAmount);
    if (amount >= card.minimumOffer) {
      showToast(`Offer of ${Utils.formatPrice(amount)} submitted! The seller will respond within 48 hours.`, 'success');
    } else {
      showToast(`Offer must be at least ${Utils.formatPrice(card.minimumOffer)}`, 'error');
    }
  }
}

function handleSignOut() {
  AppState.currentUser = null;
  AppState.isLoggedIn = false;
  updateUIForAuthState();
  showToast('You have been signed out successfully.', 'info');
}

// Utility functions
function showToast(message, type = 'info') {
  // Create toast element
  const toast = document.createElement('div');
  toast.className = `alert alert-${type}`;
  toast.style.position = 'fixed';
  toast.style.top = '20px';
  toast.style.right = '20px';
  toast.style.zIndex = '10000';
  toast.style.maxWidth = '400px';
  toast.style.animation = 'slideInRight 0.3s ease';
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 5000);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Initialize modal content based on type
function initializeModalFunctionality(type, data) {
  switch(type) {
    case 'auth':
      initializeAuthModal(data.mode);
      break;
    case 'browse':
      initializeBrowsePage();
      break;
    case 'wallet':
      initializeWalletPage();
      break;
    case 'trade':
      initializeTradePage();
      break;
  }
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AppState,
    Utils,
    DataService
  };
}