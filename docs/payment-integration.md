# USDT Payment Integration Guide

## Overview

This guide explains how to integrate USDT payment monitoring for automatic deposit confirmation.

## Architecture

```
User Transfer USDT → Blockchain → Monitor Service → Webhook → Your Server → Update DB + Send Email
```

## Options for Payment Monitoring

### Option 1: NOWPayments (Recommended) ✅

**Pros:**
- Auto-detection of payments
- Webhook notifications
- Multi-chain support (ERC20, BEP20, TRC20)
- No blockchain node needed
- Fee: 0.5%

**Setup:**

1. **Sign up at [NOWPayments](https://nowpayments.io)**

2. **Get API Key & IPN Secret**
   - Dashboard → Settings → API Keys
   - Enable IPN (Instant Payment Notifications)

3. **Create Payment**

```typescript
// server/utils/nowpayments.ts
export const createNOWPayment = async (amount: number, orderId: string) => {
  const config = useRuntimeConfig()
  
  const response = await fetch('https://api.nowpayments.io/v1/payment', {
    method: 'POST',
    headers: {
      'x-api-key': config.nowpaymentsApiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      price_amount: amount,
      price_currency: 'usd',
      pay_currency: 'usdterc20', // or 'usdtbep20'
      order_id: orderId,
      ipn_callback_url: 'https://yourdomain.com/api/webhook/payment'
    })
  })
  
  return await response.json()
}
```

4. **Handle Webhook**

```typescript
// server/api/webhook/payment.post.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()
  
  // Verify IPN signature
  const signature = getHeader(event, 'x-nowpayments-sig')
  const isValid = verifyNOWPaymentsSignature(body, signature, config.nowpaymentsIpnSecret)
  
  if (!isValid) {
    throw createError({ statusCode: 401, message: 'Invalid signature' })
  }
  
  // Check payment status
  if (body.payment_status === 'finished') {
    await processConfirmedPayment(
      body.order_id,
      body.payment_id,
      body.actually_paid
    )
  }
  
  return { success: true }
})
```

### Option 2: Blockchain Explorer APIs

**For ERC20 (Ethereum):**

Use [Etherscan API](https://etherscan.io/apis)

```typescript
// Check for incoming USDT transfers
const checkERC20Transfer = async (walletAddress: string, amount: number) => {
  const USDT_CONTRACT = '0xdac17f958d2ee523a2206206994597c13d831ec7'
  
  const response = await fetch(
    `https://api.etherscan.io/api?module=account&action=tokentx&contractaddress=${USDT_CONTRACT}&address=${walletAddress}&apikey=${ETHERSCAN_API_KEY}`
  )
  
  const data = await response.json()
  
  // Find matching transaction
  const tx = data.result.find((t: any) => 
    parseFloat(t.value) / 1e6 === amount && // USDT has 6 decimals
    t.to.toLowerCase() === walletAddress.toLowerCase()
  )
  
  return tx
}
```

**For BEP20 (BSC):**

Use [BscScan API](https://bscscan.com/apis)

```typescript
const checkBEP20Transfer = async (walletAddress: string, amount: number) => {
  const USDT_CONTRACT = '0x55d398326f99059fF775485246999027B3197955'
  
  const response = await fetch(
    `https://api.bscscan.com/api?module=account&action=tokentx&contractaddress=${USDT_CONTRACT}&address=${walletAddress}&apikey=${BSCSCAN_API_KEY}`
  )
  
  // Similar logic as ERC20
}
```

**Polling Implementation:**

```typescript
// server/utils/payment-monitor.ts
export const startPaymentMonitoring = (depositId: string, walletAddress: string, amount: number, network: string) => {
  const interval = setInterval(async () => {
    try {
      const tx = network === 'ERC20' 
        ? await checkERC20Transfer(walletAddress, amount)
        : await checkBEP20Transfer(walletAddress, amount)
      
      if (tx) {
        clearInterval(interval)
        await processConfirmedPayment(depositId, tx.hash, amount)
      }
    } catch (error) {
      console.error('Monitoring error:', error)
    }
  }, 30000) // Check every 30 seconds
  
  // Stop after 24 hours
  setTimeout(() => clearInterval(interval), 24 * 60 * 60 * 1000)
}
```

### Option 3: CryptoCloud

Similar to NOWPayments but cheaper fees (0.3%).

[CryptoCloud Documentation](https://cryptocloud.plus/docs)

## Recommended Approach

**For Production: Use NOWPayments or CryptoCloud**

- More reliable
- No rate limits
- Automatic webhook
- Multi-chain support
- Worth the small fee (0.3-0.5%)

**For Testing: Use Blockchain Explorer APIs**

- Free
- Good for learning
- Manual polling required
- Rate limits apply

## Security Checklist

✅ Always verify webhook signatures  
✅ Use HTTPS for webhook endpoints  
✅ Store API keys in environment variables  
✅ Validate payment amounts match deposit requests  
✅ Check transaction confirmations (12+ for security)  
✅ Implement rate limiting on webhook endpoints  
✅ Log all payment events for audit trail  

## Testing

1. **Testnet Testing:**
   - Use Goerli (ETH) or BSC Testnet
   - Get testnet USDT from faucets
   - Test full flow before production

2. **Webhook Testing:**
   - Use [ngrok](https://ngrok.com) for local webhook testing
   - Test signature verification
   - Test all payment statuses

## Next Steps

1. Choose payment monitoring service
2. Sign up and get API keys
3. Update `.env` with credentials
4. Test on testnet
5. Deploy to production
6. Monitor logs for any issues
