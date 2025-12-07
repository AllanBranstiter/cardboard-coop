// Cardboard Co-Op Authentication System

// Authentication state management
const AuthService = {
  currentUser: null,
  isLoggedIn: false,
  
  // Simulate login process
  async login(email, password) {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // For demo, always successful
    const user = DataService.getCurrentUser();
    this.currentUser = user;
    this.isLoggedIn = true;
    
    // Update global app state
    AppState.currentUser = user;
    AppState.isLoggedIn = true;
    
    // Store in localStorage for persistence
    localStorage.setItem('cardboard_coop_user', JSON.stringify(user));
    localStorage.setItem('cardboard_coop_logged_in', 'true');
    
    return { success: true, user };
  },
  
  // Simulate signup process
  async signup(userData) {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create new user (for demo, use existing user data)
    const newUser = {
      ...DataService.getCurrentUser(),
      email: userData.email,
      displayName: userData.displayName || userData.email.split('@')[0],
      username: userData.username || userData.email.split('@')[0],
      verificationStatus: 'email_verified'
    };
    
    this.currentUser = newUser;
    this.isLoggedIn = true;
    
    // Update global app state
    AppState.currentUser = newUser;
    AppState.isLoggedIn = true;
    
    // Store in localStorage
    localStorage.setItem('cardboard_coop_user', JSON.stringify(newUser));
    localStorage.setItem('cardboard_coop_logged_in', 'true');
    
    return { success: true, user: newUser };
  },
  
  // Logout
  logout() {
    this.currentUser = null;
    this.isLoggedIn = false;
    
    // Update global app state
    AppState.currentUser = null;
    AppState.isLoggedIn = false;
    
    // Clear localStorage
    localStorage.removeItem('cardboard_coop_user');
    localStorage.removeItem('cardboard_coop_logged_in');
    
    // Update UI
    updateUIForAuthState();
    
    return { success: true };
  },
  
  // Check if user is already logged in (from localStorage)
  checkAuthState() {
    const storedUser = localStorage.getItem('cardboard_coop_user');
    const isLoggedIn = localStorage.getItem('cardboard_coop_logged_in') === 'true';
    
    if (storedUser && isLoggedIn) {
      try {
        this.currentUser = JSON.parse(storedUser);
        this.isLoggedIn = true;
        
        AppState.currentUser = this.currentUser;
        AppState.isLoggedIn = true;
        
        return true;
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        this.logout();
        return false;
      }
    }
    
    return false;
  },
  
  // Email verification simulation
  async sendEmailVerification(email) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log(`Email verification sent to: ${email}`);
    showToast('Verification email sent! Please check your inbox.', 'success');
    
    return { success: true };
  },
  
  // Phone verification simulation
  async sendPhoneVerification(phoneNumber) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log(`SMS verification sent to: ${phoneNumber}`);
    showToast('SMS verification code sent!', 'success');
    
    // Simulate returning verification code for demo
    return { success: true, code: '123456' };
  },
  
  // Verify phone code
  async verifyPhoneCode(phoneNumber, code) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // For demo, accept any 6-digit code
    if (code.length === 6) {
      if (this.currentUser) {
        this.currentUser.phone = phoneNumber;
        this.currentUser.verificationStatus = 'phone_verified';
        
        // Update stored user
        localStorage.setItem('cardboard_coop_user', JSON.stringify(this.currentUser));
      }
      
      return { success: true };
    }
    
    return { success: false, error: 'Invalid verification code' };
  }
};

// Onboarding flow management
const OnboardingService = {
  currentStep: 1,
  maxSteps: 4,
  userProfile: {},
  
  // Start onboarding process
  startOnboarding() {
    this.currentStep = 1;
    this.userProfile = {};
    this.showOnboardingModal();
  },
  
  // Show onboarding modal
  showOnboardingModal() {
    const modal = document.getElementById('authModal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modal && modalOverlay) {
      modal.innerHTML = this.createOnboardingContent();
      modalOverlay.classList.add('active');
      AppState.currentModal = 'onboarding';
    }
  },
  
  // Create onboarding content based on current step
  createOnboardingContent() {
    switch (this.currentStep) {
      case 1:
        return this.createWelcomeStep();
      case 2:
        return this.createProfileStep();
      case 3:
        return this.createPathSelectionStep();
      case 4:
        return this.createCompletionStep();
      default:
        return this.createWelcomeStep();
    }
  },
  
  // Welcome step
  createWelcomeStep() {
    return `
      <div class="onboarding-step" style="text-align: center; padding: 2rem;">
        <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
        
        <div class="progress-steps" style="margin-bottom: 2rem;">
          <div class="progress-step active">
            <div class="progress-step-number">1</div>
            <span>Welcome</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">2</div>
            <span>Profile</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">3</div>
            <span>Path</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">4</div>
            <span>Complete</span>
          </div>
        </div>
        
        <h2 style="margin-bottom: 1rem;">🎉 Welcome to Cardboard Co-Op! 🎉</h2>
        <p style="color: var(--gray-600); margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto;">
          You've successfully created your account! Let's get your collector profile set up 
          so you can start buying, selling, and trading with confidence.
        </p>
        
        <div style="background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
          <h3 style="margin-bottom: 1rem;">✅ Account Status</h3>
          <p>📧 Email verified</p>
          <p>📱 Phone verification (recommended)</p>
          <p>🏦 Wallet ready for funding</p>
        </div>
        
        <button class="btn btn-primary btn-large" onclick="OnboardingService.nextStep()">
          Let's Set Up Your Profile
        </button>
      </div>
    `;
  },
  
  // Profile setup step
  createProfileStep() {
    return `
      <div class="onboarding-step" style="padding: 2rem;">
        <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
        
        <div class="progress-steps" style="margin-bottom: 2rem;">
          <div class="progress-step completed">
            <div class="progress-step-number">✓</div>
            <span>Welcome</span>
          </div>
          <div class="progress-step active">
            <div class="progress-step-number">2</div>
            <span>Profile</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">3</div>
            <span>Path</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">4</div>
            <span>Complete</span>
          </div>
        </div>
        
        <h2 style="text-align: center; margin-bottom: 2rem;">👤 Set Up Your Collector Profile</h2>
        
        <form id="profileForm" onsubmit="OnboardingService.handleProfileSubmit(event)">
          <div class="form-group">
            <label class="form-label">Display Name</label>
            <input type="text" class="form-input" name="displayName" value="${AppState.currentUser?.displayName || ''}" placeholder="John Smith" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Username</label>
            <input type="text" class="form-input" name="username" value="${AppState.currentUser?.username || ''}" placeholder="@cardcollector89" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">What do you collect? (Select all that apply)</label>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-top: 0.5rem;">
              <label style="display: flex; align-items: center; gap: 0.5rem;">
                <input type="checkbox" class="form-checkbox" name="interests" value="Baseball">
                <span>⚾ Baseball</span>
              </label>
              <label style="display: flex; align-items: center; gap: 0.5rem;">
                <input type="checkbox" class="form-checkbox" name="interests" value="Basketball">
                <span>🏀 Basketball</span>
              </label>
              <label style="display: flex; align-items: center; gap: 0.5rem;">
                <input type="checkbox" class="form-checkbox" name="interests" value="Football">
                <span>🏈 Football</span>
              </label>
              <label style="display: flex; align-items: center; gap: 0.5rem;">
                <input type="checkbox" class="form-checkbox" name="interests" value="Hockey">
                <span>🏒 Hockey</span>
              </label>
              <label style="display: flex; align-items: center; gap: 0.5rem;">
                <input type="checkbox" class="form-checkbox" name="interests" value="Soccer">
                <span>⚽ Soccer</span>
              </label>
              <label style="display: flex; align-items: center; gap: 0.5rem;">
                <input type="checkbox" class="form-checkbox" name="interests" value="Vintage">
                <span>📅 Vintage</span>
              </label>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Location (For local trading - optional)</label>
            <input type="text" class="form-input" name="location" placeholder="Los Angeles, CA">
          </div>
          
          <div class="form-group">
            <label class="form-label">Profile Bio (Optional)</label>
            <textarea class="form-input form-textarea" name="bio" placeholder="Lifelong Dodgers fan collecting modern cards and vintage rookies..."></textarea>
          </div>
          
          <div style="display: flex; gap: 1rem;">
            <button type="button" class="btn btn-secondary" onclick="OnboardingService.previousStep()">Back</button>
            <button type="submit" class="btn btn-primary" style="flex: 1;">Continue</button>
          </div>
        </form>
      </div>
    `;
  },
  
  // Path selection step
  createPathSelectionStep() {
    return `
      <div class="onboarding-step" style="padding: 2rem;">
        <button class="modal-close" onclick="closeModal()" style="float: right; background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
        
        <div class="progress-steps" style="margin-bottom: 2rem;">
          <div class="progress-step completed">
            <div class="progress-step-number">✓</div>
            <span>Welcome</span>
          </div>
          <div class="progress-step completed">
            <div class="progress-step-number">✓</div>
            <span>Profile</span>
          </div>
          <div class="progress-step active">
            <div class="progress-step-number">3</div>
            <span>Path</span>
          </div>
          <div class="progress-step">
            <div class="progress-step-number">4</div>
            <span>Complete</span>
          </div>
        </div>
        
        <h2 style="text-align: center; margin-bottom: 1rem;">🚀 How do you want to get started?</h2>
        <p style="text-align: center; color: var(--gray-600); margin-bottom: 2rem;">Choose your primary activity to customize your experience</p>
        
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-bottom: 2rem;">
          <div class="path-option" onclick="OnboardingService.selectPath('buyer')" style="padding: 2rem; text-align: center; border: 2px solid var(--gray-200); border-radius: var(--radius-lg); cursor: pointer; transition: all 0.2s ease;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">💰</div>
            <h3 style="margin-bottom: 1rem;">BUYER</h3>
            <p style="color: var(--gray-600); font-size: 0.875rem; margin-bottom: 1rem;">Fund your wallet and start shopping</p>
            <ul style="text-align: left; color: var(--gray-600); font-size: 0.875rem; list-style: none; padding: 0;">
              <li>• Browse thousands of cards</li>
              <li>• Make instant purchases</li>
              <li>• Propose trades with cash</li>
            </ul>
            <button class="btn btn-primary btn-small" style="margin-top: 1rem;">Add Funds Now</button>
          </div>
          
          <div class="path-option" onclick="OnboardingService.selectPath('seller')" style="padding: 2rem; text-align: center; border: 2px solid var(--gray-200); border-radius: var(--radius-lg); cursor: pointer; transition: all 0.2s ease;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">📦</div>
            <h3 style="margin-bottom: 1rem;">SELLER</h3>
            <p style="color: var(--gray-600); font-size: 0.875rem; margin-bottom: 1rem;">List your first card and start selling</p>
            <ul style="text-align: left; color: var(--gray-600); font-size: 0.875rem; list-style: none; padding: 0;">
              <li>• Quick 5-minute listing</li>
              <li>• Professional photos</li>
              <li>• Smart pricing tools</li>
            </ul>
            <button class="btn btn-primary btn-small" style="margin-top: 1rem;">List a Card</button>
          </div>
          
          <div class="path-option" onclick="OnboardingService.selectPath('trader')" style="padding: 2rem; text-align: center; border: 2px solid var(--gray-200); border-radius: var(--radius-lg); cursor: pointer; transition: all 0.2s ease;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🤝</div>
            <h3 style="margin-bottom: 1rem;">TRADER</h3>
            <p style="color: var(--gray-600); font-size: 0.875rem; margin-bottom: 1rem;">Trade cards with secured deposits</p>
            <ul style="text-align: left; color: var(--gray-600); font-size: 0.875rem; list-style: none; padding: 0;">
              <li>• Card-for-card swaps</li>
              <li>• Financial protection</li>
              <li>• Easy negotiations</li>
            </ul>
            <button class="btn btn-primary btn-small" style="margin-top: 1rem;">Find Trades</button>
          </div>
          
          <div class="path-option" onclick="OnboardingService.selectPath('power')" style="padding: 2rem; text-align: center; border: 2px solid var(--gray-200); border-radius: var(--radius-lg); cursor: pointer; transition: all 0.2s ease;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">⚙️</div>
            <h3 style="margin-bottom: 1rem;">POWER USER</h3>
            <p style="color: var(--gray-600); font-size: 0.875rem; margin-bottom: 1rem;">Set up business tools for high-volume</p>
            <ul style="text-align: left; color: var(--gray-600); font-size: 0.875rem; list-style: none; padding: 0;">
              <li>• Bulk listing tools</li>
              <li>• Advanced analytics</li>
              <li>• Dedicated support</li>
            </ul>
            <button class="btn btn-primary btn-small" style="margin-top: 1rem;">Business Account</button>
          </div>
        </div>
        
        <div style="text-align: center;">
          <button class="btn btn-ghost" onclick="OnboardingService.selectPath('explore')">I'll explore everything later</button>
        </div>
      </div>
    `;
  },
  
  // Completion step
  createCompletionStep() {
    return `
      <div class="onboarding-step" style="text-align: center; padding: 2rem;">
        <div class="progress-steps" style="margin-bottom: 2rem;">
          <div class="progress-step completed">
            <div class="progress-step-number">✓</div>
            <span>Welcome</span>
          </div>
          <div class="progress-step completed">
            <div class="progress-step-number">✓</div>
            <span>Profile</span>
          </div>
          <div class="progress-step completed">
            <div class="progress-step-number">✓</div>
            <span>Path</span>
          </div>
          <div class="progress-step active">
            <div class="progress-step-number">4</div>
            <span>Complete</span>
          </div>
        </div>
        
        <h2 style="margin-bottom: 1rem;">🎉 You're all set, ${AppState.currentUser?.displayName || 'Collector'}! 🎉</h2>
        <p style="color: var(--gray-600); margin-bottom: 2rem;">Your Cardboard Co-Op account is ready</p>
        
        <div style="background: var(--gray-50); padding: 2rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <div>
              <h3>Wallet Balance: ${Utils.formatPrice(AppState.currentUser?.wallet?.availableBalance || 0)}</h3>
              <div style="margin-top: 1rem;">
                <div style="color: var(--success);">✅ Account verified</div>
                <div style="color: var(--success);">✅ Profile complete</div>
                <div style="color: var(--info);">🔄 Ready to ${this.userProfile.selectedPath || 'explore'}</div>
              </div>
            </div>
            <div>
              <h4>Quick Actions:</h4>
              <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1rem;">
                <button class="btn btn-primary btn-small" onclick="OnboardingService.completeOnboarding('browse')">Browse Cards</button>
                <button class="btn btn-secondary btn-small" onclick="OnboardingService.completeOnboarding('sell')">Sell a Card</button>
                <button class="btn btn-ghost btn-small" onclick="OnboardingService.completeOnboarding('trade')">Find Trades</button>
              </div>
            </div>
          </div>
        </div>
        
        <div style="background: var(--primary-blue); color: white; padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
          <h3 style="color: white; margin-bottom: 1rem;">💡 Pro Tips for New Users</h3>
          <ul style="text-align: left; list-style: none; padding: 0; color: rgba(255,255,255,0.9);">
            <li>• Use specific searches to find exactly what you want</li>
            <li>• Check seller ratings before making purchases</li>
            <li>• Try trading - it's often more cost-effective than buying</li>
            <li>• Set up want lists to get notified of new arrivals</li>
          </ul>
        </div>
        
        <button class="btn btn-primary btn-large" onclick="OnboardingService.completeOnboarding('dashboard')">
          Start Using Cardboard Co-Op
        </button>
      </div>
    `;
  },
  
  // Navigation methods
  nextStep() {
    if (this.currentStep < this.maxSteps) {
      this.currentStep++;
      this.showOnboardingModal();
    }
  },
  
  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.showOnboardingModal();
    }
  },
  
  // Handle profile form submission
  handleProfileSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    // Get selected interests
    const interests = [];
    event.target.querySelectorAll('input[name="interests"]:checked').forEach(cb => {
      interests.push(cb.value);
    });
    
    // Update user profile
    this.userProfile = {
      displayName: formData.get('displayName'),
      username: formData.get('username'),
      location: formData.get('location'),
      bio: formData.get('bio'),
      collectingInterests: interests
    };
    
    // Update current user
    if (AppState.currentUser) {
      Object.assign(AppState.currentUser, this.userProfile);
      localStorage.setItem('cardboard_coop_user', JSON.stringify(AppState.currentUser));
    }
    
    this.nextStep();
  },
  
  // Handle path selection
  selectPath(path) {
    this.userProfile.selectedPath = path;
    
    // Add visual feedback
    document.querySelectorAll('.path-option').forEach(el => {
      el.style.borderColor = 'var(--gray-200)';
    });
    event.target.closest('.path-option').style.borderColor = 'var(--primary-blue)';
    
    // Auto-advance after selection
    setTimeout(() => {
      this.nextStep();
    }, 1000);
  },
  
  // Complete onboarding
  completeOnboarding(action = 'dashboard') {
    // Mark onboarding as complete
    localStorage.setItem('cardboard_coop_onboarding_complete', 'true');
    
    // Close modal
    closeModal();
    
    // Perform selected action
    switch (action) {
      case 'browse':
        showBrowsePage();
        break;
      case 'sell':
        showSellPage();
        break;
      case 'trade':
        showTradePage();
        break;
      default:
        showToast('Welcome to Cardboard Co-Op! Start exploring by browsing cards or checking your wallet.', 'success');
    }
  },
  
  // Check if onboarding should be shown
  shouldShowOnboarding() {
    return !localStorage.getItem('cardboard_coop_onboarding_complete') && AppState.isLoggedIn;
  }
};

// Initialize authentication state on page load
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is already logged in
  const isLoggedIn = AuthService.checkAuthState();
  
  if (isLoggedIn) {
    updateUIForAuthState();
    
    // Show onboarding if needed
    setTimeout(() => {
      if (OnboardingService.shouldShowOnboarding()) {
        OnboardingService.startOnboarding();
      }
    }, 1000);
  }
});

// Export for global access
window.AuthService = AuthService;
window.OnboardingService = OnboardingService;