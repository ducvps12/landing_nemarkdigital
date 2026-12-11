import { getSiteSettings } from '@/lib/services/site-settings'

export interface BankTransaction {
    refNo: string
    tranId: string
    postingDate: string
    transactionDate: string
    accountNo: string
    creditAmount: string
    debitAmount: string
    currency: string
    description: string
    addDescription?: string
    availableBalance: string
    beneficiaryAccount?: string
    transactionType?: string
}

interface RawSieuthiCodeResponse {
    status?: string
    codeStatus?: number | string
    message?: string
    description?: string
    TranList?: Array<Record<string, unknown>>
    data?: Array<Record<string, unknown>>
}

export interface BankConfig {
    bankId: string
    bankName: string
    accountNo: string
    accountName: string
    exchangeRate: number
}

export function buildSieuthiCodeUrl(bankId: string, token: string): string {
    const cleanToken = (token || '').trim()
    if (!cleanToken) return ''
    const code = (bankId || 'ACB').trim().toUpperCase()
    const pathMap: Record<string, string> = {
        ACB: 'historyapiacb',
        MB: 'historyapimbbank',
        MBBANK: 'historyapimbbank',
        VCB: 'historyapivcb',
        VIETCOMBANK: 'historyapivcb',
        TCB: 'historyapitcb',
        TECHCOMBANK: 'historyapitcb',
        BIDV: 'historyapibidv',
        VPB: 'historyapivpb',
        VPBANK: 'historyapivpb',
        TPB: 'historyapitpb',
        TPBANK: 'historyapitpb',
        MSB: 'historyapimsb',
        VIB: 'historyapivib',
    }
    const seg = pathMap[code] || 'historyapiacb'
    return `https://api.sieuthicode.net/${seg}/${cleanToken}`
}

function normalizeTransaction(raw: Record<string, unknown>, fallbackAccountNo: string): BankTransaction | null {
    // ACB V1 includes type: "IN" | "OUT"
    if (raw.type && String(raw.type).toUpperCase() !== 'IN') {
        return null
    }

    const creditNum = Number(raw.creditAmount ?? raw.amount ?? 0)
    if (!Number.isFinite(creditNum) || creditNum <= 0) {
        return null
    }

    const activeTs = Number(raw.activeDatetime || raw.postingDate || 0)
    const formattedDate =
        (raw.transactionDate ? String(raw.transactionDate) : '') ||
        (activeTs > 1_000_000_000
            ? new Date(activeTs).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })
            : new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }))

    const tranId = String(raw.tranId ?? raw.transactionNumber ?? raw.refNo ?? '')
    return {
        refNo: String(raw.refNo ?? raw.transactionNumber ?? tranId),
        tranId,
        postingDate: String(raw.postingDate ?? ''),
        transactionDate: formattedDate,
        accountNo: String(raw.accountNo ?? raw.account ?? fallbackAccountNo),
        creditAmount: String(creditNum),
        debitAmount: String(raw.debitAmount ?? '0'),
        currency: String(raw.currency ?? 'VND'),
        description: String(raw.description ?? ''),
        addDescription: raw.addDescription ? String(raw.addDescription) : '',
        availableBalance: String(raw.availableBalance ?? '0'),
    }
}

export class VnBankService {
    getBankInfo(): BankConfig {
        return {
            bankId: process.env.VNBANK_BANK_ID || 'ACB',
            bankName: process.env.VNBANK_BANK_NAME || 'ACB (Ngân Hàng TMCP Á Châu)',
            accountNo: process.env.VNBANK_ACCOUNT_NO || '24488671',
            accountName: process.env.VNBANK_ACCOUNT_NAME || 'MAI XUAN ANH',
            exchangeRate: Number(process.env.VND_EXCHANGE_RATE) || 25400,
        }
    }

    async getBankInfoAsync(): Promise<BankConfig> {
        const settings = await getSiteSettings()
        return {
            bankId: settings.bankId,
            bankName: settings.bankName,
            accountNo: settings.bankAccountNo,
            accountName: settings.bankAccountName,
            exchangeRate: settings.vndExchangeRate,
        }
    }

    generateVietQRUrl(params: { amountVnd: number; memo: string; bankInfo?: BankConfig }): string {
        const info = params.bankInfo || this.getBankInfo()
        const encodedMemo = encodeURIComponent(params.memo)
        const encodedName = encodeURIComponent(info.accountName)
        return `https://img.vietqr.io/image/${info.bankId}-${info.accountNo}-compact2.png?amount=${params.amountVnd}&addInfo=${encodedMemo}&accountName=${encodedName}`
    }

    async checkPayment(params: {
        memo: string
        minAmountVnd: number
    }): Promise<{ paid: boolean; transaction?: BankTransaction }> {
        const settings = await getSiteSettings()
        const token = settings.bankApiToken || process.env.VNBANK_API_TOKEN || ''
        const apiUrl =
            settings.bankApiUrl ||
            buildSieuthiCodeUrl(settings.bankId, token) ||
            process.env.VNBANK_API_URL ||
            ''

        if (!apiUrl) {
            console.warn('[VnBankService] BANK_API_URL / BANK_API_TOKEN not configured')
            return { paid: false }
        }

        try {
            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                cache: 'no-store',
            })

            if (!response.ok) {
                console.warn('[VnBankService] API fetch failed:', response.status)
                return { paid: false }
            }

            const payload = (await response.json()) as RawSieuthiCodeResponse
            const rawList = Array.isArray(payload.data)
                ? payload.data
                : Array.isArray(payload.TranList)
                ? payload.TranList
                : []

            if (rawList.length === 0) {
                return { paid: false }
            }

            const cleanMemo = params.memo.trim().toLowerCase()

            for (const rawItem of rawList) {
                const tran = normalizeTransaction(rawItem, settings.bankAccountNo)
                if (!tran) continue

                const credit = Number(tran.creditAmount || 0)
                if (credit < params.minAmountVnd) continue

                const desc = `${tran.description} ${tran.addDescription || ''}`.toLowerCase()
                if (desc.includes(cleanMemo)) {
                    console.log('[VnBankService] Payment matched:', {
                        bankId: settings.bankId,
                        tranId: tran.tranId,
                        creditAmount: tran.creditAmount,
                        memo: params.memo,
                    })
                    return { paid: true, transaction: tran }
                }
            }

            return { paid: false }
        } catch (error) {
            console.error('[VnBankService] API exception:', error)
            return { paid: false }
        }
    }
}

export const vnBankService = new VnBankService()
