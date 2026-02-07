/**
 * API Endpoint: Check Deposit Status
 * GET /api/deposit/status/:depositId
 */

export default defineEventHandler(async (event) => {
    try {
        const depositId = getRouterParam(event, 'depositId')

        if (!depositId) {
            throw createError({
                statusCode: 400,
                message: 'Deposit ID is required'
            })
        }

        // Get deposit from database
        const { getDeposit } = useSupabase()
        const deposit = await getDeposit(depositId)

        if (!deposit) {
            throw createError({
                statusCode: 404,
                message: 'Deposit not found'
            })
        }

        // Check payment status (blockchain or payment gateway)
        const paymentStatus = await checkPaymentStatus(depositId)

        return {
            success: true,
            data: {
                depositId: deposit.deposit_id,
                amount: deposit.amount,
                network: deposit.network,
                status: deposit.status,
                txHash: deposit.tx_hash,
                confirmations: deposit.confirmations,
                createdAt: deposit.created_at,
                confirmedAt: deposit.confirmed_at,
                expiresAt: deposit.expires_at
            }
        }
    } catch (error: any) {
        console.error('Check deposit status error:', error)
        throw createError({
            statusCode: error.statusCode || 500,
            message: error.message || 'Failed to check deposit status'
        })
    }
})
