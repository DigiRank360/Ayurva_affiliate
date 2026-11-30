const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5001/api').replace(/\/$/, '')
const TOKEN_KEY = 'ayurvapro-affiliate-token'

export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setAccessToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearAccessToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {})
  headers.set('Accept', 'application/json')
  if (options.body && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }

  const token = getAccessToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  })
  const data = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) throw new Error(data?.message || 'Request failed. Please try again.')
  return data
}

const jsonBody = (value) => JSON.stringify(value)

export const api = {
  sendPhoneOtp: (phone, requireExisting = false) => request('/affiliate/auth/send-otp', {
    method: 'POST',
    body: jsonBody({ phone, requireExisting }),
  }),
  verifyPhoneOtp: (phone, otp, affiliateRegistration) => request('/affiliate/auth/verify-otp', {
    method: 'POST',
    body: jsonBody({ phone, otp, ...(affiliateRegistration ? { affiliateRegistration } : {}) }),
  }),
  updateProfile: (changes) => request('/affiliate/auth/profile', {
    method: 'PUT',
    body: jsonBody(changes),
  }),
  logout: () => request('/affiliate/auth/logout', { method: 'POST' }),
  getAffiliateProfileStatus: () => request('/affiliate/profile/status'),
  getAffiliatePortalSettings: () => request('/affiliate/portal-settings'),
  getAffiliatePackages: () => request('/affiliate/packages'),
  enrollAffiliate: (details) => request('/affiliate/enroll', {
    method: 'POST',
    body: jsonBody(details),
  }),
  createAffiliatePackageOrder: (packageId, shippingAddress, idempotencyKey) => request('/affiliate/packages/orders', {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey },
    body: jsonBody({ packageId, shippingAddress }),
  }),
  createPaymentOrder: (orderId) => request('/affiliate/payment/create-order', {
    method: 'POST',
    body: jsonBody({ orderId }),
  }),
  verifyPayment: (payment) => request('/affiliate/payment/verify', {
    method: 'POST',
    body: jsonBody(payment),
  }),
  getAffiliateDashboard: () => request('/affiliate/dashboard'),
  getAffiliateActivity: (page = 1) => request(`/affiliate/activity?page=${page}&limit=25`),
  getAffiliateVideoCampaigns: () => request('/affiliate/video-campaigns'),
  createAffiliateLink: (details) => request('/affiliate/links', {
    method: 'POST',
    body: jsonBody(details),
  }),
  getAffiliateKycStatus: () => request('/affiliate/kyc/status'),
  submitAffiliateKyc: (formData) => request('/affiliate/kyc', { method: 'POST', body: formData }),
  getAffiliatePayoutMethod: () => request('/affiliate/payout-method'),
  setAffiliatePayoutMethod: (details) => request('/affiliate/payout-method', {
    method: 'PUT',
    body: jsonBody(details),
  }),
  requestAffiliatePayout: (amount, idempotencyKey) => request('/affiliate/payouts', {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey },
    body: jsonBody({ amount }),
  }),
  getAffiliatePayouts: () => request('/affiliate/payouts'),
  getAffiliateNotifications: () => request('/affiliate/notifications'),
  markAffiliateNotificationRead: (notificationId) => request(`/affiliate/notifications/${encodeURIComponent(notificationId)}/read`, {
    method: 'PATCH',
  }),
  getAffiliateSupportSessions: () => request('/affiliate/support/sessions'),
  recordAffiliateConsent: (purpose, version, granted = true) => request('/affiliate/consents', {
    method: 'POST',
    body: jsonBody({ purpose, version, granted }),
  }),
  scheduleAffiliateSupport: (entitlementId, scheduledAt) => request('/affiliate/support/sessions', {
    method: 'POST',
    body: jsonBody({ entitlementId, scheduledAt }),
  }),
  updateAffiliateProfile: (changes) => request('/affiliate/profile', {
    method: 'PATCH',
    body: jsonBody(changes),
  }),
}
