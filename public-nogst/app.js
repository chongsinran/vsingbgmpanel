const AUTH_STORAGE_KEY = 'nogst-admin-token';
const AUTH_USER_STORAGE_KEY = 'nogst-admin-user';
const AUTH_ROLE_STORAGE_KEY = 'nogst-admin-role';
const DASHBOARD_STATE_KEY = 'nogst-dashboard-state';

const loginPanel = document.getElementById('login-panel');
const dashboard = document.getElementById('dashboard');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutButton = document.getElementById('logout-button');
const authStatus = document.getElementById('auth-status');
const pageTitle = document.getElementById('page-title');
const settingsNavLink = document.getElementById('settings-nav-link');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));

const onlineUsersView = document.getElementById('online-users-view');
const transactionsView = document.getElementById('transactions-view');
const settingsView = document.getElementById('settings-view');

const onlineUsersStatus = document.getElementById('online-users-status');
const onlineUsersBody = document.getElementById('online-users-body');
const refreshOnlineUsersButton = document.getElementById('refresh-online-users-button');
const onlineUsersSearchForm = document.getElementById('online-users-search-form');
const onlineUsersSearchNameInput = document.getElementById('online-users-search-name');
const onlineUsersSearchUidInput = document.getElementById('online-users-search-uid');
const clearOnlineUsersSearchButton = document.getElementById('clear-online-users-search-button');
const onlineUsersPrevButton = document.getElementById('online-users-prev-button');
const onlineUsersNextButton = document.getElementById('online-users-next-button');
const onlineUsersPaginationStatus = document.getElementById('online-users-pagination-status');

const transactionsStatus = document.getElementById('transactions-status');
const transactionsBody = document.getElementById('transactions-body');
const refreshTransactionsButton = document.getElementById('refresh-transactions-button');
const exportTransactionsButton = document.getElementById('export-transactions-button');
const transactionsFilterForm = document.getElementById('transactions-filter-form');
const transactionsFilterNameInput = document.getElementById('transactions-filter-name');
const transactionsFilterUidInput = document.getElementById('transactions-filter-uid');
const transactionsFilterStartDateInput = document.getElementById('transactions-filter-start-date');
const transactionsFilterEndDateInput = document.getElementById('transactions-filter-end-date');
const clearTransactionsFilterButton = document.getElementById('clear-transactions-filter-button');
const transactionsPrevButton = document.getElementById('transactions-prev-button');
const transactionsNextButton = document.getElementById('transactions-next-button');
const transactionsPaginationStatus = document.getElementById('transactions-pagination-status');

const topupModal = document.getElementById('topup-modal');
const topupForm = document.getElementById('topup-form');
const topupModalTitle = document.getElementById('topup-modal-title');
const topupModalSubtitle = document.getElementById('topup-modal-subtitle');
const topupAmountInput = document.getElementById('topup-amount');
const topupRemarkInput = document.getElementById('topup-remark');
const topupPinInput = document.getElementById('topup-pin');
const topupModalStatus = document.getElementById('topup-modal-status');
const topupSubmitButton = document.getElementById('topup-submit-button');
const closeTopupModalButton = document.getElementById('close-topup-modal-button');

const settingsPinForm = document.getElementById('settings-pin-form');
const settingsCurrentPinInput = document.getElementById('settings-current-pin');
const settingsNewPinInput = document.getElementById('settings-new-pin');
const settingsConfirmPinInput = document.getElementById('settings-confirm-pin');
const settingsPinSubmitButton = document.getElementById('settings-pin-submit-button');
const settingsPinStatus = document.getElementById('settings-pin-status');

let currentView = 'online-users';
let onlineUsersPage = 1;
let onlineUsersPageSize = 20;
let onlineUsersTotal = 0;
let transactionsPage = 1;
let transactionsPageSize = 20;
let transactionsTotal = 0;
let hasLoadedOnlineUsers = false;
let hasLoadedTransactions = false;
let pendingTopupUser = null;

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
    setAuthenticated('', '', '');
    renderAuthState();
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

    setAuthenticated(
      getAuthToken(),
      payload.data?.username || getAuthUsername(),
      payload.data?.role || 'staff'
    );

    return true;
  } catch (error) {
    setAuthenticated('', '', '');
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
  const nextState = {
    currentView,
    onlineUsersPage,
    transactionsPage,
    onlineUsersFilters: {
      name: onlineUsersSearchNameInput.value.trim(),
      uid: onlineUsersSearchUidInput.value.trim()
    },
    transactionsFilters: {
      name: transactionsFilterNameInput.value.trim(),
      uid: transactionsFilterUidInput.value.trim(),
      startDate: transactionsFilterStartDateInput.value,
      endDate: transactionsFilterEndDateInput.value
    }
  };

  localStorage.setItem(DASHBOARD_STATE_KEY, JSON.stringify(nextState));
}

function restoreState() {
  const savedState = getSavedState();

  currentView = savedState.currentView || 'online-users';
  onlineUsersPage = Number(savedState.onlineUsersPage) || 1;
  transactionsPage = Number(savedState.transactionsPage) || 1;
  onlineUsersSearchNameInput.value = savedState.onlineUsersFilters?.name || '';
  onlineUsersSearchUidInput.value = savedState.onlineUsersFilters?.uid || '';
  transactionsFilterNameInput.value = savedState.transactionsFilters?.name || '';
  transactionsFilterUidInput.value = savedState.transactionsFilters?.uid || '';
  transactionsFilterStartDateInput.value = savedState.transactionsFilters?.startDate || '';
  transactionsFilterEndDateInput.value = savedState.transactionsFilters?.endDate || '';
}

function renderAuthState() {
  const authenticated = isAuthenticated();

  loginPanel.classList.toggle('hidden', authenticated);
  dashboard.classList.toggle('hidden', !authenticated);

  if (!authenticated) {
    authStatus.textContent = '';
    return;
  }

  authStatus.textContent = `Signed in as ${getAuthUsername()} (${getAuthRole()})`;
  settingsNavLink.classList.toggle('hidden', getAuthRole() !== 'admin');
}

function setStatusText(element, message) {
  element.textContent = message || '';
  element.classList.toggle('hidden', !message);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildPreviewMarkup(url, alt) {
  const normalizedUrl = String(url || '').trim();

  if (!normalizedUrl) {
    return '<span class="empty-preview">N/A</span>';
  }

  return `<img class="picture-preview" src="${escapeHtml(normalizedUrl)}" alt="${escapeHtml(alt || 'Preview')}">`;
}

function formatDateTime(value) {
  const timestamp = Number(value);

  if (!Number.isFinite(timestamp) || timestamp <= 0) {
    return 'N/A';
  }

  return new Intl.DateTimeFormat('en-SG', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(new Date(timestamp * 1000));
}

function formatAmount(value) {
  const numericValue = Number(value || 0);
  return numericValue.toFixed(2);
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
    return String(value || 'N/A');
  }

  return String(numericValue);
}

async function updateOnlineUserAcc(uid, userAcc) {
  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    throw new Error('UID is required.');
  }
  const normalizedUserAcc = Number(userAcc);

  if (![0, 10].includes(normalizedUserAcc)) {
    throw new Error('User Acc must be 0 or 10.');
  }

  const response = await apiFetch(`/api/no-gst/online-users/${encodeURIComponent(normalizedUid)}/user-acc`, {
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

function openOnlineUserAccSelect(cell) {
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
      const payload = await updateOnlineUserAcc(uid, nextValue);
      finished = true;
      restoreCell(nextValue);
      window.alert(payload.message || 'User Acc updated.');
    } catch (error) {
      finished = true;
      cell.textContent = previousLabel;
      cell.dataset.userAcc = String(fallbackValue);
      window.alert(error.message);
    }
  });

  select.addEventListener('blur', () => {
    window.setTimeout(() => {
      closeEditor(fallbackValue);
    }, 0);
  });
}

function renderOnlineUsersTable(rows) {
  if (!rows.length) {
    onlineUsersBody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state-cell">No recent Singapore online users found.</td>
      </tr>
    `;
    return;
  }

  onlineUsersBody.innerHTML = rows.map((row) => `
    <tr>
      <td>${buildPreviewMarkup(row.picture, row.name || row.uid)}</td>
      <td>${escapeHtml(row.name || 'N/A')}</td>
      <td><span class="uid-text">${escapeHtml(row.uid || 'N/A')}</span></td>
      <td class="editable-user-acc-cell" data-uid="${escapeHtml(row.uid || '')}" data-user-acc="${escapeHtml(row.user_acc ?? '')}">${escapeHtml(formatUserAcc(row.user_acc))}</td>
      <td>${escapeHtml(formatAmount(row.crystal_balance ?? 0))}</td>
      <td>${escapeHtml(formatDateTime(row.date))}</td>
      <td>
        <button
          type="button"
          class="ghost-button"
          data-role="topup-user"
          data-uid="${escapeHtml(row.uid || '')}"
          data-name="${escapeHtml(row.name || '')}"
        >
          Topup
        </button>
      </td>
    </tr>
  `).join('');
}

function renderTransactionsTable(rows) {
  if (!rows.length) {
    transactionsBody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-state-cell">No BGM_NO_GST transactions found.</td>
      </tr>
    `;
    return;
  }

  transactionsBody.innerHTML = rows.map((row) => `
    <tr>
      <td>${buildPreviewMarkup(row.thumbnail, row.name || row.uuid)}</td>
      <td>${escapeHtml(row.name || 'N/A')}</td>
      <td><span class="uid-text">${escapeHtml(row.uuid || 'N/A')}</span></td>
      <td><span class="amount-chip positive">+ ${escapeHtml(formatAmount(row.trans_amount))}</span></td>
      <td>${escapeHtml(formatAmount(row.balance_before))}</td>
      <td>${escapeHtml(formatAmount(row.balance_after))}</td>
      <td><span class="remark-text">${escapeHtml(row.remarks || 'N/A')}</span></td>
      <td>${escapeHtml(formatDateTime(Number(row.trans_at || 0) / 1000))}</td>
    </tr>
  `).join('');
}

function updateOnlineUsersPagination() {
  const totalPages = Math.max(1, Math.ceil(onlineUsersTotal / onlineUsersPageSize));
  const start = onlineUsersTotal === 0 ? 0 : (onlineUsersPage - 1) * onlineUsersPageSize + 1;
  const end = Math.min(onlineUsersPage * onlineUsersPageSize, onlineUsersTotal);

  onlineUsersPaginationStatus.textContent = `Showing ${start}-${end} of ${onlineUsersTotal} users`;
  onlineUsersPrevButton.disabled = onlineUsersPage <= 1;
  onlineUsersNextButton.disabled = onlineUsersPage >= totalPages;
}

function updateTransactionsPagination() {
  const totalPages = Math.max(1, Math.ceil(transactionsTotal / transactionsPageSize));
  const start = transactionsTotal === 0 ? 0 : (transactionsPage - 1) * transactionsPageSize + 1;
  const end = Math.min(transactionsPage * transactionsPageSize, transactionsTotal);

  transactionsPaginationStatus.textContent = `Showing ${start}-${end} of ${transactionsTotal} transactions`;
  transactionsPrevButton.disabled = transactionsPage <= 1;
  transactionsNextButton.disabled = transactionsPage >= totalPages;
}

function buildQuery(params) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      searchParams.set(key, String(value));
    }
  });

  return searchParams.toString();
}

async function fetchOnlineUsers() {
  onlineUsersStatus.textContent = 'Loading online users...';

  try {
    const query = buildQuery({
      name: onlineUsersSearchNameInput.value.trim(),
      uid: onlineUsersSearchUidInput.value.trim(),
      limit: onlineUsersPageSize,
      offset: (onlineUsersPage - 1) * onlineUsersPageSize
    });
    const response = await apiFetch(`/api/no-gst/online-users?${query}`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to load online users.');
    }

    renderOnlineUsersTable(payload.data || []);
    onlineUsersTotal = Number(payload.total || 0);
    hasLoadedOnlineUsers = true;
    onlineUsersStatus.textContent = `Showing ${payload.count || 0} recent online users since the latest 6:00 AM reset.`;
    updateOnlineUsersPagination();
    saveState();
  } catch (error) {
    onlineUsersBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state-cell">${escapeHtml(error.message)}</td>
      </tr>
    `;
    onlineUsersStatus.textContent = error.message;
    onlineUsersTotal = 0;
    updateOnlineUsersPagination();
  }
}

async function fetchTransactions() {
  transactionsStatus.textContent = 'Loading transactions...';

  try {
    const query = buildQuery({
      name: transactionsFilterNameInput.value.trim(),
      uid: transactionsFilterUidInput.value.trim(),
      startDate: transactionsFilterStartDateInput.value,
      endDate: transactionsFilterEndDateInput.value,
      limit: transactionsPageSize,
      offset: (transactionsPage - 1) * transactionsPageSize
    });
    const response = await apiFetch(`/api/no-gst/transactions?${query}`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Failed to load transactions.');
    }

    renderTransactionsTable(payload.data || []);
    transactionsTotal = Number(payload.total || 0);
    hasLoadedTransactions = true;
    transactionsStatus.textContent = `Showing ${payload.count || 0} BGM_NO_GST transactions.`;
    updateTransactionsPagination();
    saveState();
  } catch (error) {
    transactionsBody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-state-cell">${escapeHtml(error.message)}</td>
      </tr>
    `;
    transactionsStatus.textContent = error.message;
    transactionsTotal = 0;
    updateTransactionsPagination();
  }
}

function setView(viewName) {
  if (viewName === 'settings' && getAuthRole() !== 'admin') {
    currentView = 'online-users';
  } else {
    currentView = viewName;
  }

  onlineUsersView.classList.toggle('hidden', currentView !== 'online-users');
  transactionsView.classList.toggle('hidden', currentView !== 'transactions');
  settingsView.classList.toggle('hidden', currentView !== 'settings');

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.view === currentView);
  });

  if (currentView === 'online-users') {
    pageTitle.textContent = 'Online Users';
    if (!hasLoadedOnlineUsers) {
      fetchOnlineUsers();
    }
  } else if (currentView === 'transactions') {
    pageTitle.textContent = 'NO GST Transactions';
    if (!hasLoadedTransactions) {
      fetchTransactions();
    }
  } else {
    pageTitle.textContent = 'Settings';
  }

  saveState();
}

function openTopupModal(uid, name) {
  pendingTopupUser = {
    uid: String(uid || '').trim(),
    name: String(name || '').trim()
  };
  topupModalTitle.textContent = 'Topup Crystal';
  topupModalSubtitle.textContent = `${pendingTopupUser.name || 'Unknown User'} (${pendingTopupUser.uid || 'N/A'})`;
  topupAmountInput.value = '';
  topupRemarkInput.value = '';
  topupPinInput.value = '';
  setStatusText(topupModalStatus, '');
  topupSubmitButton.disabled = false;
  closeTopupModalButton.disabled = false;
  topupModal.classList.remove('hidden');
  topupAmountInput.focus();
}

function closeTopupModal() {
  pendingTopupUser = null;
  topupModal.classList.add('hidden');
}

async function exportTransactionsCsv() {
  exportTransactionsButton.disabled = true;
  transactionsStatus.textContent = 'Preparing export...';

  try {
    const filters = {
      name: transactionsFilterNameInput.value.trim(),
      uid: transactionsFilterUidInput.value.trim(),
      startDate: transactionsFilterStartDateInput.value,
      endDate: transactionsFilterEndDateInput.value
    };
    const rows = [];
    const batchSize = 200;
    let offset = 0;
    let total = 0;

    do {
      const query = buildQuery({
        ...filters,
        limit: batchSize,
        offset
      });
      const response = await apiFetch(`/api/no-gst/transactions?${query}`);
      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || 'Failed to export transactions.');
      }

      total = Number(payload.total || 0);
      rows.push(...(payload.data || []));
      offset += batchSize;
    } while (rows.length < total);

    const csvRows = [
      ['name', 'uid', 'amount', 'balance_before', 'balance_after', 'remark', 'date']
    ];

    rows.forEach((row) => {
      csvRows.push([
        row.name || '',
        row.uuid || '',
        formatAmount(row.trans_amount),
        formatAmount(row.balance_before),
        formatAmount(row.balance_after),
        row.remarks || '',
        formatDateTime(Number(row.trans_at || 0) / 1000)
      ]);
    });

    const csvContent = csvRows
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = downloadUrl;
    link.download = 'bgm-no-gst-transactions.csv';
    link.click();
    URL.revokeObjectURL(downloadUrl);
    transactionsStatus.textContent = `Exported ${rows.length} transactions.`;
  } catch (error) {
    transactionsStatus.textContent = error.message;
  } finally {
    exportTransactionsButton.disabled = false;
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginError.textContent = '';

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || 'Login failed.');
    }

    setAuthenticated(payload.data?.token, payload.data?.username, payload.data?.role);
    renderAuthState();
    setView(currentView);
  } catch (error) {
    loginError.textContent = error.message;
  }
});

logoutButton.addEventListener('click', () => {
  setAuthenticated('', '', '');
  hasLoadedOnlineUsers = false;
  hasLoadedTransactions = false;
  renderAuthState();
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setView(link.dataset.view || 'online-users');
  });
});

refreshOnlineUsersButton.addEventListener('click', () => {
  fetchOnlineUsers();
});

onlineUsersSearchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  onlineUsersPage = 1;
  fetchOnlineUsers();
});

clearOnlineUsersSearchButton.addEventListener('click', () => {
  onlineUsersSearchNameInput.value = '';
  onlineUsersSearchUidInput.value = '';
  onlineUsersPage = 1;
  fetchOnlineUsers();
});

onlineUsersPrevButton.addEventListener('click', () => {
  if (onlineUsersPage <= 1) {
    return;
  }

  onlineUsersPage -= 1;
  fetchOnlineUsers();
});

onlineUsersNextButton.addEventListener('click', () => {
  if (onlineUsersPage * onlineUsersPageSize >= onlineUsersTotal) {
    return;
  }

  onlineUsersPage += 1;
  fetchOnlineUsers();
});

onlineUsersBody.addEventListener('click', (event) => {
  const editableUserAccCell = event.target.closest('.editable-user-acc-cell');

  if (editableUserAccCell) {
    openOnlineUserAccSelect(editableUserAccCell);
    return;
  }

  const button = event.target.closest('[data-role="topup-user"]');

  if (!button) {
    return;
  }

  openTopupModal(button.dataset.uid, button.dataset.name);
});

topupForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!pendingTopupUser?.uid) {
    setStatusText(topupModalStatus, 'No user selected.');
    return;
  }

  const amount = Number(topupAmountInput.value);
  const remarks = topupRemarkInput.value.trim();
  const pinCode = topupPinInput.value.trim();

  if (!Number.isFinite(amount) || amount <= 0) {
    setStatusText(topupModalStatus, 'Amount must be greater than zero.');
    return;
  }

  if (!remarks) {
    setStatusText(topupModalStatus, 'Remark is required.');
    return;
  }

  if (!/^\d{4}$/.test(pinCode)) {
    setStatusText(topupModalStatus, 'PIN must be exactly 4 digits.');
    return;
  }

  topupSubmitButton.disabled = true;
  closeTopupModalButton.disabled = true;
  setStatusText(topupModalStatus, 'Processing topup...');

  try {
    const response = await apiFetch(`/api/no-gst/topups/${encodeURIComponent(pendingTopupUser.uid)}`, {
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
      throw new Error(payload.message || 'Topup failed.');
    }

    setStatusText(topupModalStatus, 'Topup completed successfully.');
    hasLoadedTransactions = false;
    await Promise.all([fetchOnlineUsers(), fetchTransactions()]);
    window.setTimeout(() => {
      closeTopupModal();
    }, 500);
  } catch (error) {
    setStatusText(topupModalStatus, error.message);
  } finally {
    topupSubmitButton.disabled = false;
    closeTopupModalButton.disabled = false;
  }
});

closeTopupModalButton.addEventListener('click', closeTopupModal);

refreshTransactionsButton.addEventListener('click', () => {
  fetchTransactions();
});

transactionsFilterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  transactionsPage = 1;
  fetchTransactions();
});

clearTransactionsFilterButton.addEventListener('click', () => {
  transactionsFilterNameInput.value = '';
  transactionsFilterUidInput.value = '';
  transactionsFilterStartDateInput.value = '';
  transactionsFilterEndDateInput.value = '';
  transactionsPage = 1;
  fetchTransactions();
});

transactionsPrevButton.addEventListener('click', () => {
  if (transactionsPage <= 1) {
    return;
  }

  transactionsPage -= 1;
  fetchTransactions();
});

transactionsNextButton.addEventListener('click', () => {
  if (transactionsPage * transactionsPageSize >= transactionsTotal) {
    return;
  }

  transactionsPage += 1;
  fetchTransactions();
});

exportTransactionsButton.addEventListener('click', () => {
  exportTransactionsCsv();
});

settingsPinForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const currentPin = settingsCurrentPinInput.value.trim();
  const newPin = settingsNewPinInput.value.trim();
  const confirmPin = settingsConfirmPinInput.value.trim();

  if (!/^\d{4}$/.test(currentPin) || !/^\d{4}$/.test(newPin) || !/^\d{4}$/.test(confirmPin)) {
    setStatusText(settingsPinStatus, 'All PIN fields must be exactly 4 digits.');
    return;
  }

  if (newPin !== confirmPin) {
    setStatusText(settingsPinStatus, 'New PIN and confirmation do not match.');
    return;
  }

  settingsPinSubmitButton.disabled = true;
  setStatusText(settingsPinStatus, 'Saving PIN...');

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
    setStatusText(settingsPinStatus, 'PIN updated successfully.');
  } catch (error) {
    setStatusText(settingsPinStatus, error.message);
  } finally {
    settingsPinSubmitButton.disabled = false;
  }
});

(async function init() {
  restoreState();
  const sessionIsValid = await syncSessionFromServer();

  if (!sessionIsValid) {
    setAuthenticated('', '', '');
    currentView = 'online-users';
  }

  renderAuthState();

  if (isAuthenticated()) {
    setView(currentView);
  }
})();
