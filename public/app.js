const AUTH_STORAGE_KEY = 'crystal-admin-token';
const AUTH_USER_STORAGE_KEY = 'crystal-admin-user';
const AUTH_ROLE_STORAGE_KEY = 'crystal-admin-role';
const DASHBOARD_STATE_KEY = 'crystal-dashboard-state';

const loginPanel = document.getElementById('login-panel');
const dashboard = document.getElementById('dashboard');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutButton = document.getElementById('logout-button');
const authStatus = document.getElementById('auth-status');
const settingsNavLink = document.getElementById('settings-nav-link');
const pageTitle = document.getElementById('page-title');
const tableStatus = document.getElementById('table-status');
const refreshButton = document.getElementById('refresh-button');
const crystalUsersBody = document.getElementById('crystal-users-body');
const girlsBody = document.getElementById('girls-body');
const counterTopupBody = document.getElementById('counter-topup-body');
const fomopayBody = document.getElementById('fomopay-body');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const crystalUsersView = document.getElementById('crystal-users-view');
const girlsView = document.getElementById('girls-view');
const counterTopupView = document.getElementById('counter-topup-view');
const fomopayInvoicesView = document.getElementById('fomopay-invoices-view');
const settingsView = document.getElementById('settings-view');
const searchForm = document.getElementById('search-form');
const searchNameInput = document.getElementById('search-name');
const searchUuidInput = document.getElementById('search-uuid');
const clearSearchButton = document.getElementById('clear-search-button');
const crystalPrevButton = document.getElementById('crystal-prev-button');
const crystalNextButton = document.getElementById('crystal-next-button');
const crystalPaginationStatus = document.getElementById('crystal-pagination-status');
const exportButton = document.getElementById('export-button');
const exportModal = document.getElementById('export-modal');
const exportFilteredButton = document.getElementById('export-filtered-button');
const exportAllButton = document.getElementById('export-all-button');
const closeExportModalButton = document.getElementById('close-export-modal-button');
const copyToast = document.getElementById('copy-toast');
const crystalAdjustModal = document.getElementById('crystal-adjust-modal');
const crystalAdjustForm = document.getElementById('crystal-adjust-form');
const crystalAdjustTitle = document.getElementById('crystal-adjust-title');
const crystalAdjustSubtitle = document.getElementById('crystal-adjust-subtitle');
const crystalAdjustAmountInput = document.getElementById('crystal-adjust-amount');
const crystalAdjustRemarkInput = document.getElementById('crystal-adjust-remark');
const crystalAdjustPinInput = document.getElementById('crystal-adjust-pin');
const crystalAdjustSubmitButton = document.getElementById('crystal-adjust-submit-button');
const crystalAdjustStatus = document.getElementById('crystal-adjust-status');
const closeCrystalAdjustModalButton = document.getElementById('close-crystal-adjust-modal-button');
const crystalLedgerModal = document.getElementById('crystal-ledger-modal');
const crystalLedgerTitle = document.getElementById('crystal-ledger-title');
const crystalLedgerSubtitle = document.getElementById('crystal-ledger-subtitle');
const crystalLedgerStatus = document.getElementById('crystal-ledger-status');
const crystalLedgerBody = document.getElementById('crystal-ledger-body');
const crystalLedgerFilterForm = document.getElementById('crystal-ledger-filter-form');
const crystalLedgerTransModeInput = document.getElementById('crystal-ledger-trans-mode');
const crystalLedgerStartDateInput = document.getElementById('crystal-ledger-start-date');
const crystalLedgerEndDateInput = document.getElementById('crystal-ledger-end-date');
const clearCrystalLedgerFilterButton = document.getElementById('clear-crystal-ledger-filter-button');
const crystalLedgerPrevButton = document.getElementById('crystal-ledger-prev-button');
const crystalLedgerNextButton = document.getElementById('crystal-ledger-next-button');
const crystalLedgerPaginationStatus = document.getElementById('crystal-ledger-pagination-status');
const closeCrystalLedgerModalButton = document.getElementById('close-crystal-ledger-modal-button');
const exportCrystalLedgerButton = document.getElementById('export-crystal-ledger-button');
const dismissCrystalLedgerModalButton = document.getElementById('dismiss-crystal-ledger-modal-button');
const refreshCounterTopupButton = document.getElementById('refresh-counter-topup-button');
const counterTopupStatus = document.getElementById('counter-topup-status');
const counterTopupSearchForm = document.getElementById('counter-topup-search-form');
const counterTopupSearchNameInput = document.getElementById('counter-topup-search-name');
const counterTopupSearchUidInput = document.getElementById('counter-topup-search-uid');
const clearCounterTopupSearchButton = document.getElementById('clear-counter-topup-search-button');
const counterTopupPrevButton = document.getElementById('counter-topup-prev-button');
const counterTopupNextButton = document.getElementById('counter-topup-next-button');
const counterTopupPaginationStatus = document.getElementById('counter-topup-pagination-status');
const counterTopupModal = document.getElementById('counter-topup-modal');
const counterTopupForm = document.getElementById('counter-topup-form');
const counterTopupModalTitle = document.getElementById('counter-topup-modal-title');
const counterTopupModalSubtitle = document.getElementById('counter-topup-modal-subtitle');
const counterTopupAmountInput = document.getElementById('counter-topup-amount');
const counterTopupRemarkInput = document.getElementById('counter-topup-remark');
const counterTopupPinInput = document.getElementById('counter-topup-pin');
const counterTopupSubmitButton = document.getElementById('counter-topup-submit-button');
const counterTopupModalStatus = document.getElementById('counter-topup-modal-status');
const closeCounterTopupModalButton = document.getElementById('close-counter-topup-modal-button');
const settingsPinForm = document.getElementById('settings-pin-form');
const settingsCurrentPinInput = document.getElementById('settings-current-pin');
const settingsNewPinInput = document.getElementById('settings-new-pin');
const settingsConfirmPinInput = document.getElementById('settings-confirm-pin');
const settingsPinSubmitButton = document.getElementById('settings-pin-submit-button');
const settingsPinStatus = document.getElementById('settings-pin-status');
const refreshGirlsButton = document.getElementById('refresh-girls-button');
const girlsStatus = document.getElementById('girls-status');
const girlsPrevButton = document.getElementById('girls-prev-button');
const girlsNextButton = document.getElementById('girls-next-button');
const girlsPaginationStatus = document.getElementById('girls-pagination-status');
const refreshFomopayButton = document.getElementById('refresh-fomopay-button');
const fomopayStatus = document.getElementById('fomopay-status');
const fomopaySearchForm = document.getElementById('fomopay-search-form');
const fomopaySearchNameInput = document.getElementById('fomopay-search-name');
const fomopaySearchUidInput = document.getElementById('fomopay-search-uid');
const fomopaySearchOrderIdInput = document.getElementById('fomopay-search-orderid');
const fomopaySearchStartDateInput = document.getElementById('fomopay-search-start-date');
const fomopaySearchEndDateInput = document.getElementById('fomopay-search-end-date');
const clearFomopaySearchButton = document.getElementById('clear-fomopay-search-button');
const fomopayPrevButton = document.getElementById('fomopay-prev-button');
const fomopayNextButton = document.getElementById('fomopay-next-button');
const fomopayPaginationStatus = document.getElementById('fomopay-pagination-status');

let currentCrystalUsers = [];
let toastTimeoutId = null;
let crystalPage = 1;
let crystalPageSize = 20;
let crystalTotal = 0;
let hasLoadedCrystalUsers = false;
let girlsPage = 1;
let girlsPageSize = 20;
let girlsTotal = 0;
let hasLoadedGirls = false;
let counterTopupPage = 1;
let counterTopupPageSize = 20;
let counterTopupTotal = 0;
let hasLoadedCounterTopupUsers = false;
let fomopayPage = 1;
let fomopayPageSize = 20;
let fomopayTotal = 0;
let hasLoadedFomopayInvoices = false;
let currentView = 'crystal-users';
let pendingCrystalAdjustment = null;
let pendingCrystalLedger = null;
let pendingCounterTopup = null;
let crystalLedgerPage = 1;
let crystalLedgerPageSize = 10;
let crystalLedgerTotal = 0;

function formatDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function getDefaultFomopayDateRange() {
  const end = new Date();
  const start = new Date();

  start.setDate(end.getDate() - 6);

  return {
    startDate: formatDateInputValue(start),
    endDate: formatDateInputValue(end)
  };
}

function isAuthenticated() {
  return Boolean(localStorage.getItem(AUTH_STORAGE_KEY));
}

function getAuthToken() {
  return localStorage.getItem(AUTH_STORAGE_KEY) || '';
}

function getAuthUsername() {
  return localStorage.getItem(AUTH_USER_STORAGE_KEY) || 'admin';
}

function getAuthRole() {
  return localStorage.getItem(AUTH_ROLE_STORAGE_KEY) || 'staff';
}

function setAuthenticated(token, username, role) {
  if (token) {
    localStorage.setItem(AUTH_STORAGE_KEY, token);
    localStorage.setItem(AUTH_USER_STORAGE_KEY, username || 'admin');
    localStorage.setItem(AUTH_ROLE_STORAGE_KEY, role || 'staff');
    return;
  }

  localStorage.removeItem(AUTH_STORAGE_KEY);
  localStorage.removeItem(AUTH_USER_STORAGE_KEY);
  localStorage.removeItem(AUTH_ROLE_STORAGE_KEY);
}

async function apiFetch(url, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = getAuthToken();

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (response.status === 401 && String(url) === '/auth/session') {
    setAuthenticated('', '');
    dashboard.classList.add('hidden');
    loginPanel.classList.remove('hidden');
    loginError.textContent = 'Session expired. Please sign in again.';
  }

  return response;
}

async function syncSessionFromServer() {
  if (!getAuthToken()) {
    return false;
  }

  try {
    const response = await apiFetch('/auth/session');
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Session invalid.');
    }

    setAuthenticated(getAuthToken(), payload.data?.username || getAuthUsername(), payload.data?.role || 'staff');
    return true;
  } catch (error) {
    setAuthenticated('', '');
    return false;
  }
}

function getSavedState() {
  try {
    return JSON.parse(localStorage.getItem(DASHBOARD_STATE_KEY) || '{}');
  } catch (error) {
    return {};
  }
}

function saveState() {
  const state = {
    currentView,
    crystalPage,
    girlsPage,
    counterTopupPage,
    fomopayPage,
    crystalFilters: {
      name: searchNameInput.value,
      uuid: searchUuidInput.value
    },
    counterTopupFilters: {
      name: counterTopupSearchNameInput.value,
      uid: counterTopupSearchUidInput.value
    },
    fomopayFilters: {
      name: fomopaySearchNameInput.value,
      uid: fomopaySearchUidInput.value,
      orderId: fomopaySearchOrderIdInput.value,
      startDate: fomopaySearchStartDateInput.value,
      endDate: fomopaySearchEndDateInput.value
    }
  };

  localStorage.setItem(DASHBOARD_STATE_KEY, JSON.stringify(state));
}

function restoreState() {
  const state = getSavedState();
  const defaultFomopayDateRange = getDefaultFomopayDateRange();

  currentView = state.currentView === 'coming-soon' ? 'crystal-users' : (state.currentView || 'crystal-users');
  crystalPage = Number.isInteger(state.crystalPage) && state.crystalPage > 0 ? state.crystalPage : 1;
  girlsPage = Number.isInteger(state.girlsPage) && state.girlsPage > 0 ? state.girlsPage : 1;
  counterTopupPage = Number.isInteger(state.counterTopupPage) && state.counterTopupPage > 0 ? state.counterTopupPage : 1;
  fomopayPage = Number.isInteger(state.fomopayPage) && state.fomopayPage > 0 ? state.fomopayPage : 1;

  if (state.crystalFilters) {
    searchNameInput.value = state.crystalFilters.name || '';
    searchUuidInput.value = state.crystalFilters.uuid || '';
  }

  if (state.counterTopupFilters) {
    counterTopupSearchNameInput.value = state.counterTopupFilters.name || '';
    counterTopupSearchUidInput.value = state.counterTopupFilters.uid || '';
  }

  if (state.fomopayFilters) {
    fomopaySearchNameInput.value = state.fomopayFilters.name || '';
    fomopaySearchUidInput.value = state.fomopayFilters.uid || '';
    fomopaySearchOrderIdInput.value = state.fomopayFilters.orderId || '';
    fomopaySearchStartDateInput.value = state.fomopayFilters.startDate || defaultFomopayDateRange.startDate;
    fomopaySearchEndDateInput.value = state.fomopayFilters.endDate || defaultFomopayDateRange.endDate;
    return;
  }

  fomopaySearchStartDateInput.value = defaultFomopayDateRange.startDate;
  fomopaySearchEndDateInput.value = defaultFomopayDateRange.endDate;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function setView(view) {
  const isAdmin = getAuthRole() === 'admin';
  const resolvedView = view === 'settings' && !isAdmin ? 'crystal-users' : view;

  currentView = resolvedView;
  const crystalActive = resolvedView === 'crystal-users';
  const girlsActive = resolvedView === 'girls';
  const counterTopupActive = resolvedView === 'counter-topup';
  const fomopayActive = resolvedView === 'fomopay-invoices';
  const settingsActive = resolvedView === 'settings' && isAdmin;

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.view === resolvedView);
  });

  settingsNavLink.classList.toggle('hidden', !isAdmin);

  pageTitle.textContent = crystalActive
    ? 'User Possesed Crystal'
    : girlsActive
      ? 'Girls'
    : counterTopupActive
      ? 'Online Available Users'
    : settingsActive
      ? 'Settings'
    : 'Fomopay Invoices';
  crystalUsersView.classList.toggle('hidden', !crystalActive);
  girlsView.classList.toggle('hidden', !girlsActive);
  counterTopupView.classList.toggle('hidden', !counterTopupActive);
  settingsView.classList.toggle('hidden', !settingsActive);
  fomopayInvoicesView.classList.toggle('hidden', !fomopayActive);
  saveState();
}

async function renderApp() {
  const authenticated = isAuthenticated();

  loginPanel.classList.toggle('hidden', authenticated);
  dashboard.classList.toggle('hidden', !authenticated);

  if (!authenticated) {
    hasLoadedCrystalUsers = false;
    hasLoadedGirls = false;
    hasLoadedCounterTopupUsers = false;
    hasLoadedFomopayInvoices = false;
    return;
  }

  if (authenticated) {
    const sessionOk = await syncSessionFromServer();

    if (!sessionOk) {
      loginPanel.classList.remove('hidden');
      dashboard.classList.add('hidden');
      loginError.textContent = 'Session expired. Please sign in again.';
      return;
    }

    authStatus.textContent = `Signed in as ${getAuthUsername()} (${getAuthRole()})`;
    restoreState();
    setView(currentView);

    if (currentView === 'counter-topup') {
      if (!hasLoadedCounterTopupUsers) {
        loadCounterTopupUsers();
      }
      return;
    }

    if (currentView === 'girls') {
      if (!hasLoadedGirls) {
        loadGirls();
      }
      return;
    }

    if (currentView === 'fomopay-invoices') {
      if (!hasLoadedFomopayInvoices) {
        loadFomopayInvoices();
      }
      return;
    }

    if (!hasLoadedCrystalUsers) {
      loadCrystalUsers();
    }
  }
}

function renderTableRows(rows) {
  if (!rows.length) {
    crystalUsersBody.innerHTML = `
      <tr>
        <td colspan="8">No crystal users found.</td>
      </tr>
    `;
    return;
  }

  crystalUsersBody.innerHTML = rows.map((row) => `
    <tr>
      <td class="copyable-cell" data-label="User Currency ID" data-copy-value="${escapeHtml(row.user_currency_id)}">${escapeHtml(row.user_currency_id)}</td>
      <td class="copyable-cell" data-label="User ID" data-copy-value="${escapeHtml(row.user_id)}">${escapeHtml(row.user_id)}</td>
      <td class="copyable-cell" data-label="Name" data-copy-value="${escapeHtml(row.name || '-')}">${escapeHtml(row.name || '-')}</td>
      <td class="copyable-cell" data-label="UUID" data-copy-value="${escapeHtml(row.uuid || '-')}">${escapeHtml(row.uuid || '-')}</td>
      <td class="copyable-cell" data-label="Mobile Number" data-copy-value="${escapeHtml(row.mobile_number || '-')}">${escapeHtml(row.mobile_number || '-')}</td>
      <td class="non-copyable-cell" data-label="Thumbnail">${
        row.thumbnail
          ? `<img class="thumbnail-preview" src="${escapeHtml(row.thumbnail)}" alt="${escapeHtml(row.name || 'User thumbnail')}">`
          : '<span class="thumbnail-fallback">N/A</span>'
      }</td>
      <td class="copyable-cell" data-label="Balance" data-copy-value="${escapeHtml(row.balance ?? '-')}">${escapeHtml(row.balance ?? '-')}</td>
      <td class="non-copyable-cell" data-label="Action">
        <div class="inline-actions">
          <button class="mini-button ledger-crystal-button" type="button" data-user-currency-id="${escapeHtml(row.user_currency_id)}" data-name="${escapeHtml(row.name || `User ${row.user_id}`)}">Ledger</button>
          <button class="mini-button add-crystal-button" type="button" data-user-currency-id="${escapeHtml(row.user_currency_id)}" data-name="${escapeHtml(row.name || `User ${row.user_id}`)}">Add</button>
          <button class="mini-button minus adjust minus-crystal-button" type="button" data-user-currency-id="${escapeHtml(row.user_currency_id)}" data-name="${escapeHtml(row.name || `User ${row.user_id}`)}">Minus</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderCounterTopupRows(rows) {
  if (!rows.length) {
    counterTopupBody.innerHTML = `
      <tr>
        <td colspan="8">No recent Singapore online users found.</td>
      </tr>
    `;
    return;
  }

  counterTopupBody.innerHTML = rows.map((row) => `
    <tr>
      <td class="copyable-cell" data-label="UID" data-copy-value="${escapeHtml(row.uid || '-')}">${escapeHtml(row.uid || '-')}</td>
      <td class="copyable-cell editable-user-acc-cell" data-label="User Acc" data-copy-value="${escapeHtml(formatUserAcc(row.user_acc))}" data-uid="${escapeHtml(row.uid || '')}" data-user-acc="${escapeHtml(row.user_acc ?? '')}">${escapeHtml(formatUserAcc(row.user_acc))}</td>
      <td class="copyable-cell" data-label="Name" data-copy-value="${escapeHtml(row.name || '-')}">${escapeHtml(row.name || '-')}</td>
      <td class="non-copyable-cell" data-label="Picture">${
        row.picture
          ? `<img class="thumbnail-preview" src="${escapeHtml(row.picture)}" alt="${escapeHtml(row.name || 'User picture')}">`
          : '<span class="thumbnail-fallback">N/A</span>'
      }</td>
      <td class="copyable-cell" data-label="Crystal" data-copy-value="${escapeHtml(row.crystal_balance ?? '-')}">${escapeHtml(row.crystal_balance ?? '-')}</td>
      <td class="copyable-cell" data-label="Girls" data-copy-value="${escapeHtml(String(Boolean(row.escort)))}">${row.escort ? 'TRUE' : 'FALSE'}</td>
      <td class="copyable-cell" data-label="Last Online" data-copy-value="${escapeHtml(row.date || '-')}">${escapeHtml(formatFomopayDate(row.date))}</td>
      <td class="non-copyable-cell" data-label="Action">
        <div class="inline-actions">
          <button class="mini-button topup-user-button" type="button" data-uid="${escapeHtml(row.uid || '')}" data-name="${escapeHtml(row.name || row.uid || 'User')}">Topup</button>
          <button class="mini-button ${row.escort ? 'minus' : 'add'} toggle-escort-button" type="button" data-uid="${escapeHtml(row.uid || '')}" data-name="${escapeHtml(row.name || row.uid || 'User')}" data-escort="${row.escort ? 'true' : 'false'}">${row.escort ? 'Cancel Girls' : 'Make Girls'}</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderGirlsRows(rows) {
  if (!rows.length) {
    girlsBody.innerHTML = `
      <tr>
        <td colspan="6">No girls found.</td>
      </tr>
    `;
    return;
  }

  girlsBody.innerHTML = rows.map((row) => `
    <tr>
      <td class="non-copyable-cell" data-label="Picture">${
        row.picture
          ? `<img class="thumbnail-preview" src="${escapeHtml(row.picture)}" alt="${escapeHtml(row.name || 'User picture')}">`
          : '<span class="thumbnail-fallback">N/A</span>'
      }</td>
      <td class="copyable-cell" data-label="Name" data-copy-value="${escapeHtml(row.name || '-')}">${escapeHtml(row.name || '-')}</td>
      <td class="copyable-cell" data-label="UID" data-copy-value="${escapeHtml(row.uid || '-')}">${escapeHtml(row.uid || '-')}</td>
      <td class="copyable-cell" data-label="Girls" data-copy-value="${escapeHtml(String(row.escort))}">${row.escort ? 'TRUE' : 'FALSE'}</td>
      <td class="copyable-cell ${isWithinCurrentOnlineWindow(row.online_date) ? 'status-date-fresh' : 'status-date-stale'}" data-label="Last Online" data-copy-value="${escapeHtml(row.online_date || '-')}">${escapeHtml(formatFomopayDate(row.online_date))}</td>
      <td class="non-copyable-cell" data-label="Action">
        <div class="inline-actions">
          <button class="mini-button minus remove-girl-escort-button" type="button" data-uid="${escapeHtml(row.uid || '')}" data-name="${escapeHtml(row.name || row.uid || 'Girl')}">Set False</button>
          <button class="mini-button add make-girl-online-button" type="button" data-uid="${escapeHtml(row.uid || '')}" data-name="${escapeHtml(row.name || row.uid || 'Girl')}">Make Online</button>
          <button class="mini-button minus make-girl-offline-button" type="button" data-uid="${escapeHtml(row.uid || '')}" data-name="${escapeHtml(row.name || row.uid || 'Girl')}" ${row.online_date ? '' : 'disabled'}>Make Offline</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openCounterTopupModal({ uid, name }) {
  pendingCounterTopup = { uid, name };
  counterTopupModalTitle.textContent = 'Topup User';
  counterTopupModalSubtitle.textContent = `Topup crystal for ${name}. A remark is required.`;
  counterTopupAmountInput.value = '';
  counterTopupRemarkInput.value = '';
  counterTopupPinInput.value = '';
  counterTopupModalStatus.textContent = 'Processing request...';
  counterTopupModalStatus.classList.add('hidden');
  counterTopupSubmitButton.disabled = false;
  closeCounterTopupModalButton.disabled = false;
  counterTopupModal.classList.remove('hidden');
  counterTopupAmountInput.focus();
}

function closeCounterTopupModal() {
  pendingCounterTopup = null;
  counterTopupForm.reset();
  counterTopupModal.classList.add('hidden');
}

function openCrystalAdjustModal({ userCurrencyId, operation, name }) {
  pendingCrystalAdjustment = {
    userCurrencyId,
    operation,
    name
  };

  crystalAdjustTitle.textContent = operation === 'add' ? 'Add Crystal' : 'Minus Crystal';
  crystalAdjustSubtitle.textContent = `${operation === 'add' ? 'Increase' : 'Decrease'} crystal for ${name}. A remark is required and will be saved into user_currency_transaction.`;
  crystalAdjustAmountInput.value = '';
  crystalAdjustRemarkInput.value = '';
  crystalAdjustPinInput.value = '';
  crystalAdjustStatus.textContent = 'Processing request...';
  crystalAdjustStatus.classList.add('hidden');
  crystalAdjustSubmitButton.textContent = operation === 'add' ? 'Confirm Add' : 'Confirm Minus';
  crystalAdjustSubmitButton.disabled = false;
  closeCrystalAdjustModalButton.disabled = false;
  crystalAdjustModal.classList.remove('hidden');
  crystalAdjustAmountInput.focus();
}

function closeCrystalAdjustModal() {
  pendingCrystalAdjustment = null;
  crystalAdjustForm.reset();
  crystalAdjustModal.classList.add('hidden');
}

function openCrystalLedgerModal({ userCurrencyId, name }) {
  pendingCrystalLedger = {
    userCurrencyId,
    name
  };
  crystalLedgerPage = 1;
  crystalLedgerTotal = 0;
  crystalLedgerTransModeInput.value = '';
  crystalLedgerStartDateInput.value = '';
  crystalLedgerEndDateInput.value = '';
  crystalLedgerTitle.textContent = 'Transaction History';
  crystalLedgerSubtitle.textContent = `Ledger for ${name}. Filter by CREDIT or DEBIT if needed.`;
  crystalLedgerStatus.textContent = 'Loading transactions...';
  crystalLedgerPaginationStatus.textContent = 'Page 1 of 1';
  crystalLedgerModal.classList.remove('hidden');
  loadCrystalLedger();
}

function closeCrystalLedgerModal() {
  pendingCrystalLedger = null;
  crystalLedgerTotal = 0;
  crystalLedgerBody.innerHTML = '';
  crystalLedgerFilterForm.reset();
  crystalLedgerModal.classList.add('hidden');
}

async function submitCrystalAdjustment() {
  if (!pendingCrystalAdjustment) {
    return;
  }

  const amount = crystalAdjustAmountInput.value;
  const remarks = crystalAdjustRemarkInput.value.trim();
  const pinCode = crystalAdjustPinInput.value.trim();

  if (!remarks) {
    showToast('Remark is required');
    return;
  }

  if (!/^\d{4}$/.test(pinCode)) {
    showToast('PIN code must be 4 digits');
    return;
  }

  crystalAdjustSubmitButton.disabled = true;
  closeCrystalAdjustModalButton.disabled = true;
  crystalAdjustStatus.classList.remove('hidden');
  crystalAdjustStatus.textContent = pendingCrystalAdjustment.operation === 'add'
    ? 'Adding crystal...'
    : 'Deducting crystal...';

  try {
    const response = await apiFetch(`/api/users/crystal/${pendingCrystalAdjustment.userCurrencyId}/adjust`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        operation: pendingCrystalAdjustment.operation,
        amount,
        remarks,
        pinCode
      })
    });

    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to update crystal balance.');
    }

    showToast(payload.message || 'Crystal updated');
    closeCrystalAdjustModal();
    loadCrystalUsers();
  } catch (error) {
    showToast(error.message);
  } finally {
    crystalAdjustSubmitButton.disabled = false;
    closeCrystalAdjustModalButton.disabled = false;
    crystalAdjustStatus.classList.add('hidden');
  }
}

function showToast(message) {
  copyToast.textContent = message;
  copyToast.classList.remove('hidden');

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  toastTimeoutId = setTimeout(() => {
    copyToast.classList.add('hidden');
  }, 1800);
}

async function copyCellValue(value, label) {
  await navigator.clipboard.writeText(value);
  showToast(`${label} copied`);
}

function formatFomopayDate(value) {
  if (value === undefined || value === null || value === '') {
    return '-';
  }

  const numericValue = Number(value);
  let date;

  if (Number.isFinite(numericValue)) {
    date = new Date(numericValue < 1000000000000 ? numericValue * 1000 : numericValue);
  } else {
    date = new Date(value);
  }

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat('en-SG', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);
}

function normalizeEpochToMillis(value) {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue) || numericValue <= 0) {
    return null;
  }

  return numericValue < 1000000000000 ? numericValue * 1000 : numericValue;
}

function formatLedgerDate(value) {
  if (value === undefined || value === null || value === '') {
    return '-';
  }

  const numericValue = Number(value);
  const date = new Date(Number.isFinite(numericValue) ? numericValue : value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat('en-SG', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);
}

function formatUserAcc(value) {
  const numericValue = Number(value);

  if (numericValue === 0) {
    return '0 - Normal User';
  }

  if (numericValue === 10) {
    return '10 - BGM Waiter';
  }

  if (!Number.isFinite(numericValue)) {
    return String(value || '-');
  }

  return String(numericValue);
}

async function updateOnlineUserAcc(uid, userAcc, endpointBase) {
  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    throw new Error('UID is required');
  }
  const normalizedUserAcc = Number(userAcc);

  if (![0, 10].includes(normalizedUserAcc)) {
    throw new Error('User Acc must be 0 or 10.');
  }

  const response = await apiFetch(`${endpointBase}/${encodeURIComponent(normalizedUid)}/user-acc`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      userAcc: normalizedUserAcc
    })
  });
  const payload = await response.json();

  if (!response.ok || !payload.success) {
    throw new Error(payload.message || 'Failed to update user account type.');
  }

  return payload;
}

function openOnlineUserAccSelect(cell, endpointBase) {
  if (!cell || cell.querySelector('.inline-user-acc-select')) {
    return;
  }

  const uid = cell.dataset.uid || '';
  const currentUserAcc = Number(cell.dataset.userAcc);
  const fallbackValue = [0, 10].includes(currentUserAcc) ? currentUserAcc : 0;
  const previousLabel = formatUserAcc(fallbackValue);
  const select = document.createElement('select');
  let finished = false;

  select.className = 'inline-user-acc-select';
  select.innerHTML = `
    <option value="0">0 - Normal User</option>
    <option value="10">10 - BGM Waiter</option>
  `;
  select.value = String(fallbackValue);

  const restoreCell = (value = fallbackValue) => {
    cell.textContent = formatUserAcc(value);
    cell.dataset.userAcc = String(value);
    cell.dataset.copyValue = formatUserAcc(value);
  };

  const closeEditor = (value = fallbackValue) => {
    if (finished) {
      return;
    }

    finished = true;
    restoreCell(value);
  };

  cell.textContent = '';
  cell.appendChild(select);
  select.focus();

  select.addEventListener('change', async () => {
    const nextValue = Number(select.value);
    select.disabled = true;

    try {
      const payload = await updateOnlineUserAcc(uid, nextValue, endpointBase);
      finished = true;
      restoreCell(nextValue);
      showToast(payload.message || 'User Acc updated');
    } catch (error) {
      finished = true;
      cell.textContent = previousLabel;
      cell.dataset.userAcc = String(fallbackValue);
      cell.dataset.copyValue = previousLabel;
      showToast(error.message);
    }
  });

  select.addEventListener('blur', () => {
    window.setTimeout(() => {
      closeEditor(fallbackValue);
    }, 0);
  });
}

function getLedgerDisplayType(row) {
  if (row?.trans_type === 'BGM_GST_TRANS' || String(row?.remarks || '').startsWith('[BGM_GST_TRANS]')) {
    return 'BGM_GST_TRANS';
  }

  if (row?.trans_type === 'BGM_ADMIN' || row?.trans_type === 'BALANCE_ADJUSTMENT') {
    return 'BGM_ADMIN';
  }

  return row?.trans_type || '-';
}

function getLedgerDisplayRemark(row) {
  const remark = String(row?.remarks || '').trim();

  if (remark.startsWith('[BGM_GST_TRANS]')) {
    return remark.replace(/^\[BGM_GST_TRANS\]\s*/, '') || '-';
  }

  return remark || '-';
}

function getSignedLedgerAmount(row) {
  const amount = row?.trans_amount ?? '-';

  if (amount === '-' || amount === null || amount === undefined || amount === '') {
    return '-';
  }

  const sign = row?.trans_mode === 'DEBIT' ? '-' : '+';
  return `${sign}${amount}`;
}

function renderCrystalLedgerRows(rows) {
  if (!rows.length) {
    crystalLedgerBody.innerHTML = `
      <tr>
        <td colspan="8">No transactions found for this wallet.</td>
      </tr>
    `;
    return;
  }

  crystalLedgerBody.innerHTML = rows.map((row) => `
    <tr>
      <td class="copyable-cell" data-label="ID" data-copy-value="${escapeHtml(row.id)}">${escapeHtml(row.id)}</td>
      <td class="copyable-cell" data-label="Type" data-copy-value="${escapeHtml(getLedgerDisplayType(row))}">${escapeHtml(getLedgerDisplayType(row))}</td>
      <td class="copyable-cell ledger-mode-cell ${row.trans_mode === 'CREDIT' ? 'ledger-credit' : row.trans_mode === 'DEBIT' ? 'ledger-debit' : ''}" data-label="Mode" data-copy-value="${escapeHtml(row.trans_mode || '-')}">${escapeHtml(row.trans_mode || '-')}</td>
      <td class="copyable-cell ledger-amount-cell ${row.trans_mode === 'CREDIT' ? 'ledger-credit' : row.trans_mode === 'DEBIT' ? 'ledger-debit' : ''}" data-label="Amount" data-copy-value="${escapeHtml(getSignedLedgerAmount(row))}">${escapeHtml(getSignedLedgerAmount(row))}</td>
      <td class="copyable-cell" data-label="Before" data-copy-value="${escapeHtml(row.balance_before ?? '-')}">${escapeHtml(row.balance_before ?? '-')}</td>
      <td class="copyable-cell" data-label="After" data-copy-value="${escapeHtml(row.balance_after ?? '-')}">${escapeHtml(row.balance_after ?? '-')}</td>
      <td class="copyable-cell" data-label="Time" data-copy-value="${escapeHtml(row.trans_at ?? '-')}">${escapeHtml(formatLedgerDate(row.trans_at))}</td>
      <td class="copyable-cell" data-label="Remark" data-copy-value="${escapeHtml(getLedgerDisplayRemark(row))}">${escapeHtml(getLedgerDisplayRemark(row))}</td>
    </tr>
  `).join('');
}

function renderFomopayRows(rows) {
  if (!rows.length) {
    fomopayBody.innerHTML = `
      <tr>
        <td colspan="7">No fomopay invoices found.</td>
      </tr>
    `;
    return;
  }

  fomopayBody.innerHTML = rows.map((row) => `
    <tr class="collapsible-mobile">
      <td class="copyable-cell mobile-extra-cell" data-label="FOMO ORDER ID" data-copy-value="${escapeHtml(row.fomoorderid || '-')}">${escapeHtml(row.fomoorderid || '-')}</td>
      <td class="copyable-cell mobile-extra-cell" data-label="User ID" data-copy-value="${escapeHtml(row.userid)}">${escapeHtml(row.userid)}</td>
      <td class="copyable-cell mobile-summary-cell" data-label="Name" data-copy-value="${escapeHtml(row.name || '-')}"><span class="marquee-shell"><span class="marquee-text">${escapeHtml(row.name || '-')}</span></span></td>
      <td class="non-copyable-cell mobile-summary-cell" data-label="Picture">${
        row.picture
          ? `<img class="thumbnail-preview" src="${escapeHtml(row.picture)}" alt="${escapeHtml(row.name || 'User picture')}">`
          : '<span class="thumbnail-fallback">N/A</span>'
      }</td>
      <td class="copyable-cell mobile-summary-cell" data-label="SGD AMOUNT" data-copy-value="${escapeHtml(row.amount ?? '-')}"><span class="marquee-shell"><span class="marquee-text">${escapeHtml(row.amount ?? '-')}</span></span></td>
      <td class="copyable-cell mobile-summary-cell" data-label="CRYSTAL GAINED" data-copy-value="${escapeHtml(row.amountgained ?? '-')}"><span class="marquee-shell"><span class="marquee-text">${escapeHtml(row.amountgained ?? '-')}</span></span></td>
      <td class="copyable-cell mobile-extra-cell" data-label="Date" data-copy-value="${escapeHtml(row.date)}">${escapeHtml(formatFomopayDate(row.date))}</td>
    </tr>
  `).join('');

  window.requestAnimationFrame(updateFomopayMarqueeTargets);
}

function updateFomopayMarqueeTargets() {
  const marqueeTexts = fomopayBody.querySelectorAll('.marquee-text');
  const enableMarquee = window.innerWidth <= 640;

  marqueeTexts.forEach((element) => {
    element.classList.remove('marquee-animate');
    element.style.removeProperty('--marquee-distance');

    if (!enableMarquee) {
      return;
    }

    const distance = element.scrollWidth - element.clientWidth;

    if (distance > 8) {
      element.style.setProperty('--marquee-distance', `${distance}px`);
      element.classList.add('marquee-animate');
    }
  });
}

async function loadCrystalUsers() {
  tableStatus.textContent = 'Loading crystal users...';
  refreshButton.disabled = true;
  crystalPrevButton.disabled = true;
  crystalNextButton.disabled = true;

  try {
    const params = new URLSearchParams({
      limit: String(crystalPageSize),
      offset: String((crystalPage - 1) * crystalPageSize)
    });

    const name = searchNameInput.value.trim();
    const uuid = searchUuidInput.value.trim();

    if (name) {
      params.set('name', name);
    }

    if (uuid) {
      params.set('uuid', uuid);
    }

    const response = await apiFetch(`/api/users/crystal?${params.toString()}`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to load crystal users.');
    }

    const rows = Array.isArray(payload.data) ? payload.data : [];
    crystalTotal = Number(payload.total || 0);
    hasLoadedCrystalUsers = true;
    currentCrystalUsers = rows;
    renderTableRows(rows);
    const start = crystalTotal === 0 ? 0 : (crystalPage - 1) * crystalPageSize + 1;
    const end = crystalTotal === 0 ? 0 : start + rows.length - 1;
    tableStatus.textContent = `Showing ${start}-${end} of ${crystalTotal} crystal users`;
    crystalPaginationStatus.textContent = `Page ${crystalPage} of ${Math.max(1, Math.ceil(crystalTotal / crystalPageSize))}`;
    saveState();
  } catch (error) {
    currentCrystalUsers = [];
    crystalTotal = 0;
    hasLoadedCrystalUsers = false;
    renderTableRows([]);
    tableStatus.textContent = error.message;
    crystalPaginationStatus.textContent = 'Page 1 of 1';
  } finally {
    refreshButton.disabled = false;
    crystalPrevButton.disabled = crystalPage <= 1;
    crystalNextButton.disabled = crystalPage >= Math.max(1, Math.ceil(crystalTotal / crystalPageSize));
  }
}

async function loadCrystalLedger() {
  if (!pendingCrystalLedger) {
    return;
  }

  crystalLedgerStatus.textContent = 'Loading transactions...';
  crystalLedgerPrevButton.disabled = true;
  crystalLedgerNextButton.disabled = true;

  try {
    const response = await apiFetch(buildCrystalLedgerUrl(
      crystalLedgerPageSize,
      (crystalLedgerPage - 1) * crystalLedgerPageSize
    ));
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to load ledger transactions.');
    }

    const rows = Array.isArray(payload.data) ? payload.data : [];
    crystalLedgerTotal = Number(payload.total || 0);
    renderCrystalLedgerRows(rows);
    const start = crystalLedgerTotal === 0 ? 0 : (crystalLedgerPage - 1) * crystalLedgerPageSize + 1;
    const end = crystalLedgerTotal === 0 ? 0 : start + rows.length - 1;
    crystalLedgerStatus.textContent = `Showing ${start}-${end} of ${crystalLedgerTotal} transactions`;
    crystalLedgerPaginationStatus.textContent = `Page ${crystalLedgerPage} of ${Math.max(1, Math.ceil(crystalLedgerTotal / crystalLedgerPageSize))}`;
  } catch (error) {
    crystalLedgerTotal = 0;
    renderCrystalLedgerRows([]);
    crystalLedgerStatus.textContent = error.message;
    crystalLedgerPaginationStatus.textContent = 'Page 1 of 1';
  } finally {
    crystalLedgerPrevButton.disabled = crystalLedgerPage <= 1;
    crystalLedgerNextButton.disabled = crystalLedgerPage >= Math.max(1, Math.ceil(crystalLedgerTotal / crystalLedgerPageSize));
  }
}

async function loadCounterTopupUsers() {
  counterTopupStatus.textContent = 'Loading recent online users...';
  refreshCounterTopupButton.disabled = true;
  counterTopupPrevButton.disabled = true;
  counterTopupNextButton.disabled = true;

  try {
    const params = new URLSearchParams({
      limit: String(counterTopupPageSize),
      offset: String((counterTopupPage - 1) * counterTopupPageSize)
    });
    const name = counterTopupSearchNameInput.value.trim();
    const uid = counterTopupSearchUidInput.value.trim();

    if (name) {
      params.set('name', name);
    }

    if (uid) {
      params.set('uid', uid);
    }

    const response = await apiFetch(`/api/postgres/online-users/singapore?${params.toString()}`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to load counter topup users.');
    }

    const rows = Array.isArray(payload.data) ? payload.data : [];
    counterTopupTotal = Number(payload.total || 0);
    hasLoadedCounterTopupUsers = true;
    renderCounterTopupRows(rows);
    const start = counterTopupTotal === 0 ? 0 : (counterTopupPage - 1) * counterTopupPageSize + 1;
    const end = counterTopupTotal === 0 ? 0 : start + rows.length - 1;
    counterTopupStatus.textContent = `Showing ${start}-${end} of ${counterTopupTotal} online users`;
    counterTopupPaginationStatus.textContent = `Page ${counterTopupPage} of ${Math.max(1, Math.ceil(counterTopupTotal / counterTopupPageSize))}`;
    saveState();
  } catch (error) {
    counterTopupTotal = 0;
    hasLoadedCounterTopupUsers = false;
    renderCounterTopupRows([]);
    counterTopupStatus.textContent = error.message;
    counterTopupPaginationStatus.textContent = 'Page 1 of 1';
  } finally {
    refreshCounterTopupButton.disabled = false;
    counterTopupPrevButton.disabled = counterTopupPage <= 1;
    counterTopupNextButton.disabled = counterTopupPage >= Math.max(1, Math.ceil(counterTopupTotal / counterTopupPageSize));
  }
}

async function loadGirls() {
  girlsStatus.textContent = 'Loading girls...';
  refreshGirlsButton.disabled = true;
  girlsPrevButton.disabled = true;
  girlsNextButton.disabled = true;

  try {
    const params = new URLSearchParams({
      limit: String(girlsPageSize),
      offset: String((girlsPage - 1) * girlsPageSize)
    });
    const response = await apiFetch(`/api/postgres/girls?${params.toString()}`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to load girls.');
    }

    const rows = Array.isArray(payload.data) ? payload.data : [];
    girlsTotal = Number(payload.total || 0);
    hasLoadedGirls = true;
    renderGirlsRows(rows);
    const start = girlsTotal === 0 ? 0 : (girlsPage - 1) * girlsPageSize + 1;
    const end = girlsTotal === 0 ? 0 : start + rows.length - 1;
    girlsStatus.textContent = `Showing ${start}-${end} of ${girlsTotal} girls`;
    girlsPaginationStatus.textContent = `Page ${girlsPage} of ${Math.max(1, Math.ceil(girlsTotal / girlsPageSize))}`;
    saveState();
  } catch (error) {
    girlsTotal = 0;
    hasLoadedGirls = false;
    renderGirlsRows([]);
    girlsStatus.textContent = error.message;
    girlsPaginationStatus.textContent = 'Page 1 of 1';
  } finally {
    refreshGirlsButton.disabled = false;
    girlsPrevButton.disabled = girlsPage <= 1;
    girlsNextButton.disabled = girlsPage >= Math.max(1, Math.ceil(girlsTotal / girlsPageSize));
  }
}

async function removeGirlEscort(uid, name) {
  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    showToast('UID is required');
    return;
  }

  if (!window.confirm(`Set girls to false for ${name || normalizedUid}?`)) {
    return;
  }

  try {
    const response = await apiFetch(`/api/postgres/girls/${encodeURIComponent(normalizedUid)}/escort`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        escort: false
      })
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to update girls status.');
    }

    const onlineEscortResponse = await apiFetch(`/api/postgres/online-users/${encodeURIComponent(normalizedUid)}/escort`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        escort: false
      })
    });
    const onlineEscortPayload = await onlineEscortResponse.json();

    if (!onlineEscortResponse.ok || !onlineEscortPayload.success) {
      throw new Error(onlineEscortPayload.message || 'Girls updated but failed to update online user girls.');
    }

    showToast(payload.message || 'Girls status updated');
    loadGirls();
  } catch (error) {
    showToast(error.message);
  }
}

function getCurrentOnlineWindowStartMillis() {
  const malaysiaOffsetMillis = 8 * 60 * 60 * 1000;
  const nowMillis = Date.now();
  const malaysiaNow = new Date(nowMillis + malaysiaOffsetMillis);
  const resetPointMalaysia = new Date(malaysiaNow);

  resetPointMalaysia.setUTCHours(6, 0, 0, 0);

  if (malaysiaNow < resetPointMalaysia) {
    resetPointMalaysia.setUTCDate(resetPointMalaysia.getUTCDate() - 1);
  }

  return resetPointMalaysia.getTime() - malaysiaOffsetMillis;
}

function isWithinCurrentOnlineWindow(value) {
  const millis = normalizeEpochToMillis(value);

  if (!millis) {
    return false;
  }

  return millis >= getCurrentOnlineWindowStartMillis();
}

async function makeGirlOnline(uid, name) {
  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    showToast('UID is required');
    return;
  }

  if (!window.confirm(`Update online date to now for ${name || normalizedUid}?`)) {
    return;
  }

  try {
    const response = await apiFetch(`/api/postgres/girls/${encodeURIComponent(normalizedUid)}/make-online`, {
      method: 'POST'
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to update online date.');
    }

    showToast(payload.message || 'Online date updated');
    loadGirls();
    if (hasLoadedCounterTopupUsers) {
      loadCounterTopupUsers();
    }
  } catch (error) {
    showToast(error.message);
  }
}

async function makeGirlOffline(uid, name) {
  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    showToast('UID is required');
    return;
  }

  if (!window.confirm(`Delete the online user row for ${name || normalizedUid}?`)) {
    return;
  }

  try {
    const response = await apiFetch(`/api/postgres/girls/${encodeURIComponent(normalizedUid)}/make-offline`, {
      method: 'POST'
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to update online date.');
    }

    showToast(payload.message || 'Online user row deleted');
    loadGirls();
    if (hasLoadedCounterTopupUsers) {
      loadCounterTopupUsers();
    }
  } catch (error) {
    showToast(error.message);
  }
}

async function toggleUserEscort(uid, name, escort) {
  const normalizedUid = String(uid || '').trim();
  const nextEscort = Boolean(escort);

  if (!normalizedUid) {
    showToast('UID is required');
    return;
  }

  if (!window.confirm(`${nextEscort ? 'Set girls to true' : 'Set girls to false'} for ${name || normalizedUid}?`)) {
    return;
  }

  try {
    const response = await apiFetch(`/api/postgres/girls/${encodeURIComponent(normalizedUid)}/escort`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        escort: nextEscort
      })
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to update girls status.');
    }

    if (nextEscort) {
      const onlineResponse = await apiFetch(`/api/postgres/girls/${encodeURIComponent(normalizedUid)}/make-online`, {
        method: 'POST'
      });
      const onlinePayload = await onlineResponse.json();

      if (!onlineResponse.ok || !onlinePayload.success) {
        throw new Error(onlinePayload.message || 'Girls updated but failed to make user online.');
      }
    } else {
      const onlineEscortResponse = await apiFetch(`/api/postgres/online-users/${encodeURIComponent(normalizedUid)}/escort`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          escort: false
        })
      });
      const onlineEscortPayload = await onlineEscortResponse.json();

      if (!onlineEscortResponse.ok || !onlineEscortPayload.success) {
        throw new Error(onlineEscortPayload.message || 'Girls updated but failed to update online user girls.');
      }
    }

    showToast(nextEscort ? 'Girls status updated and user marked online' : (payload.message || 'Girls status updated'));
    loadCounterTopupUsers();
    if (hasLoadedGirls) {
      loadGirls();
    }
  } catch (error) {
    showToast(error.message);
  }
}

async function submitCounterTopup() {
  if (!pendingCounterTopup) {
    return;
  }

  const amount = counterTopupAmountInput.value;
  const remarks = counterTopupRemarkInput.value.trim();
  const pinCode = counterTopupPinInput.value.trim();

  if (!remarks) {
    showToast('Remark is required');
    return;
  }

  if (!/^\d{4}$/.test(pinCode)) {
    showToast('PIN code must be 4 digits');
    return;
  }

  counterTopupSubmitButton.disabled = true;
  closeCounterTopupModalButton.disabled = true;
  counterTopupModalStatus.classList.remove('hidden');
  counterTopupModalStatus.textContent = 'Processing counter topup...';

  try {
    const response = await apiFetch(`/api/counter-topups/${encodeURIComponent(pendingCounterTopup.uid)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount,
        remarks,
        pinCode
      })
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to topup user.');
    }

    showToast(payload.message || 'Counter topup completed');
    closeCounterTopupModal();
    loadCounterTopupUsers();
  } catch (error) {
    showToast(error.message);
  } finally {
    counterTopupSubmitButton.disabled = false;
    closeCounterTopupModalButton.disabled = false;
    counterTopupModalStatus.classList.add('hidden');
  }
}

async function loadFomopayInvoices() {
  fomopayStatus.textContent = 'Loading fomopay invoices...';
  refreshFomopayButton.disabled = true;
  fomopayPrevButton.disabled = true;
  fomopayNextButton.disabled = true;

  try {
    const params = new URLSearchParams({
      limit: String(fomopayPageSize),
      offset: String((fomopayPage - 1) * fomopayPageSize)
    });

    const name = fomopaySearchNameInput.value.trim();
    const uid = fomopaySearchUidInput.value.trim();
    const orderId = fomopaySearchOrderIdInput.value.trim();
    const startDate = fomopaySearchStartDateInput.value;
    const endDate = fomopaySearchEndDateInput.value;

    if (name) {
      params.set('name', name);
    }

    if (uid) {
      params.set('uid', uid);
    }

    if (orderId) {
      params.set('orderid', orderId);
    }

    if (startDate) {
      params.set('startDate', startDate);
    }

    if (endDate) {
      params.set('endDate', endDate);
    }

    const response = await apiFetch(`/api/postgres/fomopay-invoices?${params.toString()}`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to load fomopay invoices.');
    }

    const rows = Array.isArray(payload.data) ? payload.data : [];
    fomopayTotal = Number(payload.total || 0);
    hasLoadedFomopayInvoices = true;
    renderFomopayRows(rows);
    const start = fomopayTotal === 0 ? 0 : (fomopayPage - 1) * fomopayPageSize + 1;
    const end = fomopayTotal === 0 ? 0 : start + rows.length - 1;
    fomopayStatus.textContent = `Showing ${start}-${end} of ${fomopayTotal} fomopay invoices`;
    fomopayPaginationStatus.textContent = `Page ${fomopayPage} of ${Math.max(1, Math.ceil(fomopayTotal / fomopayPageSize))}`;
    saveState();
  } catch (error) {
    fomopayTotal = 0;
    hasLoadedFomopayInvoices = false;
    renderFomopayRows([]);
    fomopayStatus.textContent = error.message;
    fomopayPaginationStatus.textContent = 'Page 1 of 1';
  } finally {
    refreshFomopayButton.disabled = false;
    fomopayPrevButton.disabled = fomopayPage <= 1;
    fomopayNextButton.disabled = fomopayPage >= Math.max(1, Math.ceil(fomopayTotal / fomopayPageSize));
  }
}

function buildCrystalUsersUrl(includeFilters, limit = 10000) {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: '0'
  });

  if (includeFilters) {
    const name = searchNameInput.value.trim();
    const uuid = searchUuidInput.value.trim();

    if (name) {
      params.set('name', name);
    }

    if (uuid) {
      params.set('uuid', uuid);
    }
  }

  return `/api/users/crystal?${params.toString()}`;
}

function toCsvValue(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

function buildCrystalLedgerUrl(limit = crystalLedgerPageSize, offset = 0) {
  if (!pendingCrystalLedger) {
    return '';
  }

  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset)
  });
  const transMode = crystalLedgerTransModeInput.value;
  const startDate = crystalLedgerStartDateInput.value;
  const endDate = crystalLedgerEndDateInput.value;

  if (transMode) {
    params.set('transMode', transMode);
  }

  if (startDate) {
    params.set('startDate', startDate);
  }

  if (endDate) {
    params.set('endDate', endDate);
  }

  return `/api/user-currencies/${pendingCrystalLedger.userCurrencyId}/transactions?${params.toString()}`;
}

function downloadCsv(rows, filename) {
  const headers = [
    'user_currency_id',
    'user_id',
    'name',
    'uuid',
    'mobile_number',
    'thumbnail',
    'balance'
  ];

  const csv = [
    headers.join(','),
    ...rows.map((row) => [
      toCsvValue(row.user_currency_id),
      toCsvValue(row.user_id),
      toCsvValue(row.name),
      toCsvValue(row.uuid),
      toCsvValue(row.mobile_number),
      toCsvValue(row.thumbnail),
      toCsvValue(row.balance)
    ].join(','))
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function exportCrystalUsers(mode) {
  const exportLabel = mode === 'all' ? 'all users' : 'filtered users';
  tableStatus.textContent = `Preparing export for ${exportLabel}...`;

  try {
    const response = await apiFetch(buildCrystalUsersUrl(mode !== 'all'));
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to export crystal users.');
    }

    const rows = Array.isArray(payload.data) ? payload.data : [];
    downloadCsv(
      rows,
      mode === 'all' ? 'crystal-users-all.csv' : 'crystal-users-filtered.csv'
    );
    tableStatus.textContent = `Exported ${rows.length} ${exportLabel}.`;
  } catch (error) {
    tableStatus.textContent = error.message;
  } finally {
    exportModal.classList.add('hidden');
  }
}

async function exportCrystalLedger() {
  if (!pendingCrystalLedger) {
    return;
  }

  crystalLedgerStatus.textContent = 'Preparing ledger export...';
  exportCrystalLedgerButton.disabled = true;

  try {
    const initialResponse = await apiFetch(buildCrystalLedgerUrl(1, 0));
    const initialPayload = await initialResponse.json();

    if (!initialResponse.ok || !initialPayload.success) {
      throw new Error(initialPayload.message || 'Failed to prepare ledger export.');
    }

    const total = Number(initialPayload.total || 0);
    const response = await apiFetch(buildCrystalLedgerUrl(Math.max(total, 1), 0));
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to export ledger.');
    }

    const rows = Array.isArray(payload.data) ? payload.data : [];
    const csv = [
      [
        'id',
        'type',
        'mode',
        'amount',
        'balance_before',
        'balance_after',
        'trans_at',
        'remark'
      ].join(','),
      ...rows.map((row) => [
        toCsvValue(row.id),
        toCsvValue(getLedgerDisplayType(row)),
        toCsvValue(row.trans_mode || ''),
        toCsvValue(getSignedLedgerAmount(row)),
        toCsvValue(row.balance_before),
        toCsvValue(row.balance_after),
        toCsvValue(formatLedgerDate(row.trans_at)),
        toCsvValue(row.remarks)
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = String(pendingCrystalLedger.name || 'user')
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, '-')
      .replaceAll(/^-|-$/g, '');

    link.href = url;
    link.download = `crystal-ledger-${safeName || 'user'}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    crystalLedgerStatus.textContent = `Exported ${rows.length} transactions.`;
  } catch (error) {
    crystalLedgerStatus.textContent = error.message;
  } finally {
    exportCrystalLedgerButton.disabled = false;
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const username = String(formData.get('username') || '').trim();
  const password = String(formData.get('password') || '').trim();

  try {
    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username,
        password
      })
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Login failed.');
    }

    setAuthenticated(payload.data?.token || '', payload.data?.username || username, payload.data?.role || 'staff');
    loginError.textContent = '';
    renderApp();
  } catch (error) {
    loginError.textContent = error.message;
  }
});

logoutButton.addEventListener('click', () => {
  setAuthenticated('', '');
  loginForm.reset();
  renderApp();
});

refreshButton.addEventListener('click', () => {
  loadCrystalUsers();
});

refreshGirlsButton.addEventListener('click', () => {
  loadGirls();
});

refreshCounterTopupButton.addEventListener('click', () => {
  loadCounterTopupUsers();
});

refreshFomopayButton.addEventListener('click', () => {
  loadFomopayInvoices();
});

exportButton.addEventListener('click', () => {
  exportModal.classList.remove('hidden');
});

closeExportModalButton.addEventListener('click', () => {
  exportModal.classList.add('hidden');
});

exportFilteredButton.addEventListener('click', () => {
  exportCrystalUsers('filtered');
});

exportAllButton.addEventListener('click', () => {
  exportCrystalUsers('all');
});

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  crystalPage = 1;
  loadCrystalUsers();
});

clearSearchButton.addEventListener('click', () => {
  searchNameInput.value = '';
  searchUuidInput.value = '';
  crystalPage = 1;
  loadCrystalUsers();
});

counterTopupSearchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  counterTopupPage = 1;
  loadCounterTopupUsers();
});

clearCounterTopupSearchButton.addEventListener('click', () => {
  counterTopupSearchNameInput.value = '';
  counterTopupSearchUidInput.value = '';
  counterTopupPage = 1;
  loadCounterTopupUsers();
});

fomopaySearchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  fomopayPage = 1;
  loadFomopayInvoices();
});

clearFomopaySearchButton.addEventListener('click', () => {
  const defaultFomopayDateRange = getDefaultFomopayDateRange();

  fomopaySearchNameInput.value = '';
  fomopaySearchUidInput.value = '';
  fomopaySearchOrderIdInput.value = '';
  fomopaySearchStartDateInput.value = defaultFomopayDateRange.startDate;
  fomopaySearchEndDateInput.value = defaultFomopayDateRange.endDate;
  fomopayPage = 1;
  loadFomopayInvoices();
});

crystalPrevButton.addEventListener('click', () => {
  if (crystalPage > 1) {
    crystalPage -= 1;
    loadCrystalUsers();
  }
});

crystalNextButton.addEventListener('click', () => {
  if (crystalPage < Math.max(1, Math.ceil(crystalTotal / crystalPageSize))) {
    crystalPage += 1;
    loadCrystalUsers();
  }
});

girlsPrevButton.addEventListener('click', () => {
  if (girlsPage > 1) {
    girlsPage -= 1;
    loadGirls();
  }
});

girlsNextButton.addEventListener('click', () => {
  if (girlsPage < Math.max(1, Math.ceil(girlsTotal / girlsPageSize))) {
    girlsPage += 1;
    loadGirls();
  }
});

girlsBody.addEventListener('click', (event) => {
  const button = event.target.closest('.remove-girl-escort-button');

  if (!button) {
    const makeOnlineButton = event.target.closest('.make-girl-online-button');

    if (!makeOnlineButton) {
      const makeOfflineButton = event.target.closest('.make-girl-offline-button');

      if (makeOfflineButton) {
        makeGirlOffline(makeOfflineButton.dataset.uid, makeOfflineButton.dataset.name || 'Girl');
        return;
      }

      const cell = event.target.closest('.copyable-cell');

      if (!cell) {
        return;
      }

      copyCellValue(cell.dataset.copyValue || '', cell.dataset.label || 'Value').catch(() => {
        showToast(`Failed to copy ${(cell.dataset.label || 'value').toLowerCase()}`);
      });
      return;
    }

    makeGirlOnline(makeOnlineButton.dataset.uid, makeOnlineButton.dataset.name || 'Girl');
    return;
  }

  removeGirlEscort(button.dataset.uid, button.dataset.name || 'Girl');
});

counterTopupPrevButton.addEventListener('click', () => {
  if (counterTopupPage > 1) {
    counterTopupPage -= 1;
    loadCounterTopupUsers();
  }
});

counterTopupNextButton.addEventListener('click', () => {
  if (counterTopupPage < Math.max(1, Math.ceil(counterTopupTotal / counterTopupPageSize))) {
    counterTopupPage += 1;
    loadCounterTopupUsers();
  }
});

fomopayPrevButton.addEventListener('click', () => {
  if (fomopayPage > 1) {
    fomopayPage -= 1;
    loadFomopayInvoices();
  }
});

fomopayNextButton.addEventListener('click', () => {
  if (fomopayPage < Math.max(1, Math.ceil(fomopayTotal / fomopayPageSize))) {
    fomopayPage += 1;
    loadFomopayInvoices();
  }
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setView(link.dataset.view);

    if (link.dataset.view === 'crystal-users') {
      if (!hasLoadedCrystalUsers) {
        loadCrystalUsers();
      }
      return;
    }

    if (link.dataset.view === 'counter-topup') {
      if (!hasLoadedCounterTopupUsers) {
        loadCounterTopupUsers();
      }
      return;
    }

    if (link.dataset.view === 'girls') {
      if (!hasLoadedGirls) {
        loadGirls();
      }
      return;
    }

    if (link.dataset.view === 'fomopay-invoices') {
      if (!hasLoadedFomopayInvoices) {
        loadFomopayInvoices();
      }
    }
  });
});

exportModal.addEventListener('click', (event) => {
  if (event.target === exportModal) {
    exportModal.classList.add('hidden');
  }
});

crystalUsersBody.addEventListener('click', async (event) => {
  const ledgerButton = event.target.closest('.ledger-crystal-button');

  if (ledgerButton) {
    openCrystalLedgerModal({
      userCurrencyId: ledgerButton.dataset.userCurrencyId,
      name: ledgerButton.dataset.name || 'User'
    });
    return;
  }

  const addButton = event.target.closest('.add-crystal-button');

  if (addButton) {
    openCrystalAdjustModal({
      userCurrencyId: addButton.dataset.userCurrencyId,
      operation: 'add',
      name: addButton.dataset.name || 'User'
    });
    return;
  }

  const minusButton = event.target.closest('.minus-crystal-button');

  if (minusButton) {
    openCrystalAdjustModal({
      userCurrencyId: minusButton.dataset.userCurrencyId,
      operation: 'minus',
      name: minusButton.dataset.name || 'User'
    });
    return;
  }

  const cell = event.target.closest('.copyable-cell');

  if (!cell) {
    return;
  }

  const value = cell.dataset.copyValue || '';
  const label = cell.dataset.label || 'Value';

  try {
    await copyCellValue(value, label);
  } catch (error) {
    showToast(`Failed to copy ${label.toLowerCase()}`);
  }
});

counterTopupBody.addEventListener('click', async (event) => {
  const topupButton = event.target.closest('.topup-user-button');

  if (topupButton) {
    openCounterTopupModal({
      uid: topupButton.dataset.uid || '',
      name: topupButton.dataset.name || 'User'
    });
    return;
  }

  const editableUserAccCell = event.target.closest('.editable-user-acc-cell');

  if (editableUserAccCell) {
    openOnlineUserAccSelect(editableUserAccCell, '/api/postgres/online-users');
    return;
  }

  const makeEscortButton = event.target.closest('.toggle-escort-button');

  if (makeEscortButton) {
    toggleUserEscort(
      makeEscortButton.dataset.uid || '',
      makeEscortButton.dataset.name || 'User',
      makeEscortButton.dataset.escort !== 'true'
    );
    return;
  }

  const cell = event.target.closest('.copyable-cell');

  if (!cell) {
    return;
  }

  const value = cell.dataset.copyValue || '';
  const label = cell.dataset.label || 'Value';

  try {
    await copyCellValue(value, label);
  } catch (error) {
    showToast(`Failed to copy ${label.toLowerCase()}`);
  }
});

crystalAdjustForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await submitCrystalAdjustment();
});

closeCrystalAdjustModalButton.addEventListener('click', () => {
  closeCrystalAdjustModal();
});

crystalAdjustModal.addEventListener('click', (event) => {
  if (event.target === crystalAdjustModal) {
    closeCrystalAdjustModal();
  }
});

counterTopupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  await submitCounterTopup();
});

closeCounterTopupModalButton.addEventListener('click', () => {
  closeCounterTopupModal();
});

counterTopupModal.addEventListener('click', (event) => {
  if (event.target === counterTopupModal) {
    closeCounterTopupModal();
  }
});

settingsPinForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const currentPin = settingsCurrentPinInput.value.trim();
  const newPin = settingsNewPinInput.value.trim();
  const confirmPin = settingsConfirmPinInput.value.trim();

  if (!/^\d{4}$/.test(currentPin) || !/^\d{4}$/.test(newPin) || !/^\d{4}$/.test(confirmPin)) {
    showToast('All PIN fields must be 4 digits');
    return;
  }

  if (newPin !== confirmPin) {
    showToast('New PIN confirmation does not match');
    return;
  }

  settingsPinSubmitButton.disabled = true;
  settingsPinStatus.classList.remove('hidden');
  settingsPinStatus.textContent = 'Updating PIN...';

  try {
    const response = await apiFetch('/api/settings/pin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        currentPin,
        newPin
      })
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to update PIN.');
    }

    settingsPinForm.reset();
    settingsPinStatus.textContent = payload.message || 'PIN updated successfully.';
    showToast(payload.message || 'PIN updated successfully');
  } catch (error) {
    settingsPinStatus.textContent = error.message;
    showToast(error.message);
  } finally {
    settingsPinSubmitButton.disabled = false;
  }
});

crystalLedgerFilterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  crystalLedgerPage = 1;
  loadCrystalLedger();
});

clearCrystalLedgerFilterButton.addEventListener('click', () => {
  crystalLedgerTransModeInput.value = '';
  crystalLedgerStartDateInput.value = '';
  crystalLedgerEndDateInput.value = '';
  crystalLedgerPage = 1;
  loadCrystalLedger();
});

crystalLedgerPrevButton.addEventListener('click', () => {
  if (crystalLedgerPage > 1) {
    crystalLedgerPage -= 1;
    loadCrystalLedger();
  }
});

crystalLedgerNextButton.addEventListener('click', () => {
  if (crystalLedgerPage < Math.max(1, Math.ceil(crystalLedgerTotal / crystalLedgerPageSize))) {
    crystalLedgerPage += 1;
    loadCrystalLedger();
  }
});

closeCrystalLedgerModalButton.addEventListener('click', () => {
  closeCrystalLedgerModal();
});

exportCrystalLedgerButton.addEventListener('click', () => {
  exportCrystalLedger();
});

dismissCrystalLedgerModalButton.addEventListener('click', () => {
  closeCrystalLedgerModal();
});

crystalLedgerModal.addEventListener('click', (event) => {
  if (event.target === crystalLedgerModal) {
    closeCrystalLedgerModal();
  }
});

crystalLedgerBody.addEventListener('click', async (event) => {
  const cell = event.target.closest('.copyable-cell');

  if (!cell) {
    return;
  }

  const value = cell.dataset.copyValue || '';
  const label = cell.dataset.label || 'Value';

  try {
    await copyCellValue(value, label);
  } catch (error) {
    showToast(`Failed to copy ${label.toLowerCase()}`);
  }
});

fomopayBody.addEventListener('click', async (event) => {
  const cell = event.target.closest('.copyable-cell');
  const row = event.target.closest('tr.collapsible-mobile');
  const isMobile = window.innerWidth <= 640;

  if (isMobile && row && !cell && !event.target.closest('img')) {
    row.classList.toggle('expanded');
    return;
  }

  if (!cell) {
    return;
  }

  const value = cell.dataset.copyValue || '';
  const label = cell.dataset.label || 'Value';

  try {
    await copyCellValue(value, label);
  } catch (error) {
    showToast(`Failed to copy ${label.toLowerCase()}`);
  }
});

renderApp();
