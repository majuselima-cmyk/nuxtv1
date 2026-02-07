// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  runtimeConfig: {
    // Private keys (server-side only)
    resendApiKey: process.env.RESEND_API_KEY || '',
    nowpaymentsApiKey: process.env.NOWPAYMENTS_API_KEY || '',
    nowpaymentsIpnSecret: process.env.NOWPAYMENTS_IPN_SECRET || '',
    supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY || '',

    // Public keys (exposed to client)
    public: {
      appName: 'My App',
      fromEmail: process.env.FROM_EMAIL || 'noreply@yourdomain.com',
      supabaseUrl: process.env.SUPABASE_URL || '',
      supabaseKey: process.env.SUPABASE_KEY || '',
      usdtErc20Wallet: process.env.USDT_ERC20_WALLET || '',
      usdtBep20Wallet: process.env.USDT_BEP20_WALLET || ''
    }
  }
})
