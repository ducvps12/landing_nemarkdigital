import { getSiteSettings } from '@/lib/services/site-settings'

export interface PaymentAccountConfig {
    mbbank: {
        bankId: string
        bankName: string
        accountNo: string
        accountName: string
        qrTemplate: string
    }
    binance: {
        usdtAddress: string
        network: string
        qrUrl: string
    }
    paypal: {
        receiverEmail: string
    }
    exchangeRate: number
    depositAmount: number
}

export function getPaymentConfig(): PaymentAccountConfig {
    const usdtAddress = process.env.NEXT_PUBLIC_BINANCE_USDT_ADDRESS || process.env.BINANCE_USDT_ADDRESS || 'TYyTFMozHeEbHoj1uHUh5NYUC95nhFLnp8'
    const accountNo = process.env.VNBANK_ACCOUNT_NO || '070028386'
    const accountName = process.env.VNBANK_ACCOUNT_NAME || 'PHAM TRONG DUONG'
    const bankId = process.env.VNBANK_BANK_ID || 'MB'
    const bankName = process.env.VNBANK_BANK_NAME || 'MBBank'
    const paypalEmail = process.env.NEXT_PUBLIC_PAYPAL_EMAIL || process.env.PAYPAL_RECEIVER_EMAIL || 'mtienduc@gmail.com'

    return {
        mbbank: {
            bankId,
            bankName,
            accountNo,
            accountName,
            qrTemplate: `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?accountName=${encodeURIComponent(accountName)}`,
        },
        binance: {
            usdtAddress,
            network: process.env.BINANCE_NETWORK || 'TRX Tron (TRC20)',
            qrUrl: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${usdtAddress}`,
        },
        paypal: {
            receiverEmail: paypalEmail,
        },
        exchangeRate: Number(process.env.VND_EXCHANGE_RATE) || 25400,
        depositAmount: 100000,
    }
}

export async function getPaymentConfigAsync(): Promise<PaymentAccountConfig> {
    const settings = await getSiteSettings()
    return {
        mbbank: {
            bankId: settings.bankId,
            bankName: settings.bankName,
            accountNo: settings.bankAccountNo,
            accountName: settings.bankAccountName,
            qrTemplate: `https://img.vietqr.io/image/${settings.bankId}-${settings.bankAccountNo}-compact2.png?accountName=${encodeURIComponent(settings.bankAccountName)}`,
        },
        binance: {
            usdtAddress: settings.binanceUsdtAddress,
            network: settings.binanceNetwork,
            qrUrl: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${settings.binanceUsdtAddress}`,
        },
        paypal: {
            receiverEmail: settings.paypalReceiverEmail,
        },
        exchangeRate: settings.vndExchangeRate,
        depositAmount: settings.depositAmount,
    }
}
