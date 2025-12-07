// Cardboard Co-Op Revolutionary Enhanced Trading System

// Enhanced Trading Service with 3-Part Agreement System
const EnhancedTradingService = {
  activeTrades: new Map(),
  tradeProposals: new Map(),
  
  // Show enhanced trade proposal modal
  showEnhancedTradeProposal(cardId) {
    const card = DataService.getCardById(cardId);
    if (!card || !card.acceptsTrades) {
      showToast('This card is not available for trading.', 'warning');
      return;
    }
    
    const modal = document.getElementById('authModal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modal && modalOverlay) {
      modal.innerHTML = this.createTradeProposalContent(cardId);
      modalOverlay.classList.add('active');
      AppState.currentModal = 'enhanced_trade';
    }
  },
  
  // Create trade proposal UI content
  createTradeProposalContent(cardId) {
    const card = DataService.getCardById(cardId);
    const seller = DataService.getUserById(card.sellerId);
    
    return `
      <div class="enhanced-trade-proposal" style="max-width: 1000px; max-height: 85vh; overflow-y: auto;">
        <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
        
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 2rem;">
          <h2>🤝 Enhanced Trade Proposal</h2>
          <p style="color: var(--gray-600);">Revolutionary 3-part agreement system with secured deposits</p>
        </div>
        
        <!-- Step Progress -->
        <div class="progress-steps" style="margin-bottom: 2rem;">
          <div class="progress-step active">
            <div class="progress-step-number">1</div>
            <span>Card Agreement</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">2</div>
            <span>Shipping Method</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">3</div>
            <span>Deposit Terms</span>
          </div>
        </div>
        
        <!-- Step 1: Card Agreement -->
        <div id="tradeStep1" class="trade-step active">
          <h3 style="margin-bottom: 1.5rem;">Step 1: Select cards and balance values</h3>
          
          <!-- They Want to Trade -->
          <div style="background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <h4 style="margin-bottom: 1rem;">They Want to Trade:</h4>
            <div style="display: flex; gap: 1rem; align-items: center;">
              <div style="width: 120px; height: 150px; background: var(--gray-200); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 2rem;">
                🏠
              </div>
              <div style="flex: 1;">
                <h4>${card.playerName}</h4>
                <p style="color: var(--gray-600);">${card.setName} ${card.cardNumber}</p>
                <p style="color: var(--gray-600);">Condition: ${Utils.getConditionDisplay(card.condition)}</p>
                <p style="font-family: var(--font-mono); font-weight: 700; color: var(--primary-blue);">
                  Estimated Value: ${Utils.formatPrice(card.price)}
                </p>
                <p style="color: var(--gray-600);">Owner: @${seller.username}</p>
              </div>
            </div>
            
            ${card.tradePreferences ? `
              <div style="background: white; padding: 1rem; border-radius: var(--radius-md); margin-top: 1rem;">
                <h5>💡 Trade Preferences from Seller:</h5>
                <p style="color: var(--gray-600); font-style: italic;">"${card.tradePreferences}"</p>
              </div>
            ` : ''}
          </div>
          
          <!-- Your Offer -->
          <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 1rem;">🔄 What will you offer in trade?</h4>
            
            <!-- Selected Cards (Demo) -->
            <div id="selectedCards" style="background: white; border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 1rem; margin-bottom: 1rem;">
              <h5 style="margin-bottom: 1rem;">Selected Cards:</h5>
              <div style="display: flex; gap: 1rem; align-items: center; padding: 1rem; background: var(--gray-50); border-radius: var(--radius-md);">
                <div style="width: 80px; height: 100px; background: var(--gray-200); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center;">
                  🏠
                </div>
                <div style="flex: 1;">
                  <h6>2021 Bowman Chrome Cristian Pache RC</h6>
                  <p style="color: var(--gray-600); font-size: 0.875rem;">Condition: Mint • Est. Value: ${Utils.formatPrice(12.00)}</p>
                  <button class="btn btn-ghost btn-small">Remove from Trade</button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Value Assessment -->
          <div style="background: var(--primary-blue); color: white; padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <h4 style="color: white; margin-bottom: 1rem;">💰 Value Assessment</h4>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem;">
              <div>
                <p style="font-size: 0.875rem; color: rgba(255,255,255,0.8);">Your Offer Value:</p>
                <p style="font-size: 1.5rem; font-weight: 700; font-family: var(--font-mono);">${Utils.formatPrice(12.00)}</p>
              </div>
              <div>
                <p style="font-size: 0.875rem; color: rgba(255,255,255,0.8);">Their Card Value:</p>
                <p style="font-size: 1.5rem; font-weight: 700; font-family: var(--font-mono);">${Utils.formatPrice(card.price)}</p>
              </div>
            </div>
            
            <div style="border-top: 1px solid rgba(255,255,255,0.2); margin: 1rem 0; padding-top: 1rem;">
              <p style="font-size: 0.875rem; color: rgba(255,255,255,0.8);">Difference: ${Utils.formatPrice(card.price - 12.00)} (you owe)</p>
              
              <div style="margin-top: 1rem;">
                <label style="display: flex; align-items: center; gap: 0.5rem; color: white;">
                  <input type="checkbox" class="form-checkbox" checked>
                  <span>Add cash from wallet: ${Utils.formatPrice(card.price - 12.00)}</span>
                </label>
                <p style="font-size: 0.875rem; color: rgba(255,255,255,0.8); margin-top: 0.5rem;">
                  Final Trade Value: ${Utils.formatPrice(16.00)} ↔ ${Utils.formatPrice(card.price)} (Balanced!)
                </p>
              </div>
            </div>
          </div>
          
          <!-- Continue Button -->
          <div style="text-align: center;">
            <button class="btn btn-primary btn-large" onclick="EnhancedTradingService.proceedToStep2('${cardId}')">
              Continue to Shipping Agreement
            </button>
          </div>
        </div>
      </div>
    `;
  },
  
  // Proceed to step 2: Shipping Agreement
  proceedToStep2(cardId) {
    const modal = document.getElementById('authModal');
    if (modal) {
      modal.innerHTML = this.createStep2Content(cardId);
    }
  },
  
  // Create step 2: Enhanced Shipping Method Agreement
  createStep2Content(cardId) {
    const card = DataService.getCardById(cardId);
    
    return `
      <div class="enhanced-trade-step2" style="max-width: 1000px; max-height: 85vh; overflow-y: auto;">
        <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
        
        <div style="text-align: center; margin-bottom: 2rem;">
          <h2>📦 Trade Agreement - Shipping Methods</h2>
          <p style="color: var(--gray-600);">Step 2 of 3: Both parties must agree on shipping methods</p>
        </div>
        
        <!-- Step Progress -->
        <div class="progress-steps" style="margin-bottom: 2rem;">
          <div class="progress-step completed">
            <div class="progress-step-number">✓</div>
            <span>Card Agreement</span>
          </div>
          <div class="progress-step active">
            <div class="progress-step-number">2</div>
            <span>Shipping Method</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">3</div>
            <span>Deposit Terms</span>
          </div>
        </div>
        
        <!-- Enhanced Evidence Requirements -->
        <div style="background: var(--warning); color: white; padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
          <h3 style="color: white; margin-bottom: 1rem;">📸 Required Shipping Evidence</h3>
          <p style="margin-bottom: 1rem;">Both parties must upload ALL photos before deposits release:</p>
          
          <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: var(--radius-md);">
            <h5 style="color: white; margin-bottom: 0.5rem;">📱 Required Evidence:</h5>
            <ul style="margin: 0; padding-left: 1rem;">
              <li>• Photo of card in protective packaging (top loader + team bag)</li>
              <li>• Photo of package with complete address label</li>
              <li>• Photo of USPS tracking receipt with visible tracking number</li>
            </ul>
          </div>
        </div>
        
        <!-- Navigation -->
        <div style="display: flex; gap: 1rem; justify-content: center;">
          <button class="btn btn-secondary" onclick="EnhancedTradingService.backToStep1('${cardId}')">
            ← Back
          </button>
          <button class="btn btn-primary btn-large" onclick="EnhancedTradingService.proceedToStep3('${cardId}')">
            Continue to Final Agreement →
          </button>
        </div>
      </div>
    `;
  },
  
  // Proceed to step 3: Final Agreement
  proceedToStep3(cardId) {
    const modal = document.getElementById('authModal');
    if (modal) {
      modal.innerHTML = this.createStep3Content(cardId);
    }
  },
  
  // Create step 3: Final Enhanced Trade Agreement
  createStep3Content(cardId) {
    const card = DataService.getCardById(cardId);
    
    return `
      <div class="enhanced-trade-step3" style="max-width: 1000px; max-height: 85vh; overflow-y: auto;">
        <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
        
        <div style="text-align: center; margin-bottom: 2rem;">
          <h2>🔒 Final Trade Agreement - Enhanced Protection</h2>
          <p style="color: var(--gray-600);">Step 3 of 3: Security deposits and dispute resolution terms</p>
        </div>
        
        <!-- Complete 3-Part Agreement Summary -->
        <div style="background: var(--success); color: white; padding: 2rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
          <h3 style="color: white; margin-bottom: 1rem;">📋 Complete 3-Part Trade Agreement Summary</h3>
          
          <div style="display: grid; gap: 1rem;">
            <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: var(--radius-md);">
              <h4 style="color: white; margin-bottom: 0.5rem;">1️⃣ CARDS AGREED:</h4>
              <p style="margin: 0;">• You send: 2021 Bowman Chrome Pache RC + ${Utils.formatPrice(4.00)}</p>
              <p style="margin: 0;">• You receive: ${card.playerName} ${card.setName}</p>
            </div>
            
            <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: var(--radius-md);">
              <h4 style="color: white; margin-bottom: 0.5rem;">2️⃣ SHIPPING AGREED:</h4>
              <p style="margin: 0;">• Your method: Bubble Mailer with Tracking (${Utils.formatPrice(1.50)})</p>
              <p style="margin: 0;">• Their method: Bubble Mailer with Tracking (${Utils.formatPrice(1.50)})</p>
              <p style="margin: 0;">• Evidence required: Package photos + tracking receipt</p>
            </div>
            
            <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: var(--radius-md);">
              <h4 style="color: white; margin-bottom: 0.5rem;">3️⃣ DEPOSITS AGREED:</h4>
              <p style="margin: 0;">• Your deposit: ${Utils.formatPrice(16.00)} (card ${Utils.formatPrice(12.00)} + cash ${Utils.formatPrice(4.00)})</p>
              <p style="margin: 0;">• Their deposit: ${Utils.formatPrice(card.price)} (card value)</p>
              <p style="margin: 0;">• Total escrow: ${Utils.formatPrice(16.00 + card.price)} held until completion</p>
            </div>
          </div>
        </div>
        
        <!-- Enhanced Dispute Resolution Terms -->
        <div style="background: var(--gray-900); color: white; padding: 2rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
          <h3 style="color: white; margin-bottom: 1rem;">⚖️ Enhanced Dispute Resolution Terms</h3>
          <p style="margin-bottom: 1rem;">Revolutionary burden of proof system protects honest traders:</p>
          
          <div style="display: grid; gap: 1rem;">
            <div style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: var(--radius-md);">
              <h4 style="color: var(--warning); margin-bottom: 0.5rem;">🔍 Burden of Proof System:</h4>
              <ul style="margin: 0; padding-left: 1rem;">
                <li>• Accused party must prove they fulfilled ALL agreed terms</li>
                <li>• Required evidence: shipping photos, receipts, tracking</li>
                <li>• If proof provided: Both parties get deposits back</li>
                <li>• If no proof: Unsatisfied party gets other's deposit</li>
              </ul>
            </div>
            
            <div style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: var(--radius-md);">
              <h4 style="color: var(--info); margin-bottom: 0.5rem;">🔄 Return Option:</h4>
              <ul style="margin: 0; padding-left: 1rem;">
                <li>• Unsatisfied party may request return instead of deposit</li>
                <li>• If other party agrees: both cards returned, deposits held</li>
                <li>• Return must be completed within 14 days</li>
                <li>• Both deposits release after successful return</li>
              </ul>
            </div>
          </div>
        </div>
        
        <!-- Final Action -->
        <div style="text-align: center;">
          <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem; justify-content: center; cursor: pointer;">
            <input type="checkbox" class="form-checkbox" required id="finalAgreement">
            <span>☑️ I agree to all enhanced trade terms and dispute process</span>
          </label>
          
          <button class="btn btn-success btn-large" style="font-size: 1.2rem; padding: 1rem 2rem;" onclick="EnhancedTradingService.confirmEnhancedTrade('${cardId}')">
            🚀 Confirm Enhanced Trade
          </button>
        </div>
      </div>
    `;
  },
  
  backToStep1(cardId) {
    const modal = document.getElementById('authModal');
    if (modal) {
      modal.innerHTML = this.createTradeProposalContent(cardId);
    }
  },
  
  // Confirm enhanced trade - final step
  confirmEnhancedTrade(cardId) {
    const checkbox = document.getElementById('finalAgreement');
    
    if (!checkbox || !checkbox.checked) {
      showToast('Please agree to all terms before confirming the trade.', 'warning');
      return;
    }
    
    // Simulate trade creation
    const card = DataService.getCardById(cardId);
    const tradeData = {
      initiatorCards: ['2021 Bowman Chrome Pache RC'],
      recipientCards: [card.playerName],
      cashAdjustment: 4.00,
      totalDeposit: 31.99,
      shippingMethod: 'Bubble Mailer + Tracking',
      evidenceRequired: true
    };
    
    // Show success and transition to active trades
    closeModal();
    
    setTimeout(() => {
      this.showTradeConfirmation(tradeData);
    }, 500);
  },
  
  // Show trade confirmation
  showTradeConfirmation(tradeData) {
    const modal = document.getElementById('authModal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modal && modalOverlay) {
      modal.innerHTML = `
        <div class="trade-confirmation" style="text-align: center; padding: 3rem; max-width: 600px;">
          <h2>🎉 Enhanced Trade Created Successfully!</h2>
          <p style="color: var(--gray-600); margin-bottom: 2rem;">Your revolutionary 3-part agreement has been established</p>
          
          <div style="background: var(--success); color: white; padding: 2rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <h3 style="color: white; margin-bottom: 1rem;">Trade #TR-2024-001-789</h3>
            <p style="margin: 0;">3-Part Agreement: ✅ Cards • ✅ Shipping • ✅ Deposits</p>
            <p style="margin: 0.5rem 0 0 0;">Total Escrow: ${Utils.formatPrice(tradeData.totalDeposit)}</p>
          </div>
          
          <div style="background: var(--primary-blue); color: white; padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <h4 style="color: white; margin-bottom: 1rem;">🚀 What's Next?</h4>
            <div style="text-align: left;">
              <p>1. ✅ Enhanced agreement locked and deposits secured</p>
              <p>2. 📧 @CardCollector89 has been notified</p>
              <p>3. ⏳ Waiting for their acceptance (expires in 48 hours)</p>
              <p>4. 📦 When accepted, both parties ship with evidence</p>
              <p>5. 💰 Deposits release upon successful completion</p>
            </div>
          </div>
          
          <div style="background: var(--gray-50); padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <h5>🛡️ Enhanced Protection Active:</h5>
            <p style="color: var(--gray-600); margin: 0.5rem 0 0 0;">Evidence requirements, burden of proof system, and dispute resolution ready</p>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
            <button class="btn btn-primary" onclick="closeModal()">
              📊 View Active Trades
            </button>
            <button class="btn btn-secondary" onclick="showBrowsePage()">
              🔍 Find More Trades
            </button>
          </div>
        </div>
      `;
      modalOverlay.classList.add('active');
    }
    
    // Update wallet balance to reflect deposit
    AppState.currentUser.wallet.availableBalance -= 16.00;
    AppState.currentUser.wallet.escrowBalance += 16.00;
    updateUIForAuthState();
    
    showToast('Enhanced trade proposal sent! Revolutionary 3-part agreement system active.', 'success');
  },
  
  // Show evidence upload interface
  showEvidenceUpload(tradeId) {
    showToast('Evidence upload system would open here, requiring photos of packaging, address labels, and receipts.', 'info');
  }
};

// Make enhanced trading service available globally
window.EnhancedTradingService = EnhancedTradingService;