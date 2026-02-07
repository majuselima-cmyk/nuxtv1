/**
 * API Endpoint: Webhook Handler
 * POST /api/webhook/payment
 * 
 * This endpoint receives notifications from payment gateway or blockchain monitor
 * when a payment is confirmed
 */

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event)

        // Verify webhook signature (important for security)
        const config = useRuntimeConfig()
        const signature = getHeader(event, 'x-webhook-signature')

        // TODO: Implement signature verification based on your payment gateway
        // For NOWPayments: verify IPN signature

        const { depositId, txHash, amount, status, confirmations } = body

        if (!depositId || !txHash) {
            throw createError({
                statusCode: 400,
                message: 'Invalid webhook payload'
            })
        }

        // Get deposit from database
        const { getDeposit, updateDepositStatus } = useSupabase()
        const deposit = await getDeposit(depositId)

        if (!deposit) {
            throw createError({
                statusCode: 404,
                message: 'Deposit not found'
            })
        }

        // Update deposit status
        await updateDepositStatus(depositId, {
            status: status || 'confirming',
            txHash,
            confirmations: confirmations || 0
        })

        // If payment is confirmed, process it
        if (status === 'confirmed' || confirmations >= 12) {
            await processConfirmedPayment(depositId, txHash, amount)
        }

        return {
            success: true,
            message: 'Webhook processed'
        }
    } catch (error: any) {
        console.error('Webhook processing error:', error)

        // Don't throw error to payment gateway, just log it
        // Return 200 to prevent retries
        return {
            success: false,
            error: error.message
        }
    }
})
