'use client'

import { useState, useEffect, useCallback } from 'react'
import DeleteConfirmModal from '@/components/admin/DeleteConfirmModal'
import toast from 'react-hot-toast'

interface WebsiteTemplateItem {
    id: number
    slug: string
    title: string
    category: string
    category_id: string
    category_label: string
    subcategories: string[]
    price: string
    time: string
    description: string
    demo_url: string
    image: string
    main_images: string[]
    features: string[]
    details: { label: string; value: string }[]
    tags: string[]
    rating: number
    likes: number
    is_featured: boolean
    is_active: boolean
    display_order: number
    created_at: string
    updated_at: string
}

interface CategoryItem {
    id: number
    key_name: string
    name: string
    description: string | null
    icon: string | null
    is_active: boolean
    show_on_home: boolean
    display_order: number
    template_count?: number
    created_at: string
    updated_at: string
}

const defaultTemplateForm: Partial<WebsiteTemplateItem> = {
    title: '',
    slug: '',
    category: 'selling',
    category_id: 'ban-hang',
    category_label: 'Bán hàng',
    subcategories: [],
    price: 'Liên hệ',
    time: '3-5 ngày',
    description: '',
    demo_url: '',
    image: '',
    main_images: [],
    features: [],
    details: [],
    tags: [],
    rating: 5.0,
    likes: 100,
    is_featured: true,
    is_active: true,
    display_order: 0,
}

const defaultCategoryForm: Partial<CategoryItem> = {
    name: '',
    key_name: '',
    description: '',
    is_active: true,
    show_on_home: true,
    display_order: 0,
}

export default function PortfolioAdminPage() {
    // Tab state: 'templates' | 'categories'
    const [activeTab, setActiveTab] = useState<'templates' | 'categories'>('templates')

    // Data state
    const [templates, setTemplates] = useState<WebsiteTemplateItem[]>([])
    const [categories, setCategories] = useState<CategoryItem[]>([])
    const [loadingTemplates, setLoadingTemplates] = useState(true)
    const [loadingCategories, setLoadingCategories] = useState(true)

    // Template filter/search
    const [searchTemplate, setSearchTemplate] = useState('')
    const [filterCategory, setFilterCategory] = useState('all')
    const [filterStatus, setFilterStatus] = useState('all')

    // Category filter/search
    const [searchCategory, setSearchCategory] = useState('')

    // Template Modal state
    const [showTemplateModal, setShowTemplateModal] = useState(false)
    const [editingTemplateId, setEditingTemplateId] = useState<number | null>(null)
    const [templateForm, setTemplateForm] = useState<Partial<WebsiteTemplateItem>>(defaultTemplateForm)
    const [featuresInput, setFeaturesInput] = useState('')
    const [subcategoriesInput, setSubcategoriesInput] = useState('')
    const [tagsInput, setTagsInput] = useState('')
    const [savingTemplate, setSavingTemplate] = useState(false)

    // Category Modal state
    const [showCategoryModal, setShowCategoryModal] = useState(false)
    const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null)
    const [categoryForm, setCategoryForm] = useState<Partial<CategoryItem>>(defaultCategoryForm)
    const [savingCategory, setSavingCategory] = useState(false)

    // Delete modal state
    const [deleteModal, setDeleteModal] = useState<{
        isOpen: boolean
        type: 'template' | 'category'
        id: number | null
        title: string
        message?: string
    }>({
        isOpen: false,
        type: 'template',
        id: null,
        title: '',
    })
    const [isDeleting, setIsDeleting] = useState(false)

    // Fetch Templates
    const fetchTemplates = useCallback(async () => {
        try {
            setLoadingTemplates(true)
            const res = await fetch('/api/admin/portfolio')
            const json = await res.json()
            if (json.data) {
                setTemplates(json.data)
            }
        } catch (error) {
            console.error('Fetch templates error:', error)
            toast.error('Lỗi khi tải danh sách mẫu website')
        } finally {
            setLoadingTemplates(false)
        }
    }, [])

    // Fetch Categories
    const fetchCategories = useCallback(async () => {
        try {
            setLoadingCategories(true)
            const res = await fetch('/api/admin/categories')
            const json = await res.json()
            if (json.data) {
                setCategories(json.data)
            }
        } catch (error) {
            console.error('Fetch categories error:', error)
            toast.error('Lỗi khi tải danh sách danh mục')
        } finally {
            setLoadingCategories(false)
        }
    }, [])

    useEffect(() => {
        fetchTemplates()
        fetchCategories()
    }, [fetchTemplates, fetchCategories])

    // ==================== TEMPLATE ACTIONS ====================
    const handleTemplateTitleChange = (val: string) => {
        const newForm = { ...templateForm, title: val }
        if (!editingTemplateId) {
            const autoSlug = val
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[đĐ]/g, 'd')
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '')
            newForm.slug = autoSlug
            if (!newForm.demo_url) {
                newForm.demo_url = `/mau-website/${autoSlug}`
            }
        }
        setTemplateForm(newForm)
    }

    const openCreateTemplateModal = () => {
        setEditingTemplateId(null)
        const defaultCat = categories[0]
        setTemplateForm({
            ...defaultTemplateForm,
            category: defaultCat?.key_name || 'selling',
            category_id: defaultCat?.key_name || 'ban-hang',
            category_label: defaultCat?.name || 'Bán hàng',
            display_order: templates.length,
        })
        setFeaturesInput('')
        setSubcategoriesInput('')
        setTagsInput('')
        setShowTemplateModal(true)
    }

    const openEditTemplateModal = (item: WebsiteTemplateItem) => {
        setEditingTemplateId(item.id)
        setTemplateForm({ ...item })
        setFeaturesInput((item.features || []).join('\n'))
        setSubcategoriesInput((item.subcategories || []).join(', '))
        setTagsInput((item.tags || []).join(', '))
        setShowTemplateModal(true)
    }

    const handleSubmitTemplate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!templateForm.title || !templateForm.image) {
            toast.error('Vui lòng nhập Tên dự án và URL ảnh thumbnail')
            return
        }

        setSavingTemplate(true)
        try {
            const features = featuresInput
                .split('\n')
                .map(s => s.trim())
                .filter(Boolean)

            const subcategories = subcategoriesInput
                .split(',')
                .map(s => s.trim())
                .filter(Boolean)

            const tags = tagsInput
                .split(',')
                .map(s => s.trim())
                .filter(Boolean)

            const payload = {
                ...templateForm,
                features,
                subcategories,
                tags,
                main_images: templateForm.main_images?.length ? templateForm.main_images : [templateForm.image],
            }

            const url = editingTemplateId ? `/api/admin/portfolio/${editingTemplateId}` : '/api/admin/portfolio'
            const method = editingTemplateId ? 'PUT' : 'POST'

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            const json = await res.json()
            if (!res.ok) throw new Error(json.error || 'Có lỗi xảy ra')

            toast.success(editingTemplateId ? 'Cập nhật mẫu website thành công!' : 'Thêm mẫu website mới thành công!')
            setShowTemplateModal(false)
            fetchTemplates()
            fetchCategories()
        } catch (error: any) {
            console.error('Submit error:', error)
            toast.error(error.message || 'Lỗi khi lưu dữ liệu')
        } finally {
            setSavingTemplate(false)
        }
    }

    const handleToggleTemplateFeatured = async (item: WebsiteTemplateItem) => {
        try {
            const newStatus = !item.is_featured
            const res = await fetch(`/api/admin/portfolio/${item.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ is_featured: newStatus }),
            })
            if (!res.ok) throw new Error('Không thể cập nhật')

            setTemplates(prev =>
                prev.map(i => (i.id === item.id ? { ...i, is_featured: newStatus } : i))
            )
            toast.success(newStatus ? 'Đã bật hiển thị trên Trang chủ' : 'Đã ẩn khỏi Trang chủ')
        } catch {
            toast.error('Lỗi khi đổi trạng thái hiển thị')
        }
    }

    const handleToggleTemplateActive = async (item: WebsiteTemplateItem) => {
        try {
            const newStatus = !item.is_active
            const res = await fetch(`/api/admin/portfolio/${item.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ is_active: newStatus }),
            })
            if (!res.ok) throw new Error('Không thể cập nhật')

            setTemplates(prev =>
                prev.map(i => (i.id === item.id ? { ...i, is_active: newStatus } : i))
            )
            toast.success(newStatus ? 'Đã bật hoạt động mẫu website' : 'Đã tạm tắt mẫu website')
        } catch {
            toast.error('Lỗi khi đổi trạng thái kích hoạt')
        }
    }

    // ==================== CATEGORY ACTIONS ====================
    const handleCategoryNameChange = (val: string) => {
        const newForm = { ...categoryForm, name: val }
        if (!editingCategoryId) {
            const autoKey = val
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[đĐ]/g, 'd')
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '')
            newForm.key_name = autoKey
        }
        setCategoryForm(newForm)
    }

    const openCreateCategoryModal = () => {
        setEditingCategoryId(null)
        setCategoryForm({
            ...defaultCategoryForm,
            display_order: categories.length + 1,
        })
        setShowCategoryModal(true)
    }

    const openEditCategoryModal = (cat: CategoryItem) => {
        setEditingCategoryId(cat.id)
        setCategoryForm({ ...cat })
        setShowCategoryModal(true)
    }

    const handleSubmitCategory = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!categoryForm.name || !categoryForm.key_name) {
            toast.error('Vui lòng nhập Tên danh mục và Mã định danh (Key)')
            return
        }

        setSavingCategory(true)
        try {
            const url = editingCategoryId ? `/api/admin/categories/${editingCategoryId}` : '/api/admin/categories'
            const method = editingCategoryId ? 'PUT' : 'POST'

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(categoryForm),
            })

            const json = await res.json()
            if (!res.ok) throw new Error(json.error || 'Có lỗi xảy ra')

            toast.success(editingCategoryId ? 'Cập nhật danh mục thành công!' : 'Thêm danh mục mới thành công!')
            setShowCategoryModal(false)
            fetchCategories()
        } catch (error: any) {
            console.error('Submit category error:', error)
            toast.error(error.message || 'Lỗi khi lưu danh mục')
        } finally {
            setSavingCategory(false)
        }
    }

    const handleToggleCategoryActive = async (cat: CategoryItem) => {
        try {
            const newStatus = !cat.is_active
            const res = await fetch(`/api/admin/categories/${cat.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ is_active: newStatus }),
            })
            if (!res.ok) throw new Error('Không thể cập nhật')

            setCategories(prev =>
                prev.map(c => (c.id === cat.id ? { ...c, is_active: newStatus } : c))
            )
            toast.success(newStatus ? `Đã kích hoạt danh mục "${cat.name}"` : `Đã tắt danh mục "${cat.name}"`)
        } catch {
            toast.error('Lỗi khi đổi trạng thái danh mục')
        }
    }

    const handleToggleCategoryHome = async (cat: CategoryItem) => {
        try {
            const newStatus = !cat.show_on_home
            const res = await fetch(`/api/admin/categories/${cat.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ show_on_home: newStatus }),
            })
            if (!res.ok) throw new Error('Không thể cập nhật')

            setCategories(prev =>
                prev.map(c => (c.id === cat.id ? { ...c, show_on_home: newStatus } : c))
            )
            toast.success(newStatus ? `Đã bật hiển thị "${cat.name}" trên thanh lọc Trang chủ` : `Đã ẩn "${cat.name}" khỏi thanh lọc Trang chủ`)
        } catch {
            toast.error('Lỗi khi đổi trạng thái hiển thị trang chủ')
        }
    }

    // ==================== DELETE HANDLING ====================
    const handleDeleteTemplate = (item: WebsiteTemplateItem) => {
        setDeleteModal({
            isOpen: true,
            type: 'template',
            id: item.id,
            title: item.title,
            message: 'Mẫu website này sẽ bị xóa khỏi hệ thống và không còn xuất hiện trên Trang chủ cũng như trang Mẫu Website.',
        })
    }

    const handleDeleteCategory = (cat: CategoryItem) => {
        const count = cat.template_count || 0
        setDeleteModal({
            isOpen: true,
            type: 'category',
            id: cat.id,
            title: cat.name,
            message: count > 0 
                ? `CẢNH BÁO: Hiện có ${count} mẫu website đang thuộc danh mục này. Nếu xóa, các mẫu website đó sẽ mất liên kết danh mục!`
                : 'Bạn có chắc chắn muốn xóa danh mục này?',
        })
    }

    const confirmDelete = async () => {
        if (!deleteModal.id) return
        setIsDeleting(true)
        try {
            if (deleteModal.type === 'template') {
                const res = await fetch(`/api/admin/portfolio/${deleteModal.id}`, { method: 'DELETE' })
                if (!res.ok) throw new Error('Lỗi khi xóa mẫu website')
                setTemplates(prev => prev.filter(i => i.id !== deleteModal.id))
                toast.success(`Đã xóa "${deleteModal.title}" thành công!`)
                fetchCategories()
            } else {
                const res = await fetch(`/api/admin/categories/${deleteModal.id}`, { method: 'DELETE' })
                if (!res.ok) throw new Error('Lỗi khi xóa danh mục')
                setCategories(prev => prev.filter(c => c.id !== deleteModal.id))
                toast.success(`Đã xóa danh mục "${deleteModal.title}" thành công!`)
            }
            setDeleteModal({ isOpen: false, type: 'template', id: null, title: '' })
        } catch (error: any) {
            toast.error(error.message || 'Lỗi khi xóa dữ liệu')
        } finally {
            setIsDeleting(false)
        }
    }

    // ==================== FILTER LOGIC ====================
    const filteredTemplates = templates.filter(item => {
        const matchesSearch =
            !searchTemplate ||
            item.title.toLowerCase().includes(searchTemplate.toLowerCase()) ||
            item.slug.toLowerCase().includes(searchTemplate.toLowerCase()) ||
            item.category_label.toLowerCase().includes(searchTemplate.toLowerCase())
        const matchesCategory =
            filterCategory === 'all' ||
            item.category === filterCategory ||
            item.category_id === filterCategory
        const matchesStatus =
            filterStatus === 'all' ||
            (filterStatus === 'featured' && item.is_featured) ||
            (filterStatus === 'not_featured' && !item.is_featured) ||
            (filterStatus === 'active' && item.is_active) ||
            (filterStatus === 'inactive' && !item.is_active)
        return matchesSearch && matchesCategory && matchesStatus
    })

    const filteredCategories = categories.filter(c => {
        return (
            !searchCategory ||
            c.name.toLowerCase().includes(searchCategory.toLowerCase()) ||
            c.key_name.toLowerCase().includes(searchCategory.toLowerCase()) ||
            (c.description && c.description.toLowerCase().includes(searchCategory.toLowerCase()))
        )
    })

    return (
        <div className="space-y-6 overflow-x-hidden">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        CRM Quản Trị Website & Danh Mục
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Quản lý toàn diện các mẫu website và danh mục ngành nghề, tùy chỉnh bật/tắt hiển thị trên <strong>Trang chủ (1000+ Dự án tiêu biểu)</strong> và trang <strong>Mẫu Website</strong>.
                    </p>
                </div>
                <div className="flex items-center gap-3 self-start sm:self-auto">
                    {activeTab === 'templates' ? (
                        <button
                            onClick={openCreateTemplateModal}
                            className="inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg hover:shadow-lg transition-all gap-2 cursor-pointer text-sm shadow-sm"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Thêm Mẫu Website Mới
                        </button>
                    ) : (
                        <button
                            onClick={openCreateCategoryModal}
                            className="inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium rounded-lg hover:shadow-lg transition-all gap-2 cursor-pointer text-sm shadow-sm"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Thêm Danh Mục Mới
                        </button>
                    )}
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-200 bg-white rounded-t-xl px-2 pt-2 gap-2 shadow-xs overflow-x-auto no-scrollbar">
                <button
                    onClick={() => setActiveTab('templates')}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-3 font-semibold text-xs sm:text-sm rounded-t-lg transition-all cursor-pointer border-b-2 whitespace-nowrap shrink-0 ${
                        activeTab === 'templates'
                            ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                            : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                    </svg>
                    Quản Lý Mẫu Website
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                        activeTab === 'templates' ? 'bg-blue-200 text-blue-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                        {templates.length}
                    </span>
                </button>

                <button
                    onClick={() => setActiveTab('categories')}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-3 font-semibold text-xs sm:text-sm rounded-t-lg transition-all cursor-pointer border-b-2 whitespace-nowrap shrink-0 ${
                        activeTab === 'categories'
                            ? 'border-purple-600 text-purple-600 bg-purple-50/50'
                            : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Quản Lý Danh Mục (Categories)
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                        activeTab === 'categories' ? 'bg-purple-200 text-purple-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                        {categories.length}
                    </span>
                </button>
            </div>

            {/* ======================================================== */}
            {/* TAB 1: QUẢN LÝ MẪU WEBSITE                               */}
            {/* ======================================================== */}
            {activeTab === 'templates' && (
                <div className="space-y-6">
                    {/* Quick Stats Banner */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Tổng số mẫu</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{templates.length}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">Bật Trang Chủ</p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">
                                {templates.filter(i => i.is_featured).length}
                            </p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Đang Hoạt Động</p>
                            <p className="text-2xl font-bold text-blue-600 mt-1">
                                {templates.filter(i => i.is_active).length}
                            </p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider">Tạm Ẩn / Tắt</p>
                            <p className="text-2xl font-bold text-amber-600 mt-1">
                                {templates.filter(i => !i.is_active || !i.is_featured).length}
                            </p>
                        </div>
                    </div>

                    {/* Filter & Search Bar */}
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1">
                            <svg className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Tìm kiếm mẫu website theo tên, slug, từ khóa..."
                                value={searchTemplate}
                                onChange={e => setSearchTemplate(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 text-sm shadow-xs"
                            />
                        </div>
                        <select
                            value={filterCategory}
                            onChange={e => setFilterCategory(e.target.value)}
                            className="px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 text-sm shadow-xs"
                        >
                            <option value="all">Tất cả danh mục ({templates.length})</option>
                            {categories.map(c => (
                                <option key={c.id} value={c.key_name}>
                                    {c.name} ({c.template_count ?? 0})
                                </option>
                            ))}
                        </select>
                        <select
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                            className="px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 text-sm shadow-xs"
                        >
                            <option value="all">Tất cả trạng thái</option>
                            <option value="featured">Hiện ở Trang chủ (1000+ Dự án)</option>
                            <option value="not_featured">Ẩn khỏi Trang chủ</option>
                            <option value="active">Đang kích hoạt</option>
                            <option value="inactive">Đang tạm tắt</option>
                        </select>
                    </div>

                    {/* Templates Table */}
                    {loadingTemplates ? (
                        <div className="flex items-center justify-center h-64 bg-white rounded-xl border border-slate-200 shadow-xs">
                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                        </div>
                    ) : filteredTemplates.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-slate-500 font-medium">Không tìm thấy mẫu website nào phù hợp.</p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-slate-600">
                                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                                        <tr>
                                            <th className="px-4 py-3.5 w-14 text-center">STT</th>
                                            <th className="px-4 py-3.5 w-24">Mockup</th>
                                            <th className="px-4 py-3.5">Tên Dự Án & Slug</th>
                                            <th className="px-4 py-3.5">Danh Mục</th>
                                            <th className="px-4 py-3.5 text-center">Bật Trang Chủ</th>
                                            <th className="px-4 py-3.5 text-center">Trạng Thái</th>
                                            <th className="px-4 py-3.5">Giá / Thời Gian</th>
                                            <th className="px-4 py-3.5 text-right">Thao Tác</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {filteredTemplates.map((item, index) => (
                                            <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                                                <td className="px-4 py-3 text-center text-slate-400 font-mono text-xs">
                                                    {item.display_order ?? index + 1}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="w-16 h-20 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0 relative">
                                                        <img
                                                            src={item.image}
                                                            alt={item.title}
                                                            className="w-full h-full object-cover object-top"
                                                            onError={e => {
                                                                (e.target as HTMLElement).style.display = 'none'
                                                            }}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <p className="font-semibold text-slate-900 line-clamp-1">
                                                        {item.title}
                                                    </p>
                                                    <a
                                                        href={`/mau-website/${item.slug}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-xs text-blue-600 hover:underline font-mono inline-flex items-center gap-1 mt-0.5"
                                                    >
                                                        /mau-website/{item.slug}
                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                        </svg>
                                                    </a>
                                                    {item.description && (
                                                        <p className="text-xs text-slate-400 line-clamp-1 mt-1">
                                                            {item.description}
                                                        </p>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                                                        {item.category_label || item.category}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <button
                                                        onClick={() => handleToggleTemplateFeatured(item)}
                                                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                                                            item.is_featured
                                                                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                                                : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                                                        }`}
                                                        title="Click để bật hoặc tắt hiển thị ở thanh trượt 1000+ Dự án tiêu biểu trên Trang chủ"
                                                    >
                                                        {item.is_featured ? '✓ Hiện Trang Chủ' : '✕ Đang Ẩn'}
                                                    </button>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <button
                                                        onClick={() => handleToggleTemplateActive(item)}
                                                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                                                            item.is_active
                                                                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                                                : 'bg-red-100 text-red-500 hover:bg-red-200'
                                                        }`}
                                                        title="Click để bật/tắt toàn hệ thống"
                                                    >
                                                        {item.is_active ? '● Hoạt Động' : '○ Tạm Tắt'}
                                                    </button>
                                                </td>
                                                <td className="px-4 py-3 text-xs">
                                                    <p className="font-semibold text-slate-800">{item.price}</p>
                                                    <p className="text-slate-400 mt-0.5">{item.time}</p>
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="flex items-center justify-end gap-1.5">
                                                        <button
                                                            onClick={() => openEditTemplateModal(item)}
                                                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                                                            title="Chỉnh sửa chi tiết"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteTemplate(item)}
                                                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                                            title="Xóa dự án"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ======================================================== */}
            {/* TAB 2: QUẢN LÝ DANH MỤC (CATEGORIES)                     */}
            {/* ======================================================== */}
            {activeTab === 'categories' && (
                <div className="space-y-6">
                    {/* Quick Stats Categories */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Tổng danh mục</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{categories.length}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">Hiện trên Thanh Lọc Trang Chủ</p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">
                                {categories.filter(c => c.show_on_home).length}
                            </p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-purple-600 font-semibold uppercase tracking-wider">Đang Kích Hoạt</p>
                            <p className="text-2xl font-bold text-purple-600 mt-1">
                                {categories.filter(c => c.is_active).length}
                            </p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Tạm Tắt</p>
                            <p className="text-2xl font-bold text-slate-500 mt-1">
                                {categories.filter(c => !c.is_active).length}
                            </p>
                        </div>
                    </div>

                    {/* Search Category */}
                    <div className="flex gap-3">
                        <div className="relative flex-1">
                            <svg className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Tìm kiếm danh mục theo tên, mã key..."
                                value={searchCategory}
                                onChange={e => setSearchCategory(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white text-slate-900 text-sm shadow-xs"
                            />
                        </div>
                    </div>

                    {/* Categories Table */}
                    {loadingCategories ? (
                        <div className="flex items-center justify-center h-64 bg-white rounded-xl border border-slate-200 shadow-xs">
                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600"></div>
                        </div>
                    ) : filteredCategories.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-xl border border-slate-200 shadow-xs">
                            <p className="text-slate-500 font-medium">Chưa có danh mục nào.</p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-slate-600">
                                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                                        <tr>
                                            <th className="px-4 py-3.5 w-16 text-center">Thứ Tự</th>
                                            <th className="px-4 py-3.5">Tên Danh Mục & Key</th>
                                            <th className="px-4 py-3.5">Mô Tả Ngắn</th>
                                            <th className="px-4 py-3.5 text-center">Số Mẫu Web</th>
                                            <th className="px-4 py-3.5 text-center">Hiện Thanh Lọc Trang Chủ</th>
                                            <th className="px-4 py-3.5 text-center">Trạng Thái</th>
                                            <th className="px-4 py-3.5 text-right">Thao Tác</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {filteredCategories.map((cat, idx) => (
                                            <tr key={cat.id} className="hover:bg-slate-50/80 transition-colors">
                                                <td className="px-4 py-3 text-center text-slate-400 font-mono text-xs">
                                                    {cat.display_order ?? idx + 1}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <p className="font-semibold text-slate-900">{cat.name}</p>
                                                    <p className="text-xs text-purple-600 font-mono mt-0.5">
                                                        key: {cat.key_name}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3 text-xs text-slate-500 max-w-xs truncate">
                                                    {cat.description || 'Chưa có mô tả'}
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                                                        {cat.template_count ?? 0} mẫu
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <button
                                                        onClick={() => handleToggleCategoryHome(cat)}
                                                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                                                            cat.show_on_home
                                                                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                                                : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                                                        }`}
                                                        title="Bật/Tắt hiển thị nút danh mục này trên thanh lọc của mục 1000+ Dự án tiêu biểu"
                                                    >
                                                        {cat.show_on_home ? '✓ Hiện Trang Chủ' : '✕ Ẩn Trang Chủ'}
                                                    </button>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <button
                                                        onClick={() => handleToggleCategoryActive(cat)}
                                                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                                                            cat.is_active
                                                                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                                                : 'bg-red-100 text-red-500 hover:bg-red-200'
                                                        }`}
                                                        title="Bật/Tắt danh mục này trên toàn bộ hệ thống"
                                                    >
                                                        {cat.is_active ? '● Đang Bật' : '○ Đang Tắt'}
                                                    </button>
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="flex items-center justify-end gap-1.5">
                                                        <button
                                                            onClick={() => openEditCategoryModal(cat)}
                                                            className="p-1.5 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer"
                                                            title="Sửa danh mục"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteCategory(cat)}
                                                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                                            title="Xóa danh mục"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ======================================================== */}
            {/* MODAL THÊM / SỬA MẪU WEBSITE                             */}
            {/* ======================================================== */}
            {showTemplateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
                    <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col my-auto">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                            <h2 className="text-lg font-bold text-slate-900">
                                {editingTemplateId ? 'Chỉnh Sửa Mẫu Website' : 'Thêm Mẫu Website Mới'}
                            </h2>
                            <button onClick={() => setShowTemplateModal(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmitTemplate} className="flex-1 overflow-y-auto p-6 space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Tên dự án / Mẫu Website <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={templateForm.title || ''}
                                        onChange={e => handleTemplateTitleChange(e.target.value)}
                                        placeholder="Ví dụ: Website Mỹ Phẩm Cao Cấp - GC Nature"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Đường dẫn Slug <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={templateForm.slug || ''}
                                        onChange={e => setTemplateForm({ ...templateForm, slug: e.target.value })}
                                        placeholder="website-my-pham-cao-cap"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Danh mục ngành nghề <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={templateForm.category || categories[0]?.key_name || 'selling'}
                                        onChange={e => {
                                            const cat = categories.find(c => c.key_name === e.target.value)
                                            setTemplateForm({
                                                ...templateForm,
                                                category: e.target.value,
                                                category_id: cat?.key_name || e.target.value,
                                                category_label: cat?.name || 'Bán hàng',
                                            })
                                        }}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                    >
                                        {categories.map(c => (
                                            <option key={c.id} value={c.key_name}>
                                                {c.name} ({c.key_name})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        URL Ảnh Mockup Thumbnail <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={templateForm.image || ''}
                                        onChange={e => setTemplateForm({ ...templateForm, image: e.target.value })}
                                        placeholder="/projects/mockup-gcnature.png hoặc URL ảnh online"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                                    />
                                    <p className="text-xs text-slate-400 mt-1">
                                        Có thể dùng ảnh có sẵn trong thư mục public như <code>/projects/mockup-gcnature.png</code> hoặc URL ảnh online.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Giá hiển thị
                                    </label>
                                    <input
                                        type="text"
                                        value={templateForm.price || ''}
                                        onChange={e => setTemplateForm({ ...templateForm, price: e.target.value })}
                                        placeholder="Liên hệ"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Thời gian hoàn thành
                                    </label>
                                    <input
                                        type="text"
                                        value={templateForm.time || ''}
                                        onChange={e => setTemplateForm({ ...templateForm, time: e.target.value })}
                                        placeholder="3-5 ngày"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Thứ tự hiển thị
                                    </label>
                                    <input
                                        type="number"
                                        value={templateForm.display_order ?? 0}
                                        onChange={e => setTemplateForm({ ...templateForm, display_order: parseInt(e.target.value, 10) || 0 })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Demo URL
                                    </label>
                                    <input
                                        type="text"
                                        value={templateForm.demo_url || ''}
                                        onChange={e => setTemplateForm({ ...templateForm, demo_url: e.target.value })}
                                        placeholder="/mau-website/[slug] hoặc link website thực tế"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Mô tả dự án
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={templateForm.description || ''}
                                        onChange={e => setTemplateForm({ ...templateForm, description: e.target.value })}
                                        placeholder="Giới thiệu điểm nổi bật của mẫu website..."
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Tính năng nổi bật (Mỗi dòng một tính năng)
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={featuresInput}
                                        onChange={e => setFeaturesInput(e.target.value)}
                                        placeholder="Tặng tên miền quốc tế .com&#10;Tặng Hosting 4 GB&#10;Tối ưu SEO On-page"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                        Tags (cách nhau bởi dấu phẩy)
                                    </label>
                                    <input
                                        type="text"
                                        value={tagsInput}
                                        onChange={e => setTagsInput(e.target.value)}
                                        placeholder="E-commerce, Modern, Responsive"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="sm:col-span-2 space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={Boolean(templateForm.is_featured)}
                                            onChange={e => setTemplateForm({ ...templateForm, is_featured: e.target.checked })}
                                            className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                                        />
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">
                                                Hiển thị tại mục "1000+ Dự án tiêu biểu" trên Trang chủ
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                Khi bật, mẫu website này sẽ xuất hiện trong thanh trượt 3D Coverflow ngoài trang chủ.
                                            </p>
                                        </div>
                                    </label>

                                    <label className="flex items-center gap-3 cursor-pointer pt-2 border-t border-slate-200">
                                        <input
                                            type="checkbox"
                                            checked={Boolean(templateForm.is_active)}
                                            onChange={e => setTemplateForm({ ...templateForm, is_active: e.target.checked })}
                                            className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                                        />
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">
                                                Kích hoạt hoạt động toàn hệ thống
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                Nếu tắt, mẫu website này sẽ bị ẩn hoàn toàn khỏi cả Trang chủ và trang Mẫu Website.
                                            </p>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={() => setShowTemplateModal(false)}
                                    className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={savingTemplate}
                                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                                >
                                    {savingTemplate && (
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                    )}
                                    {editingTemplateId ? 'Cập Nhật Mẫu Website' : 'Thêm Mới'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ======================================================== */}
            {/* MODAL THÊM / SỬA DANH MỤC (CATEGORIES)                    */}
            {/* ======================================================== */}
            {showCategoryModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
                    <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col my-auto">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                            <h2 className="text-lg font-bold text-slate-900">
                                {editingCategoryId ? 'Chỉnh Sửa Danh Mục' : 'Thêm Danh Mục Mới'}
                            </h2>
                            <button onClick={() => setShowCategoryModal(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmitCategory} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                    Tên danh mục <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={categoryForm.name || ''}
                                    onChange={e => handleCategoryNameChange(e.target.value)}
                                    placeholder="Ví dụ: Bất động sản, Spa & Làm đẹp..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                    Mã định danh (Key / Slug) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={categoryForm.key_name || ''}
                                    onChange={e => setCategoryForm({ ...categoryForm, key_name: e.target.value })}
                                    placeholder="bat-dong-san"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
                                />
                                <p className="text-xs text-slate-400 mt-1">
                                    Dùng để liên kết với các mẫu website (viết liền không dấu, dùng dấu gạch ngang).
                                </p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                    Mô tả danh mục
                                </label>
                                <textarea
                                    rows={2}
                                    value={categoryForm.description || ''}
                                    onChange={e => setCategoryForm({ ...categoryForm, description: e.target.value })}
                                    placeholder="Mô tả ngành nghề này..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                                    Thứ tự hiển thị
                                </label>
                                <input
                                    type="number"
                                    value={categoryForm.display_order ?? 0}
                                    onChange={e => setCategoryForm({ ...categoryForm, display_order: parseInt(e.target.value, 10) || 0 })}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(categoryForm.show_on_home)}
                                        onChange={e => setCategoryForm({ ...categoryForm, show_on_home: e.target.checked })}
                                        className="w-5 h-5 text-purple-600 rounded border-slate-300 focus:ring-purple-500 cursor-pointer"
                                    />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900">
                                            Hiển thị trên thanh lọc Trang chủ (1000+ Dự án tiêu biểu)
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Khi bật, nút danh mục này sẽ xuất hiện trên hàng nút lọc ở trang chủ.
                                        </p>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer pt-2 border-t border-slate-200">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(categoryForm.is_active)}
                                        onChange={e => setCategoryForm({ ...categoryForm, is_active: e.target.checked })}
                                        className="w-5 h-5 text-purple-600 rounded border-slate-300 focus:ring-purple-500 cursor-pointer"
                                    />
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900">
                                            Kích hoạt danh mục
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Bật/tắt danh mục này trên toàn bộ hệ thống.
                                        </p>
                                    </div>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={() => setShowCategoryModal(false)}
                                    className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={savingCategory}
                                    className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                                >
                                    {savingCategory && (
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                    )}
                                    {editingCategoryId ? 'Cập Nhật Danh Mục' : 'Thêm Mới'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Delete Confirm */}
            <DeleteConfirmModal
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ isOpen: false, type: 'template', id: null, title: '' })}
                onConfirm={confirmDelete}
                title={deleteModal.title}
                message={deleteModal.message}
                isDeleting={isDeleting}
            />
        </div>
    )
}
