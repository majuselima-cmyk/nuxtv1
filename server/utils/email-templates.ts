/**
 * Email Templates for Transactional Emails
 */

export const emailTemplates = {
    /**
     * Registration Activation Email
     */
    activation: (data: { name: string; activationLink: string }) => ({
        subject: 'Aktivasi Akun Anda',
        html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #4F46E5; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: #4F46E5; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Selamat Datang! 🎉</h1>
            </div>
            <div class="content">
              <p>Halo <strong>${data.name}</strong>,</p>
              <p>Terima kasih telah mendaftar! Silakan klik tombol di bawah untuk mengaktifkan akun Anda:</p>
              <div style="text-align: center;">
                <a href="${data.activationLink}" class="button">Aktivasi Akun</a>
              </div>
              <p style="color: #6b7280; font-size: 14px;">Atau copy link ini ke browser Anda:</p>
              <p style="word-break: break-all; color: #4F46E5;">${data.activationLink}</p>
              <p style="margin-top: 30px;">Link ini akan kadaluarsa dalam 24 jam.</p>
            </div>
            <div class="footer">
              <p>Email ini dikirim secara otomatis, mohon tidak membalas.</p>
            </div>
          </div>
        </body>
      </html>
    `
    }),

    /**
     * Deposit Confirmation Email
     */
    depositConfirmation: (data: { name: string; amount: string; transactionId: string; status: string }) => ({
        subject: 'Konfirmasi Deposit',
        html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #10B981; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .info-box { background: white; padding: 20px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #10B981; }
            .info-row { display: flex; justify-content: space-between; margin: 10px 0; }
            .label { color: #6b7280; }
            .value { font-weight: bold; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✅ Deposit Berhasil</h1>
            </div>
            <div class="content">
              <p>Halo <strong>${data.name}</strong>,</p>
              <p>Deposit Anda telah dikonfirmasi dan diproses.</p>
              <div class="info-box">
                <div class="info-row">
                  <span class="label">Jumlah:</span>
                  <span class="value">${data.amount}</span>
                </div>
                <div class="info-row">
                  <span class="label">ID Transaksi:</span>
                  <span class="value">${data.transactionId}</span>
                </div>
                <div class="info-row">
                  <span class="label">Status:</span>
                  <span class="value" style="color: #10B981;">${data.status}</span>
                </div>
              </div>
              <p>Saldo Anda telah diperbarui dan siap digunakan.</p>
            </div>
            <div class="footer">
              <p>Email ini dikirim secara otomatis, mohon tidak membalas.</p>
            </div>
          </div>
        </body>
      </html>
    `
    }),

    /**
     * Withdrawal Confirmation Email
     */
    withdrawalConfirmation: (data: { name: string; amount: string; transactionId: string; status: string; estimatedTime?: string }) => ({
        subject: 'Konfirmasi Penarikan Dana',
        html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #F59E0B; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .info-box { background: white; padding: 20px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #F59E0B; }
            .info-row { display: flex; justify-content: space-between; margin: 10px 0; }
            .label { color: #6b7280; }
            .value { font-weight: bold; }
            .warning { background: #FEF3C7; padding: 15px; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>💰 Permintaan Penarikan Dana</h1>
            </div>
            <div class="content">
              <p>Halo <strong>${data.name}</strong>,</p>
              <p>Permintaan penarikan dana Anda sedang diproses.</p>
              <div class="info-box">
                <div class="info-row">
                  <span class="label">Jumlah:</span>
                  <span class="value">${data.amount}</span>
                </div>
                <div class="info-row">
                  <span class="label">ID Transaksi:</span>
                  <span class="value">${data.transactionId}</span>
                </div>
                <div class="info-row">
                  <span class="label">Status:</span>
                  <span class="value" style="color: #F59E0B;">${data.status}</span>
                </div>
                ${data.estimatedTime ? `
                <div class="info-row">
                  <span class="label">Estimasi Waktu:</span>
                  <span class="value">${data.estimatedTime}</span>
                </div>
                ` : ''}
              </div>
              <div class="warning">
                <strong>⚠️ Catatan:</strong> Dana akan ditransfer ke rekening terdaftar Anda. Mohon tunggu konfirmasi lebih lanjut.
              </div>
            </div>
            <div class="footer">
              <p>Email ini dikirim secara otomatis, mohon tidak membalas.</p>
            </div>
          </div>
        </body>
      </html>
    `
    })
}
