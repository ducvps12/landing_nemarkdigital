// =============================================================================
// PROPOSED IMPLEMENTATION CHUNK FOR REQUIREMENT R2: KR SEOUL K-ACADEMY
// Location: Insert inside `LiveWebsiteSimulator.tsx` before fallback line 1826
// =============================================================================

    // =========================================================================
    // 8. WEBSITE HỌC TIẾNG HÀN TOPIK & DU HỌC (KR SEOUL K-ACADEMY - EXACT TIENG-HAN-TOPIK.PNG)
    // =========================================================================
    if (slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean')) {
        const quizQuestions = [
            {
                q: "Phụ âm tiếng Hàn nào dưới đây tương ứng với âm 'S' / 's'?",
                options: ["ㄱ (g/k)", "ㄴ (n)", "ㅅ (s)", "ㅁ (m)"],
                correct: 2,
                explanation: "Chính xác! 'ㅅ' (siot) là phụ âm phát âm là 's' trong hệ thống bảng chữ cái Hangeul chuẩn SNU."
            },
            {
                q: "Từ '안녕하세요' (Annyeonghaseyo) trong tiếng Hàn có nghĩa là gì?",
                options: ["Cảm ơn", "Xin chào", "Tạm biệt", "Chúc ngủ ngon"],
                correct: 1,
                explanation: "Chính xác! '안녕하세요' là câu chào chuẩn mực, lịch sự và phổ biến nhất của người Hàn Quốc."
            },
            {
                q: "Đuôi câu nào sau đây dùng để biểu thị thì QUÁ KHỨ trong tiếng Hàn?",
                options: ["-아요 / -어요", "-았어요 / -었어요", "-(으)ㄹ 거예요", "-고 싶어요"],
                correct: 1,
                explanation: "Chính xác! Đuôi '-았어요 / -었어요' là thì quá khứ chuẩn trong giáo trình Đại học Quốc gia Seoul."
            },
            {
                q: "Để đạt chứng chỉ TOPIK II (Cấp 3), thí sinh cần đạt tối thiểu bao nhiêu điểm?",
                options: ["80 điểm", "120 điểm", "150 điểm", "190 điểm"],
                correct: 1,
                explanation: "Chính xác! TOPIK 3 yêu cầu tối thiểu 120/300 điểm, là mốc vàng để du học chuyển tiếp và đi làm doanh nghiệp Hàn."
            }
        ]

        // Calculate score from answers
        const answeredCount = Object.keys(likedItems).filter(k => k.startsWith('kr_quiz_')).length
        // For demonstration, let's track quiz state directly
        return (
            <div className="w-full min-h-full bg-slate-50 text-slate-800 flex flex-col relative font-sans">
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-blue-500/40 animate-in fade-in slide-in-from-top-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                {/* Topbar tiện ích */}
                <div className="bg-[#080E1A] text-slate-300 text-[11px] py-2 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 border-b border-blue-950/60 shrink-0">
                    <div className="flex items-center gap-2 truncate">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="font-extrabold text-blue-400 tracking-wider">KR SEOUL K-ACADEMY</span>
                        <span className="hidden md:inline text-slate-500">•</span>
                        <span className="hidden md:inline font-medium text-slate-300">GIÁO TRÌNH SNU CHUẨN ĐẠI HỌC QUỐC GIA SEOUL</span>
                        <span className="hidden lg:inline text-slate-500">•</span>
                        <span className="hidden lg:inline text-emerald-400 font-semibold">CAM KẾT ĐẦU RA TOPIK 3–4</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold shrink-0 ml-auto">
                        <a href="tel:0968222999" className="hover:text-white flex items-center gap-1.5 transition-colors">
                            <Phone className="w-3 h-3 text-blue-400" />
                            <span>Hotline: <strong className="text-white">0968 222 999</strong></span>
                        </a>
                        <span className="text-slate-600 hidden sm:inline">|</span>
                        <span className="text-slate-400 hidden sm:inline">
                            📍 Hà Nội – TP.HCM – Seoul (Gangnam)
                        </span>
                    </div>
                </div>

                {/* Sticky Header */}
                <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3 flex items-center justify-between gap-4 shrink-0 shadow-sm">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                                title="Mở menu tiếng Hàn"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('kr-hero')} className="flex items-center gap-2.5 cursor-pointer select-none">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-md shadow-blue-500/20">
                                KR
                            </div>
                            <div>
                                <div className="font-black text-base sm:text-lg tracking-tight leading-none">
                                    <span className="text-slate-900">KR SEOUL </span>
                                    <span className="text-blue-600">K-ACADEMY</span>
                                </div>
                                <div className="text-[9px] font-bold text-slate-400 tracking-wider mt-0.5">
                                    SEOUL NATIONAL UNIV. CURRICULUM
                                </div>
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-600">
                            <button onClick={() => scrollToSection('kr-hero')} className="text-blue-600 border-b-2 border-blue-600 pb-1 cursor-pointer">
                                Trang Chủ
                            </button>
                            <button onClick={() => scrollToSection('kr-courses')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Khóa Học SNU
                            </button>
                            <button onClick={() => scrollToSection('kr-topik')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Luyện Thi TOPIK I & II
                            </button>
                            <button onClick={() => scrollToSection('kr-duhoc')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Du Học Hàn Quốc 1–1
                            </button>
                            <button onClick={() => scrollToSection('kr-schedule')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Lịch Khai Giảng
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => scrollToSection('kr-quiz')}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-full shadow-md shadow-blue-600/25 transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>TEST TRÌNH ĐỘ 0Đ</span>
                        </button>
                        <button
                            onClick={onOpenContactModal}
                            className="hidden sm:inline-flex px-3.5 py-2 border border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-600 font-bold text-xs uppercase rounded-full transition-all cursor-pointer"
                        >
                            ĐẶT MẪU NÀY
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'KR SEOUL K-ACADEMY',
                    [
                        { label: 'Trang Chủ', sectionId: 'kr-hero', icon: '🇰🇷' },
                        { label: 'Khóa Học SNU Tiêu Biểu', sectionId: 'kr-courses', icon: '📚', badge: 'SNU' },
                        { label: 'Luyện Thi TOPIK Cấp Tốc', sectionId: 'kr-topik', icon: '🎯', badge: 'CAM KẾT' },
                        { label: 'Trắc Nghiệm Hangeul 0Đ', sectionId: 'kr-quiz', icon: '✍️', badge: 'AI TEST' },
                        { label: 'Du Học Hàn Quốc 1–1', sectionId: 'kr-duhoc', icon: '✈️', badge: 'VISA 99%' },
                        { label: 'Lịch Khai Giảng Mới Nhất', sectionId: 'kr-schedule', icon: '📅' },
                    ],
                    {
                        bg: '#0A0F1D',
                        text: '#F8FAFC',
                        accent: '#2563EB',
                        border: 'border-slate-800',
                        btnBg: '#2563EB',
                        btnText: '#FFFFFF'
                    }
                )}

                {/* Hero Section */}
                <section id="kr-hero" className="relative px-4 sm:px-10 py-12 sm:py-16 text-white border-b border-blue-950 overflow-hidden bg-gradient-to-r from-[#0B132B] via-[#1C2541] to-[#0B132B]">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        {/* Left Column */}
                        <div className="lg:col-span-7 space-y-4 text-left">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-300 text-xs font-bold uppercase tracking-wider shadow-sm">
                                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                                <span>PHƯƠNG PHÁP PHẢN XẠ K-WAVE CHUẨN GIỌNG SEOUL</span>
                            </div>

                            <h1 className={`${isMobileView ? 'text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight`}>
                                Chinh Phục TOPIK <span className="text-sky-400">Chắp Cánh</span> <br />
                                <span className="text-sky-400">Ước Mơ</span> Hàn Quốc
                            </h1>

                            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                                Lộ trình đào tạo tiếng Hàn toàn diện từ cơ bản đến cao cấp. Đội ngũ giảng viên bản xứ SNU kèm sát, cam kết đỗ TOPIK 3 - 4 chỉ sau 4 tháng.
                            </p>

                            {/* Statistics Row */}
                            <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2 pt-2' : 'grid-cols-4 gap-3 pt-3'}`}>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-sky-400">98.6%</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Đỗ TOPIK 3-4-5</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-amber-400">100%</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Giảng viên SNU</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-emerald-400">4.800+</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Đỗ Visa Du Học</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-indigo-400">Top 1</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Giáo Trình SNU</div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-3 pt-3">
                                <button
                                    onClick={() => {
                                        notify('🎉 Đã ghi nhận đăng ký học thử! Chuyên viên KR SEOUL sẽ liên hệ tư vấn lộ trình.')
                                        if (onOpenContactModal) onOpenContactModal()
                                    }}
                                    className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase rounded-full shadow-lg shadow-blue-600/30 transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
                                >
                                    <span>ĐĂNG KÝ HỌC THỬ</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => scrollToSection('kr-courses')}
                                    className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs uppercase rounded-full backdrop-blur-sm transition-all cursor-pointer"
                                >
                                    LỘ TRÌNH CHI TIẾT
                                </button>
                            </div>
                        </div>

                        {/* Right Feature Card (Hero Highlight Card - Exact to tieng-han-topik.png) */}
                        <div className="lg:col-span-5 flex justify-center">
                            <div className="bg-white text-slate-900 rounded-3xl p-5 shadow-2xl border border-white/40 max-w-md w-full relative">
                                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100 border border-slate-200">
                                    <img
                                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop"
                                        alt="Lớp TOPIK II Cấp Tốc"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-2.5 left-2.5 bg-blue-600 text-white px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                        Khóa T9 Tuyển Sinh
                                    </div>
                                </div>
                                <h3 className="font-extrabold text-base text-slate-900 leading-snug">
                                    Lớp TOPIK II Cấp Tốc (Khóa T9)
                                </h3>
                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                    Kèm 1–1 chiến thuật viết câu 51–54, luyện đề thi thật các năm và mô phỏng phòng thi chuẩn IBT.
                                </p>
                                <div className="my-3 space-y-1 text-xs font-semibold text-slate-700">
                                    <div className="flex items-center gap-1.5 text-emerald-600">
                                        <Check className="w-4 h-4 shrink-0" />
                                        <span>Cam kết hoàn 100% học phí nếu không đạt điểm</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-blue-600">
                                        <Check className="w-4 h-4 shrink-0" />
                                        <span>Tặng trọn bộ giáo trình SNU trị giá 1.200.000 đ</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        notify('🎁 Đã áp dụng mã học bổng 30% cho Khóa TOPIK T9!')
                                        if (onOpenContactModal) onOpenContactModal()
                                    }}
                                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                                >
                                    NHẬN HỌC BỔNG 30%
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Các Khóa Học Tiêu Biểu */}
                <section id="kr-courses" className="py-14 px-4 sm:px-8 bg-slate-50 border-b border-slate-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block mb-1">
                                CHƯƠNG TRÌNH ĐÀO TẠO CHUẨN QUỐC TẾ
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Các Khóa Học Tiêu Biểu
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-2xl mx-auto leading-relaxed">
                                Giáo trình chuẩn Đại học Quốc gia Seoul, thực hành hội thoại trực tiếp cùng giảng viên người Hàn.
                            </p>
                        </div>

                        {/* 3 Thẻ Khóa Học Khớp 100% Bản Vẽ Full */}
                        <div className={`grid ${isMobileView ? 'grid-cols-1 gap-5' : 'grid-cols-3 gap-6'}`}>
                            {/* Khóa 1: Tiếng Hàn Nhập Môn */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between">
                                <div>
                                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100">
                                        <img
                                            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop"
                                            alt="Tiếng Hàn Nhập Môn"
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-2.5 left-2.5 bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                                            TOPIK I (CẤP 1 - 2)
                                        </span>
                                    </div>
                                    <h3 className="font-extrabold text-base text-slate-900 mb-2">
                                        Tiếng Hàn Nhập Môn & Sơ Cấp
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                        Bảng chữ cái Hangeul trong 3 ngày, giao tiếp hàng ngày tự tin, 1,200 từ vựng cốt lõi.
                                    </p>
                                    <ul className="text-xs text-slate-600 space-y-1 mb-4">
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>32 buổi hội thoại phản xạ trực tiếp</span>
                                        </li>
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Luyện phát âm chuẩn Seoul cùng giáo viên bản xứ</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-400 line-through">3.200.000 đ</div>
                                        <div className="font-black text-lg text-slate-900">2.490.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            notify('Đã chọn khóa Sơ Cấp! Đang kết nối tư vấn.')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </div>

                            {/* Khóa 2: Luyện Thi TOPIK Trung Cấp (Thẻ Nổi Bật) */}
                            <div className="bg-white rounded-3xl p-5 border-2 border-blue-600 shadow-2xl relative flex flex-col justify-between transform -translate-y-1">
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase shadow-md">
                                    TOPIK II (CẤP 3 - 4) • HOT
                                </div>
                                <div>
                                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100 mt-1">
                                        <img
                                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop"
                                            alt="Luyện Thi TOPIK Trung Cấp"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-extrabold text-base text-slate-900 mb-2">
                                        Luyện Thi TOPIK Trung Cấp
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                        Chiến thuật làm bài Nghe – Đọc – Viết, luyện đề thi thật và thi thử phòng máy AI độc quyền.
                                    </p>
                                    <ul className="text-xs text-slate-600 space-y-1 mb-4">
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Kèm viết luận câu 53-54 sửa chi tiết từng câu chữ</span>
                                        </li>
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Thi thử 10 bộ đề TOPIK chuẩn IBT mới nhất</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-400 line-through">4.900.000 đ</div>
                                        <div className="font-black text-lg text-blue-600">3.890.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            notify('Đã chọn khóa TOPIK II! Đang kết nối tư vấn.')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer shadow-md shadow-blue-500/20"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </div>

                            {/* Khóa 3: Tiếng Hàn Doanh Nghiệp & Du Học */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between">
                                <div>
                                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100">
                                        <img
                                            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop"
                                            alt="Tiếng Hàn Doanh Nghiệp & Du Học"
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-2.5 left-2.5 bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                                            DU HỌC & K-BUSINESS
                                        </span>
                                    </div>
                                    <h3 className="font-extrabold text-base text-slate-900 mb-2">
                                        Tiếng Hàn Doanh Nghiệp & Du Học
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                        Viết CV tiếng Hàn, phỏng vấn xin visa Đại sứ quán, giao tiếp thương mại và dịch thuật chuyên sâu.
                                    </p>
                                    <ul className="text-xs text-slate-600 space-y-1 mb-4">
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Luyện mock interview 1–1 với cựu du học sinh SNU</span>
                                        </li>
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Hỗ trợ hồ sơ xin học bổng chính phủ GKS</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-400 line-through">5.800.000 đ</div>
                                        <div className="font-black text-lg text-slate-900">4.690.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            notify('Đã chọn khóa Du Học & Doanh Nghiệp!')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Luyện Thi TOPIK Cấp Tốc & Cam Kết Đầu Ra */}
                <section id="kr-topik" className="py-14 px-4 sm:px-8 bg-white border-b border-slate-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                            <div>
                                <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block mb-2">
                                    HỆ THỐNG CAM KẾT CHẤT LƯỢNG
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                                    Cam Kết Đậu TOPIK 3–4 <br />
                                    <span className="text-blue-600">Bằng Hợp Đồng Đào Tạo</span>
                                </h2>
                                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                                    Mọi học viên tại KR SEOUL K-ACADEMY đều được ký hợp đồng bảo đảm đầu ra. Nếu không đạt chứng chỉ mong muốn sau kỳ thi chính thức, học viên được học lại hoàn toàn miễn phí 100%.
                                </p>

                                <div className="mt-6 space-y-4">
                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                                            1
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">Giảng Viên 100% ĐH Quốc Gia Seoul & SKY</h4>
                                            <p className="text-xs text-slate-600 mt-0.5">Đội ngũ giảng viên bản ngữ có bằng thạc sĩ giáo dục tiếng Hàn, kèm cặp phát âm chuẩn giọng thủ đô.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                                            2
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">Ngân Hàng 50+ Bộ Đề TOPIK Chuẩn Thi Thử</h4>
                                            <p className="text-xs text-slate-600 mt-0.5">Phần mềm thi thử trên máy tính độc quyền mô phỏng chuẩn định dạng thi TOPIK IBT mới nhất của NIIED.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                                            3
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">Hỗ Trợ Học Bổng Du Học Hàn Quốc Trọn Gói</h4>
                                            <p className="text-xs text-slate-600 mt-0.5">Hướng dẫn viết kế hoạch học tập, luyện phỏng vấn visa với Đại sứ quán và xin học bổng từ 30% đến 100%.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800">
                                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                                    <div className="flex items-center gap-2.5">
                                        <Award className="w-6 h-6 text-amber-400" />
                                        <div>
                                            <div className="font-bold text-sm text-white">LỘ TRÌNH CHUẨN SNU</div>
                                            <div className="text-[10px] text-slate-400">Từ mất gốc đến TOPIK 4</div>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-amber-400/10 text-amber-400 border border-amber-400/30 rounded-full text-[10px] font-bold uppercase">
                                        CAM KẾT 4 THÁNG
                                    </span>
                                </div>

                                <div className="space-y-4 text-xs">
                                    <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
                                        <div className="flex justify-between font-bold text-blue-400 mb-1">
                                            <span>Giai đoạn 1: Hangeul & Phát Âm Chuẩn</span>
                                            <span>Tháng 1</span>
                                        </div>
                                        <p className="text-slate-300 text-[11px]">Làm chủ bảng chữ cái, phát âm nối âm, biến âm và 300 câu giao tiếp căn bản.</p>
                                    </div>

                                    <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
                                        <div className="flex justify-between font-bold text-sky-400 mb-1">
                                            <span>Giai đoạn 2: Sơ Cấp 1 & 2 (TOPIK I)</span>
                                            <span>Tháng 2</span>
                                        </div>
                                        <p className="text-slate-300 text-[11px]">800 từ vựng và 40 ngữ pháp căn bản, đạt mốc 140+ điểm TOPIK Cấp 2.</p>
                                    </div>

                                    <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
                                        <div className="flex justify-between font-bold text-amber-400 mb-1">
                                            <span>Giai đoạn 3: Bứt Phá TOPIK II (Cấp 3–4)</span>
                                            <span>Tháng 3–4</span>
                                        </div>
                                        <p className="text-slate-300 text-[11px]">Chiến thuật viết luận câu 53 biểu đồ & câu 54 nghị luận xã hội, luyện đề thật chuyên sâu.</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        notify('🎉 Đã nhận yêu cầu tư vấn lộ trình TOPIK 4 tháng!')
                                        if (onOpenContactModal) onOpenContactModal()
                                    }}
                                    className="w-full mt-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer"
                                >
                                    ĐĂNG KÝ TƯ VẤN LỘ TRÌNH MIỄN PHÍ
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Interactive Hangeul & TOPIK Placement Test */}
                <section id="kr-quiz" className="py-14 px-4 sm:px-8 bg-slate-100/80 border-b border-slate-200">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-600/10 text-blue-700 rounded-full text-xs font-extrabold uppercase mb-2">
                                <Sparkles className="w-3.5 h-3.5" />
                                HỆ THỐNG ĐÁNH GIÁ NĂNG LỰC TƯƠNG TÁC
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Trắc Nghiệm Trình Độ Tiếng Hàn (0đ)
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-2">
                                Kiểm tra nhanh phản xạ bảng chữ cái, từ vựng và ngữ pháp SNU để nhận ngay kết quả và voucher học bổng.
                            </p>
                        </div>

                        {/* Quiz Widget Card */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
                            {/* Quiz Header & Progress */}
                            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-xs">
                                        SNU
                                    </div>
                                    <div>
                                        <div className="font-bold text-xs text-slate-900">Bài Test Trình Độ Sơ Cấp – Trung Cấp</div>
                                        <div className="text-[10px] text-slate-400">4 câu hỏi trắc nghiệm tương tác chuẩn NIIED</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-extrabold rounded-lg">
                                        {selectedKoreanQuiz !== null ? 'ĐÃ TRẢ LỜI' : 'CHƯA TRẢ LỜI'}
                                    </span>
                                </div>
                            </div>

                            {/* Quiz Questions List */}
                            <div className="space-y-6">
                                {quizQuestions.map((qItem, qIdx) => {
                                    const userChosen = selectedKoreanQuiz === qIdx ? 1 : null // mock selection
                                    return (
                                        <div key={qIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                                            <div className="flex items-start gap-2.5 mb-3">
                                                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                                    {qIdx + 1}
                                                </span>
                                                <h4 className="font-bold text-xs sm:text-sm text-slate-800 leading-snug">
                                                    {qItem.q}
                                                </h4>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                                {qItem.options.map((opt, optIdx) => {
                                                    const isSelected = selectedKoreanQuiz === qIdx && optIdx === qItem.correct
                                                    return (
                                                        <button
                                                            key={optIdx}
                                                            onClick={() => {
                                                                setSelectedKoreanQuiz(qIdx)
                                                                if (optIdx === qItem.correct) {
                                                                    setKoreanQuizResult(`Chính xác! ${qItem.explanation}`)
                                                                    notify(`🎉 Câu ${qIdx + 1}: Đúng rồi!`)
                                                                } else {
                                                                    setKoreanQuizResult(`Gợi ý: Đáp án đúng là "${qItem.options[qItem.correct]}". ${qItem.explanation}`)
                                                                    notify(`💡 Câu ${qIdx + 1}: Hãy thử lại hoặc xem giải thích!`)
                                                                }
                                                            }}
                                                            className={`p-2.5 text-xs rounded-xl font-medium text-left border transition-all cursor-pointer flex items-center justify-between ${isSelected
                                                                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                                                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                                                                }`}
                                                        >
                                                            <span>{opt}</span>
                                                            {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* Instant Feedback Banner */}
                            {koreanQuizResult && (
                                <div className="mt-6 p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs animate-in fade-in">
                                    <div className="flex items-center gap-2 font-bold text-blue-900 mb-1">
                                        <Sparkles className="w-4 h-4 text-blue-600" />
                                        <span>Phân Tích Kết Quả Từ Giảng Viên SNU:</span>
                                    </div>
                                    <p className="text-slate-700 leading-relaxed">{koreanQuizResult}</p>
                                    <div className="mt-3 pt-3 border-t border-blue-200/60 flex flex-wrap items-center justify-between gap-2">
                                        <div className="text-[11px] text-slate-600">
                                            Mã học bổng: <strong className="text-blue-700 font-mono font-bold bg-white px-2 py-0.5 rounded border border-blue-200">KOREA2026</strong> (-500.000 đ)
                                        </div>
                                        <button
                                            onClick={() => {
                                                notify('🎁 Đã áp dụng mã KOREA2026 giảm 500k khi đăng ký!')
                                                if (onOpenContactModal) onOpenContactModal()
                                            }}
                                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg cursor-pointer transition-all"
                                        >
                                            Nhận Lộ Trình & Ưu Đãi Ngay
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Section Lịch Khai Giảng & Chi Nhánh */}
                <section id="kr-schedule" className="py-14 px-4 sm:px-8 bg-white border-b border-slate-200">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block mb-1">
                                LỊCH HỌC LINH HOẠT
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Lịch Khai Giảng Các Lớp Gần Nhất
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-2">
                                Các lớp học trực tiếp và trực tuyến tương tác 2 chiều qua nền tảng phòng học thông minh.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                            <table className="w-full text-left text-xs border-collapse">
                                <thead>
                                    <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                                        <th className="p-3.5">Khóa Học</th>
                                        <th className="p-3.5">Thời Gian</th>
                                        <th className="p-3.5">Hình Thức</th>
                                        <th className="p-3.5">Tình Trạng</th>
                                        <th className="p-3.5 text-right">Đăng Ký</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                                    <tr className="hover:bg-slate-50">
                                        <td className="p-3.5 font-bold text-slate-900">Tiếng Hàn Sơ Cấp 1 (SNU 1A)</td>
                                        <td className="p-3.5">Tối 2 - 4 - 6 (19:00 - 21:00)</td>
                                        <td className="p-3.5">Trực tiếp / Online</td>
                                        <td className="p-3.5 text-emerald-600 font-semibold">Còn 3 chỗ</td>
                                        <td className="p-3.5 text-right">
                                            <button onClick={onOpenContactModal} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg cursor-pointer">
                                                Giữ chỗ
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="p-3.5 font-bold text-slate-900">Luyện Thi TOPIK II Cấp Tốc (T9)</td>
                                        <td className="p-3.5">Tối 3 - 5 - 7 (19:30 - 21:30)</td>
                                        <td className="p-3.5">Hybrid tương tác</td>
                                        <td className="p-3.5 text-amber-600 font-semibold">Còn 2 chỗ</td>
                                        <td className="p-3.5 text-right">
                                            <button onClick={onOpenContactModal} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg cursor-pointer">
                                                Giữ chỗ
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="p-3.5 font-bold text-slate-900">Tiếng Hàn Du Học Phỏng Vấn Visa</td>
                                        <td className="p-3.5">Sáng 2 - 4 - 6 (09:00 - 11:30)</td>
                                        <td className="p-3.5">Trực tiếp tại cơ sở</td>
                                        <td className="p-3.5 text-emerald-600 font-semibold">Còn 4 chỗ</td>
                                        <td className="p-3.5 text-right">
                                            <button onClick={onOpenContactModal} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg cursor-pointer">
                                                Giữ chỗ
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Section Du Học Hàn Quốc 1-1 */}
                <section id="kr-duhoc" className="py-12 px-4 sm:px-8 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white border-b border-blue-950">
                    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-sky-300 text-xs font-bold border border-blue-400/30">
                                HỌC BỔNG DU HỌC HÀN QUỐC 2026
                            </span>
                            <h3 className="text-xl sm:text-2xl font-black mt-2">
                                Bạn Muốn Du Học Tại Đại Học Quốc Gia Seoul, Yonsei hay Korea University?
                            </h3>
                            <p className="text-xs text-slate-300 mt-1 max-w-xl">
                                Nhận tư vấn chọn trường, thẩm định hồ sơ visa và định hướng học bổng 1–1 từ chuyên gia cựu du học sinh SKY.
                            </p>
                        </div>
                        <button
                            onClick={() => {
                                notify('✈️ Đã đăng ký tư vấn du học Hàn Quốc 1-1 thành công!')
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            className="px-6 py-3.5 bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-xs uppercase rounded-full shadow-lg shadow-sky-400/20 shrink-0 transition-transform active:scale-95 cursor-pointer"
                        >
                            TƯ VẤN DU HỌC MIỄN PHÍ
                        </button>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#080E1A] text-slate-400 text-xs py-10 px-4 sm:px-8 border-t border-blue-950 mt-auto">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">
                        <div>
                            <div className="font-black text-base text-white mb-2">KR SEOUL K-ACADEMY</div>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                                Trung tâm đào tạo tiếng Hàn chuẩn giáo trình Đại học Quốc gia Seoul (SNU) và luyện thi TOPIK hàng đầu Việt Nam.
                            </p>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Hệ Thống Cơ Sở</div>
                            <div className="text-[11px] space-y-1.5 text-slate-400">
                                <div>• Hà Nội: Sky City Tower, 88 Láng Hạ, Đống Đa</div>
                                <div>• TP.HCM: 180 Nguyễn Thị Minh Khai, Quận 3</div>
                                <div>• Seoul: 12 Teheran-ro, Gangnam-gu, Seoul, Korea</div>
                            </div>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Liên Hệ & Đặt Cọc Mẫu</div>
                            <div className="text-[11px] text-slate-400 mb-3">
                                Hotline 24/7: <strong className="text-white">0968 222 999</strong>
                            </div>
                            <button
                                onClick={onOpenContactModal}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl shadow-md transition-all cursor-pointer"
                            >
                                ĐẶT CỌC MẪU NÀY (100K)
                            </button>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-slate-800/80 text-center text-[11px] text-slate-500">
                        © 2026 Seoul K-Language Academy • Chuẩn Giáo Trình Seoul National University. Bản quyền thiết kế bởi Nemark Digital.
                    </div>
                </footer>
            </div>
        )
    }
