// Cardboard Co-Op Wallet & Escrow System

// Wallet Service for handling all financial transactions
const WalletService = {
  transactionHistory: [],
  
  // Get current wallet balance
  getBalance(userId) {
    const user = DataService.getUserById(userId);
    return user ? user.wallet : null;
  },
  
  // Add funds to wallet (simulated)
  async addFunds(userId, amount, paymentMethod) {
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const user = DataService.getUserById(userId);
    if (!user) throw new Error('User not found');
    
    const processingFee = amount * 0.02; // 2% processing fee
    const netAmount = amount;
    
    // Update wallet balance
    user.wallet.availableBalance += netAmount;
    user.wallet.totalLifetimeValue += netAmount;
    
    // Record transactions
    this.addTransaction(userId, {
      type: 'deposit',
      amount: netAmount,
      description: `${paymentMethod} Deposit`,
      status: 'completed'
    });
    
    this.addTransaction(userId, {
      type: 'fee',
      amount: -processingFee,
      description: 'Processing Fee',
      status: 'completed'
    });
    
    // Update stored user data
    localStorage.setItem('cardboard_coop_user', JSON.stringify(user));
    
    return {
      success: true,
      newBalance: user.wallet.availableBalance,
      processingFee: processingFee,
      netAmount: netAmount
    };
  },
  
  // Withdraw funds (simulated)
  async withdrawFunds(userId, amount, withdrawalMethod) {
    const user = DataService.getUserById(userId);
    if (!user) throw new Error('User not found');
    
    if (amount > user.wallet.availableBalance) {
      throw new Error('Insufficient funds');
    }
    
    if (amount < 20) {
      throw new Error('Minimum withdrawal is $20.00');
    }
    
    // Simulate withdrawal processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update wallet balance
    user.wallet.availableBalance -= amount;
    
    // Record transaction
    this.addTransaction(userId, {
      type: 'withdrawal',
      amount: -amount,
      description: `Withdrawal to ${withdrawalMethod}`,
      status: 'completed'
    });
    
    // Update stored user data
    localStorage.setItem('cardboard_coop_user', JSON.stringify(user));
    
    return {
      success: true,
      newBalance: user.wallet.availableBalance,
      withdrawalAmount: amount
    };
  },
  
  // Move funds to escrow for purchases/trades
  moveToEscrow(userId, amount, reference) {
    const user = DataService.getUserById(userId);
    if (!user) throw new Error('User not found');
    
    if (amount > user.wallet.availableBalance) {
      throw new Error('Insufficient funds');
    }
    
    // Move funds from available to escrow
    user.wallet.availableBalance -= amount;
    user.wallet.escrowBalance += amount;
    
    // Record transaction
    this.addTransaction(userId, {
      type: 'escrow_hold',
      amount: -amount,
      description: `Funds held in escrow - ${reference}`,
      status: 'completed',
      referenceId: reference
    });
    
    localStorage.setItem('cardboard_coop_user', JSON.stringify(user));
    
    return { success: true };
  },
  
  // Release escrow funds
  releaseEscrow(userId, amount, reference, toSeller = false) {
    const user = DataService.getUserById(userId);
    if (!user) throw new Error('User not found');
    
    // Remove from escrow
    user.wallet.escrowBalance -= amount;
    
    if (!toSeller) {
      // Return to available balance (trade cancelled/dispute)
      user.wallet.availableBalance += amount;
      
      this.addTransaction(userId, {
        type: 'escrow_release',
        amount: amount,
        description: `Escrow returned - ${reference}`,
        status: 'completed',
        referenceId: reference
      });
    } else {
      // Payment goes to seller (successful transaction)
      this.addTransaction(userId, {
        type: 'purchase',
        amount: -amount,
        description: `Payment released - ${reference}`,
        status: 'completed',
        referenceId: reference
      });
    }
    
    localStorage.setItem('cardboard_coop_user', JSON.stringify(user));
    
    return { success: true };
  },
  
  // Add transaction to history
  addTransaction(userId, transactionData) {
    const transaction = {
      id: 'txn_' + Date.now(),
      userId: userId,
      ...transactionData,
      createdAt: new Date().toISOString()
    };
    
    this.transactionHistory.push(transaction);
    return transaction;
  },
  
  // Get transaction history for user
  getUserTransactions(userId, limit = null) {
    let transactions = this.transactionHistory.filter(t => t.userId === userId);
    
    // Add mock transactions from DataService
    const mockTransactions = DataService.getUserTransactions(userId);
    transactions = [...mockTransactions, ...transactions];
    
    // Sort by date (newest first)
    transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    return limit ? transactions.slice(0, limit) : transactions;
  },
  
  // Calculate transaction fee
  calculateTransactionFee(amount) {
    return Math.round(amount * 0.03 * 100) / 100; // 3% fee
  },
  
  // Show add funds modal
  showAddFundsModal() {
    const modal = document.getElementById('authModal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modal && modalOverlay) {
      modal.innerHTML = this.createAddFundsContent();
      modalOverlay.classList.add('active');
      AppState.currentModal = 'add_funds';
    }
  },
  
  // Create add funds modal content
  createAddFundsContent() {
    const user = AppState.currentUser;
    
    return `
      <div class="add-funds-modal" style="padding: 2rem; max-width: 500px;">
        <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
        
        <div style="text-align: center; margin-bottom: 2rem;">
          <h2>💰 Add Funds to Wallet</h2>
          <p style="color: var(--gray-600);">Add money to start buying cards instantly with no fees per transaction</p>
          <p style="font-family: var(--font-mono); font-weight: 600; color: var(--success);">
            Current Balance: ${Utils.formatPrice(user.wallet.availableBalance)}
          </p>
        </div>
        
        <form id="addFundsForm" onsubmit="WalletService.handleAddFundsSubmit(event)">
          <!-- Amount Selection -->
          <div class="form-group">
            <label class="form-label">Choose Amount</label>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1rem;">
              <button type="button" class="amount-button" data-amount="25">$25</button>
              <button type="button" class="amount-button" data-amount="50">$50</button>
              <button type="button" class="amount-button" data-amount="100">$100<br><small>Popular</small></button>
              <button type="button" class="amount-button" data-amount="250">$250</button>
            </div>
            <div style="text-align: center; margin: 1rem 0;">OR</div>
            <input type="number" class="form-input" id="customAmount" placeholder="Custom amount" min="5" max="5000" step="0.01">
          </div>
          
          <!-- Payment Method -->
          <div class="form-group">
            <label class="form-label">Payment Method</label>
            <select class="form-input form-select" name="paymentMethod" required>
              <option value="">Select payment method</option>
              <option value="Credit/Debit Card">💳 Credit/Debit Card (Instant - 2% fee)</option>
              <option value="Bank Account">🏦 Bank Account (3-5 days - No fee)</option>
              <option value="PayPal">📱 PayPal (Instant - 2% fee)</option>
            </select>
          </div>
          
          <!-- Fee Calculation -->
          <div id="feeCalculation" class="fee-calculator" style="display: none;">
            <h4 style="margin-bottom: 1rem;">💰 Fee Breakdown</h4>
            <div class="fee-line">
              <span>Deposit Amount:</span>
              <span class="fee-amount" id="depositAmount">${Utils.formatPrice(0)}</span>
            </div>
            <div class="fee-line">
              <span>Processing Fee (2%):</span>
              <span class="fee-amount" id="processingFee">${Utils.formatPrice(0)}</span>
            </div>
            <div class="fee-line">
              <span>Total Charge:</span>
              <span class="fee-amount" id="totalCharge">${Utils.formatPrice(0)}</span>
            </div>
            <div class="fee-line">
              <span>New Wallet Balance:</span>
              <span class="fee-amount" id="newBalance">${Utils.formatPrice(user.wallet.availableBalance)}</span>
            </div>
          </div>
          
          <div class="form-group">
            <button type="submit" class="btn btn-primary btn-full btn-large" disabled id="submitAddFunds">
              Add Funds to Wallet
            </button>
          </div>
        </form>
        
        <div style="background: var(--info); color: white; padding: 1rem; border-radius: var(--radius-lg); margin-top: 1rem;">
          <h5 style="color: white; margin-bottom: 0.5rem;">💡 Why fund your wallet?</h5>
          <ul style="margin: 0; padding-left: 1rem; color: rgba(255,255,255,0.9);">
            <li>• Instant purchases with no per-transaction fees</li>
            <li>• Secure escrow protection for all trades</li>
            <li>• No payment delays or processing issues</li>
            <li>• Enhanced trading system requires wallet funding</li>
          </ul>
        </div>
      </div>
    `;
  },
  
  // Handle add funds form submission
  handleAddFundsSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const customAmount = document.getElementById('customAmount').value;
    const selectedAmount = document.querySelector('.amount-button.selected')?.dataset.amount;
    
    const amount = parseFloat(customAmount || selectedAmount);
    const paymentMethod = formData.get('paymentMethod');
    
    if (!amount || amount < 5) {
      showToast('Please enter a valid amount (minimum $5.00)', 'error');
      return;
    }
    
    if (!paymentMethod) {
      showToast('Please select a payment method', 'error');
      return;
    }
    
    // Show processing state
    const submitButton = document.getElementById('submitAddFunds');
    submitButton.textContent = 'Processing...';
    submitButton.disabled = true;
    
    // Process the addition
    this.addFunds(AppState.currentUser.id, amount, paymentMethod)
      .then(result => {
        closeModal();
        showToast(`Successfully added ${Utils.formatPrice(result.netAmount)} to your wallet!`, 'success');
        updateUIForAuthState();
      })
      .catch(error => {
        showToast('Error processing payment. Please try again.', 'error');
        submitButton.textContent = 'Add Funds to Wallet';
        submitButton.disabled = false;
      });
  },
  
  // Update fee calculation in real-time
  updateFeeCalculation() {
    const customAmount = document.getElementById('customAmount');
    const selectedButton = document.querySelector('.amount-button.selected');
    const paymentMethod = document.querySelector('select[name="paymentMethod"]');
    const feeCalculation = document.getElementById('feeCalculation');
    const submitButton = document.getElementById('submitAddFunds');
    
    if (!customAmount || !paymentMethod || !feeCalculation) return;
    
    const amount = parseFloat(customAmount.value || selectedButton?.dataset.amount || 0);
    const method = paymentMethod.value;
    
    if (amount >= 5 && method) {
      const fee = method.includes('Bank Account') ? 0 : amount * 0.02;
      const total = amount + fee;
      const newBalance = AppState.currentUser.wallet.availableBalance + amount;
      
      // Update fee display
      document.getElementById('depositAmount').textContent = Utils.formatPrice(amount);
      document.getElementById('processingFee').textContent = Utils.formatPrice(fee);
      document.getElementById('totalCharge').textContent = Utils.formatPrice(total);
      document.getElementById('newBalance').textContent = Utils.formatPrice(newBalance);
      
      feeCalculation.style.display = 'block';
      submitButton.disabled = false;
    } else {
      feeCalculation.style.display = 'none';
      submitButton.disabled = true;
    }
  },
  
  // Show purchase confirmation modal with escrow explanation
  showPurchaseConfirmation(cardId) {
    const card = DataService.getCardById(cardId);
    const seller = DataService.getUserById(card.sellerId);
    const user = AppState.currentUser;
    
    if (!card || !user) return;
    
    const shippingCost = card.shippingCost || 1.50;
    const transactionFee = this.calculateTransactionFee(card.price);
    const totalCost = card.price + shippingCost + transactionFee;
    
    const modal = document.getElementById('authModal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modal && modalOverlay) {
      modal.innerHTML = `
        <div class="purchase-confirmation" style="padding: 2rem; max-width: 600px;">
          <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
          
          <div style="text-align: center; margin-bottom: 2rem;">
            <h2>🛒 Confirm Your Purchase</h2>
            <p style="color: var(--gray-600);">Review your order details and confirm payment</p>
          </div>
          
          <!-- Card Info -->
          <div style="display: flex; gap: 1rem; align-items: center; background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <div style="width: 100px; height: 125px; background: var(--gray-200); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 2rem;">
              🏠
            </div>
            <div style="flex: 1;">
              <h3>${card.playerName}</h3>
              <p style="color: var(--gray-600);">${card.setName} ${card.cardNumber}</p>
              <p style="color: var(--gray-600);">Condition: ${Utils.getConditionDisplay(card.condition)}</p>
              <p style="color: var(--gray-600);">Seller: @${seller.username} ⭐${seller.rating}/5.0</p>
              <p style="color: var(--gray-600);">Ships from: ${seller.location}</p>
            </div>
          </div>
          
          <!-- Payment Summary -->
          <div class="fee-calculator" style="margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem;">💰 Payment Summary</h3>
            <div class="fee-line">
              <span>Card Price:</span>
              <span class="fee-amount">${Utils.formatPrice(card.price)}</span>
            </div>
            <div class="fee-line">
              <span>Shipping (${card.shippingMethod || 'Standard Mail'}):</span>
              <span class="fee-amount">${Utils.formatPrice(shippingCost)}</span>
            </div>
            <div class="fee-line">
              <span>Transaction Fee (3%):</span>
              <span class="fee-amount">${Utils.formatPrice(transactionFee)}</span>
            </div>
            <div class="fee-line">
              <span><strong>Total:</strong></span>
              <span class="fee-amount"><strong>${Utils.formatPrice(totalCost)}</strong></span>
            </div>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--gray-200);">
              <div class="fee-line">
                <span>Your Wallet Balance:</span>
                <span class="fee-amount">${Utils.formatPrice(user.wallet.availableBalance)}</span>
              </div>
              <div class="fee-line">
                <span>Balance After Purchase:</span>
                <span class="fee-amount">${Utils.formatPrice(user.wallet.availableBalance - totalCost)}</span>
              </div>
            </div>
          </div>
          
          <!-- Escrow Protection -->
          <div style="background: var(--primary-blue); color: white; padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <h3 style="color: white; margin-bottom: 1rem;">🔒 Escrow Protection</h3>
            <p style="margin: 0;">Your payment will be held securely until you confirm receipt of the card. This protects both you and the seller.</p>
          </div>
          
          <!-- Shipping Details -->
          <div style="background: var(--gray-50); padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
            <h4 style="margin-bottom: 0.5rem;">📦 Shipping Details</h4>
            <p>Expected delivery: ${this.calculateDeliveryDate()}</p>
            <p>Tracking provided: Yes</p>
            <p>Return policy: ${card.returnPolicy || '3-day return window'}</p>
          </div>
          
          <!-- Payment Method -->
          <div style="margin-bottom: 2rem;">
            <p>Payment Method: 💰 Wallet Balance (Instant)</p>
            ${user.wallet.availableBalance < totalCost ? `
              <div style="background: var(--error); color: white; padding: 1rem; border-radius: var(--radius-md); margin-top: 1rem;">
                <p style="margin: 0;">❌ Insufficient wallet balance. Please add funds first.</p>
                <button class="btn btn-secondary" style="margin-top: 1rem;" onclick="WalletService.showAddFundsModal()">
                  Add Funds
                </button>
              </div>
            ` : ''}
          </div>
          
          <!-- Final Confirmation -->
          <div style="margin-bottom: 2rem;">
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
              <input type="checkbox" class="form-checkbox" id="purchaseTerms" required>
              <span>☑️ I agree to the purchase terms and conditions</span>
            </label>
          </div>
          
          <div style="display: flex; gap: 1rem;">
            <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
            <button class="btn btn-primary btn-large" style="flex: 1;" 
                    onclick="WalletService.completePurchase('${cardId}')"
                    ${user.wallet.availableBalance < totalCost ? 'disabled' : ''}>
              Complete Purchase
            </button>
          </div>
        </div>
      `;
      
      // Add event listeners for amount buttons and form updates
      setTimeout(() => this.initializeAddFundsModal(), 100);
    }
  },
  
  // Initialize add funds modal functionality
  initializeAddFundsModal() {
    // Amount button selection
    document.querySelectorAll('.amount-button').forEach(button => {
      button.addEventListener('click', () => {
        // Remove selected from all buttons
        document.querySelectorAll('.amount-button').forEach(b => b.classList.remove('selected'));
        // Add selected to clicked button
        button.classList.add('selected');
        // Clear custom amount
        document.getElementById('customAmount').value = '';
        // Update calculation
        this.updateFeeCalculation();
      });
    });
    
    // Custom amount input
    document.getElementById('customAmount')?.addEventListener('input', () => {
      // Remove selected from amount buttons
      document.querySelectorAll('.amount-button').forEach(b => b.classList.remove('selected'));
      this.updateFeeCalculation();
    });
    
    // Payment method change
    document.querySelector('select[name="paymentMethod"]')?.addEventListener('change', () => {
      this.updateFeeCalculation();
    });
  },
  
  // Complete purchase with escrow
  completePurchase(cardId) {
    const checkbox = document.getElementById('purchaseTerms');
    if (!checkbox || !checkbox.checked) {
      showToast('Please agree to the purchase terms.', 'warning');
      return;
    }
    
    const card = DataService.getCardById(cardId);
    const shippingCost = card.shippingCost || 1.50;
    const transactionFee = this.calculateTransactionFee(card.price);
    const totalCost = card.price + shippingCost + transactionFee;
    
    // Move funds to escrow
    try {
      this.moveToEscrow(AppState.currentUser.id, totalCost, `Purchase: ${card.playerName}`);
      
      closeModal();
      showToast('Purchase successful! Your payment is held securely in escrow until delivery.', 'success');
      updateUIForAuthState();
      
      // Show order tracking after a moment
      setTimeout(() => {
        this.showOrderTracking(cardId);
      }, 2000);
      
    } catch (error) {
      showToast('Purchase failed: ' + error.message, 'error');
    }
  },
  
  // Show order tracking interface
  showOrderTracking(cardId) {
    showToast('Order tracking system would open here, showing real-time delivery status.', 'info');
  },
  
  // Calculate estimated delivery date
  calculateDeliveryDate() {
    const today = new Date();
    const delivery = new Date(today.getTime() + (5 * 24 * 60 * 60 * 1000)); // 5 days
    return delivery.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  }
};

// Add CSS for amount buttons
const amountButtonStyle = `
  <style>
    .amount-button {
      background: var(--gray-100);
      border: 2px solid var(--gray-200);
      border-radius: var(--radius-lg);
      padding: 1rem;
      cursor: pointer;
      transition: all 0.2s ease;
      font-weight: 600;
      color: var(--gray-800);
      text-align: center;
    }
    
    .amount-button:hover {
      border-color: var(--primary-blue);
      background: var(--gray-50);
    }
    
    .amount-button.selected {
      background: var(--primary-blue);
      border-color: var(--primary-blue);
      color: white;
    }
    
    .amount-button small {
      display: block;
      font-size: 0.75rem;
      opacity: 0.7;
      margin-top: 0.25rem;
    }
  </style>
`;

// Inject amount button styles
document.head.insertAdjacentHTML('beforeend', amountButtonStyle);

// Make wallet service available globally
window.WalletService = WalletService;