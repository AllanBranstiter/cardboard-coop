// Cardboard Co-Op UI Components

// Authentication Modal Content
function createAuthModalContent(mode = 'login') {
  const isLogin = mode === 'login';
  
  return `
    <div class="auth-modal">
      <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
      
      <div style="text-align: center; margin-bottom: 2rem;">
        <h2>${isLogin ? '🔑 Welcome Back!' : '✨ Join Cardboard Co-Op ✨'}</h2>
        <p style="color: var(--gray-600); margin-bottom: 2rem;">
          ${isLogin ? 'Sign in to your account' : 'Start buying, selling & trading with confidence'}
        </p>
      </div>

      <form id="authForm" onsubmit="handleAuthSubmit(event, '${mode}')">
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" class="form-input" placeholder="example@email.com" required>
        </div>
        
        <div class="form-group">
          <label class="form-label">Password</label>
          <input type="password" class="form-input" placeholder="••••••••••••••" required>
        </div>
        
        ${!isLogin ? `
        <div class="form-group">
          <label class="form-label">Confirm Password</label>
          <input type="password" class="form-input" placeholder="••••••••••••••" required>
        </div>
        ` : ''}
        
        ${!isLogin ? `
        <div class="form-group">
          <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
            <input type="checkbox" class="form-checkbox" required>
            <span style="font-size: 0.875rem;">I agree to the Terms of Service & Privacy Policy</span>
          </label>
        </div>
        
        <div class="form-group">
          <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
            <input type="checkbox" class="form-checkbox">
            <span style="font-size: 0.875rem;">Send me updates about new cards and features</span>
          </label>
        </div>
        ` : ''}
        
        <div class="form-group">
          <button type="submit" class="btn btn-primary btn-full btn-large">
            ${isLogin ? 'Sign In' : 'Create My Account'}
          </button>
        </div>
      </form>
      
      <div style="text-align: center; margin: 1.5rem 0;">
        <div style="border-bottom: 1px solid var(--gray-200); margin: 1rem 0; position: relative;">
          <span style="background: white; padding: 0 1rem; color: var(--gray-600); font-size: 0.875rem; position: absolute; top: -0.6rem; left: 50%; transform: translateX(-50%);">OR</span>
        </div>
      </div>
      
      <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
        <button class="btn btn-secondary btn-full" onclick="handleSocialAuth('google')">
          📧 Continue with Google
        </button>
        <button class="btn btn-secondary btn-full" onclick="handleSocialAuth('facebook')">
          🔵 Continue with Facebook
        </button>
      </div>
      
      <div style="text-align: center;">
        <p style="color: var(--gray-600); font-size: 0.875rem;">
          ${isLogin ? "Don't have an account? " : "Already have an account? "}
          <a href="#" onclick="showAuthModal('${isLogin ? 'signup' : 'login'}')" style="color: var(--primary-blue); font-weight: 500;">
            ${isLogin ? 'Sign Up' : 'Sign In'}
          </a>
        </p>
      </div>
    </div>
  `;
}

// Browse Page Content
function createBrowsePageContent() {
  const cards = DataService.searchCards(AppState.searchQuery, AppState.searchFilters);
  
  return `
    <div class="browse-page" style="max-width: 1000px; max-height: 80vh; overflow-y: auto;">
      <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
      
      <div style="margin-bottom: 2rem;">
        <h2>🔍 Browse Sports Cards</h2>
        <p style="color: var(--gray-600);">Search thousands of sports cards with advanced filtering</p>
      </div>
      
      <!-- Search Bar -->
      <div class="search-bar" style="margin-bottom: 2rem;">
        <div style="position: relative;">
          <span class="search-icon">🔍</span>
          <input type="text" class="search-input" placeholder="Search players, sets, teams..." 
                 id="searchInput" value="${AppState.searchQuery}" onkeyup="handleSearch(this.value)">
        </div>
      </div>
      
      <!-- Filters -->
      <div class="filter-bar" style="margin-bottom: 2rem;">
        <select class="form-input" style="max-width: 150px;" onchange="handleFilterChange('sport', this.value)">
          <option value="">All Sports</option>
          <option value="Baseball" ${AppState.searchFilters.sport === 'Baseball' ? 'selected' : ''}>⚾ Baseball</option>
          <option value="Basketball" ${AppState.searchFilters.sport === 'Basketball' ? 'selected' : ''}>🏀 Basketball</option>
          <option value="Football" ${AppState.searchFilters.sport === 'Football' ? 'selected' : ''}>🏈 Football</option>
          <option value="Hockey" ${AppState.searchFilters.sport === 'Hockey' ? 'selected' : ''}>🏒 Hockey</option>
        </select>
        
        <select class="form-input" style="max-width: 150px;" onchange="handleFilterChange('condition', this.value)">
          <option value="">Any Condition</option>
          <option value="mint" ${AppState.searchFilters.condition === 'mint' ? 'selected' : ''}>Mint</option>
          <option value="near_mint" ${AppState.searchFilters.condition === 'near_mint' ? 'selected' : ''}>Near Mint</option>
          <option value="excellent" ${AppState.searchFilters.condition === 'excellent' ? 'selected' : ''}>Excellent</option>
        </select>
        
        <button class="btn btn-ghost" onclick="clearFilters()">Clear Filters</button>
      </div>
      
      <!-- Results -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
        <p style="color: var(--gray-600); margin: 0;">${cards.length} results found</p>
        <select class="form-input" style="max-width: 150px;">
          <option>Best Match</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Recently Listed</option>
        </select>
      </div>
      
      <!-- Cards Grid -->
      <div class="card-grid" id="browseCardsGrid" style="grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
        ${cards.map(card => createBrowseCardHTML(card)).join('')}
      </div>
      
      ${cards.length === 0 ? `
        <div style="text-align: center; padding: 3rem; color: var(--gray-600);">
          <p style="font-size: 2rem; margin-bottom: 1rem;">🔍</p>
          <p>No cards found matching your criteria.</p>
          <button class="btn btn-primary" onclick="clearFilters()">Clear Filters</button>
        </div>
      ` : ''}
    </div>
  `;
}

function createBrowseCardHTML(card) {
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
  
  return `
    <div class="card-item" onclick="showCardDetailModal('${card.id}')">
      <div class="card-image">
        <div class="card-status-badge ${statusClass}">${statusBadge}</div>
        <div class="card-placeholder">🏠</div>
      </div>
      <div class="card-content" style="padding: 1rem;">
        <div class="card-title" style="font-size: 0.875rem; font-weight: 600; margin-bottom: 0.25rem;">
          ${card.playerName}
        </div>
        <div class="card-subtitle" style="font-size: 0.75rem; color: var(--gray-600); margin-bottom: 0.5rem;">
          ${card.setName} ${card.cardNumber}
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
          <div class="card-price" style="font-family: var(--font-mono); font-weight: 700; color: var(--primary-blue);">
            ${Utils.formatPrice(card.price)}
          </div>
          <span class="badge ${Utils.getConditionBadgeClass(card.condition)}" style="font-size: 0.65rem;">
            ${Utils.getConditionDisplay(card.condition)}
          </span>
        </div>
        <div style="font-size: 0.75rem; color: var(--gray-600); margin-bottom: 0.75rem;">
          ${seller ? `${seller.location} • ⭐${seller.rating}` : ''}
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${card.listingType !== 'trade_only' ? `
            <button class="btn btn-primary btn-small" style="width: 100%;" onclick="event.stopPropagation(); handleBuyNow('${card.id}')">
              Buy Now
            </button>
          ` : ''}
          ${card.listingType === 'trade_only' ? `
            <button class="btn btn-trade-ft btn-small" style="width: 100%;" onclick="event.stopPropagation(); handleTrade('${card.id}')">
              Trade
            </button>
          ` : `
            <div style="display: flex; gap: 0.5rem;">
              ${card.acceptsOffers ? `
                <button class="btn btn-secondary btn-small" style="flex: 1;" onclick="event.stopPropagation(); handleMakeOffer('${card.id}')">
                  Offer
                </button>
              ` : ''}
              ${card.acceptsTrades ? `
                <button class="btn btn-trade-fs-ft btn-small" style="flex: 1;" onclick="event.stopPropagation(); handleTrade('${card.id}')">
                  Trade
                </button>
              ` : ''}
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

// Card Detail Modal
function createCardDetailContent(cardId) {
  const card = DataService.getCardById(cardId);
  const seller = DataService.getUserById(card.sellerId);
  
  if (!card) return '<div>Card not found</div>';
  
  return `
    <div class="card-detail-modal" style="max-width: 800px; max-height: 80vh; overflow-y: auto;">
      <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
        <!-- Card Image -->
        <div>
          <div style="background: var(--gray-100); border-radius: var(--radius-lg); aspect-ratio: 2.5/3.5; display: flex; align-items: center; justify-content: center; font-size: 4rem; color: var(--gray-400); margin-bottom: 1rem;">
            🏠
          </div>
          <div style="display: flex; gap: 0.5rem; justify-content: center;">
            <button class="btn btn-ghost btn-small">Front</button>
            <button class="btn btn-ghost btn-small">Back</button>
            <button class="btn btn-ghost btn-small">Close-up</button>
          </div>
        </div>
        
        <!-- Card Details -->
        <div>
          <h2 style="margin-bottom: 0.5rem;">${card.playerName}</h2>
          <p style="color: var(--gray-600); margin-bottom: 1rem;">${card.setName} ${card.cardNumber} • ${card.year}</p>
          
          <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
            <div class="card-price" style="font-size: 2rem;">${Utils.formatPrice(card.price)}</div>
            <span class="badge ${Utils.getConditionBadgeClass(card.condition)}">
              ${Utils.getConditionDisplay(card.condition)}
            </span>
          </div>
          
          <div style="margin-bottom: 1.5rem;">
            <p><strong>Team:</strong> ${card.team}</p>
            <p><strong>Set:</strong> ${card.setName}</p>
            <p><strong>Year:</strong> ${card.year}</p>
            ${card.gradingCompany ? `<p><strong>Grade:</strong> ${card.gradingCompany} ${card.grade}</p>` : ''}
            <p><strong>Condition:</strong> ${Utils.getConditionDisplay(card.condition)}</p>
          </div>
          
          ${card.acceptsOffers ? `
            <div style="background: var(--gray-50); padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 1.5rem;">
              <p style="margin: 0; font-size: 0.875rem; color: var(--gray-600);">
                <strong>Accepts Offers:</strong> Yes (Minimum: ${Utils.formatPrice(card.minimumOffer)})
              </p>
            </div>
          ` : ''}
          
          <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
            <button class="btn btn-primary btn-large" style="flex: 1;" onclick="handleBuyNow('${card.id}')">
              🛒 Buy Now
            </button>
            ${card.acceptsOffers ? `
              <button class="btn btn-secondary btn-large" style="flex: 1;" onclick="handleMakeOffer('${card.id}')">
                💬 Make Offer
              </button>
            ` : ''}
          </div>
          
          ${card.acceptsTrades ? `
            <button class="btn btn-tertiary btn-full" onclick="showTradeModal('${card.id}')">
              🤝 Propose Trade
            </button>
          ` : ''}
        </div>
      </div>
      
      <!-- Seller Info -->
      ${seller ? `
        <div style="background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
          <h3 style="margin-bottom: 1rem;">👤 Seller Information</h3>
          <div style="display: flex; justify-content: space-between; align-items: start;">
            <div>
              <p><strong>${seller.displayName}</strong> (@${seller.username})</p>
              <p style="color: var(--gray-600);">⭐ ${seller.rating}/5.0 (${seller.totalRatings} reviews)</p>
              <p style="color: var(--gray-600);">📍 ${seller.location}</p>
              <p style="color: var(--gray-600);">⚡ Response time: ${seller.responseTime}</p>
            </div>
            <div style="text-align: right;">
              <p style="color: var(--gray-600); font-size: 0.875rem;">Member since ${new Date(seller.memberSince).getFullYear()}</p>
              <p style="color: var(--gray-600); font-size: 0.875rem;">${seller.totalTrades} successful trades</p>
            </div>
          </div>
        </div>
      ` : ''}
      
      <!-- Description -->
      ${card.conditionNotes ? `
        <div style="margin-bottom: 2rem;">
          <h3 style="margin-bottom: 1rem;">📝 Description</h3>
          <p style="color: var(--gray-600);">${card.conditionNotes}</p>
        </div>
      ` : ''}
      
      <!-- Shipping Info -->
      <div style="background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius-lg);">
        <h3 style="margin-bottom: 1rem;">📦 Shipping & Returns</h3>
        <p><strong>Shipping:</strong> ${Utils.formatPrice(card.shippingCost || 1.50)} (Standard Mail)</p>
        <p><strong>Handling Time:</strong> Ships within ${card.handlingTime || 1} business day${card.handlingTime > 1 ? 's' : ''}</p>
        <p><strong>Returns:</strong> ${card.returnPolicy || '3-day return policy'}</p>
      </div>
    </div>
  `;
}

// Wallet Page Content
function createWalletPageContent() {
  const user = AppState.currentUser;
  const transactions = DataService.getUserTransactions(user.id);
  
  return `
    <div class="wallet-page" style="max-width: 800px; max-height: 80vh; overflow-y: auto;">
      <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
      
      <div style="text-align: center; margin-bottom: 2rem;">
        <h2>💰 My Wallet</h2>
        <p style="color: var(--gray-600);">Manage your funds and transaction history</p>
      </div>
      
      <!-- Wallet Summary -->
      <div class="wallet-summary">
        <div class="wallet-balance-display">
          <div class="wallet-balance-amount">${Utils.formatPrice(user.wallet.availableBalance)}</div>
          <div class="wallet-balance-label">Available Balance</div>
        </div>
        
        ${user.wallet.escrowBalance > 0 ? `
          <div style="text-align: center; margin-bottom: 1.5rem;">
            <p style="color: var(--gray-600); margin: 0;">
              <strong>Pending (In Escrow):</strong> ${Utils.formatPrice(user.wallet.escrowBalance)}
            </p>
          </div>
        ` : ''}
        
        <div class="wallet-actions">
          <button class="btn btn-primary" onclick="WalletService.showAddFundsModal()">Add Funds</button>
          <button class="btn btn-secondary" onclick="handleWithdraw()">Withdraw</button>
          <button class="btn btn-ghost" onclick="showTransactionHistory()">View History</button>
        </div>
      </div>
      
      <!-- Recent Transactions -->
      <div style="margin-top: 2rem;">
        <h3 style="margin-bottom: 1rem;">Recent Activity</h3>
        <div style="background: white; border-radius: var(--radius-lg); border: 1px solid var(--gray-200);">
          ${transactions.slice(0, 5).map(txn => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border-bottom: 1px solid var(--gray-100);">
              <div>
                <div style="font-weight: 500;">${getTransactionIcon(txn.type)} ${txn.description}</div>
                <div style="font-size: 0.875rem; color: var(--gray-600);">${Utils.formatDate(txn.createdAt)}</div>
              </div>
              <div style="text-align: right;">
                <div style="font-family: var(--font-mono); font-weight: 700; color: ${txn.amount > 0 ? 'var(--success)' : 'var(--gray-800)'};">
                  ${txn.amount > 0 ? '+' : ''}${Utils.formatPrice(Math.abs(txn.amount))}
                </div>
                <div style="font-size: 0.875rem; color: var(--gray-600);">
                  ${txn.status === 'completed' ? '✅' : '🔄'} ${txn.status}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// Trading Page Content
function createTradePageContent() {
  const user = AppState.currentUser;
  const activeTrades = DataService.getUserTrades(user.id);
  
  return `
    <div class="trade-page" style="max-width: 1000px; max-height: 80vh; overflow-y: auto;">
      <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
      
      <div style="margin-bottom: 2rem;">
        <h2>🤝 Enhanced Trading System</h2>
        <p style="color: var(--gray-600);">Secure trades with 3-part agreements and escrow deposits</p>
      </div>
      
      <!-- Trading Stats -->
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem;">
        <div style="background: white; padding: 1.5rem; border-radius: var(--radius-lg); border: 1px solid var(--gray-200); text-align: center;">
          <div style="font-size: 2rem; font-weight: 700; color: var(--primary-blue);">${user.totalTrades}</div>
          <div style="color: var(--gray-600); font-size: 0.875rem;">Total Trades</div>
        </div>
        <div style="background: white; padding: 1.5rem; border-radius: var(--radius-lg); border: 1px solid var(--gray-200); text-align: center;">
          <div style="font-size: 2rem; font-weight: 700; color: var(--success);">${activeTrades.filter(t => t.status === 'in_progress').length}</div>
          <div style="color: var(--gray-600); font-size: 0.875rem;">Active</div>
        </div>
        <div style="background: white; padding: 1.5rem; border-radius: var(--radius-lg); border: 1px solid var(--gray-200); text-align: center;">
          <div style="font-size: 2rem; font-weight: 700; color: var(--warning);">${activeTrades.filter(t => t.status === 'proposed').length}</div>
          <div style="color: var(--gray-600); font-size: 0.875rem;">Pending</div>
        </div>
      </div>
      
      <!-- Trade Cards -->
      <div style="margin-bottom: 2rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <h3>My Trades</h3>
          <button class="btn btn-primary" onclick="showBrowsePage()">Find Cards to Trade</button>
        </div>
        
        ${activeTrades.length > 0 ? activeTrades.map(trade => createTradeCardHTML(trade)).join('') : `
          <div style="text-align: center; padding: 3rem; background: white; border-radius: var(--radius-lg); border: 1px solid var(--gray-200);">
            <p style="font-size: 2rem; margin-bottom: 1rem;">🤝</p>
            <p style="color: var(--gray-600); margin-bottom: 1rem;">No active trades yet.</p>
            <button class="btn btn-primary" onclick="showBrowsePage()">Start Your First Trade</button>
          </div>
        `}
      </div>
      
      <!-- Enhanced Trading Features -->
      <div style="background: var(--gray-50); padding: 2rem; border-radius: var(--radius-lg);">
        <h3 style="margin-bottom: 1rem;">🛡️ Enhanced Trading Protection</h3>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
          <div style="text-align: center;">
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">📋</div>
            <h4 style="margin-bottom: 0.5rem;">3-Part Agreement</h4>
            <p style="font-size: 0.875rem; color: var(--gray-600); margin: 0;">Cards + Shipping + Deposits</p>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">📸</div>
            <h4 style="margin-bottom: 0.5rem;">Evidence Required</h4>
            <p style="font-size: 0.875rem; color: var(--gray-600); margin: 0;">Shipping proof mandatory</p>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">⚖️</div>
            <h4 style="margin-bottom: 0.5rem;">Burden of Proof</h4>
            <p style="font-size: 0.875rem; color: var(--gray-600); margin: 0;">Fair dispute resolution</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function createTradeCardHTML(trade) {
  const isInitiator = trade.initiatorId === AppState.currentUser.id;
  const otherUserId = isInitiator ? trade.recipientId : trade.initiatorId;
  const otherUser = DataService.getUserById(otherUserId);
  
  const statusColors = {
    'proposed': 'var(--warning)',
    'in_progress': 'var(--info)',
    'completed': 'var(--success)',
    'disputed': 'var(--error)'
  };
  
  return `
    <div style="background: white; border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 1.5rem; margin-bottom: 1rem;">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
        <div>
          <h4 style="margin-bottom: 0.25rem;">Trade #${trade.id.toUpperCase()}</h4>
          <p style="color: var(--gray-600); margin: 0; font-size: 0.875rem;">
            ${isInitiator ? 'Your trade proposal to' : 'Trade proposal from'} @${otherUser?.username}
          </p>
        </div>
        <span class="badge" style="background: ${statusColors[trade.status]}; color: white;">
          ${trade.status.replace('_', ' ').toUpperCase()}
        </span>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 1rem; align-items: center;">
        <div>
          <p style="font-weight: 500; margin-bottom: 0.5rem;">${isInitiator ? 'You send:' : 'You receive:'}</p>
          ${(isInitiator ? trade.initiatorCards : trade.recipientCards).map(card => `
            <div style="font-size: 0.875rem; color: var(--gray-600);">
              ${card.playerName} - ${card.setName}
            </div>
          `).join('')}
        </div>
        
        <div style="text-align: center;">
          <div style="font-size: 1.5rem;">🔄</div>
        </div>
        
        <div>
          <p style="font-weight: 500; margin-bottom: 0.5rem;">${isInitiator ? 'You receive:' : 'You send:'}</p>
          ${(isInitiator ? trade.recipientCards : trade.initiatorCards).map(card => `
            <div style="font-size: 0.875rem; color: var(--gray-600);">
              ${card.playerName} - ${card.setName}
            </div>
          `).join('')}
        </div>
      </div>
      
      <div style="display: flex; gap: 1rem; margin-top: 1rem;">
        ${trade.status === 'proposed' && !isInitiator ? `
          <button class="btn btn-success btn-small" onclick="acceptTrade('${trade.id}')">Accept</button>
          <button class="btn btn-secondary btn-small" onclick="declineTrade('${trade.id}')">Decline</button>
        ` : ''}
        <button class="btn btn-ghost btn-small" onclick="showTradeDetails('${trade.id}')">View Details</button>
      </div>
    </div>
  `;
}

// Helper functions for UI components
function getTransactionIcon(type) {
  const iconMap = {
    'deposit': '⬇️',
    'withdrawal': '⬆️',
    'purchase': '🛒',
    'sale': '⬆️',
    'trade_deposit': '🤝',
    'fee': '💰'
  };
  return iconMap[type] || '📝';
}

function showCardDetailModal(cardId) {
  showModal('card-detail', { cardId });
}

function handleSearch(query) {
  AppState.searchQuery = query;
  refreshBrowsePage();
}

function handleFilterChange(filterType, value) {
  AppState.searchFilters[filterType] = value;
  refreshBrowsePage();
}

function clearFilters() {
  AppState.searchQuery = '';
  AppState.searchFilters = {};
  refreshBrowsePage();
}

function refreshBrowsePage() {
  if (AppState.currentModal === 'browse') {
    const modal = document.getElementById('authModal');
    if (modal) {
      modal.innerHTML = createBrowsePageContent();
      initializeBrowsePage();
    }
  }
}

function handleAuthSubmit(event, mode) {
  event.preventDefault();
  
  // Simulate successful authentication
  setTimeout(() => {
    AppState.isLoggedIn = true;
    AppState.currentUser = DataService.getCurrentUser();
    updateUIForAuthState();
    closeModal();
    showToast(`Welcome ${mode === 'login' ? 'back' : 'to Cardboard Co-Op'}!`, 'success');
  }, 1000);
  
  // Show loading state
  event.target.querySelector('button[type="submit"]').textContent = 'Loading...';
  event.target.querySelector('button[type="submit"]').disabled = true;
}

function handleSocialAuth(provider) {
  const providerNames = {
    'google': 'Google',
    'facebook': 'Facebook'
  };
  
  showToast(`${providerNames[provider]} authentication would open here in a real app.`, 'info');
}

// Wallet functionality
function handleAddFunds() {
  const amount = prompt('How much would you like to add to your wallet?', '50.00');
  if (amount && parseFloat(amount) > 0) {
    const amountNum = parseFloat(amount);
    AppState.currentUser.wallet.availableBalance += amountNum;
    updateUIForAuthState();
    showToast(`Successfully added ${Utils.formatPrice(amountNum)} to your wallet!`, 'success');
  }
}

function handleWithdraw() {
  const maxWithdraw = AppState.currentUser.wallet.availableBalance;
  if (maxWithdraw < 20) {
    showToast('Minimum withdrawal amount is $20.00', 'warning');
    return;
  }
  
  const amount = prompt(`How much would you like to withdraw? (Available: ${Utils.formatPrice(maxWithdraw)})`, '50.00');
  if (amount && parseFloat(amount) > 0) {
    const amountNum = parseFloat(amount);
    if (amountNum <= maxWithdraw) {
      AppState.currentUser.wallet.availableBalance -= amountNum;
      updateUIForAuthState();
      showToast(`Withdrawal of ${Utils.formatPrice(amountNum)} initiated. Funds will arrive in 3-5 business days.`, 'success');
    } else {
      showToast('Insufficient funds for withdrawal.', 'error');
    }
  }
}

function showTransactionHistory() {
  showToast('Full transaction history would open here.', 'info');
}

// Trade functionality
function acceptTrade(tradeId) {
  showToast('Enhanced Trade Agreement flow would begin here!', 'success');
}

function declineTrade(tradeId) {
  showToast('Trade declined.', 'info');
}

function showTradeDetails(tradeId) {
  showToast('Enhanced trade details with evidence tracking would open here.', 'info');
}

// Page initialization functions
function initializeBrowsePage() {
  // Add any browse page specific initialization
}

function initializeSellPage() {
  // Add any sell page specific initialization
}

function initializeTradePage() {
  // Add any trade page specific initialization
}

function initializeWalletPage() {
  // Add any wallet page specific initialization
}

function initializeAuthModal(mode) {
  // Add any auth modal specific initialization
}

function handleTrade(cardId) {
  if (!AppState.isLoggedIn) {
    showAuthModal('login');
    return;
  }
  
  const card = DataService.getCardById(cardId);
  if (!card || !card.acceptsTrades) {
    showToast('This card is not available for trading.', 'warning');
    return;
  }
  
  // Launch the revolutionary enhanced trading system
  if (typeof EnhancedTradingService !== 'undefined') {
    EnhancedTradingService.showEnhancedTradeProposal(cardId);
  } else {
    showToast('Enhanced Trading System would launch here! Revolutionary 3-part agreement workflow.', 'success');
  }
}