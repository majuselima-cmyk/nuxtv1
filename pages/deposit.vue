<template>
  <div class="deposit-container">
    <h1>💰 Deposit USDT</h1>

    <!-- Step 1: Amount & Network Selection -->
    <div v-if="step === 1" class="step-card">
      <h2>1. Pilih Jumlah & Network</h2>
      
      <div class="form-group">
        <label>Jumlah USDT:</label>
        <input 
          v-model.number="amount" 
          type="number" 
          min="10"
          step="0.01"
          placeholder="Minimal 10 USDT"
        />
      </div>

      <div class="form-group">
        <label>Network:</label>
        <div class="network-options">
          <button 
            :class="['network-btn', { active: network === 'ERC20' }]"
            @click="network = 'ERC20'"
          >
            <span class="network-icon">⟠</span>
            <div>
              <strong>ERC20</strong>
              <small>Ethereum Network</small>
            </div>
          </button>
          
          <button 
            :class="['network-btn', { active: network === 'BEP20' }]"
            @click="network = 'BEP20'"
          >
            <span class="network-icon">🔶</span>
            <div>
              <strong>BEP20</strong>
              <small>BSC Network</small>
            </div>
          </button>
        </div>
      </div>

      <button 
        class="btn-primary" 
        @click="handleCreateDeposit"
        :disabled="amount < 10 || creating"
      >
        {{ creating ? 'Membuat...' : 'Lanjutkan' }}
      </button>
    </div>

    <!-- Step 2: Payment Instructions -->
    <div v-if="step === 2 && depositData" class="step-card">
      <h2>2. Transfer USDT</h2>
      
      <div class="payment-info">
        <div class="info-row">
          <span class="label">Jumlah:</span>
          <span class="value">{{ amount }} USDT</span>
        </div>
        <div class="info-row">
          <span class="label">Network:</span>
          <span class="value">{{ network }}</span>
        </div>
        <div class="info-row">
          <span class="label">Deposit ID:</span>
          <span class="value">{{ depositData.depositId }}</span>
        </div>
      </div>

      <div class="wallet-section">
        <label>Wallet Address:</label>
        <div class="wallet-display">
          <code>{{ depositData.walletAddress }}</code>
          <button @click="copyAddress" class="btn-copy">
            {{ copied ? '✓ Copied' : '📋 Copy' }}
          </button>
        </div>
      </div>

      <div class="qr-section">
        <canvas ref="qrCanvas"></canvas>
      </div>

      <div class="warning-box">
        <strong>⚠️ Penting:</strong>
        <ul>
          <li>Transfer <strong>TEPAT {{ amount }} USDT</strong></li>
          <li>Gunakan network <strong>{{ network }}</strong></li>
          <li>Transfer ke address di atas</li>
          <li>Jangan transfer dari exchange (gunakan wallet pribadi)</li>
        </ul>
      </div>

      <div class="status-section">
        <div v-if="depositStatus" :class="['status-badge', depositStatus.status]">
          {{ getStatusText(depositStatus.status) }}
        </div>
        <p class="status-text">
          {{ getStatusDescription(depositStatus?.status || 'pending') }}
        </p>
      </div>

      <button class="btn-secondary" @click="resetDeposit">
        Buat Deposit Baru
      </button>
    </div>

    <!-- Error Message -->
    <div v-if="error" class="error-message">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import QRCode from 'qrcode'

// Demo user data (replace with actual auth)
const userId = ref('user-123')
const userEmail = ref('user@example.com')
const userName = ref('John Doe')

const step = ref(1)
const amount = ref(10)
const network = ref<'ERC20' | 'BEP20'>('ERC20')
const depositData = ref<any>(null)
const depositStatus = ref<any>(null)
const copied = ref(false)
const error = ref('')
const qrCanvas = ref<HTMLCanvasElement | null>(null)

const { creating, createDeposit, pollDepositStatus } = useDeposit()

const handleCreateDeposit = async () => {
  try {
    error.value = ''
    
    depositData.value = await createDeposit(
      userId.value,
      amount.value,
      network.value,
      userEmail.value,
      userName.value
    )

    step.value = 2
    
    // Generate QR code
    nextTick(() => {
      if (qrCanvas.value) {
        QRCode.toCanvas(
          qrCanvas.value,
          depositData.value.walletAddress,
          { width: 256 }
        )
      }
    })

    // Start polling for payment status
    pollDepositStatus(
      depositData.value.depositId,
      (status) => {
        depositStatus.value = status
        
        // If confirmed, show success
        if (status.status === 'confirmed') {
          // Payment confirmed! Email will be sent automatically
        }
      }
    )
  } catch (err: any) {
    error.value = err.message || 'Gagal membuat deposit'
  }
}

const copyAddress = async () => {
  if (depositData.value?.walletAddress) {
    await navigator.clipboard.writeText(depositData.value.walletAddress)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}

const resetDeposit = () => {
  step.value = 1
  depositData.value = null
  depositStatus.value = null
  error.value = ''
}

const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    pending: '⏳ Menunggu Pembayaran',
    confirming: '🔄 Mengkonfirmasi...',
    confirmed: '✅ Berhasil',
    failed: '❌ Gagal',
    expired: '⏰ Kadaluarsa'
  }
  return statusMap[status] || status
}

const getStatusDescription = (status: string) => {
  const descMap: Record<string, string> = {
    pending: 'Silakan transfer USDT ke address di atas',
    confirming: 'Transfer terdeteksi, menunggu konfirmasi blockchain...',
    confirmed: 'Deposit berhasil! Saldo Anda telah diperbarui.',
    failed: 'Transfer gagal. Silakan hubungi support.',
    expired: 'Deposit kadaluarsa. Silakan buat deposit baru.'
  }
  return descMap[status] || ''
}
</script>

<style scoped>
.deposit-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: system-ui, -apple-system, sans-serif;
}

h1 {
  color: #4F46E5;
  margin-bottom: 30px;
  text-align: center;
}

.step-card {
  background: #f9fafb;
  padding: 30px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

h2 {
  margin-top: 0;
  color: #1F2937;
  font-size: 20px;
}

.form-group {
  margin-bottom: 24px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #374151;
}

input[type="number"] {
  width: 100%;
  padding: 12px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s;
}

input:focus {
  outline: none;
  border-color: #4F46E5;
}

.network-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.network-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.network-btn:hover {
  border-color: #4F46E5;
}

.network-btn.active {
  border-color: #4F46E5;
  background: #EEF2FF;
}

.network-icon {
  font-size: 32px;
}

.network-btn strong {
  display: block;
  color: #1F2937;
}

.network-btn small {
  display: block;
  color: #6B7280;
  font-size: 12px;
}

.btn-primary, .btn-secondary {
  width: 100%;
  padding: 14px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background: #4F46E5;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #4338CA;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: #E5E7EB;
  color: #374151;
  margin-top: 16px;
}

.btn-secondary:hover {
  background: #D1D5DB;
}

.payment-info {
  background: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  margin: 12px 0;
}

.info-row .label {
  color: #6B7280;
}

.info-row .value {
  font-weight: 600;
  color: #1F2937;
}

.wallet-section {
  margin: 24px 0;
}

.wallet-display {
  display: flex;
  gap: 8px;
  align-items: center;
}

.wallet-display code {
  flex: 1;
  background: white;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  word-break: break-all;
  border: 2px solid #e5e7eb;
}

.btn-copy {
  padding: 12px 16px;
  background: #4F46E5;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
  font-weight: 600;
}

.btn-copy:hover {
  background: #4338CA;
}

.qr-section {
  text-align: center;
  margin: 24px 0;
  padding: 20px;
  background: white;
  border-radius: 8px;
}

.qr-section canvas {
  max-width: 100%;
  height: auto;
}

.warning-box {
  background: #FEF3C7;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid #F59E0B;
  margin: 24px 0;
}

.warning-box strong {
  color: #92400E;
}

.warning-box ul {
  margin: 8px 0 0 0;
  padding-left: 20px;
  color: #78350F;
}

.warning-box li {
  margin: 4px 0;
}

.status-section {
  text-align: center;
  margin: 24px 0;
}

.status-badge {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  margin-bottom: 12px;
}

.status-badge.pending {
  background: #FEF3C7;
  color: #92400E;
}

.status-badge.confirming {
  background: #DBEAFE;
  color: #1E40AF;
}

.status-badge.confirmed {
  background: #D1FAE5;
  color: #065F46;
}

.status-badge.failed {
  background: #FEE2E2;
  color: #991B1B;
}

.status-badge.expired {
  background: #F3F4F6;
  color: #4B5563;
}

.status-text {
  color: #6B7280;
  font-size: 14px;
}

.error-message {
  background: #FEE2E2;
  color: #991B1B;
  padding: 16px;
  border-radius: 8px;
  margin-top: 16px;
  border: 1px solid #EF4444;
}
</style>
