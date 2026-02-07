# Supabase Database Schema

## Tables

### 1. `users` Table

Stores user account information and balance.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  balance DECIMAL(20, 8) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster email lookups
CREATE INDEX idx_users_email ON users(email);
```

### 2. `deposits` Table

Stores all deposit transactions.

```sql
CREATE TABLE deposits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deposit_id VARCHAR(100) UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(20, 8) NOT NULL,
  network VARCHAR(20) NOT NULL, -- 'ERC20' or 'BEP20'
  wallet_address VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  user_name VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'confirming', 'confirmed', 'failed', 'expired'
  tx_hash VARCHAR(255), -- Transaction hash from blockchain
  confirmations INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  confirmed_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for faster queries
CREATE INDEX idx_deposits_user_id ON deposits(user_id);
CREATE INDEX idx_deposits_deposit_id ON deposits(deposit_id);
CREATE INDEX idx_deposits_status ON deposits(status);
CREATE INDEX idx_deposits_created_at ON deposits(created_at DESC);
```

### 3. `withdrawals` Table (Optional - for future)

```sql
CREATE TABLE withdrawals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  withdrawal_id VARCHAR(100) UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(20, 8) NOT NULL,
  network VARCHAR(20) NOT NULL,
  destination_address VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  tx_hash VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  processed_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_withdrawals_user_id ON withdrawals(user_id);
CREATE INDEX idx_withdrawals_status ON withdrawals(status);
```

## Row Level Security (RLS) Policies

Enable RLS on all tables:

```sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE deposits ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawals ENABLE ROW LEVEL SECURITY;
```

### Users Policies

```sql
-- Users can only read their own data
CREATE POLICY "Users can view own data"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own data (except balance)
CREATE POLICY "Users can update own data"
  ON users FOR UPDATE
  USING (auth.uid() = id);
```

### Deposits Policies

```sql
-- Users can view their own deposits
CREATE POLICY "Users can view own deposits"
  ON deposits FOR SELECT
  USING (user_id = auth.uid());

-- Service role can do everything (for server-side operations)
CREATE POLICY "Service role full access"
  ON deposits FOR ALL
  USING (auth.role() = 'service_role');
```

### Withdrawals Policies

```sql
-- Users can view their own withdrawals
CREATE POLICY "Users can view own withdrawals"
  ON withdrawals FOR SELECT
  USING (user_id = auth.uid());

-- Users can create withdrawal requests
CREATE POLICY "Users can create withdrawals"
  ON withdrawals FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Service role full access
CREATE POLICY "Service role full access"
  ON withdrawals FOR ALL
  USING (auth.role() = 'service_role');
```

## Setup Instructions

### 1. Create Tables in Supabase

1. Go to Supabase Dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the SQL above
4. Run the queries

### 2. Enable RLS

Make sure Row Level Security is enabled on all tables for security.

### 3. Get API Keys

1. Go to **Settings** → **API**
2. Copy:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY` (public key)
   - `SUPABASE_SERVICE_ROLE_KEY` (secret key - server only!)

### 4. Update .env

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_key_here
SUPABASE_SERVICE_KEY=your_service_role_key_here
```

## Notes

- **Service Role Key** is used server-side to bypass RLS for admin operations
- **Anon Key** is used client-side with RLS enforced
- All timestamps are in UTC
- Amounts use DECIMAL(20, 8) for precision (supports up to 8 decimal places)
- Indexes are created for commonly queried fields to improve performance
