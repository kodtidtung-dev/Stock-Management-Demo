'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useProducts } from '@/hooks/useProducts'
import { useStockLogs } from '@/hooks/useStockLogs'
import { parseFraction, validateNumberInput, formatWithUnit } from '@/lib/fractions'
import { Coffee, Package, Save, LogOut, User, CheckCircle2, AlertCircle, Clock, Filter, History, ArrowLeft } from 'lucide-react'

export default function StaffPage() {
  const { user, logout } = useAuth()
  const { products, refetch: refetchProducts } = useProducts()
  const { submitStockData, loading: submitting } = useStockLogs()
  const router = useRouter()

  const [stockData, setStockData] = useState<Record<number, string>>({})
  const [stockErrors, setStockErrors] = useState<Record<number, string>>({})
  const [notes, setNotes] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('ทั้งหมด')

  // Redirect if not staff or owner
  useEffect(() => {
    if (user && user.role !== 'STAFF' && user.role !== 'OWNER') {
      router.push('/dashboard')
    }
  }, [user, router])

  const handleInputChange = (productId: number, value: string) => {
    setStockData(prev => ({
      ...prev,
      [productId]: value
    }))

    // Validate input for fractions
    if (value.trim() === '') {
      setStockErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[productId]
        return newErrors
      })
      return
    }

    const validation = validateNumberInput(value)
    setStockErrors(prev => ({
      ...prev,
      [productId]: validation.isValid ? '' : (validation.error || 'รูปแบบไม่ถูกต้อง')
    }))
  }

  const getCurrentDate = () => {
    const today = new Date()
    return today.toLocaleDateString('th-TH', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('th-TH', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const getStockStatus = (currentValue: string, minStock: number) => {
    if (currentValue === '') return 'empty'

    const parseResult = parseFraction(currentValue)
    if (!parseResult.isValid) return 'error'

    const value = parseResult.value
    if (value === 0) return 'out'
    if (value <= minStock) return 'low'
    return 'ok'
  }

  const getStockIcon = (status: string) => {
    switch (status) {
      case 'ok': return <CheckCircle2 className="w-5 h-5 text-white" />
      case 'low': return <AlertCircle className="w-5 h-5 text-white" />
      case 'out': return <AlertCircle className="w-5 h-5 text-white" />
      default: return <Package className="w-5 h-5 text-white" />
    }
  }

  const getInputBorderColor = (status: string) => {
    switch (status) {
      case 'ok': return 'border-black focus:border-black focus:ring-black'
      case 'low': return 'border-yellow-400 focus:border-yellow-500 focus:ring-yellow-500'
      case 'out': return 'border-red-500 focus:border-red-600 focus:ring-red-600'
      case 'error': return 'border-red-500 focus:border-red-600 focus:ring-red-600'
      default: return 'border-gray-300 focus:border-black focus:ring-black'
    }
  }

  const handleSave = async () => {
    // Validate that at least some fields are filled
    const filledItems = Object.entries(stockData).filter(([, value]) => value !== '')
    if (filledItems.length === 0) {
      alert('กรุณากรอกข้อมูลอย่างน้อย 1 รายการ')
      return
    }

    // Validate all inputs before saving
    const invalidItems = filledItems.filter(([, value]) => {
      const parseResult = parseFraction(value)
      return !parseResult.isValid
    })

    if (invalidItems.length > 0) {
      alert('กรุณาแก้ไขข้อมูลที่ไม่ถูกต้องก่อนบันทึก')
      return
    }

    // Prepare data for API
    const today = new Date().toISOString().split('T')[0]
    const stockDataArray = filledItems.map(([productId, value]) => {
      const parseResult = parseFraction(value)
      return {
        productId: parseInt(productId),
        quantityRemaining: parseResult.value
      }
    })

    const result = await submitStockData(today, stockDataArray, notes)

    if (result.success) {
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)

      // Show warning if there were partial errors
      if (result.error) {
        alert('⚠️ ' + result.error)
      }

      // Refresh products to get updated stock levels
      refetchProducts()
      // Reset form
      setStockData({})
      setStockErrors({})
      setNotes('')
    } else {
      // Show detailed error message
      const errorMessage = result.error || 'กรุณาลองใหม่'
      alert('❌ เกิดข้อผิดพลาด: ' + errorMessage)
      console.error('Stock submission error:', result)
    }
  }

  // Count only valid entries
  const completedCount = Object.entries(stockData).filter(([, value]) => {
    if (value === '') return false
    const parseResult = parseFraction(value)
    return parseResult.isValid
  }).length
  const totalCount = products.filter(p => p.active).length

  // Get all categories for filter dropdown
  const allCategories = ['ทั้งหมด', ...Array.from(new Set(
    products.filter(p => p.active).map(p => p.category?.name || 'ไม่มีหมวดหมู่')
  )).sort((a, b) => {
    if (a === 'ไม่มีหมวดหมู่') return 1
    if (b === 'ไม่มีหมวดหมู่') return -1
    return a.localeCompare(b, 'th')
  })]

  // Filter products based on selected category
  const filteredProducts = products.filter(p => {
    if (!p.active) return false
    if (selectedCategory === 'ทั้งหมด') return true
    const productCategory = p.category?.name || 'ไม่มีหมวดหมู่'
    return productCategory === selectedCategory
  })

  // Group filtered products by category
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    const categoryName = product.category?.name || 'ไม่มีหมวดหมู่'
    if (!acc[categoryName]) {
      acc[categoryName] = []
    }
    acc[categoryName].push(product)
    return acc
  }, {} as Record<string, typeof products>)

  // Sort categories alphabetically, but put "ไม่มีหมวดหมู่" at the end
  const sortedCategoryNames = Object.keys(groupedProducts).sort((a, b) => {
    if (a === 'ไม่มีหมวดหมู่') return 1
    if (b === 'ไม่มีหมวดหมู่') return -1
    return a.localeCompare(b, 'th')
  })

  // Update completed count based on filtered products
  const filteredCompletedCount = Object.entries(stockData).filter(([productId, value]) => {
    const product = products.find(p => p.id === parseInt(productId))
    if (!product || !filteredProducts.includes(product) || value === '') return false
    const parseResult = parseFraction(value)
    return parseResult.isValid
  }).length
  
  const filteredTotalCount = filteredProducts.length

  if (!user) {
    return <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Subtle Animated Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header - Black & White Theme */}
      <div className="relative bg-black border-b-2 border-white/20 sticky top-0 z-10 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/10 animate-pulse"></div>

        <div className="relative px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">อัปเดตสต็อก</h1>
                <p className="text-sm sm:text-base text-white font-medium">{getCurrentDate()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {/* Back to Dashboard button - Only for OWNER */}
              {user.role === 'OWNER' && (
                <button
                  onClick={() => router.push('/dashboard')}
                  className="p-2 bg-white hover:bg-gray-200 rounded-xl transition-all duration-300 border-2 border-white hover:scale-110 active:scale-95"
                  title="กลับไปหน้า Dashboard"
                >
                  <ArrowLeft className="w-5 h-5 text-black" />
                </button>
              )}

              <button
                onClick={() => router.push('/stock-history')}
                className="p-2 bg-white hover:bg-gray-200 rounded-xl transition-all duration-300 border-2 border-white hover:scale-110 active:scale-95"
                title="ดูประวัติและแก้ไขสต็อก"
              >
                <History className="w-5 h-5 text-black" />
              </button>
              <button
                onClick={logout}
                className="p-2 bg-white hover:bg-gray-200 rounded-xl transition-all duration-300 border-2 border-white hover:scale-110 active:scale-95"
              >
                <LogOut className="w-5 h-5 text-black" />
              </button>
            </div>
          </div>

          {/* Category Filter - Black & White Theme */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/20">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <Filter className="w-4 h-4 text-black" />
                </div>
                <span className="text-sm sm:text-base text-white font-semibold">กรองตามหมวดหมู่:</span>
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-white text-black text-sm sm:text-base rounded-xl border-2 border-white focus:outline-none focus:ring-2 focus:ring-white font-semibold hover:bg-gray-200 transition-all duration-300 cursor-pointer"
              >
                {allCategories.map((category) => (
                  <option key={category} value={category} className="bg-white text-black">
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Progress Bar - Black & White Theme */}
          <div className="mt-4 bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm sm:text-base text-white font-semibold">
                ความคืบหน้า {selectedCategory !== 'ทั้งหมด' && `(${selectedCategory})`}
              </span>
              <span className="text-sm sm:text-lg font-extrabold text-black bg-white px-3 py-1 rounded-full border-2 border-white">
                {selectedCategory === 'ทั้งหมด' ? `${completedCount}/${totalCount}` : `${filteredCompletedCount}/${filteredTotalCount}`}
              </span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden border border-white/30">
              <div
                className="bg-white h-3 rounded-full transition-all duration-500 shadow-lg"
                style={{
                  width: selectedCategory === 'ทั้งหมด'
                    ? `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`
                    : `${filteredTotalCount > 0 ? (filteredCompletedCount / filteredTotalCount) * 100 : 0}%`
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Items - Grouped by Category */}
      <div className="relative p-4 space-y-6">
        {sortedCategoryNames.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border-2 border-black shadow-xl">
            <div className="w-16 h-16 mx-auto mb-4 bg-black rounded-2xl flex items-center justify-center">
              <Package className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-extrabold text-black mb-2 tracking-tight">
              ไม่พบสินค้าในหมวดหมู่ &quot;{selectedCategory}&quot;
            </h3>
            <p className="text-black font-semibold">
              ลองเลือกหมวดหมู่อื่น หรือเลือก &quot;ทั้งหมด&quot; เพื่อดูสินค้าทั้งหมด
            </p>
          </div>
        ) : (
          sortedCategoryNames.map((categoryName) => (
          <div key={categoryName} className="space-y-4">
            {/* Category Header - Black & White Theme */}
            <div className="relative flex items-center mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
              </div>
              <div className="relative mx-auto">
                <div className="bg-white px-6 py-3 rounded-2xl shadow-xl border-2 border-white">
                  <h2 className="text-lg sm:text-xl font-extrabold text-black tracking-tight">
                    {categoryName}
                  </h2>
                </div>
              </div>
            </div>

            {/* Products in this category - Modern Cards */}
            <div className="space-y-3 sm:space-y-4">
              {groupedProducts[categoryName].map((product) => {
                const currentValue = stockData[product.id] || ''
                const status = getStockStatus(currentValue, product.minimumStock)
                return (
                  <div key={product.id} className="group bg-white rounded-2xl p-4 sm:p-5 border-2 border-black shadow-lg hover:shadow-2xl hover:border-gray-700 transition-all duration-300 hover:scale-[1.01]">
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-xl flex items-center justify-center border-2 border-black group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          {getStockIcon(status)}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-extrabold text-black text-base sm:text-lg mb-2 tracking-tight truncate">{product.name}</h3>
                        <p className="text-xs sm:text-sm text-black mb-3 font-semibold">
                          หน่วย: {product.unit} • ขั้นต่ำ: {formatWithUnit(product.minimumStock, product.unit)}
                          {product.currentStock > 0 && (
                            <span className="ml-2">• เหลือเดิม: {formatWithUnit(product.currentStock, product.unit)}</span>
                          )}
                        </p>

                        <div className="relative">
                          <input
                            type="text"
                            value={currentValue}
                            onChange={(e) => handleInputChange(product.id, e.target.value)}
                            className={`w-full px-4 py-3 sm:py-4 border-2 rounded-2xl text-base sm:text-lg font-extrabold text-center transition-all duration-300 outline-none bg-gray-50 text-black placeholder-gray-400 focus:shadow-lg hover:bg-white ${getInputBorderColor(status)}`}
                            placeholder="กรุณาระบุจำนวน"
                          />

                          {/* Error message */}
                          {stockErrors[product.id] && (
                            <p className="mt-2 text-xs sm:text-sm text-red-600 text-left font-semibold bg-red-50 px-3 py-2 rounded-lg border border-red-200">
                              ⚠️ {stockErrors[product.id]}
                            </p>
                          )}

                          {/* Status indicator */}
                          {currentValue !== '' && !stockErrors[product.id] && (
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                              {status === 'low' && (
                                <div className="bg-yellow-400 text-black text-xs sm:text-sm px-3 py-1.5 rounded-full font-extrabold shadow-lg border-2 border-yellow-400">
                                  ใกล้หมด
                                </div>
                              )}
                              {status === 'out' && (
                                <div className="bg-red-600 text-white text-xs sm:text-sm px-3 py-1.5 rounded-full font-extrabold shadow-lg border-2 border-red-600">
                                  หมดแล้ว
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          ))
        )}
      </div>

      {/* Notes Section - Black & White Theme */}
      <div className="p-4">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-black shadow-lg">
          <div className="flex items-center space-x-2 mb-3">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <label className="block text-sm sm:text-base font-extrabold text-black tracking-tight">
              หมายเหตุเพิ่มเติม (ไม่บังคับ)
            </label>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-3 border-2 border-black rounded-2xl focus:ring-2 focus:ring-black focus:border-black transition-all duration-300 outline-none resize-none bg-gray-50 text-black placeholder-gray-400 font-medium hover:bg-white"
            rows={3}
            placeholder="เช่น มีของเสียหาย, พบของเพิ่มในตู้เย็น..."
          />
        </div>
      </div>

      {/* Bottom Action Bar - Black & White Theme */}
      <div className="sticky bottom-0 bg-black border-t-2 border-white/20 p-4 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-white font-semibold bg-white/10 backdrop-blur-sm px-3 py-2 rounded-xl border border-white/20">
            <Clock className="w-4 h-4" />
            <span>อัปเดตล่าสุด: {getCurrentTime()}</span>
          </div>
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-white font-semibold bg-white/10 backdrop-blur-sm px-3 py-2 rounded-xl border border-white/20">
            <User className="w-4 h-4" />
            <span>{user.name}</span>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={submitting || completedCount === 0}
          className="w-full bg-white text-black py-4 px-6 rounded-2xl font-extrabold text-base sm:text-lg hover:bg-gray-200 focus:ring-4 focus:ring-white/50 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-white tracking-tight shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95"
        >
          {submitting ? (
            <>
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              <span>กำลังบันทึก...</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>บันทึกข้อมูล ({completedCount}/{totalCount})</span>
            </>
          )}
        </button>
      </div>

      {/* Success Toast - Black & White Theme */}
      {showSuccess && (
        <div className="fixed top-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 bg-white text-black p-4 sm:p-5 rounded-2xl shadow-2xl z-50 flex items-center space-x-3 border-2 border-black animate-in slide-in-from-top-4 fade-in duration-300">
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-extrabold text-base sm:text-lg">บันทึกสำเร็จ!</p>
            <p className="text-sm font-semibold text-gray-700">ข้อมูลสต็อกได้รับการอัปเดตแล้ว</p>
          </div>
        </div>
      )}
    </div>
  )
}

