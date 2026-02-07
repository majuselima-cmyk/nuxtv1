/**
 * Composable for Deposit Operations
 * Client-side deposit management
 */

export const useDeposit = () => {
    const creating = ref(false)
    const checking = ref(false)

    /**
     * Create a new deposit
     */
    const createDeposit = async (
        userId: string,
        amount: number,
        network: 'ERC20' | 'BEP20',
        email: string,
        userName: string
    ) => {
        creating.value = true
        try {
            const response = await $fetch('/api/deposit/create', {
                method: 'POST',
                body: {
                    userId,
                    amount,
                    network,
                    email,
                    userName
                }
            })
            return response.data
        } catch (error: any) {
            console.error('Failed to create deposit:', error)
            throw error
        } finally {
            creating.value = false
        }
    }

    /**
     * Check deposit status
     */
    const checkDepositStatus = async (depositId: string) => {
        checking.value = true
        try {
            const response = await $fetch(`/api/deposit/status/${depositId}`)
            return response.data
        } catch (error: any) {
            console.error('Failed to check deposit status:', error)
            throw error
        } finally {
            checking.value = false
        }
    }

    /**
     * Poll deposit status until confirmed or expired
     */
    const pollDepositStatus = async (
        depositId: string,
        onUpdate: (status: any) => void,
        intervalMs: number = 10000
    ) => {
        const poll = async () => {
            try {
                const status = await checkDepositStatus(depositId)
                onUpdate(status)

                // Stop polling if confirmed, failed, or expired
                if (['confirmed', 'failed', 'expired'].includes(status.status)) {
                    return
                }

                // Continue polling
                setTimeout(poll, intervalMs)
            } catch (error) {
                console.error('Polling error:', error)
                // Retry after interval
                setTimeout(poll, intervalMs)
            }
        }

        // Start polling
        poll()
    }

    return {
        creating,
        checking,
        createDeposit,
        checkDepositStatus,
        pollDepositStatus
    }
}
