import React from 'react';
import {
  HeartPulse,
  Baby,
  Sparkles,
  Stethoscope,
  Ear,
  Eye,
  Bone,
  Brain,
  HeartHandshake,
  Microscope,
  ShieldPlus,
  Pill,
  Syringe,
  Activity,
  Layers,
} from 'lucide-react';

/**
 * Custom SVG Icon: Chiếc Răng Y Khoa (Chuẩn nét vẽ Lucide 24x24)
 */
export function ToothIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 3C4.5 3 3 5.2 3 8c0 2.4 1.1 4.3 1.8 6.5.6 1.9.9 5.5 2.4 5.5 1.3 0 1.8-3.2 2.8-4.5.5-.6 1.2-1 2-1s1.5.4 2 1c1 1.3 1.5 4.5 2.8 4.5 1.5 0 1.8-3.6 2.4-5.5C19.9 12.3 21 10.4 21 8c0-2.8-1.5-5-4-5-1.8 0-3.2 1.1-5 1.1S8.8 3 7 3z" />
    </svg>
  );
}

/**
 * Custom SVG Icon: Dạ Dày / Hệ Tiêu Hóa Y Khoa (Chuẩn nét vẽ Lucide 24x24)
 */
export function StomachIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 3v3c0 1.7-1.3 3-3 3H5" />
      <path d="M12 3v2.5c0 1.5 1 2.5 2.5 2.5 3.6 0 6.5 2.9 6.5 6.5 0 4.1-3.4 6.5-7.5 6.5-3.8 0-6.8-2.2-7.4-5.5-.4-2.2.8-4 2.9-4.3 1.6-.2 2.8.8 3.2 2.2" />
    </svg>
  );
}

export interface SpecialtyVisualMeta {
  key: string;
  tag: string;
  imageUrl: string;
  iconBgClass: string;
  iconTextClass: string;
  iconHoverBgClass: string;
  tagBadgeClass: string;
  renderIcon: (className?: string) => React.ReactNode;
}

function normalizeText(str?: string | null): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

/**
 * Tự động nhận diện hình ảnh minh họa, biểu tượng y khoa chuyên biệt và màu sắc
 * dựa theo tên chuyên khoa (ưu tiên) hoặc mã iconUrl được lưu trong CSDL.
 */
export function getSpecialtyVisual(
  specialtyName?: string | null,
  iconUrl?: string | null
): SpecialtyVisualMeta {
  const normName = normalizeText(specialtyName);
  const normIcon = (iconUrl || '').trim();

  // 1. Khoa Cơ Xương Khớp
  if (
    normName.includes('xuong khop') ||
    normName.includes('chan thuong') ||
    normName.includes('cot song') ||
    normIcon === 'Bone'
  ) {
    return {
      key: 'ortho',
      tag: 'Xương khớp & Cột sống',
      imageUrl:
        'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-amber-50 border-amber-200',
      iconTextClass: 'text-amber-600',
      iconHoverBgClass: 'group-hover:bg-amber-500 group-hover:border-amber-500',
      tagBadgeClass: 'bg-amber-500/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Bone className={cls} />,
    };
  }

  // 2. Khoa Da Liễu
  if (normName.includes('da lieu') || normName.includes('tham my') || normIcon === 'Sparkles') {
    return {
      key: 'derma',
      tag: 'Bệnh lý & Thẩm mỹ da',
      imageUrl:
        'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-fuchsia-50 border-fuchsia-200',
      iconTextClass: 'text-fuchsia-600',
      iconHoverBgClass: 'group-hover:bg-fuchsia-600 group-hover:border-fuchsia-600',
      tagBadgeClass: 'bg-fuchsia-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Sparkles className={cls} />,
    };
  }

  // 3. Khoa Mắt (Nhãn Khoa)
  if (normName.includes('khoa mat') || normName.includes('nhan khoa') || normIcon === 'Eye') {
    return {
      key: 'eye',
      tag: 'Thị lực & Nhãn khoa',
      imageUrl:
        'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-sky-50 border-sky-200',
      iconTextClass: 'text-sky-600',
      iconHoverBgClass: 'group-hover:bg-sky-600 group-hover:border-sky-600',
      tagBadgeClass: 'bg-sky-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Eye className={cls} />,
    };
  }

  // 4. Khoa Nhi
  if (
    normName.includes('khoa nhi') ||
    normName.includes('nhi khoa') ||
    normName.includes('tre em') ||
    normIcon === 'Baby'
  ) {
    return {
      key: 'peds',
      tag: 'Chăm sóc sức khỏe trẻ em',
      imageUrl:
        'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-teal-50 border-teal-200',
      iconTextClass: 'text-teal-600',
      iconHoverBgClass: 'group-hover:bg-teal-600 group-hover:border-teal-600',
      tagBadgeClass: 'bg-teal-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Baby className={cls} />,
    };
  }

  // 5. Khoa Răng Hàm Mặt
  if (
    normName.includes('rang ham mat') ||
    normName.includes('nha khoa') ||
    normIcon === 'Tooth' ||
    normIcon === 'Smile'
  ) {
    return {
      key: 'dental',
      tag: 'Nha khoa & Chỉnh nha',
      imageUrl:
        'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-cyan-50 border-cyan-200',
      iconTextClass: 'text-cyan-600',
      iconHoverBgClass: 'group-hover:bg-cyan-600 group-hover:border-cyan-600',
      tagBadgeClass: 'bg-cyan-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <ToothIcon className={cls} />,
    };
  }

  // 6. Khoa Sản Phụ Khoa
  if (
    normName.includes('san phu') ||
    normName.includes('phu san') ||
    normName.includes('phu khoa') ||
    normName.includes('thai san') ||
    normIcon === 'HeartHandshake'
  ) {
    return {
      key: 'obgyn',
      tag: 'Thai sản & Phụ khoa',
      imageUrl:
        'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-pink-50 border-pink-200',
      iconTextClass: 'text-pink-600',
      iconHoverBgClass: 'group-hover:bg-pink-600 group-hover:border-pink-600',
      tagBadgeClass: 'bg-pink-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <HeartHandshake className={cls} />,
    };
  }

  // 7. Khoa Tai Mũi Họng
  if (
    normName.includes('tai mui hong') ||
    normIcon === 'Ear' ||
    normIcon === 'Headphones'
  ) {
    return {
      key: 'ent',
      tag: 'Nội soi Tai - Mũi - Họng',
      imageUrl:
        'https://images.unsplash.com/photo-1584516150909-c43483ee7932?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-indigo-50 border-indigo-200',
      iconTextClass: 'text-indigo-600',
      iconHoverBgClass: 'group-hover:bg-indigo-600 group-hover:border-indigo-600',
      tagBadgeClass: 'bg-indigo-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Ear className={cls} />,
    };
  }

  // 8. Khoa Thần Kinh Học
  if (
    normName.includes('than kinh') ||
    normName.includes('nao bo') ||
    normName.includes('dot quy') ||
    normIcon === 'Brain'
  ) {
    return {
      key: 'neuro',
      tag: 'Não bộ & Hệ thần kinh',
      imageUrl:
        'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-violet-50 border-violet-200',
      iconTextClass: 'text-violet-600',
      iconHoverBgClass: 'group-hover:bg-violet-600 group-hover:border-violet-600',
      tagBadgeClass: 'bg-violet-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Brain className={cls} />,
    };
  }

  // 9. Khoa Tim Mạch
  if (
    normName.includes('tim mach') ||
    normName.includes('huyet ap') ||
    normIcon === 'HeartPulse'
  ) {
    return {
      key: 'cardio',
      tag: 'Tim mạch & Huyết áp',
      imageUrl:
        'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-rose-50 border-rose-200',
      iconTextClass: 'text-rose-600',
      iconHoverBgClass: 'group-hover:bg-rose-600 group-hover:border-rose-600',
      tagBadgeClass: 'bg-rose-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <HeartPulse className={cls} />,
    };
  }

  // 10. Khoa Tiêu Hóa - Gan Mật
  if (
    normName.includes('tieu hoa') ||
    normName.includes('gan mat') ||
    normName.includes('da day') ||
    normIcon === 'Stomach'
  ) {
    return {
      key: 'gastro',
      tag: 'Nội soi Tiêu hóa & Gan mật',
      imageUrl:
        'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-orange-50 border-orange-200',
      iconTextClass: 'text-orange-600',
      iconHoverBgClass: 'group-hover:bg-orange-500 group-hover:border-orange-500',
      tagBadgeClass: 'bg-orange-500/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <StomachIcon className={cls} />,
    };
  }

  // 11. Khoa Nội Tổng Quát
  if (
    normName.includes('noi tong quat') ||
    normName.includes('noi khoa') ||
    normName.includes('tong quat')
  ) {
    return {
      key: 'internal',
      tag: 'Khám tổng quát & Nội khoa',
      imageUrl:
        'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-emerald-50 border-emerald-200',
      iconTextClass: 'text-emerald-600',
      iconHoverBgClass: 'group-hover:bg-emerald-600 group-hover:border-emerald-600',
      tagBadgeClass: 'bg-emerald-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Stethoscope className={cls} />,
    };
  }

  // Các biểu tượng bổ sung nếu Admin chọn icon đặc thù cho khoa mới
  if (normIcon === 'Microscope') {
    return {
      key: 'lab',
      tag: 'Xét nghiệm & Cận lâm sàng',
      imageUrl:
        'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-blue-50 border-blue-200',
      iconTextClass: 'text-blue-600',
      iconHoverBgClass: 'group-hover:bg-blue-600 group-hover:border-blue-600',
      tagBadgeClass: 'bg-blue-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Microscope className={cls} />,
    };
  }

  if (normIcon === 'Pill' || normIcon === 'Syringe' || normIcon === 'ShieldPlus') {
    return {
      key: 'med',
      tag: 'Chuyên khoa Y tế',
      imageUrl:
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-teal-50 border-teal-200',
      iconTextClass: 'text-teal-600',
      iconHoverBgClass: 'group-hover:bg-teal-600 group-hover:border-teal-600',
      tagBadgeClass: 'bg-teal-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') =>
        normIcon === 'Pill' ? (
          <Pill className={cls} />
        ) : normIcon === 'Syringe' ? (
          <Syringe className={cls} />
        ) : (
          <ShieldPlus className={cls} />
        ),
    };
  }

  if (normIcon === 'Activity') {
    return {
      key: 'rehab',
      tag: 'Phục hồi chức năng',
      imageUrl:
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-emerald-50 border-emerald-200',
      iconTextClass: 'text-emerald-600',
      iconHoverBgClass: 'group-hover:bg-emerald-600 group-hover:border-emerald-600',
      tagBadgeClass: 'bg-emerald-600/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Activity className={cls} />,
    };
  }

  if (normIcon === 'Layers') {
    return {
      key: 'other',
      tag: 'Chuyên khoa Chuyên sâu',
      imageUrl:
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      iconBgClass: 'bg-slate-50 border-slate-200',
      iconTextClass: 'text-slate-600',
      iconHoverBgClass: 'group-hover:bg-emerald-600 group-hover:border-emerald-600',
      tagBadgeClass: 'bg-slate-700/90 text-white',
      renderIcon: (cls = 'w-6 h-6') => <Layers className={cls} />,
    };
  }

  // Mặc định chung
  return {
    key: 'default',
    tag: 'Chuyên khoa Khám bệnh',
    imageUrl:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    iconBgClass: 'bg-emerald-50 border-emerald-200',
    iconTextClass: 'text-emerald-600',
    iconHoverBgClass: 'group-hover:bg-emerald-600 group-hover:border-emerald-600',
    tagBadgeClass: 'bg-emerald-600/90 text-white',
    renderIcon: (cls = 'w-6 h-6') => <Stethoscope className={cls} />,
  };
}

const FEMALE_DOCTOR_HINTS = [
  'thi ',
  'thanh nga',
  'thanh ha',
  'mai phuong',
  'minh chau',
  'thu trang',
  'thuy linh',
  'kim ngan',
  'dang ngoc anh',
  'hong hanh',
  'bich ngoc',
  'hai yen',
  'anh tuyet',
  'dieu linh',
  'thao my',
  'hoang yen',
  'minh thu',
  'ngoc anh',
  'phuong dung',
  'hong hoa',
];

/**
 * Trả về ảnh chân dung Bác sĩ Việt Nam chân thực.
 * Nếu bác sĩ đã có avatarUrl riêng (khác default-avatar.svg) thì giữ nguyên,
 * ngược lại tự động chọn chân dung Nam/Nữ Bác sĩ Việt Nam phù hợp theo họ tên.
 */
export function getDoctorPortrait(
  avatarUrl?: string | null,
  fullName?: string | null,
  seedKey?: string | null
): string {
  if (avatarUrl && avatarUrl.trim() && !avatarUrl.includes('default-avatar.svg')) {
    return avatarUrl;
  }

  const norm = normalizeText(fullName || '');
  const isFemale = FEMALE_DOCTOR_HINTS.some((kw) => norm.includes(kw));
  const hashSource = seedKey || norm || 'doctor';
  let hash = 0;
  for (let i = 0; i < hashSource.length; i++) {
    hash = (hash * 31 + hashSource.charCodeAt(i)) >>> 0;
  }
  const idx = (hash % 16) + 1;
  const numStr = String(idx).padStart(2, '0');

  return isFemale
    ? `/images/doctors/female-${numStr}.png`
    : `/images/doctors/male-${numStr}.png`;
}
