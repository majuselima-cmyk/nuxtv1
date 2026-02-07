/**
 * Composable for sending emails
 */

interface SendEmailParams {
    to: string
    subject: string
    html: string
    from?: string
}

export const useEmail = () => {
    const sendEmail = async (params: SendEmailParams) => {
        try {
            const response = await $fetch('/api/send-email', {
                method: 'POST',
                body: params
            })
            return response
        } catch (error: any) {
            console.error('Failed to send email:', error)
            throw error
        }
    }

    /**
     * Send activation email
     */
    const sendActivationEmail = async (to: string, name: string, activationLink: string) => {
        const { emailTemplates } = await import('~/server/utils/email-templates')
        const template = emailTemplates.activation({ name, activationLink })

        return sendEmail({
            to,
            subject: template.subject,
            html: template.html
        })
    }

    /**
     * Send deposit confirmation email
     */
    const sendDepositConfirmation = async (
        to: string,
        name: string,
        amount: string,
        transactionId: string,
        status: string = 'Berhasil'
    ) => {
        const { emailTemplates } = await import('~/server/utils/email-templates')
        const template = emailTemplates.depositConfirmation({ name, amount, transactionId, status })

        return sendEmail({
            to,
            subject: template.subject,
            html: template.html
        })
    }

    /**
     * Send withdrawal confirmation email
     */
    const sendWithdrawalConfirmation = async (
        to: string,
        name: string,
        amount: string,
        transactionId: string,
        status: string = 'Diproses',
        estimatedTime?: string
    ) => {
        const { emailTemplates } = await import('~/server/utils/email-templates')
        const template = emailTemplates.withdrawalConfirmation({
            name,
            amount,
            transactionId,
            status,
            estimatedTime
        })

        return sendEmail({
            to,
            subject: template.subject,
            html: template.html
        })
    }

    return {
        sendEmail,
        sendActivationEmail,
        sendDepositConfirmation,
        sendWithdrawalConfirmation
    }
}
