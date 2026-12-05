'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HeartPulse,
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Calendar,
  FileText,
  Home,
} from 'lucide-react';
import { UserSession } from '@/types';

export function Footer() {
  const pathname = usePathname();
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setUser(data.user);
        else setUser(null);
      })
      .catch(() => {});
  }, [pathname]);

  // Hide footer on Doctor and Admin interfaces
  if (
    pathname?.startsWith('/doctor') ||
    pathname?.startsWith('/admin') ||
    user?.role === 'DOCTOR' ||
    user?.role === 'ADMIN'
  ) {
    return null;
  }

  return (
    <footer
      id="contact"
      className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-10 pb-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800/90 items-start">
          {/* Cột 1 (4 cols): Thương hiệu & Điều hướng trọng tâm */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#4fc3a1] flex items-center justify-center text-white shadow-md shadow-[#4fc3a1]/20 group-hover:scale-105 transition-transform">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-extrabold text-white tracking-tight block leading-tight">
                  Phòng Khám CarePlus+
                </span>
                <span className="text-[11px] text-[#4fc3a1] font-semibold">
                  Đa khoa hiện đại • Tận tâm • Uy tín
                </span>
              </div>
            </Link>

            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Đặt lịch khám trực tuyến nhanh chóng, chủ động chọn bác sĩ chuyên khoa và tra cứu bệnh án, đơn thuốc điện tử mọi lúc.
            </p>

            {/* Quick Links gọn gàng dạng nút */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-800 text-slate-200 hover:text-[#4fc3a1] border border-slate-700/70 transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-[#4fc3a1]" /> Trang chủ
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#10b981]/15 hover:bg-[#10b981]/25 text-[#4fc3a1] border border-[#4fc3a1]/30 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" /> Đặt lịch khám
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-800 text-slate-200 hover:text-[#4fc3a1] border border-slate-700/70 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#4fc3a1]" /> Tra cứu hồ sơ
              </Link>
            </div>
          </div>

          {/* Cột 2 (4 cols): Thông tin Liên hệ & Giờ làm việc (Gộp gọn, dễ nhìn) */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Thông Tin Liên Hệ & Giờ Khám
            </h4>

            {/* Hotline nổi bật */}
            <a
              href="tel:0901234567"
              className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 transition-colors group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#10b981]/20 text-[#4fc3a1] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Hotline tư vấn & đặt lịch
                </span>
                <span className="text-base font-black text-[#4fc3a1] group-hover:underline">
                  090-123-4567
                </span>
              </div>
            </a>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#4fc3a1] shrink-0 mt-0.5" />
                <span>Số 123 Đường Y Học, Tòa nhà CarePlus+, Q. Hoàng Mai, Hà Nội</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#4fc3a1] shrink-0" />
                <span>datlich@careplus.vn</span>
              </li>
              <li className="flex items-start gap-2.5 pt-0.5">
                <Clock className="w-4 h-4 text-[#4fc3a1] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p>
                    <span className="text-slate-400">Thứ 2 – Thứ 6:</span>{' '}
                    <strong className="text-white">08:00 – 17:00</strong> •{' '}
                    <span className="text-slate-400">Thứ 7:</span>{' '}
                    <strong className="text-white">08:00 – 12:00</strong>
                  </p>
                  <p className="text-[11px] text-rose-400 font-medium">
                    Chủ Nhật: Nghỉ (Trực tư vấn qua Hotline)
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Cột 3 (4 cols): Bản đồ minh họa vị trí phòng khám */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#4fc3a1]" /> Bản Đồ Vị Trí Phòng Khám
              </h4>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Ho%C3%A0ng+Mai,+H%C3%A0+N%E1%BB%99i"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-[#4fc3a1] hover:underline inline-flex items-center gap-1"
              >
                Chỉ đường <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-800 shadow-md">
              <iframe
                title="Bản đồ vị trí Phòng Khám Đa Khoa CarePlus+"
                src="https://maps.google.com/maps?q=Ho%C3%A0ng%20Mai,%20H%C3%A0%20N%E1%BB%99i&t=&z=14&ie=UTF8&iwloc=&output=embed&hl=vi"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Dòng bản quyền tối giản */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2 pr-16 sm:pr-20">
          <p>© {new Date().getFullYear()} Phòng Khám Đa Khoa CarePlus+. Bảo lưu mọi quyền.</p>
          <p className="text-slate-500">Hệ thống Đặt lịch & Quản lý Hồ sơ Y tế Điện tử</p>
        </div>
      </div>
    </footer>
  );
}
