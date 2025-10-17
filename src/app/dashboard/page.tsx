"use client";

import React, { useState, useMemo, useCallback } from "react";
import {
  AlertTriangle,
  CheckCircle,
  Package,
  TrendingDown,
  Calendar,
  Clock,
  User,
  LogOut,
  RefreshCw,
  Bell,
  BarChart3,
  ShoppingCart,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import { useDashboard } from "@/hooks/useDashboard";
import { useDashboardSync } from "@/hooks/useBackgroundSync";
import { useAuth } from "@/contexts/AuthContext";
import { useLogout } from "@/hooks/useLogout";
import dynamic from 'next/dynamic';

// Dynamic imports for modals - loaded only when needed
const ShoppingListModal = dynamic(() => import("../../components/ShoppingListModal"), {
  ssr: false, // Don't render on server side
  loading: () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6">
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span>กำลังโหลด...</span>
        </div>
      </div>
    </div>
  ),
});

const ProductModal = dynamic(() => import("../../components/ProductModal"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6">
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span>กำลังโหลด...</span>
        </div>
      </div>
    </div>
  ),
});


const OwnerDashboard = () => {
  const { user } = useAuth();
  const { handleLogout, isLoggingOut } = useLogout();
  const { data: dashboardData, loading, error, refetch, isValidating } = useDashboard();

  // Enable background sync for dashboard
  useDashboardSync(true);

  const [showShoppingList, setShowShoppingList] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [productModalFilter, setProductModalFilter] = useState<'all' | 'ok' | 'lowStock' | 'outOfStock'>('all');
  const [productModalTitle, setProductModalTitle] = useState('');
  const [showTodayUsage, setShowTodayUsage] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);

  const handleRefresh = useCallback(async () => {
    await refetch();
  }, [refetch]);

  const openProductModal = useCallback((filter: 'all' | 'ok' | 'lowStock' | 'outOfStock', title: string) => {
    setProductModalFilter(filter);
    setProductModalTitle(title);
    setShowProductModal(true);
  }, []);

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case "OUT_OF_STOCK":
        return "bg-red-600 border border-gray-600";
      case "LOW_STOCK":
        return "bg-yellow-300 border border-gray-600";
      default:
        return "bg-white";
    }
  }, []);

  const getStatusText = useCallback((status: string) => {
    switch (status) {
      case "OUT_OF_STOCK":
        return "หมดแล้ว";
      case "LOW_STOCK":
        return "ใกล้หมด";
      default:
        return "ปกติ";
    }
  }, []);

  const getBadgeColor = useCallback((status: string) => {
    switch (status) {
      case "OUT_OF_STOCK":
        return "bg-red-600 text-white border border-gray-600";
      case "LOW_STOCK":
        return "bg-yellow-300 text-black border border-gray-600";
      default:
        return "bg-white text-white border border-gray-300";
    }
  }, []);

  // Memoize the expensive computed values
  const memoizedData = useMemo(() => {
    if (!dashboardData) return null;

    return {
      formattedDate: new Date(dashboardData.lastUpdateDate).toLocaleDateString("th-TH"),
      summaryStats: dashboardData.summary,
      hasLowStockProducts: dashboardData.lowStockProducts && dashboardData.lowStockProducts.length > 0,
      hasTodayUsage: dashboardData.todayUsage && dashboardData.todayUsage.length > 0,
    };
  }, [dashboardData]);

  // Handle error state
  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white space-y-4">
          <p className="text-lg">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
          >
            ลองใหม่
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">กำลังโหลด...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Subtle Animated Background Pattern - White Theme */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header */}
      <div className="relative bg-black border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
          {/* Mobile Layout */}
          <div className="md:hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Image
                  src="/DEVSPEC logo Black.png"
                  alt=" Logo"
                  width={80}
                  height={80}
                  className="object-contain"
                />
                <div>
                  <h1 className="text-xl font-extrabold text-white tracking-tight">Stock Dashboard</h1>
                  <p className="text-sm text-white font-medium">ภาพรวมสต็อก</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors disabled:opacity-50"
                title="ออกจากระบบ"
              >
                <LogOut className={`w-4 h-4 text-white ${isLoggingOut ? 'animate-pulse' : ''}`} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-white">
                <User className="w-3 h-3" />
                <span>{user?.name || 'ผู้ใช้'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowShoppingList(true)}
                  className="flex items-center space-x-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span className="text-sm font-semibold">อัพเดท</span>
                </button>
                <button
                  onClick={handleRefresh}
                  disabled={isValidating}
                  className="flex items-center space-x-2 px-3 py-2 bg-white hover:bg-gray-100 text-white rounded-lg transition-colors disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-3 h-3 text-black ${isValidating ? "animate-spin" : ""}`}
                  />
                  <span className="text-sm font-semibold text-black">รีเฟรช</span>
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image
                src="/DEVSPEC logo Black.png"
                alt=" Logo"
                width={90}
                height={90}
                className="object-contain"
              />
              <div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">
                  Stock Dashboard
                </h1>
                <p className="text-lg text-white font-medium">ภาพรวมสต็อกของในร้าน</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowShoppingList(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="font-semibold">รายการอัพเดท</span>
              </button>

              <button
                onClick={handleRefresh}
                disabled={isValidating}
                className="flex items-center space-x-2 px-4 py-2 bg-white hover:bg-gray-100 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-4 h-4 text-black ${isValidating ? "animate-spin" : ""}`}
                />
                <span className="text-black font-semibold">รีเฟรช</span>
              </button>

              <div className="flex items-center space-x-2 text-sm text-white">
                <User className="w-4 h-4" />
                <span>{user?.name || 'ผู้ใช้'}</span>
              </div>

              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors disabled:opacity-50"
                title="ออกจากระบบ"
              >
                <LogOut className={`w-5 h-5 text-white ${isLoggingOut ? 'animate-pulse' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-4 sm:py-6">
        {/* Mobile: 2x2 Compact Grid | Desktop: Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-6 md:grid-cols-12 gap-2 sm:gap-4 md:gap-6 mb-3 sm:mb-6">
          {/* Total Products */}
          <button
            onClick={() => openProductModal('all', 'สินค้าทั้งหมด')}
            className="group relative bg-gray-50 rounded-xl sm:rounded-2xl p-3 sm:p-6 border-2 border-gray-200 shadow-lg sm:shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:border-gray-300 transition-all duration-300 overflow-hidden col-span-1 sm:col-span-3 md:col-span-4"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
              <div className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-black rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto sm:mx-0">
                <Package className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
              </div>
              <div className="text-center sm:text-right space-y-1">
                <p className="text-xs sm:text-base text-gray-600 font-semibold">ทั้งหมด</p>
                <p className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black">
                  {memoizedData?.summaryStats.total || 0}
                </p>
              </div>
            </div>
          </button>

          {/* OK Status */}
          <button
            onClick={() => openProductModal('ok', 'สินค้าสถานะปกติ')}
            className="group relative bg-gray-50 rounded-xl sm:rounded-2xl p-3 sm:p-6 border-2 border-gray-200 shadow-lg sm:shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:border-gray-300 transition-all duration-300 overflow-hidden col-span-1 sm:col-span-3 md:col-span-3"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
              <div className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-green-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto sm:mx-0">
                <CheckCircle className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
              </div>
              <div className="text-center sm:text-right space-y-1">
                <p className="text-xs sm:text-base text-gray-600 font-semibold">ปกติ</p>
                <p className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black">
                  {memoizedData?.summaryStats.ok || 0}
                </p>
              </div>
            </div>
          </button>

          {/* Low Stock - Warning color on mobile */}
          <button
            onClick={() => openProductModal('lowStock', 'สินค้าใกล้หมด')}
            className="group relative bg-gray-50 rounded-xl sm:rounded-2xl p-3 sm:p-6 border-2 border-yellow-300 sm:border-gray-200 shadow-lg sm:shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:border-yellow-300 transition-all duration-300 overflow-hidden col-span-1 sm:col-span-3 md:col-span-5"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-50/0 via-yellow-50/50 to-yellow-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
              <div className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-yellow-400 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto sm:mx-0">
                <AlertTriangle className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
              </div>
              <div className="text-center sm:text-right space-y-1">
                <p className="text-xs sm:text-base text-gray-600 font-semibold">ใกล้หมด</p>
                <p className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black">
                  {memoizedData?.summaryStats.lowStock || 0}
                </p>
              </div>
            </div>
          </button>

          {/* Out of Stock - Danger color on mobile */}
          <button
            onClick={() => openProductModal('outOfStock', 'สินค้าหมดแล้ว')}
            className="group relative bg-gray-50 rounded-xl sm:rounded-2xl p-3 sm:p-6 border-2 border-red-300 sm:border-gray-200 shadow-lg sm:shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:border-red-300 transition-all duration-300 overflow-hidden col-span-1 sm:col-span-3 md:col-span-3"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-50/0 via-red-50/50 to-red-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
              <div className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-red-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto sm:mx-0">
                <TrendingDown className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
              </div>
              <div className="text-center sm:text-right space-y-1">
                <p className="text-xs sm:text-base text-gray-600 font-semibold">หมดแล้ว</p>
                <p className="text-2xl sm:text-4xl font-extrabold tracking-tight text-black">
                  {memoizedData?.summaryStats.outOfStock || 0}
                </p>
              </div>
            </div>
          </button>

          {/* Last Update Info - Hidden on mobile, shown on tablet+ */}
          <div className="hidden sm:block bg-gray-50 rounded-2xl p-3 sm:p-6 border-2 border-gray-200 shadow-xl hover:shadow-2xl hover:border-gray-300 transition-all duration-300 col-span-6 md:col-span-9">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm sm:text-base text-gray-800 font-medium">อัปเดตล่าสุด</p>
                  <p className="text-base sm:text-lg font-bold text-gray-900 tracking-wide">
                    {memoizedData?.formattedDate || new Date().toLocaleDateString("th-TH")}{" "}
                    เวลา {dashboardData?.lastUpdateTime || "--:--"} น.
                  </p>
                  <p className="text-sm sm:text-base text-gray-800 font-medium">
                    บันทึกโดย {dashboardData?.updatedBy || "ระบบ"}
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right flex-shrink-0">
                <div className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-black text-white text-sm sm:text-base font-semibold">
                  <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  ข้อมูลล่าสุด
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Horizontal Scroll | Desktop: Bento Grid */}
        <div className="sm:grid sm:grid-cols-6 md:grid-cols-12 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6">
          {/* Mobile: Show combined priority section */}
          <div className="sm:hidden mb-3">
            {(memoizedData?.summaryStats.lowStock || 0) > 0 || (memoizedData?.summaryStats.outOfStock || 0) > 0 ? (
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-3 border-2 border-orange-300">
                <div className="flex items-center space-x-2 mb-2">
                  <Bell className="w-5 h-5 text-orange-600 animate-pulse" />
                  <h3 className="text-base font-bold text-gray-900">⚠️ ต้องดูแล</h3>
                  <span className="ml-auto bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                    {(memoizedData?.summaryStats.lowStock || 0) + (memoizedData?.summaryStats.outOfStock || 0)}
                  </span>
                </div>

                {/* Horizontal Scrollable Alert Items */}
                <div className="flex overflow-x-auto gap-2 pb-2 -mx-1 px-1 scrollbar-hide snap-x snap-mandatory">
                  {dashboardData?.lowStockProducts?.slice(0, 5).map((product) => (
                    <div
                      key={product.id}
                      className="flex-shrink-0 w-64 snap-start bg-white rounded-lg p-3 border-2 border-gray-200"
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(product.status)}`}></div>
                        <p className="text-sm font-bold text-gray-900 truncate flex-1">{product.name}</p>
                      </div>
                      <p className="text-xs text-gray-600">
                        คงเหลือ: <span className="font-bold text-red-600">{product.currentStock}</span> {product.unit}
                      </p>
                      <p className="text-xs text-gray-600">
                        ขั้นต่ำ: {product.minStock} {product.unit}
                      </p>
                    </div>
                  ))}
                </div>

                {dashboardData?.lowStockProducts && dashboardData.lowStockProducts.length > 5 && (
                  <button
                    onClick={() => (window.location.href = "/stock-alerts")}
                    className="w-full mt-2 py-2 bg-orange-600 text-white text-sm rounded-lg font-semibold"
                  >
                    ดูทั้งหมด ({dashboardData.lowStockProducts.length})
                  </button>
                )}
              </div>
            ) : (
              <div className="bg-green-50 rounded-xl p-4 border-2 border-green-300 text-center">
                <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <p className="text-sm font-semibold text-green-800">✅ ทุกอย่างปกติดี</p>
              </div>
            )}
          </div>

          {/* Desktop: Low Stock Alerts - Takes more space */}
          <div className="hidden sm:block bg-gray-50 rounded-2xl border-2 border-gray-200 shadow-xl hover:shadow-2xl hover:border-orange-300 transition-all duration-300 col-span-6 md:col-span-7">
            <div className="p-4 sm:p-6 border-b-2 border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                    <Bell className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
                    รายการแจ้งเตือนสินค้า
                  </h2>
                  <span className="bg-gray-300 text-black text-sm px-3 py-1 rounded-full font-bold">
                    {dashboardData?.lowStockProducts?.length || 0}
                  </span>
                </div>
                
                {dashboardData?.lowStockProducts && dashboardData.lowStockProducts.length > 0 && (
                  <button
                    onClick={() => (window.location.href = "/stock-alerts")}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm rounded-lg transition-colors font-medium"
                  >
                    <span>ดูทั้งหมด</span>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {!dashboardData?.lowStockProducts ||
              dashboardData.lowStockProducts.length === 0 ? (
                <div className="text-center py-8 text-gray-600">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-gray-800" />
                  <p>ไม่มีสินค้าที่ใกล้จะหมด</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-track-gray-200 scrollbar-thumb-gray-400 hover:scrollbar-thumb-gray-600 pr-2">
                  {dashboardData.lowStockProducts.slice(0, 10).map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-3 sm:p-4 bg-gray-100 rounded-lg border border-gray-600 hover:bg-gray-200 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-3 h-3 rounded-full flex-shrink-0 ${getStatusColor(
                              product.status
                            )}`}
                          ></div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-gray-900 text-base sm:text-lg tracking-wide truncate">
                              {product.name}
                            </p>
                            <p className="text-sm sm:text-base text-gray-800 font-medium">
                              คงเหลือ: {product.currentStock} {product.unit} | 
                              ขั้นต่ำ: {product.minStock} {product.unit}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium border flex-shrink-0 ml-2 ${getBadgeColor(
                          product.status
                        )}`}
                      >
                        {getStatusText(product.status)}
                      </div>
                    </div>
                  ))}
                  
                  {dashboardData.lowStockProducts.length > 10 && (
                    <div className="text-center pt-4 border-t border-gray-700">
                      <p className="text-base text-gray-800 font-medium mb-3">
                        สินค้าทั้งหมด {dashboardData.lowStockProducts.length} รายการ
                      </p>
                      <button
                        onClick={() => (window.location.href = "/stock-alerts")}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm rounded-lg transition-colors font-medium"
                      >
                        <span>ดูรายการทั้งหมด</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Desktop: Today's Usage */}
          <div className="hidden sm:block bg-gray-50 rounded-2xl border-2 border-gray-200 shadow-xl hover:shadow-2xl hover:border-indigo-300 transition-all duration-300 col-span-6 md:col-span-5">
            <div className="p-4 sm:p-6 border-b-2 border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
                    การใช้งานวันนี้
                  </h2>
                  <span className="bg-gray-300 text-black text-sm px-3 py-1 rounded-full font-bold">
                    {dashboardData?.todayUsage?.length || 0}
                  </span>
                </div>
                
                {dashboardData?.todayUsage && dashboardData.todayUsage.length > 0 && (
                  <button
                    onClick={() => (window.location.href = "/daily-usage")}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm rounded-lg transition-colors font-medium"
                  >
                    <span>ดูทั้งหมด</span>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {!dashboardData?.todayUsage ||
              dashboardData.todayUsage.length === 0 ? (
                <div className="text-center py-8 text-gray-600">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-4 text-gray-800" />
                  <p>ยังไม่มีการใช้งานวันนี้</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-track-gray-200 scrollbar-thumb-gray-400 hover:scrollbar-thumb-gray-600 pr-2">
                  {dashboardData.todayUsage.slice(0, 10).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 sm:p-4 bg-gray-100 rounded-lg border border-gray-600 hover:bg-gray-200 transition-colors"
                    >
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-gray-900 text-base sm:text-lg tracking-wide truncate">{item.name}</p>
                          <p className="text-sm sm:text-base text-gray-800 font-medium">การใช้งานวันนี้</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p className="font-extrabold text-gray-900 text-base sm:text-lg tracking-wide">
                          {item.used} {item.unit}
                        </p>
                        <p className="text-base text-gray-800 font-medium">ใช้ไปแล้ว</p>
                      </div>
                    </div>
                  ))}
                  
                  {dashboardData.todayUsage.length > 10 && (
                    <div className="text-center pt-4 border-t border-gray-700">
                      <p className="text-base text-gray-800 font-medium mb-3">
                        รายการทั้งหมด {dashboardData.todayUsage.length} รายการ
                      </p>
                      <button
                        onClick={() => (window.location.href = "/daily-usage")}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-lg transition-colors font-medium"
                      >
                        <span>ดูรายการทั้งหมด</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile: Collapsible Today Usage */}
        <div className="sm:hidden mb-3">
          <button
            onClick={() => setShowTodayUsage(!showTodayUsage)}
            className="w-full bg-gray-50 rounded-xl p-3 border-2 border-gray-200 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-gray-900">การใช้งานวันนี้</h3>
                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full font-bold">
                  {dashboardData?.todayUsage?.length || 0}
                </span>
              </div>
              <svg
                className={`w-5 h-5 text-gray-600 transition-transform duration-300 ${showTodayUsage ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>

          {showTodayUsage && (
            <div className="mt-2 bg-gray-50 rounded-xl p-3 border-2 border-gray-200">
              {!dashboardData?.todayUsage || dashboardData.todayUsage.length === 0 ? (
                <div className="text-center py-6 text-gray-600">
                  <ShoppingCart className="w-10 h-10 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm">ยังไม่มีการใช้งานวันนี้</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {dashboardData.todayUsage.slice(0, 5).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center space-x-2 flex-1 min-w-0">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p className="text-sm font-extrabold text-gray-900">
                          {item.used} {item.unit}
                        </p>
                      </div>
                    </div>
                  ))}

                  {dashboardData.todayUsage.length > 5 && (
                    <button
                      onClick={() => (window.location.href = "/daily-usage")}
                      className="w-full mt-2 py-2 bg-indigo-600 text-white text-sm rounded-lg font-semibold"
                    >
                      ดูทั้งหมด ({dashboardData.todayUsage.length})
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Desktop: Quick Actions - Full width modern panel */}
        <div className="hidden sm:block bg-gray-50 rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-xl hover:shadow-2xl hover:border-gray-300 transition-all duration-300">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-6">
            Management Panel
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
            <button
              onClick={() => (window.location.href = "/products")}
              className="group flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <Package className="w-4 h-4 sm:w-5 sm:h-5 text-black group-hover:scale-110 transition-transform duration-300" />
              <span className="text-base sm:text-lg font-semibold text-black">ดู / จัดการสินค้า</span>
            </button>

            <button
              onClick={() => (window.location.href = "/staff")}
              className="group flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-black group-hover:scale-110 transition-transform duration-300" />
              <span className="text-base sm:text-lg font-semibold text-black">อัปเดตสต็อก</span>
            </button>

            <button
              onClick={() => (window.location.href = "/stock-history")}
              className="group flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all duration-300 border-2 border-blue-200 hover:border-blue-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-base sm:text-lg font-semibold text-blue-600">ประวัติ & แก้ไขสต็อก</span>
            </button>

            <button
              onClick={() => (window.location.href = "/weekly-report")}
              className="group flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-black group-hover:scale-110 transition-transform duration-300" />
              <span className="text-base sm:text-lg font-semibold text-black">รายงานประจำสัปดาห์</span>
            </button>

            <button
              onClick={() => (window.location.href = "/user-management")}
              className="group flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-black group-hover:scale-110 transition-transform duration-300" />
              <span className="text-base sm:text-lg font-semibold text-black">จัดการพนักงาน</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: Floating Action Button */}
      <div className="sm:hidden fixed bottom-6 right-6 z-40">
        {/* Quick Actions Menu - Shows when FAB is clicked */}
        {showQuickActions && (
          <div className="absolute bottom-16 right-0 w-64 bg-white rounded-2xl shadow-2xl border-2 border-gray-200 p-3 space-y-2 animate-in fade-in slide-in-from-bottom-4">
            <button
              onClick={() => {
                window.location.href = "/products";
                setShowQuickActions(false);
              }}
              className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200"
            >
              <Package className="w-5 h-5 text-black" />
              <span className="text-sm font-semibold text-black">จัดการสินค้า</span>
            </button>

            <button
              onClick={() => {
                window.location.href = "/staff";
                setShowQuickActions(false);
              }}
              className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200"
            >
              <ShoppingCart className="w-5 h-5 text-black" />
              <span className="text-sm font-semibold text-black">อัปเดตสต็อก</span>
            </button>

            <button
              onClick={() => {
                window.location.href = "/stock-history";
                setShowQuickActions(false);
              }}
              className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors border border-blue-200"
            >
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">ประวัติสต็อก</span>
            </button>

            <button
              onClick={() => {
                window.location.href = "/weekly-report";
                setShowQuickActions(false);
              }}
              className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200"
            >
              <BarChart3 className="w-5 h-5 text-black" />
              <span className="text-sm font-semibold text-black">รายงาน</span>
            </button>

            <button
              onClick={() => {
                window.location.href = "/user-management";
                setShowQuickActions(false);
              }}
              className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-200"
            >
              <Calendar className="w-5 h-5 text-black" />
              <span className="text-sm font-semibold text-black">จัดการพนักงาน</span>
            </button>
          </div>
        )}

        {/* FAB Button */}
        <button
          onClick={() => setShowQuickActions(!showQuickActions)}
          className={`w-14 h-14 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
            showQuickActions ? 'rotate-45 scale-110' : 'hover:scale-110'
          }`}
        >
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      </div>

      {/* Shopping List Modal */}
      <ShoppingListModal
        isOpen={showShoppingList}
        onClose={() => setShowShoppingList(false)}
        onStockUpdated={refetch}
      />

      {/* Product Modal */}
      <ProductModal
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        filterType={productModalFilter}
        title={productModalTitle}
      />
    </div>
  );
};

export default OwnerDashboard;
