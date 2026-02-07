/**
 * Supabase Database Module
 * Handles all database operations
 */

import { createClient } from '@supabase/supabase-js'

export const useSupabase = () => {
    const config = useRuntimeConfig()

    // Create Supabase client with service role key for server-side operations
    const supabase = createClient(
        config.public.supabaseUrl,
        config.supabaseServiceKey
    )

    /**
     * Create a new deposit record
     */
    const createDepositRecord = async (data: {
        depositId: string
        userId: string
        amount: number
        network: string
        walletAddress: string
        email: string
        userName: string
        status: string
        expiresAt: Date
    }) => {
        const { data: deposit, error } = await supabase
            .from('deposits')
            .insert([{
                deposit_id: data.depositId,
                user_id: data.userId,
                amount: data.amount,
                network: data.network,
                wallet_address: data.walletAddress,
                email: data.email,
                user_name: data.userName,
                status: data.status,
                expires_at: data.expiresAt.toISOString(),
                created_at: new Date().toISOString()
            }])
            .select()
            .single()

        if (error) throw error
        return deposit
    }

    /**
     * Get deposit by ID
     */
    const getDeposit = async (depositId: string) => {
        const { data, error } = await supabase
            .from('deposits')
            .select('*')
            .eq('deposit_id', depositId)
            .single()

        if (error) throw error
        return data
    }

    /**
     * Update deposit status
     */
    const updateDepositStatus = async (
        depositId: string,
        updates: {
            status: string
            txHash?: string
            confirmations?: number
            confirmedAt?: Date
        }
    ) => {
        const updateData: any = {
            status: updates.status,
            updated_at: new Date().toISOString()
        }

        if (updates.txHash) updateData.tx_hash = updates.txHash
        if (updates.confirmations) updateData.confirmations = updates.confirmations
        if (updates.confirmedAt) updateData.confirmed_at = updates.confirmedAt.toISOString()

        const { data, error } = await supabase
            .from('deposits')
            .update(updateData)
            .eq('deposit_id', depositId)
            .select()
            .single()

        if (error) throw error
        return data
    }

    /**
     * Update user balance
     */
    const updateUserBalance = async (userId: string, amount: number) => {
        // First, get current balance
        const { data: user, error: fetchError } = await supabase
            .from('users')
            .select('balance')
            .eq('id', userId)
            .single()

        if (fetchError) throw fetchError

        const newBalance = (user?.balance || 0) + amount

        // Update balance
        const { data, error } = await supabase
            .from('users')
            .update({
                balance: newBalance,
                updated_at: new Date().toISOString()
            })
            .eq('id', userId)
            .select()
            .single()

        if (error) throw error
        return data
    }

    /**
     * Get user deposits history
     */
    const getUserDeposits = async (userId: string) => {
        const { data, error } = await supabase
            .from('deposits')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })

        if (error) throw error
        return data
    }

    /**
     * Get user by ID
     */
    const getUser = async (userId: string) => {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single()

        if (error) throw error
        return data
    }

    return {
        supabase,
        createDepositRecord,
        getDeposit,
        updateDepositStatus,
        updateUserBalance,
        getUserDeposits,
        getUser
    }
}
