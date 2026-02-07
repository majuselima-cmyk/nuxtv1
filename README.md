# Nuxt 3 + USDT Payment System + Resend Email

Complete payment system with USDT deposits (ERC20/BEP20), Supabase database, and automated email notifications.

## 🚀 Features

- ✅ **USDT Deposits** - Support ERC20 & BEP20 networks
- ✅ **Auto-Detection** - Automatic payment confirmation via webhook
- ✅ **Email Notifications** - Automated emails for deposits/withdrawals
- ✅ **Supabase Integration** - Scalable database with RLS
- ✅ **QR Code** - Easy payment with QR code
- ✅ **Real-time Status** - Live payment status tracking
- ✅ **Modular Architecture** - Easy to maintain and extend

## 📁 Project Structure

```
d:\nuxt\
├── server/
│   ├── api/
│   │   ├── deposit/
│   │   │   ├── create.post.ts          # Create deposit
│   │   │   └── status/[depositId].get.ts # Check status
│   │   ├── webhook/
│   │   │   └── payment.post.ts         # Payment webhook
│   │   └── send-email.post.ts          # Send email
│   └── utils/
│       ├── payment.ts                   # Payment module
│       ├── database.ts                  # Supabase module
│       └── email-templates.ts           # Email templates
├── composables/
│   ├── useDeposit.ts                    # Deposit composable
│   └── useEmail.ts                      # Email composable
├── pages/
│   ├── index.vue                        # Email demo
│   └── deposit.vue                      # Deposit page
├── docs/
│   ├── database-schema.md               # Database schema
│   └── payment-integration.md           # Payment guide
└── .env.example                         # Environment template
```

## 🔧 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill in your credentials:

```env
# Resend (Email)
RESEND_API_KEY=re_xxxxx
FROM_EMAIL=noreply@yourdomain.com

# NOWPayments (Optional - for auto-detection)
NOWPAYMENTS_API_KEY=xxxxx
NOWPAYMENTS_IPN_SECRET=xxxxx

# Supabase
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=xxxxx
SUPABASE_SERVICE_KEY=xxxxx

# Your USDT Wallets
USDT_ERC20_WALLET=0xYourAddress
USDT_BEP20_WALLET=0xYourAddress
```

### 3. Setup Supabase Database

1. Create account at [Supabase](https://supabase.com)
2. Create new project
3. Run SQL from `docs/database-schema.md` in SQL Editor
4. Copy API keys to `.env`

### 4. Setup Resend (Email)

1. Sign up at [Resend](https://resend.com)
2. Get API key
3. Add to `.env`
4. Setup DNS records (see below)

### 5. Setup Payment Gateway (Optional)

**Option A: NOWPayments (Recommended)**
1. Sign up at [NOWPayments](https://nowpayments.io)
2. Get API key & IPN secret
3. Add to `.env`

**Option B: Manual Monitoring**
- Use blockchain explorer APIs (Etherscan, BscScan)
- See `docs/payment-integration.md` for details

### 6. Run Development Server

```bash
npm run dev
```

Visit:
- Email demo: http://localhost:3000
- Deposit page: http://localhost:3000/deposit

## 💰 How It Works

### Deposit Flow

```
1. User enters amount & selects network (ERC20/BEP20)
   ↓
2. System creates deposit record in database
   ↓
3. User sees wallet address + QR code
   ↓
4. User transfers USDT to the address
   ↓
5. Webhook detects payment (or manual polling)
   ↓
6. System updates database & user balance
   ↓
7. Confirmation email sent automatically
```

### Email Templates

Three email templates included:

1. **Activation Email** - User registration
2. **Deposit Confirmation** - Successful deposit
3. **Withdrawal Confirmation** - Withdrawal request

## 📧 Email Setup (Resend + Namecheap)

### DNS Records to Add

In Namecheap → Advanced DNS:

```
Type: TXT
Host: @
Value: v=spf1 include:resend.com ~all

Type: TXT
Host: resend._domainkey
Value: [Get from Resend dashboard]

Type: TXT
Host: _dmarc
Value: v=DMARC1; p=none; ...
```

Wait 15 min - 48 hours for DNS propagation.

## 🔐 Security

- ✅ Row Level Security (RLS) enabled on Supabase
- ✅ Webhook signature verification
- ✅ Environment variables for secrets
- ✅ Server-side API key usage only
- ✅ Input validation on all endpoints

## 📖 Usage Examples

### Create Deposit (Client-side)

```vue
<script setup>
const { createDeposit } = useDeposit()

const deposit = await createDeposit(
  'user-123',           // userId
  100,                  // amount in USDT
  'ERC20',             // network
  'user@email.com',    // email
  'John Doe'           // userName
)

console.log(deposit.walletAddress) // Show to user
console.log(deposit.depositId)     // Track deposit
</script>
```

### Check Deposit Status

```vue
<script setup>
const { checkDepositStatus } = useDeposit()

const status = await checkDepositStatus('DEP-123456')

console.log(status.status)        // 'pending', 'confirmed', etc.
console.log(status.txHash)        // Transaction hash
console.log(status.confirmations) // Number of confirmations
</script>
```

### Send Email

```vue
<script setup>
const { sendDepositConfirmation } = useEmail()

await sendDepositConfirmation(
  'user@email.com',
  'John Doe',
  '$100 USDT',
  'DEP-123456',
  'Berhasil'
)
</script>
```

## 🗄️ Database Schema

### Users Table

```sql
- id (UUID)
- email (VARCHAR)
- name (VARCHAR)
- balance (DECIMAL)
- created_at, updated_at
```

### Deposits Table

```sql
- id (UUID)
- deposit_id (VARCHAR) - Unique
- user_id (UUID) - Foreign key
- amount (DECIMAL)
- network (VARCHAR) - 'ERC20' or 'BEP20'
- wallet_address (VARCHAR)
- status (VARCHAR) - 'pending', 'confirmed', etc.
- tx_hash (VARCHAR) - Blockchain transaction
- confirmations (INTEGER)
- created_at, confirmed_at, expires_at
```

See `docs/database-schema.md` for complete schema.

## 🧪 Testing

### Test Email

1. Go to http://localhost:3000
2. Enter your email
3. Click test buttons
4. Check your inbox

### Test Deposit

1. Go to http://localhost:3000/deposit
2. Enter amount (min 10 USDT)
3. Select network
4. Get wallet address
5. Transfer USDT (testnet recommended)
6. Wait for confirmation

## 📚 Documentation

- [Database Schema](docs/database-schema.md) - Complete SQL schema
- [Payment Integration](docs/payment-integration.md) - Payment setup guide

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables

Add all `.env` variables to Vercel dashboard.

### Webhook URL

Update webhook URL in payment gateway:
```
https://yourdomain.com/api/webhook/payment
```

## 💡 Tips

1. **Use Testnet First** - Test on Goerli/BSC Testnet before production
2. **Monitor Logs** - Check Supabase logs for errors
3. **Backup Database** - Regular backups via Supabase
4. **Rate Limiting** - Add rate limiting to webhook endpoints
5. **Transaction Confirmations** - Wait for 12+ confirmations for security

## 🆘 Troubleshooting

**Email not sending?**
- Check RESEND_API_KEY is correct
- Verify DNS records are set
- Check Resend dashboard for errors

**Deposit not detected?**
- Check webhook URL is correct
- Verify payment gateway credentials
- Check transaction on blockchain explorer

**Database errors?**
- Verify Supabase credentials
- Check RLS policies
- Review SQL logs in Supabase

## 📞 Support

For issues or questions:
1. Check documentation in `/docs`
2. Review code comments
3. Check Supabase/Resend/NOWPayments docs

## 🎯 Next Steps

- [ ] Add withdrawal functionality
- [ ] Add transaction history page
- [ ] Add user authentication
- [ ] Add admin dashboard
- [ ] Add multi-currency support
- [ ] Add KYC verification

## 📄 License

MIT
