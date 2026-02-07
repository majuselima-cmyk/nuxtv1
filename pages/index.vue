<template>
  <div class="container">
    <h1>📧 Resend Email Integration Demo</h1>
    
    <div class="demo-section">
      <h2>Test Email Templates</h2>
      
      <div class="form-group">
        <label>Email Tujuan:</label>
        <input v-model="testEmail" type="email" placeholder="your@email.com" />
      </div>

      <div class="buttons">
        <button @click="testActivation" :disabled="loading">
          {{ loading ? 'Sending...' : '✉️ Test Activation Email' }}
        </button>
        
        <button @click="testDeposit" :disabled="loading">
          {{ loading ? 'Sending...' : '💰 Test Deposit Email' }}
        </button>
        
        <button @click="testWithdrawal" :disabled="loading">
          {{ loading ? 'Sending...' : '💸 Test Withdrawal Email' }}
        </button>
      </div>

      <div v-if="message" :class="['message', messageType]">
        {{ message }}
      </div>
    </div>

    <div class="info-section">
      <h2>📋 Setup Instructions</h2>
      <ol>
        <li>Daftar di <a href="https://resend.com" target="_blank">Resend.com</a></li>
        <li>Dapatkan API Key dari dashboard</li>
        <li>Copy <code>.env.example</code> ke <code>.env</code></li>
        <li>Isi <code>RESEND_API_KEY</code> dengan API key Anda</li>
        <li>Isi <code>FROM_EMAIL</code> dengan email sender (harus verified domain)</li>
        <li>Setup DNS records di domain registrar Anda (Namecheap, dll)</li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
const testEmail = ref('')
const loading = ref(false)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')

const { sendActivationEmail, sendDepositConfirmation, sendWithdrawalConfirmation } = useEmail()

const testActivation = async () => {
  if (!testEmail.value) {
    showMessage('Masukkan email tujuan!', 'error')
    return
  }

  loading.value = true
  try {
    await sendActivationEmail(
      testEmail.value,
      'John Doe',
      'https://example.com/activate?token=abc123'
    )
    showMessage('✅ Activation email sent successfully!', 'success')
  } catch (error: any) {
    showMessage(`❌ Error: ${error.message}`, 'error')
  } finally {
    loading.value = false
  }
}

const testDeposit = async () => {
  if (!testEmail.value) {
    showMessage('Masukkan email tujuan!', 'error')
    return
  }

  loading.value = true
  try {
    await sendDepositConfirmation(
      testEmail.value,
      'John Doe',
      'Rp 500.000',
      'DEP-' + Date.now(),
      'Berhasil'
    )
    showMessage('✅ Deposit confirmation email sent successfully!', 'success')
  } catch (error: any) {
    showMessage(`❌ Error: ${error.message}`, 'error')
  } finally {
    loading.value = false
  }
}

const testWithdrawal = async () => {
  if (!testEmail.value) {
    showMessage('Masukkan email tujuan!', 'error')
    return
  }

  loading.value = true
  try {
    await sendWithdrawalConfirmation(
      testEmail.value,
      'John Doe',
      'Rp 1.000.000',
      'WD-' + Date.now(),
      'Diproses',
      '1-3 hari kerja'
    )
    showMessage('✅ Withdrawal confirmation email sent successfully!', 'success')
  } catch (error: any) {
    showMessage(`❌ Error: ${error.message}`, 'error')
  } finally {
    loading.value = false
  }
}

const showMessage = (msg: string, type: 'success' | 'error') => {
  message.value = msg
  messageType.value = type
  setTimeout(() => {
    message.value = ''
  }, 5000)
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: system-ui, -apple-system, sans-serif;
}

h1 {
  color: #4F46E5;
  margin-bottom: 30px;
}

.demo-section, .info-section {
  background: #f9fafb;
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 30px;
  border: 1px solid #e5e7eb;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #374151;
}

input {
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

.buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

button {
  flex: 1;
  min-width: 200px;
  padding: 14px 24px;
  background: #4F46E5;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

button:hover:not(:disabled) {
  background: #4338CA;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.message {
  margin-top: 20px;
  padding: 16px;
  border-radius: 8px;
  font-weight: 500;
}

.message.success {
  background: #D1FAE5;
  color: #065F46;
  border: 1px solid #10B981;
}

.message.error {
  background: #FEE2E2;
  color: #991B1B;
  border: 1px solid #EF4444;
}

.info-section h2 {
  margin-top: 0;
  color: #1F2937;
}

.info-section ol {
  line-height: 1.8;
  color: #4B5563;
}

.info-section code {
  background: #E5E7EB;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 14px;
}

.info-section a {
  color: #4F46E5;
  text-decoration: none;
  font-weight: 600;
}

.info-section a:hover {
  text-decoration: underline;
}
</style>
