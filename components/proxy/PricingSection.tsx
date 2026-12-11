'use client'

import { useLocale } from 'next-intl'
import { CheckCircle2 } from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface Package {
    name: string
    subtitle?: string
    price: string
    features: string[]
    cta: string
    featured?: boolean
}

interface PricingSectionProps {
    onOpenContactModal: () => void
}

interface PricingTable {
    title: string
    packages: Package[]
}

export default function PricingSection({ onOpenContactModal }: PricingSectionProps) {
    const locale = useLocale()
    const isEn = locale === 'en'
    const { settings } = useSiteSettings()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400

    const formatUsd = (vnd: number) => `$${(vnd / rate).toFixed(2)}`

    const pricingTables: PricingTable[] = isEn
        ? [
              {
                  title: 'Static IPv4 Proxy Plans',
                  packages: [
                      {
                          name: '1. Vietnam Datacenter Proxy',
                          subtitle: 'Low-Latency • Ideal for Automation & Gaming',
                          price: `From ${formatUsd(14400)} / Proxy / Mo`,
                          features: [
                              'IP Type: Static Vietnam Datacenter',
                              'Server: CMC Telecom (Hanoi Tier-3)',
                              '✓ Unlimited Bandwidth & Traffic',
                              '✓ 100% Dedicated Clean IP (Never Shared)',
                              '✓ Ultra-low ping & high uptime SLA',
                              '✓ Tuned for crawlers, game nodes & scripts',
                              'Best for: VN MMO, Automation, Web Scraping',
                          ],
                          cta: 'Order Now',
                      },
                      {
                          name: '2. Vietnam Residential Proxy',
                          subtitle: 'Highest Trust Score • Anti-Checkpoint',
                          price: `From ${formatUsd(14400)} / Proxy / Mo`,
                          featured: true,
                          features: [
                              'IP Type: Static Vietnam Residential',
                              'ISPs: Choice of Viettel / FPT / VNPT',
                              '✓ 100% Authentic Household ISP Subnet',
                              '✓ Zero Blacklist / Spam History',
                              '✓ Direct ISP peering infrastructure',
                              '✓ Unlimited Bandwidth & Speed',
                              'Best for: Social Ads, TikTok, Facebook, Accounts',
                          ],
                          cta: 'Order Now',
                      },
                      {
                          name: '3. US Datacenter Proxy',
                          subtitle: 'Cost-Effective Global Static IP',
                          price: `From ${formatUsd(4800)} / Proxy / Mo`,
                          features: [
                              'IP Type: Static USA Datacenter',
                              'Location: San Jose, California (USA)',
                              '✓ Unlimited Bandwidth & Speed',
                              '✓ Dedicated Private IP, non-shared',
                              '✓ High international routing stability',
                              '✓ Supports HTTP / SOCKS5 protocols',
                              'Best for: eBay, Amazon, Shopify & US Accounts',
                          ],
                          cta: 'Order Now',
                      },
                  ],
              },
              {
                  title: 'Bulk Static IPv4 Subnet Packs',
                  packages: [
                      {
                          name: '1. Viettel Residential (90 IPs)',
                          price: `${formatUsd(675000)} / 30 days`,
                          features: [
                              'Wide national coverage & top trust score',
                              'Volume: 90 Static IPv4 Proxies',
                              'IP Type: Residential - Viettel ISP',
                              '✓ 100% Clean household ASN',
                              '✓ Unlimited Bandwidth & Speed',
                              '✓ Protocol: HTTP / SOCKS5',
                              '✓ Instant User/Pass auth rotation',
                          ],
                          cta: 'Order Bulk Pack',
                      },
                      {
                          name: '2. Vietnam Datacenter (100 IPs)',
                          price: `${formatUsd(480000)} / 30 days`,
                          features: [
                              'Most economical pack for bulk tooling',
                              'Volume: 100 Static IPv4 Proxies',
                              'IP Type: Datacenter Vietnam',
                              '✓ High-speed fiber trunking, low ping',
                              '✓ Unlimited Bandwidth & Speed',
                              '✓ Protocol: HTTP or SOCKS5',
                              '✓ Seamless monthly auto-renewal',
                          ],
                          cta: 'Order Bulk Pack',
                      },
                      {
                          name: '3. VNPT Residential (96 IPs)',
                          price: `${formatUsd(675000)} / 30 days`,
                          featured: true,
                          features: [
                              'Rock-solid VNPT routes for Ads & E-Com',
                              'Volume: 96 Static IPv4 Proxies',
                              'IP Type: Residential - VNPT ISP',
                              '✓ Legacy Tier-1 Vietnam ISP ASN',
                              '✓ Unlimited Bandwidth & Speed',
                              '✓ Protocol: HTTP / SOCKS5',
                              '✓ Flexible credential management',
                          ],
                          cta: 'Order Bulk Pack',
                      },
                      {
                          name: '4. FPT Residential (96 IPs)',
                          price: `${formatUsd(675000)} / 30 days`,
                          features: [
                              'High-throughput FPT fiber for checkout bots',
                              'Volume: 96 Static IPv4 Proxies',
                              'IP Type: Residential - FPT Telecom',
                              '✓ Dedicated FTTH gateway pools',
                              '✓ Unlimited Bandwidth & Speed',
                              '✓ Protocol: HTTP / SOCKS5',
                              '✓ Keep same IP range on renewal',
                          ],
                          cta: 'Order Bulk Pack',
                      },
                  ],
              },
              {
                  title: 'Rotating IPv4 Proxy Keys',
                  packages: [
                      {
                          name: '1. Daily Rotating Key (24h)',
                          price: `${formatUsd(2500)} / Key / Day`,
                          features: [
                              'Built for quick QA & short campaigns',
                              'Validity: 24 Hours',
                              '✓ Instant IP rotation via REST API or Tool',
                              '✓ Unlimited rotations & bandwidth',
                              '✓ Clean Pool: Viettel, VNPT, FPT nationwide',
                              '✓ Minimum rotation cooldown: 60 seconds',
                          ],
                          cta: 'Order Key',
                      },
                      {
                          name: '2. Weekly Rotating Key (7 Days)',
                          price: `${formatUsd(14000)} / Key / Week`,
                          features: [
                              'Balanced weekly rate for sprint tasks',
                              'Validity: 07 Days',
                              '✓ Instant IP rotation via REST API or Tool',
                              '✓ Unlimited rotations & bandwidth',
                              '✓ Nationwide Viettel, VNPT, FPT nodes',
                              '✓ Sticky IP session: 15 – 30 mins per IP',
                          ],
                          cta: 'Order Key',
                      },
                      {
                          name: '3. Monthly Rotating Key (30 Days)',
                          price: `${formatUsd(45000)} / Key / Mo`,
                          featured: true,
                          features: [
                              'Best value for continuous account warming',
                              'Validity: 30 Days',
                              '✓ Instant IP rotation via REST API or Tool',
                              '✓ Unlimited rotations & bandwidth',
                              '✓ Clean Pool: Viettel, VNPT, FPT nationwide',
                              '✓ In-house hardware cluster, 99% Uptime',
                          ],
                          cta: 'Order Key',
                      },
                  ],
              },
          ]
        : [
              {
                  title: 'Bảng giá dịch vụ Proxy IPv4 Tĩnh',
                  packages: [
                      {
                          name: '1. Gói Proxy Datacenter Việt Nam',
                          subtitle: 'Tốc độ cao - Tối ưu Game & Auto Tool',
                          price: 'Chỉ từ 14.400đ / Proxy / Tháng',
                          features: [
                              'Loại IP: Datacenter Việt Nam (Tĩnh)',
                              'Máy chủ: CMC Telecom (Hà Nội)',
                              '✓ Băng thông không giới hạn',
                              '✓ IP sạch, dùng riêng 100%',
                              '✓ Độ ổn định cao, Ping cực thấp',
                              '✓ Tối ưu cho treo Tool Game, thu thập dữ liệu',
                              'Phù hợp: Game Online, MMO Việt Nam, Web Scraping',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                      {
                          name: '2. Gói Proxy Dân Cư (Residential)',
                          subtitle: 'Độ Trust cực cao - Hạn chế khóa tài khoản',
                          price: 'Chỉ từ 14.400đ / Proxy / Tháng',
                          featured: true,
                          features: [
                              'Loại IP: Dân cư Việt Nam (Tĩnh)',
                              'Nhà mạng: Tùy chọn Viettel / FPT / VNPT',
                              '✓ IP sạch 100% chuẩn mạng hộ gia đình',
                              '✓ Nói không với Blacklist / Spam',
                              '✓ Hạ tầng hợp đồng trực tiếp với nhà mạng lớn',
                              '✓ Băng thông không giới hạn',
                              'Phù hợp: Quản trị Facebook, TikTok, Chạy Ads, Seeding',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                      {
                          name: '3. Gói Proxy US (Mỹ)',
                          subtitle: 'Giải pháp tiết kiệm cho nhu cầu MMO quốc tế',
                          price: 'Chỉ từ 4.800đ / Proxy / Tháng',
                          features: [
                              'Loại IP: Datacenter US (Tĩnh)',
                              'Máy chủ: San Jose, California (USA)',
                              '✓ Băng thông không giới hạn',
                              '✓ IP dùng riêng (Private), không chia sẻ',
                              '✓ Tốc độ cao, Ping ổn định quốc tế',
                              '✓ Hỗ trợ giao thức HTTP / SOCKS5',
                              'Phù hợp: Dropshipping, eBay, Amazon, Tài khoản US',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                  ],
              },
              {
                  title: 'Bảng giá Gói Số Lượng Lớn Proxy IPv4 Tĩnh',
                  packages: [
                      {
                          name: '1. Gói Dân Cư Viettel (90 IP)',
                          price: '675.000đ / 30 ngày',
                          features: [
                              'Hạ tầng mạng Viettel phủ rộng, độ Trust cao',
                              'Số lượng: 90 Proxy IPv4 Tĩnh',
                              'Loại IP: Dân cư (Residential) - Viettel',
                              '✓ Sạch 100%: Chuẩn IP hộ gia đình',
                              '✓ Băng thông: Không giới hạn dung lượng & tốc độ',
                              '✓ Giao thức: Tùy chọn HTTP / SOCKS5',
                              '✓ Bảo mật: Dễ dàng đổi User/Pass bảo vệ tài khoản',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                      {
                          name: '2. Gói Datacenter VN (100 IP)',
                          price: '480.000đ / 30 ngày',
                          features: [
                              'Giải pháp tiết kiệm số lượng lớn cho Tool MMO',
                              'Số lượng: 100 Proxy IPv4 Tĩnh',
                              'Loại IP: Datacenter (Máy chủ) Việt Nam',
                              '✓ Tốc độ cao: Đường truyền mạnh mẽ, Ping thấp',
                              '✓ Băng thông: Không giới hạn dung lượng & tốc độ',
                              '✓ Giao thức: Tùy chọn HTTP hoặc SOCKS5',
                              '✓ Linh hoạt: Gia hạn nhanh chóng theo tháng',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                      {
                          name: '3. Gói Dân Cư VNPT (96 IP)',
                          price: '675.000đ / 30 ngày',
                          featured: true,
                          features: [
                              'Mạng VNPT ổn định, phù hợp sàn TMĐT & Ads',
                              'Số lượng: 96 Proxy IPv4 Tĩnh',
                              'Loại IP: Dân cư (Residential) - VNPT',
                              '✓ Uy tín: IP từ nhà mạng lâu đời nhất Việt Nam',
                              '✓ Băng thông: Không giới hạn dung lượng & tốc độ',
                              '✓ Giao thức: Tùy chọn HTTP hoặc SOCKS5',
                              '✓ Tiện ích: Đổi thông tin xác thực Proxy linh hoạt',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                      {
                          name: '4. Gói Dân Cư FPT (96 IP)',
                          price: '675.000đ / 30 ngày',
                          features: [
                              'Mạng FPT tốc độ cao, tối ưu checkout & vận hành',
                              'Số lượng: 96 Proxy IPv4 Tĩnh',
                              'Loại IP: Dân cư (Residential) - FPT',
                              '✓ Tốc độ: Hạ tầng cáp quang FPT mạnh mẽ',
                              '✓ Băng thông: Không giới hạn dung lượng & tốc độ',
                              '✓ Giao thức: Tùy chọn HTTP hoặc SOCKS5',
                              '✓ Hỗ trợ: Gia hạn giữ nguyên dải IP cũ',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                  ],
              },
              {
                  title: 'Bảng giá Key Proxy Xoay IPv4',
                  packages: [
                      {
                          name: '1. Key Xoay IPv4 Theo Ngày (24 giờ)',
                          price: '2.500đ / Key / Ngày',
                          features: [
                              'Phù hợp trải nghiệm dịch vụ hoặc dự án ngắn hạn',
                              'Thời hạn: 24 Giờ',
                              '✓ Xoay IP chủ động qua API hoặc Tool',
                              '✓ Không giới hạn số lần đổi IP & băng thông',
                              '✓ Nguồn IP sạch: Viettel, VNPT, FPT 63 tỉnh thành',
                              '✓ Thời gian tối thiểu giữa 2 lần đổi: 60 giây',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                      {
                          name: '2. Key Xoay IPv4 Theo Tuần (7 ngày)',
                          price: '14.000đ / Key / Tuần',
                          features: [
                              'Tiết kiệm chi phí cho nhu cầu sử dụng liên tục',
                              'Thời hạn: 07 Ngày',
                              '✓ Xoay IP chủ động qua API hoặc Tool',
                              '✓ Không giới hạn số lần đổi IP & băng thông',
                              '✓ Hạ tầng Viettel, VNPT, FPT 63 tỉnh thành',
                              '✓ Thời gian giữ IP ổn định: 15 - 30 phút/IP',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                      {
                          name: '3. Key Xoay IPv4 Theo Tháng (30 ngày)',
                          price: '45.000đ / Key / Tháng',
                          featured: true,
                          features: [
                              'Giải pháp tối ưu chi phí cho nuôi tài khoản dài hạn',
                              'Thời hạn: 30 Ngày',
                              '✓ Xoay IP chủ động qua API hoặc Tool',
                              '✓ Không giới hạn số lần đổi IP & băng thông',
                              '✓ Nguồn IP sạch: Viettel, VNPT, FPT 63 tỉnh thành',
                              '✓ Hệ thống tự build không qua trung gian, Uptime 99%',
                          ],
                          cta: 'Đặt mua ngay',
                      },
                  ],
              },
          ]

    return (
        <section id="proxy-pricing" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {pricingTables.map((table, tableIndex) => (
                    <div key={tableIndex} className="mb-20 last:mb-0">
                        <h2
                            className="text-3xl md:text-4xl font-display font-bold text-center text-slate-900 mb-12"
                            data-aos="fade-up"
                        >
                            {table.title}
                        </h2>

                        <div
                            className={`grid grid-cols-1 ${
                                table.packages.length === 4
                                    ? 'lg:grid-cols-2 xl:grid-cols-4'
                                    : 'lg:grid-cols-3'
                            } gap-6`}
                        >
                            {table.packages.map((pkg, index) => (
                                <div
                                    key={index}
                                    className={`relative rounded-2xl p-6 transition-all duration-300 flex flex-col h-full ${
                                        pkg.featured
                                            ? 'bg-gradient-to-b from-blue-50/70 to-white border-2 border-primary shadow-xl'
                                            : 'bg-white border border-slate-200 hover:border-primary/60 hover:shadow-xl'
                                    } hover:-translate-y-1`}
                                    data-aos="fade-up"
                                    data-aos-delay={index * 90}
                                >
                                    {pkg.featured && (
                                        <span className="inline-block self-start px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider mb-3">
                                            {isEn ? 'Recommended' : 'Khuyên dùng'}
                                        </span>
                                    )}
                                    <h3 className="text-lg font-display font-bold text-slate-900 mb-1.5">
                                        {pkg.name}
                                    </h3>
                                    {pkg.subtitle && (
                                        <p className="text-xs text-slate-500 mb-3">
                                            {pkg.subtitle}
                                        </p>
                                    )}
                                    <div className="text-xl font-extrabold text-primary-dark mb-5">
                                        {pkg.price}
                                    </div>
                                    <ul className="space-y-2.5 mb-6 flex-grow">
                                        {pkg.features.map((feature, fIndex) => {
                                            const isCheck = feature.startsWith('✓ ')
                                            return (
                                                <li key={fIndex} className="text-sm text-slate-700 flex items-start gap-2">
                                                    {isCheck && (
                                                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                    )}
                                                    <span className={isCheck ? '' : 'font-medium text-slate-600'}>
                                                        {isCheck ? feature.slice(2) : feature}
                                                    </span>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                    <button
                                        onClick={onOpenContactModal}
                                        className={`w-full font-bold py-3 px-6 rounded-xl transition-all duration-300 mt-auto ${
                                            pkg.featured
                                                ? 'bg-primary hover:bg-primary-dark text-white shadow-md shadow-primary/25'
                                                : 'bg-slate-900 hover:bg-primary-dark text-white'
                                        }`}
                                    >
                                        {pkg.cta}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
