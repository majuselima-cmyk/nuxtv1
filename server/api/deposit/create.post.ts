/**
 * API Endpoint: Create Deposit
 * POST /api/deposit/create
 */

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event)
        const { userId, amount, network, email, userName } = body

        // Validate required fields
        if (!userId || !amount || !network || !email || !userName) {
            throw createError({
                statusCode: 400,
                message: 'Missing required fields'
            })
        }

        // Validate network
        if (!['ERC20', 'BEP20'].includes(network)) {
            throw createError({
                statusCode: 400,
                message: 'Invalid network. Must be ERC20 or BEP20'
            })
        }

        // Validate amount
        if (amount <= 0) {
            throw createError({
                statusCode: 400,
                message: 'Amount must be greater than 0'
            })
        }

        // Create deposit
        const deposit = await createDeposit({
            userId,
            amount,
            network,
            email,
            userName
        })

        // Save to database
        const { createDepositRecord } = useSupabase()
        await createDepositRecord({
            depositId: deposit.depositId,
            userId,
            amount,
            network,
            walletAddress: deposit.walletAddress,
            email,
            userName,
            status: 'pending',
            expiresAt: deposit.expiresAt
        })

        return {
            success: true,
            data: deposit
        }
    } catch (error: any) {
        console.error('Create deposit error:', error)
        throw createError({
            statusCode: error.statusCode || 500,
            message: error.message || 'Failed to create deposit'
        })
    }
})
