import { Resend } from 'resend'

export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig()
    const resend = new Resend(config.resendApiKey)

    try {
        const body = await readBody(event)
        const { to, subject, html, from } = body

        // Validate required fields
        if (!to || !subject || !html) {
            throw createError({
                statusCode: 400,
                message: 'Missing required fields: to, subject, html'
            })
        }

        // Send email
        const { data, error } = await resend.emails.send({
            from: from || config.public.fromEmail,
            to,
            subject,
            html,
        })

        if (error) {
            throw createError({
                statusCode: 500,
                message: error.message
            })
        }

        return {
            success: true,
            data
        }
    } catch (error: any) {
        console.error('Email sending error:', error)
        throw createError({
            statusCode: error.statusCode || 500,
            message: error.message || 'Failed to send email'
        })
    }
})
