# Quick Start Guide

## 🚀 5-Minute Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create `.env` File

```bash
cp .env.example .env
```

### 3. Fill Required Credentials

**Minimum to get started:**

```env
# Your USDT Wallet Addresses (REQUIRED)
USDT_ERC20_WALLET=0xYourEthereumAddress
USDT_BEP20_WALLET=0xYourBSCAddress

# Resend Email (Optional for testing)
RESEND_API_KEY=re_xxxxx
FROM_EMAIL=noreply@yourdomain.com

# Supabase (Optional for testing)
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=xxxxx
SUPABASE_SERVICE_KEY=xxxxx
```

### 4. Run Dev Server

```bash
npm run dev
```

### 5. Test It!

- **Email Demo**: http://localhost:3000
- **Deposit Page**: http://localhost:3000/deposit

---

## 📋 What You Get

### ✅ Email Module (Ready to Use)
- Activation emails
- Deposit confirmations  
- Withdrawal confirmations
- Beautiful HTML templates

### ✅ Deposit Module (Ready to Use)
- USDT ERC20 & BEP20 support
- QR code generation
- Real-time status tracking
- Wallet address display

### ✅ Database Module (Needs Setup)
- Supabase integration
- User balance tracking
- Deposit history
- Row-level security

---

## 🔧 Full Production Setup

### Step 1: Resend (Email)

1. Sign up: https://resend.com
2. Get API key
3. Add to `.env`:
   ```env
   RESEND_API_KEY=re_xxxxx
   FROM_EMAIL=noreply@yourdomain.com
   ```
4. Setup DNS (see README.md)

### Step 2: Supabase (Database)

1. Sign up: https://supabase.com
2. Create project
3. Run SQL from `docs/database-schema.md`
4. Get API keys
5. Add to `.env`:
   ```env
   SUPABASE_URL=https://xxxxx.supabase.co
   SUPABASE_KEY=xxxxx
   SUPABASE_SERVICE_KEY=xxxxx
   ```

### Step 3: Payment Detection (Optional)

**Option A: NOWPayments (Auto-detection)**
1. Sign up: https://nowpayments.io
2. Get API key & IPN secret
3. Add to `.env`

**Option B: Manual (Blockchain APIs)**
- See `docs/payment-integration.md`

---

## 📁 File Structure

```
server/
├── api/
│   ├── deposit/create.post.ts       ← Create deposit
│   ├── deposit/status/[id].get.ts   ← Check status
│   ├── webhook/payment.post.ts      ← Payment webhook
│   └── send-email.post.ts           ← Send email
└── utils/
    ├── payment.ts                    ← Payment logic
    ├── database.ts                   ← Database ops
    └── email-templates.ts            ← Email templates

composables/
├── useDeposit.ts                     ← Deposit functions
└── useEmail.ts                       ← Email functions

pages/
├── index.vue                         ← Email demo
└── deposit.vue                       ← Deposit page
```

---

## 💡 Common Use Cases

### Send Activation Email

```typescript
const { sendActivationEmail } = useEmail()

await sendActivationEmail(
  'user@email.com',
  'John Doe',
  'https://yourapp.com/activate?token=abc123'
)
```

### Create Deposit

```typescript
const { createDeposit } = useDeposit()

const deposit = await createDeposit(
  'user-123',      // userId
  100,             // amount
  'ERC20',         // network
  'user@email.com',
  'John Doe'
)

// Show deposit.walletAddress to user
```

### Check Deposit Status

```typescript
const { checkDepositStatus } = useDeposit()

const status = await checkDepositStatus('DEP-123456')
console.log(status.status) // 'pending', 'confirmed', etc.
```

---

## 🆘 Troubleshooting

**TypeScript errors in IDE?**
- Normal! They'll resolve when Nuxt runs
- Run `npm run dev` to generate types

**Can't install dependencies?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

**Email not sending?**
- Check RESEND_API_KEY
- Verify DNS records (takes 24-48 hours)

**Deposit page not working?**
- Check wallet addresses in `.env`
- Make sure they start with `0x`

---

## 📚 Full Documentation

- [README.md](../README.md) - Complete guide
- [database-schema.md](database-schema.md) - Database setup
- [payment-integration.md](payment-integration.md) - Payment options

---

## 🎯 Next Steps

1. ✅ Test email sending
2. ✅ Test deposit flow (with testnet)
3. ⬜ Setup Supabase database
4. ⬜ Setup payment detection
5. ⬜ Deploy to production
6. ⬜ Add user authentication
7. ⬜ Add withdrawal feature

---

**Need help?** Check the docs or review the code comments!
