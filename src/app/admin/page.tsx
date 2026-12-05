'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Appointment, DoctorInfo, Specialty, UserSession, NotificationItem } from '@/types';
import { Tabs } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { TableSkeleton } from '@/components/ui/skeleton';
import {
  Shield,
  Calendar,
  AlertOctagon,
  Stethoscope,
  Users,
  Plus,
  BarChart3,
  CheckCircle2,
  Filter,
  Layers,
  Pencil,
  Trash2,
  Search,
  Mail,
  Phone,
  AlertTriangle,
  HeartPulse,
  Baby,
  Sparkles,
  Headphones,
  Eye,
  Smile,
  Activity,
  DollarSign,
  TrendingUp,
  Clock,
  UserCheck,
  Award,
  CalendarDays,
  Percent,
  Printer,
  FileText,
  XCircle,
  User,
  RefreshCw,
  Copy,
  ClipboardCheck,
  Pill,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  formatDate,
  formatCurrency,
  getStatusBadgeStyle,
  getStatusLabel,
  ALL_STANDARD_SLOTS,
} from '@/lib/utils';
import { getSpecialtyVisual, getDoctorPortrait } from '@/lib/specialty-visuals';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from 'recharts';

const SPECIALTY_ICON_OPTIONS = [
  { value: 'HeartPulse', label: '❤️ Tim Mạch / Tuần Hoàn' },
  { value: 'Brain', label: '🧠 Thần Kinh Học / Não Bộ' },
  { value: 'Bone', label: '🦴 Cơ Xương Khớp / Cột Sống' },
  { value: 'Stomach', label: '🔬 Tiêu Hóa / Gan Mật' },
  { value: 'Baby', label: '👶 Nhi Khoa / Trẻ Em' },
  { value: 'HeartHandshake', label: '🤰 Sản Phụ Khoa / Mẫu Nhi' },
  { value: 'Tooth', label: '🦷 Răng Hàm Mặt / Nha Khoa' },
  { value: 'Ear', label: '👂 Tai Mũi Họng' },
  { value: 'Eye', label: '👁️ Mắt / Nhãn Khoa' },
  { value: 'Sparkles', label: '✨ Da Liễu / Thẩm Mỹ Da' },
  { value: 'Stethoscope', label: '🩺 Nội Tổng Quát / Đa Khoa' },
  { value: 'Microscope', label: '🧪 Xét Nghiệm / Cận Lâm Sàng' },
  { value: 'Layers', label: '🏥 Chuyên Khoa Khác' },
];

function getSpecialtyIcon(iconName?: string | null, specialtyName?: string | null) {
  const visual = getSpecialtyVisual(specialtyName, iconName);
  return <span className={visual.iconTextClass}>{visual.renderIcon('w-6 h-6')}</span>;
}

export default function AdminPortalPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [user, setUser] = useState<UserSession | null>(null);

  const [stats, setStats] = useState<any>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<DoctorInfo[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters for Appointments
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterSpecialty, setFilterSpecialty] = useState<string>('');
  const [filterDoctor, setFilterDoctor] = useState<string>('');
  const [appointmentSearchQuery, setAppointmentSearchQuery] = useState<string>('');

  // Appointment Detail & Reception Check-in Slip Modals
  const [selectedDetailAppt, setSelectedDetailAppt] = useState<Appointment | null>(null);
  const [detailDoctorId, setDetailDoctorId] = useState<string>('');
  const [detailDate, setDetailDate] = useState<string>('');
  const [detailTime, setDetailTime] = useState<string>('');
  const [isUpdatingDetail, setIsUpdatingDetail] = useState<boolean>(false);
  const [confirmCancelInModal, setConfirmCancelInModal] = useState<boolean>(false);
  const [printSlipAppt, setPrintSlipAppt] = useState<Appointment | null>(null);

  // Filters for Doctors Tab
  const [doctorSearchQuery, setDoctorSearchQuery] = useState<string>('');
  const [doctorSpecialtyFilter, setDoctorSpecialtyFilter] = useState<string>('');

  // Filters for Specialties Tab
  const [specialtySearchQuery, setSpecialtySearchQuery] = useState<string>('');

  // Filters for Analytics / Dashboard
  const [trendTimeRange, setTrendTimeRange] = useState<'7DAYS' | '14DAYS'>('7DAYS');

  // Modals
  const [assignAppt, setAssignAppt] = useState<Appointment | null>(null);
  const [selectedDoctorForAssign, setSelectedDoctorForAssign] = useState<string>('');
  const [isSubmittingAssign, setIsSubmittingAssign] = useState(false);

  // Reassignment Modal
  const [reassignAppt, setReassignAppt] = useState<Appointment | null>(null);
  const [reassignDoctorId, setReassignDoctorId] = useState<string>('');
  const [reassignDate, setReassignDate] = useState<string>('');
  const [reassignTime, setReassignTime] = useState<string>('');
  const [isSubmittingReassign, setIsSubmittingReassign] = useState(false);

  // Add Specialty Modal
  const [isSpecialtyModalOpen, setIsSpecialtyModalOpen] = useState(false);
  const [newSpecName, setNewSpecName] = useState('');
  const [newSpecDesc, setNewSpecDesc] = useState('');
  const [newSpecIcon, setNewSpecIcon] = useState('Stethoscope');
  const [isSubmittingSpecialty, setIsSubmittingSpecialty] = useState(false);

  // Edit Specialty Modal
  const [editingSpecialty, setEditingSpecialty] = useState<Specialty | null>(null);
  const [editSpecName, setEditSpecName] = useState('');
  const [editSpecDesc, setEditSpecDesc] = useState('');
  const [editSpecIcon, setEditSpecIcon] = useState('Stethoscope');
  const [isSubmittingEditSpec, setIsSubmittingEditSpec] = useState(false);

  // Delete Specialty Modal
  const [deletingSpecialty, setDeletingSpecialty] = useState<Specialty | null>(null);
  const [isSubmittingDeleteSpec, setIsSubmittingDeleteSpec] = useState(false);

  // Add Doctor Modal
  const [isDoctorModalOpen, setIsDoctorModalOpen] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocEmail, setNewDocEmail] = useState('');
  const [newDocPhone, setNewDocPhone] = useState('');
  const [newDocSpecialty, setNewDocSpecialty] = useState('');
  const [newDocDegree, setNewDocDegree] = useState('');
  const [newDocExp, setNewDocExp] = useState(5);
  const [newDocFee, setNewDocFee] = useState(40);
  const [newDocBio, setNewDocBio] = useState('');
  const [newDocAvatar, setNewDocAvatar] = useState('');
  const [isSubmittingDoctor, setIsSubmittingDoctor] = useState(false);

  // Edit Doctor Modal
  const [editingDoctor, setEditingDoctor] = useState<DoctorInfo | null>(null);
  const [editDocName, setEditDocName] = useState('');
  const [editDocEmail, setEditDocEmail] = useState('');
  const [editDocPhone, setEditDocPhone] = useState('');
  const [editDocSpecialty, setEditDocSpecialty] = useState('');
  const [editDocDegree, setEditDocDegree] = useState('');
  const [editDocExp, setEditDocExp] = useState(5);
  const [editDocFee, setEditDocFee] = useState(40);
  const [editDocBio, setEditDocBio] = useState('');
  const [editDocAvatar, setEditDocAvatar] = useState('');
  const [isSubmittingEditDoc, setIsSubmittingEditDoc] = useState(false);

  // Delete Doctor Modal
  const [deletingDoctor, setDeletingDoctor] = useState<DoctorInfo | null>(null);
  const [isSubmittingDeleteDoc, setIsSubmittingDeleteDoc] = useState(false);

  const loadAdminData = async () => {
    try {
      const meRes = await fetch('/api/auth/me');
      const meData = await meRes.json();

      if (!meData.user || meData.user.role !== 'ADMIN') {
        toast.error('Giao diện dành riêng cho Quản lý / Lễ tân');
        router.push('/login');
        return;
      }
      setUser(meData.user);

      const [statsRes, apptsRes, docsRes, specsRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/appointments'),
        fetch('/api/doctors'),
        fetch('/api/specialties'),
      ]);

      const statsData = await statsRes.json();
      const apptsData = await apptsRes.json();
      const docsData = await docsRes.json();
      const specsData = await specsRes.json();

      setStats(statsData);
      setAppointments(Array.isArray(apptsData) ? apptsData : []);
      setDoctors(Array.isArray(docsData) ? docsData : []);
      setSpecialties(Array.isArray(specsData) ? specsData : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const filteredAppointments = appointments.filter((a) => {
    if (filterStatus && a.status !== filterStatus) return false;
    if (filterSpecialty && a.specialtyId !== filterSpecialty) return false;
    if (filterDoctor && a.doctorId !== filterDoctor) return false;
    if (appointmentSearchQuery.trim()) {
      const q = appointmentSearchQuery.toLowerCase().trim();
      const nameMatch = a.patient?.fullName?.toLowerCase().includes(q);
      const phoneMatch = a.patient?.phone?.toLowerCase().includes(q);
      const emailMatch = a.patient?.email?.toLowerCase().includes(q);
      const codeMatch = `pk-${a.id.substring(0, 8)}`.toLowerCase().includes(q);
      return Boolean(nameMatch || phoneMatch || emailMatch || codeMatch);
    }
    return true;
  });

  const handleOpenAppointmentDetail = (appt: Appointment) => {
    setSelectedDetailAppt(appt);
    setDetailDoctorId(appt.doctorId || '');
    setDetailDate(appt.appointmentDate);
    setDetailTime(appt.appointmentTime);
    setConfirmCancelInModal(false);
  };

  const handleSaveDetailCoordination = async () => {
    if (!selectedDetailAppt) return;
    if (!detailDoctorId) {
      toast.error('Vui lòng chọn bác sĩ phụ trách để phân công & xác nhận lịch');
      return;
    }

    setIsUpdatingDetail(true);
    try {
      const res = await fetch('/api/appointments/reassign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId: selectedDetailAppt.id,
          doctorId: detailDoctorId,
          appointmentDate: detailDate || selectedDetailAppt.appointmentDate,
          appointmentTime: detailTime || selectedDetailAppt.appointmentTime,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('Đã lưu phân công bác sĩ & xác nhận lịch hẹn thành công!');
        await loadAdminData();
        setSelectedDetailAppt((prev) =>
          prev
            ? {
                ...prev,
                doctorId: data.doctorId,
                doctor: data.doctor || doctors.find((d) => d.id === detailDoctorId) || prev.doctor,
                appointmentDate: data.appointmentDate,
                appointmentTime: data.appointmentTime,
                status: 'CONFIRMED',
              }
            : null
        );
      } else {
        toast.error(data.error || 'Cập nhật phân công thất bại');
      }
    } catch (e) {
      toast.error('Lỗi kết nối khi cập nhật lịch hẹn');
    } finally {
      setIsUpdatingDetail(false);
    }
  };

  const handleQuickStatusUpdate = async (
    appt: Appointment,
    newStatus: 'CONFIRMED' | 'CANCELLED' | 'PENDING'
  ) => {
    setIsUpdatingDetail(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId: appt.id,
          status: newStatus,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        const msg =
          newStatus === 'CONFIRMED'
            ? 'Đã xác nhận lịch khám cho bệnh nhân!'
            : newStatus === 'CANCELLED'
            ? 'Đã hủy lịch hẹn thành công!'
            : 'Đã khôi phục lịch hẹn về trạng thái chờ!';
        toast.success(msg);
        setConfirmCancelInModal(false);
        await loadAdminData();
        setSelectedDetailAppt((prev) => (prev && prev.id === appt.id ? { ...prev, status: newStatus } : prev));
      } else {
        toast.error(data.error || 'Cập nhật trạng thái thất bại');
      }
    } catch (e) {
      toast.error('Lỗi kết nối máy chủ');
    } finally {
      setIsUpdatingDetail(false);
    }
  };

  const filteredDoctorsList = doctors.filter((d) => {
    if (doctorSpecialtyFilter && d.specialtyId !== doctorSpecialtyFilter) return false;
    if (doctorSearchQuery.trim()) {
      const q = doctorSearchQuery.toLowerCase().trim();
      const nameMatch = d.user.fullName.toLowerCase().includes(q);
      const emailMatch = d.user.email.toLowerCase().includes(q);
      const phoneMatch = d.user.phone?.toLowerCase().includes(q);
      const degreeMatch = d.degree?.toLowerCase().includes(q);
      const specMatch = d.specialty?.name?.toLowerCase().includes(q);
      return nameMatch || emailMatch || phoneMatch || degreeMatch || specMatch;
    }
    return true;
  });

  const filteredSpecialtiesList = specialties.filter((s) => {
    if (!specialtySearchQuery.trim()) return true;
    const q = specialtySearchQuery.toLowerCase().trim();
    return s.name.toLowerCase().includes(q) || s.description?.toLowerCase().includes(q);
  });

  const needsReassignmentAppts = appointments.filter((a) => a.status === 'NEEDS_REASSIGNMENT');

  const handleAssignDoctorSubmit = async () => {
    if (!assignAppt || !selectedDoctorForAssign) {
      toast.error('Vui lòng chọn bác sĩ để phân công');
      return;
    }

    setIsSubmittingAssign(true);
    try {
      const res = await fetch('/api/appointments/assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId: assignAppt.id,
          doctorId: selectedDoctorForAssign,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('Đã phân công bác sĩ & xác nhận lịch hẹn!');
        setAssignAppt(null);
        setSelectedDoctorForAssign('');
        loadAdminData();
      } else {
        toast.error(data.error || 'Phân công bác sĩ thất bại');
      }
    } catch (e) {
      toast.error('Lỗi phân công bác sĩ');
    } finally {
      setIsSubmittingAssign(false);
    }
  };

  const handleReassignSubmit = async () => {
    if (!reassignAppt || !reassignDoctorId) {
      toast.error('Vui lòng chọn bác sĩ thay thế');
      return;
    }

    setIsSubmittingReassign(true);
    try {
      const res = await fetch('/api/appointments/reassign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId: reassignAppt.id,
          doctorId: reassignDoctorId,
          appointmentDate: reassignDate || reassignAppt.appointmentDate,
          appointmentTime: reassignTime || reassignAppt.appointmentTime,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('Đã chuyển bác sĩ thay thế thành công!');
        setReassignAppt(null);
        loadAdminData();
      } else {
        toast.error(data.error || 'Đổi bác sĩ thất bại');
      }
    } catch (e) {
      toast.error('Lỗi đổi bác sĩ');
    } finally {
      setIsSubmittingReassign(false);
    }
  };

  const handleCreateSpecialty = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingSpecialty(true);
    try {
      const res = await fetch('/api/specialties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newSpecName,
          description: newSpecDesc,
          iconUrl: newSpecIcon || 'Stethoscope',
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Đã tạo chuyên khoa mới thành công!');
        setIsSpecialtyModalOpen(false);
        setNewSpecName('');
        setNewSpecDesc('');
        setNewSpecIcon('Stethoscope');
        loadAdminData();
      } else {
        toast.error(data.error || 'Lỗi tạo chuyên khoa');
      }
    } catch (e) {
      toast.error('Lỗi tạo chuyên khoa');
    } finally {
      setIsSubmittingSpecialty(false);
    }
  };

  const handleOpenEditSpecialty = (spec: Specialty) => {
    setEditingSpecialty(spec);
    setEditSpecName(spec.name || '');
    setEditSpecDesc(spec.description || '');
    setEditSpecIcon(spec.iconUrl || 'Stethoscope');
  };

  const handleEditSpecialtySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSpecialty) return;
    setIsSubmittingEditSpec(true);
    try {
      const res = await fetch('/api/specialties', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingSpecialty.id,
          name: editSpecName,
          description: editSpecDesc,
          iconUrl: editSpecIcon,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Đã cập nhật thông tin chuyên khoa thành công!');
        setEditingSpecialty(null);
        loadAdminData();
      } else {
        toast.error(data.error || 'Cập nhật chuyên khoa thất bại');
      }
    } catch (e) {
      toast.error('Lỗi khi cập nhật chuyên khoa');
    } finally {
      setIsSubmittingEditSpec(false);
    }
  };

  const handleDeleteSpecialtySubmit = async () => {
    if (!deletingSpecialty) return;
    setIsSubmittingDeleteSpec(true);
    try {
      const res = await fetch(`/api/specialties?id=${deletingSpecialty.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'Đã xóa chuyên khoa thành công!');
        setDeletingSpecialty(null);
        loadAdminData();
      } else {
        toast.error(data.error || 'Xóa chuyên khoa thất bại');
      }
    } catch (e) {
      toast.error('Lỗi khi xóa chuyên khoa');
    } finally {
      setIsSubmittingDeleteSpec(false);
    }
  };

  const handleCreateDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingDoctor(true);
    try {
      const res = await fetch('/api/doctors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: newDocName,
          email: newDocEmail,
          phone: newDocPhone,
          specialtyId: newDocSpecialty,
          degree: newDocDegree,
          experienceYears: newDocExp,
          consultationFee: newDocFee,
          bio: newDocBio,
          avatarUrl: newDocAvatar,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Đã tạo thông tin bác sĩ mới!');
        setIsDoctorModalOpen(false);
        setNewDocName('');
        setNewDocEmail('');
        setNewDocPhone('');
        setNewDocSpecialty('');
        setNewDocDegree('');
        setNewDocExp(5);
        setNewDocFee(40);
        setNewDocBio('');
        setNewDocAvatar('');
        loadAdminData();
      } else {
        toast.error(data.error || 'Lỗi tạo bác sĩ');
      }
    } catch (e) {
      toast.error('Lỗi tạo bác sĩ');
    } finally {
      setIsSubmittingDoctor(false);
    }
  };

  const handleOpenEditDoctor = (doc: DoctorInfo) => {
    setEditingDoctor(doc);
    setEditDocName(doc.user.fullName || '');
    setEditDocEmail(doc.user.email || '');
    setEditDocPhone(doc.user.phone || '');
    setEditDocSpecialty(doc.specialtyId || '');
    setEditDocDegree(doc.degree || '');
    setEditDocExp(doc.experienceYears ?? 5);
    setEditDocFee(doc.consultationFee ?? 40);
    setEditDocBio(doc.bio || '');
    setEditDocAvatar(doc.user.avatarUrl || '');
  };

  const handleEditDoctorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoctor) return;
    setIsSubmittingEditDoc(true);
    try {
      const res = await fetch('/api/doctors', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingDoctor.id,
          fullName: editDocName,
          email: editDocEmail,
          phone: editDocPhone,
          specialtyId: editDocSpecialty,
          degree: editDocDegree,
          experienceYears: editDocExp,
          consultationFee: editDocFee,
          bio: editDocBio,
          avatarUrl: editDocAvatar,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Đã cập nhật thông tin bác sĩ thành công!');
        setEditingDoctor(null);
        loadAdminData();
      } else {
        toast.error(data.error || 'Cập nhật bác sĩ thất bại');
      }
    } catch (e) {
      toast.error('Lỗi cập nhật bác sĩ');
    } finally {
      setIsSubmittingEditDoc(false);
    }
  };

  const handleDeleteDoctorSubmit = async () => {
    if (!deletingDoctor) return;
    setIsSubmittingDeleteDoc(true);
    try {
      const res = await fetch(`/api/doctors?id=${deletingDoctor.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'Đã xóa bác sĩ thành công!');
        setDeletingDoctor(null);
        loadAdminData();
      } else {
        toast.error(data.error || 'Xóa bác sĩ thất bại');
      }
    } catch (e) {
      toast.error('Lỗi khi xóa bác sĩ');
    } finally {
      setIsSubmittingDeleteDoc(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* ADMIN HEADER */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#4fc3a1] text-white flex items-center justify-center font-bold shadow-md">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight">{user?.fullName}</h1>
              <Badge variant="emerald" className="bg-[#4fc3a1]/20 text-[#4fc3a1] border-[#4fc3a1]/30">
                Giao Diện Quản Lý / Lễ Tân
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Trung tâm điều hành phòng khám • Phân công bác sĩ • Thống kê & Quản lý lịch hẹn
            </p>
          </div>
        </div>

        {needsReassignmentAppts.length > 0 && (
          <Button
            variant="danger"
            onClick={() => setActiveTab('reassignment')}
            className="animate-bounce"
          >
            <AlertOctagon className="w-4 h-4 mr-1.5" />
            Có {needsReassignmentAppts.length} Lịch Cần Đổi Bác Sĩ Gấp!
          </Button>
        )}
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Tổng Hôm Nay */}
        <Card className="p-4 bg-white border-slate-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Lịch Khám Hôm Nay
            </p>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <p className="text-2xl font-black text-slate-800">
              {stats?.kpis?.totalToday ?? 0}{' '}
              <span className="text-sm font-semibold text-slate-500">Lịch</span>
            </p>
            <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
              {stats?.kpis?.completedToday ?? 0} xong • {stats?.kpis?.confirmedToday ?? 0} chờ
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            Ngày: <strong className="text-slate-600 font-medium">{stats?.todayStr ? formatDate(stats.todayStr) : 'Hôm nay'}</strong>
          </p>
        </Card>

        {/* Card 2: Đã Khám Xong */}
        <Card className="p-4 bg-white border-slate-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
              Đã Khám Xong
            </p>
            <CheckCircle2 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <p className="text-2xl font-black text-blue-600">
              {stats?.kpis?.completedToday ?? 0}{' '}
              <span className="text-sm font-semibold text-blue-500">Hôm nay</span>
            </p>
            <span className="text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Tổng {stats?.kpis?.completedTotal ?? 0} ca
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Tỷ lệ hoàn thành: <strong className="text-blue-600 font-semibold">{stats?.kpis?.completionRate ?? 0}%</strong>
          </p>
        </Card>

        {/* Card 3: Chờ Phân Bác Sĩ */}
        <Card className="p-4 bg-white border-slate-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">
              Chờ Phân Bác Sĩ
            </p>
            <Users className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <p className="text-2xl font-black text-amber-600">
              {stats?.kpis?.pendingCount ?? 0}{' '}
              <span className="text-sm font-semibold text-amber-500">Lịch</span>
            </p>
            <span
              className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${
                (stats?.kpis?.pendingCount ?? 0) > 0
                  ? 'text-amber-800 bg-amber-50 border-amber-200 font-bold'
                  : 'text-slate-600 bg-slate-50 border-slate-200'
              }`}
            >
              {stats?.kpis?.pendingCount === 0 ? 'Đã phân hết' : 'Cần xử lý'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            {stats?.kpis?.pendingCount > 0 ? 'Có ca đặt tự động chờ phân' : 'Không có ca chờ điều phối'}
          </p>
        </Card>

        {/* Card 4: Cần Đổi Bác Sĩ Gấp */}
        <Card
          className={`p-4 transition-all hover:shadow-md ${
            (stats?.kpis?.needsReassignmentCount ?? 0) > 0
              ? 'bg-rose-50 border-2 border-rose-300 animate-pulse'
              : 'bg-white border-slate-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <p
              className={`text-xs font-semibold uppercase tracking-wide ${
                (stats?.kpis?.needsReassignmentCount ?? 0) > 0
                  ? 'text-rose-700 font-bold'
                  : 'text-slate-500'
              }`}
            >
              Cần Đổi BS Gấp
            </p>
            <AlertOctagon
              className={`w-4 h-4 ${
                (stats?.kpis?.needsReassignmentCount ?? 0) > 0
                  ? 'text-rose-600'
                  : 'text-slate-400'
              }`}
            />
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <p
              className={`text-2xl font-black ${
                (stats?.kpis?.needsReassignmentCount ?? 0) > 0
                  ? 'text-rose-700'
                  : 'text-slate-800'
              }`}
            >
              {stats?.kpis?.needsReassignmentCount ?? 0}{' '}
              <span className="text-sm font-semibold text-slate-500">Báo Bận</span>
            </p>
            <span
              className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${
                (stats?.kpis?.needsReassignmentCount ?? 0) > 0
                  ? 'text-rose-800 bg-rose-100 border-rose-200 font-bold'
                  : 'text-slate-600 bg-slate-50 border-slate-200'
              }`}
            >
              {(stats?.kpis?.needsReassignmentCount ?? 0) > 0 ? 'Khẩn cấp!' : 'Bình thường'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Đã hủy: <strong className="text-slate-600">{stats?.kpis?.cancelledCount ?? 0} ca</strong>
          </p>
        </Card>

        {/* Card 5: Doanh Thu */}
        <Card className="p-4 bg-white border-slate-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">
              Doanh Thu Hôm Nay
            </p>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <p className="text-xl font-black text-emerald-600">
              {formatCurrency(stats?.kpis?.todayRevenue ?? 0)}
            </p>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            Tổng thu: <strong className="text-emerald-700 font-semibold">{formatCurrency(stats?.kpis?.totalRevenue ?? 0)}</strong>
          </p>
        </Card>
      </div>

      {/* ADMIN TABS */}
      <Card className="p-6">
        <Tabs
          tabs={[
            { id: 'dashboard', label: 'Thống Kê Biểu Đồ', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'appointments', label: 'Bảng Tổng Hợp Lịch Hẹn', count: appointments.length, icon: <Calendar className="w-4 h-4" /> },
            { id: 'reassignment', label: 'Xử Lý Đổi Lịch Khẩn', count: needsReassignmentAppts.length, icon: <AlertOctagon className="w-4 h-4" /> },
            { id: 'specialties', label: 'Quản Lý Chuyên Khoa', count: specialties.length, icon: <Layers className="w-4 h-4" /> },
            { id: 'doctors', label: 'Quản Lý Bác Sĩ', count: doctors.length, icon: <Stethoscope className="w-4 h-4" /> },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
          className="mb-6"
        />

        {loading ? (
          <TableSkeleton rows={6} />
        ) : (
          <div>
            {/* TAB 1: THỐNG KÊ BIỂU ĐỒ */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                {/* 4 MINI EXECUTIVE KPI METRICS */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/50 border border-emerald-100">
                    <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold">
                      <Stethoscope className="w-4 h-4" />
                      <span>Đội Ngũ Y Bác Sĩ</span>
                    </div>
                    <p className="text-2xl font-black text-slate-800 mt-1.5">
                      {stats?.kpis?.totalDoctors ?? 0}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Bác sĩ chuyên khoa đang trực</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50/50 border border-blue-100">
                    <div className="flex items-center gap-2 text-blue-700 text-xs font-semibold">
                      <Layers className="w-4 h-4" />
                      <span>Chuyên Khoa Khám</span>
                    </div>
                    <p className="text-2xl font-black text-slate-800 mt-1.5">
                      {stats?.kpis?.totalSpecialties ?? 0}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Khoa phòng tiếp nhận điều trị</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50/50 border border-purple-100">
                    <div className="flex items-center gap-2 text-purple-700 text-xs font-semibold">
                      <Users className="w-4 h-4" />
                      <span>Hồ Sơ Bệnh Nhân</span>
                    </div>
                    <p className="text-2xl font-black text-slate-800 mt-1.5">
                      {stats?.kpis?.totalPatients ?? 0}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Tài khoản bệnh nhân đăng ký</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-100">
                    <div className="flex items-center gap-2 text-amber-700 text-xs font-semibold">
                      <TrendingUp className="w-4 h-4" />
                      <span>Tổng Lượt Đặt Khám</span>
                    </div>
                    <p className="text-2xl font-black text-slate-800 mt-1.5">
                      {stats?.kpis?.totalAllTime ?? 0}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Tỷ lệ hoàn thành {stats?.kpis?.completionRate ?? 0}%
                    </p>
                  </div>
                </div>

                {/* ROW 1: BIỂU ĐỒ XU HƯỚNG & BIỂU ĐỒ TRẠNG THÁI */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* BIỂU ĐỒ XU HƯỚNG LỊCH KHÁM (7 NGÀY / 14 NGÀY) */}
                  <Card className="p-5 border-slate-100 shadow-sm lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div>
                          <h3 className="font-bold text-slate-800 text-base">
                            Xu Hướng Đặt Khám Theo Thời Gian
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">
                            Theo dõi số lượng ca đặt khám và ca hoàn thành thực tế
                          </p>
                        </div>
                        <div className="flex items-center bg-slate-100 p-1 rounded-xl shrink-0 self-start sm:self-auto">
                          <button
                            type="button"
                            onClick={() => setTrendTimeRange('7DAYS')}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                              trendTimeRange === '7DAYS'
                                ? 'bg-white text-slate-800 shadow-xs'
                                : 'text-slate-500 hover:text-slate-800'
                            }`}
                          >
                            7 Ngày
                          </button>
                          <button
                            type="button"
                            onClick={() => setTrendTimeRange('14DAYS')}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                              trendTimeRange === '14DAYS'
                                ? 'bg-white text-slate-800 shadow-xs'
                                : 'text-slate-500 hover:text-slate-800'
                            }`}
                          >
                            14 Ngày
                          </button>
                        </div>
                      </div>

                      <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={
                              trendTimeRange === '14DAYS'
                                ? stats?.trend14Days || []
                                : stats?.weeklyTrend || []
                            }
                            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                          >
                            <defs>
                              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4fc3a1" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#4fc3a1" stopOpacity={0.0} />
                              </linearGradient>
                              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                              dataKey={trendTimeRange === '14DAYS' ? 'shortDate' : 'date'}
                              tick={{ fontSize: 11, fill: '#64748b' }}
                            />
                            <YAxis
                              allowDecimals={false}
                              tick={{ fontSize: 11, fill: '#64748b' }}
                            />
                            <Tooltip
                              content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                  const data = payload[0].payload;
                                  return (
                                    <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1">
                                      <p className="font-bold text-slate-200 border-b border-slate-700 pb-1">
                                        {data.date} ({data.dateStr})
                                      </p>
                                      <p className="text-emerald-400">
                                        • Tổng ca đặt: <strong>{data.count}</strong>
                                      </p>
                                      <p className="text-blue-400">
                                        • Đã khám xong: <strong>{data.completed}</strong>
                                      </p>
                                      <p className="text-cyan-300">
                                        • Chờ khám: <strong>{data.confirmed}</strong>
                                      </p>
                                      {data.cancelled > 0 && (
                                        <p className="text-rose-400">
                                          • Đã hủy: <strong>{data.cancelled}</strong>
                                        </p>
                                      )}
                                    </div>
                                  );
                                }
                                return null;
                              }}
                            />
                            <Legend
                              verticalAlign="top"
                              align="right"
                              iconType="circle"
                              wrapperStyle={{ paddingBottom: '10px', fontSize: '11px' }}
                            />
                            <Area
                              type="monotone"
                              dataKey="count"
                              name="Tổng Ca Hẹn"
                              stroke="#4fc3a1"
                              strokeWidth={3}
                              fillOpacity={1}
                              fill="url(#colorCount)"
                              dot={{ r: 4, fill: '#4fc3a1' }}
                            />
                            <Area
                              type="monotone"
                              dataKey="completed"
                              name="Đã Khám Xong"
                              stroke="#3b82f6"
                              strokeWidth={2}
                              fillOpacity={1}
                              fill="url(#colorCompleted)"
                              dot={{ r: 3, fill: '#3b82f6' }}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </Card>

                  {/* BIỂU ĐỒ CƠ CẤU TRẠNG THÁI (DONUT CHART) */}
                  <Card className="p-5 border-slate-100 shadow-sm lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-slate-800 text-base">Cơ Cấu Trạng Thái Lịch Khám</h3>
                      <p className="text-xs text-slate-400 mt-0.5 mb-2">
                        Tỷ trọng phân bổ {stats?.kpis?.totalAllTime ?? 0} ca khám trong hệ thống
                      </p>

                      <div className="h-56 relative flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={stats?.statusDistribution || []}
                              cx="50%"
                              cy="50%"
                              innerRadius={55}
                              outerRadius={85}
                              paddingAngle={4}
                              dataKey="count"
                            >
                              {(stats?.statusDistribution || []).map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                              ))}
                            </Pie>
                            <Tooltip
                              formatter={(value: any, name: any) => [
                                `${value} ca (${Math.round(
                                  ((Number(value) || 0) / (stats?.kpis?.totalAllTime || 1)) * 100
                                )}%)`,
                                name,
                              ]}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <span className="text-2xl font-black text-slate-800 leading-none">
                            {stats?.kpis?.totalAllTime ?? 0}
                          </span>
                          <span className="text-[10px] text-slate-400 uppercase font-semibold mt-0.5">
                            Tổng Ca
                          </span>
                        </div>
                      </div>

                      {/* LEGEND CHI TIẾT */}
                      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-100 text-xs">
                        {(stats?.statusDistribution || []).map((item: any) => (
                          <div key={item.status} className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50/70">
                            <div className="flex items-center gap-1.5 truncate">
                              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.fill }} />
                              <span className="text-slate-700 text-[11px] truncate">{item.name}</span>
                            </div>
                            <span className="font-bold text-slate-900 text-xs shrink-0 ml-1">
                              {item.count}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>

                {/* ROW 2: PHÂN BỔ CHUYÊN KHOA & BẢNG XẾP HẠNG BÁC SĨ */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* BIỂU ĐỒ CỘT CHUYÊN KHOA */}
                  <Card className="p-5 border-slate-100 shadow-sm lg:col-span-7">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-slate-800 text-base">
                          Lượng Khám Theo Chuyên Khoa
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Số ca tiếp nhận và ca đã hoàn thành theo từng khoa phòng
                        </p>
                      </div>
                      <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg font-medium">
                        {stats?.specialtyDistribution?.length || 0} Khoa
                      </span>
                    </div>

                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={stats?.specialtyDistribution || []}
                          margin={{ top: 10, right: 10, left: -20, bottom: 25 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis
                            dataKey="name"
                            interval={0}
                            angle={-25}
                            textAnchor="end"
                            tick={{ fontSize: 10, fill: '#64748b' }}
                            height={45}
                          />
                          <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                          <Tooltip
                            formatter={(value: any, name: any) => [
                              `${value} ca`,
                              name === 'count' ? 'Tổng ca đặt' : 'Đã khám xong',
                            ]}
                          />
                          <Bar dataKey="count" name="Tổng Ca Hẹn" fill="#4fc3a1" radius={[6, 6, 0, 0]} />
                          <Bar dataKey="completedCount" name="Đã Khám Xong" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>

                  {/* BẢNG XẾP HẠNG HIỆU SUẤT BÁC SĨ (TOP DOCTORS) */}
                  <Card className="p-5 border-slate-100 shadow-sm lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-slate-800 text-base">Bác Sĩ Nổi Bật</h3>
                          <p className="text-xs text-slate-400 mt-0.5">
                            Bác sĩ có nhiều lượt khám và hoàn thành tốt nhất
                          </p>
                        </div>
                        <Award className="w-5 h-5 text-amber-500 shrink-0" />
                      </div>

                      {(!stats?.topDoctors || stats.topDoctors.length === 0) ? (
                        <div className="py-12 text-center text-slate-400 text-xs">
                          Chưa có dữ liệu bác sĩ nhận ca
                        </div>
                      ) : (
                        <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                          {stats.topDoctors.slice(0, 5).map((doc: any, idx: number) => (
                            <div
                              key={doc.id}
                              className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="relative shrink-0">
                                  <img
                                    src={
                                      doc.avatarUrl ||
                                      '/images/default-avatar.svg'
                                    }
                                    alt={doc.name}
                                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                                  />
                                  <span
                                    className={`absolute -top-1 -left-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-white ${
                                      idx === 0
                                        ? 'bg-amber-500'
                                        : idx === 1
                                        ? 'bg-slate-400'
                                        : idx === 2
                                        ? 'bg-amber-700'
                                        : 'bg-slate-600'
                                    }`}
                                  >
                                    {idx + 1}
                                  </span>
                                </div>
                                <div className="min-w-0">
                                  <h4 className="font-bold text-slate-900 text-xs truncate">
                                    {doc.name}
                                  </h4>
                                  <p className="text-[10px] text-slate-500 truncate">
                                    {doc.specialty}
                                  </p>
                                </div>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="font-bold text-emerald-600 text-xs">
                                  {doc.completed}/{doc.appointments} ca
                                </span>
                                <p className="text-[10px] text-slate-400">
                                  {formatCurrency(doc.revenue)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </Card>
                </div>

                {/* ROW 3: PHÂN BỔ KHUNG GIỜ KHÁM */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm">
                        Phân Bổ Lượng Bệnh Nhân Theo Khung Giờ
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Giúp Lễ tân & Quản lý bố trí nhân sự phù hợp cho các khung giờ cao điểm
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-semibold">
                        ☀️ Ca Sáng (08:00 - 11:30): {stats?.timeSlotOverview?.morningCount ?? 0} ca
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-800 font-semibold">
                        🌤️ Ca Chiều (13:30 - 17:00): {stats?.timeSlotOverview?.afternoonCount ?? 0} ca
                      </span>
                    </div>
                  </div>

                  <div className="h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={stats?.timeSlotOverview?.hourlyDistribution || []}
                        margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#475569' }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                        <Tooltip
                          formatter={(value: any) => [`${value} lượt khám`, 'Lượng bệnh nhân']}
                        />
                        <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BẢNG TỔNG HỢP LỊCH HẸN */}
            {activeTab === 'appointments' && (
              <div className="space-y-5">
                {/* SEARCH & FILTERS */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Tìm nhanh theo Họ tên bệnh nhân, Số điện thoại, Email hoặc Mã phiếu (PK-...)..."
                        value={appointmentSearchQuery}
                        onChange={(e) => setAppointmentSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl shrink-0">
                      💡 Nhấp vào dòng cuộc hẹn bất kỳ để xem hồ sơ bệnh nhân & in phiếu khám
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Select
                      label="Lọc Theo Trạng Thái"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="">Tất cả trạng thái</option>
                      <option value="PENDING">Chờ sắp xếp bác sĩ</option>
                      <option value="CONFIRMED">Đã xác nhận</option>
                      <option value="COMPLETED">Đã hoàn thành khám</option>
                      <option value="NEEDS_REASSIGNMENT">Cần đổi bác sĩ gấp</option>
                      <option value="CANCELLED">Đã hủy lịch</option>
                    </Select>

                    <Select
                      label="Lọc Theo Chuyên Khoa"
                      value={filterSpecialty}
                      onChange={(e) => setFilterSpecialty(e.target.value)}
                    >
                      <option value="">Tất cả chuyên khoa</option>
                      {specialties.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </Select>

                    <Select
                      label="Lọc Theo Bác Sĩ"
                      value={filterDoctor}
                      onChange={(e) => setFilterDoctor(e.target.value)}
                    >
                      <option value="">Tất cả bác sĩ</option>
                      {doctors.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.user.fullName}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                {/* TABLE */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600 font-bold uppercase border-b border-slate-200">
                      <tr>
                        <th className="p-3.5">Bệnh Nhân</th>
                        <th className="p-3.5">Chuyên Khoa</th>
                        <th className="p-3.5">Bác Sĩ Phụ Trách</th>
                        <th className="p-3.5">Ngày & Giờ Khám</th>
                        <th className="p-3.5">Trạng Thái</th>
                        <th className="p-3.5 text-right">Thao Tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {filteredAppointments.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-10 text-center text-slate-400 font-medium">
                            Không tìm thấy lịch hẹn nào phù hợp với bộ lọc hiện tại.
                          </td>
                        </tr>
                      ) : (
                        filteredAppointments.map((appt) => (
                          <tr
                            key={appt.id}
                            onClick={() => handleOpenAppointmentDetail(appt)}
                            title="Nhấp để xem thông tin chi tiết bệnh nhân, xử lý cuộc hẹn hoặc in phiếu khám"
                            className="hover:bg-emerald-50/50 cursor-pointer transition-colors group"
                          >
                            <td className="p-3.5">
                              <div className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">
                                {appt.patient?.fullName}
                              </div>
                              <div className="text-[11px] font-medium text-slate-500">
                                {appt.patient?.phone}
                                {appt.patient?.email && !appt.patient.email.startsWith('patient_')
                                  ? ` • ${appt.patient.email}`
                                  : ''}
                              </div>
                            </td>
                            <td className="p-3.5 font-semibold text-slate-700">{appt.specialty?.name}</td>
                            <td className="p-3.5 font-semibold text-slate-700">
                              {appt.doctor ? (
                                appt.doctor.user.fullName
                              ) : (
                                <span className="text-amber-600 font-bold">Chưa phân công (Tự động)</span>
                              )}
                            </td>
                            <td className="p-3.5 font-semibold text-slate-800">
                              {formatDate(appt.appointmentDate)} lúc {appt.appointmentTime}
                            </td>
                            <td className="p-3.5">
                              <span
                                className={`px-2.5 py-0.5 rounded-full font-bold border inline-block ${getStatusBadgeStyle(
                                  appt.status,
                                  appt
                                )}`}
                              >
                                {getStatusLabel(appt.status, appt)}
                              </span>
                            </td>
                            <td
                              className="p-3.5 text-right"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="inline-flex items-center justify-end gap-1.5">
                                {appt.status === 'PENDING' && (
                                  <Button
                                    size="sm"
                                    onClick={() => {
                                      setAssignAppt(appt);
                                      setSelectedDoctorForAssign('');
                                    }}
                                  >
                                    Phân Bác Sĩ
                                  </Button>
                                )}

                                {appt.status === 'NEEDS_REASSIGNMENT' && (
                                  <Button
                                    size="sm"
                                    variant="danger"
                                    onClick={() => {
                                      setReassignAppt(appt);
                                      setReassignDoctorId('');
                                      setReassignDate(appt.appointmentDate);
                                      setReassignTime(appt.appointmentTime);
                                    }}
                                  >
                                    Đổi BS Gấp
                                  </Button>
                                )}

                                {appt.status === 'CONFIRMED' && (
                                  <button
                                    type="button"
                                    onClick={() => setPrintSlipAppt(appt)}
                                    title="In phiếu tiếp đón khám bệnh cho bệnh nhân"
                                    className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-600 hover:text-white border border-emerald-200 transition-colors inline-flex items-center gap-1 cursor-pointer"
                                  >
                                    <Printer className="w-3.5 h-3.5" />
                                    <span>In Phiếu</span>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleOpenAppointmentDetail(appt)}
                                  className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Chi Tiết</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: XỬ LÝ ĐỔI LỊCH KHẨN */}
            {activeTab === 'reassignment' && (
              <div className="space-y-4">
                <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 flex items-center gap-3">
                  <AlertOctagon className="w-6 h-6 text-rose-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-rose-900 text-sm">Trung Tâm Xử Lý Lịch Đổi Khẩn Cấp</h4>
                    <p className="text-xs text-rose-700 mt-0.5">
                      Các ca khám bệnh nhân đã đặt bị bác sĩ báo bận đột xuất cần Lễ tân phân công bác sĩ khác hoặc hẹn lại giờ khám ngay.
                    </p>
                  </div>
                </div>

                {needsReassignmentAppts.length === 0 ? (
                  <div className="py-12 text-center text-slate-400">
                    <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-500" />
                    <p className="text-sm font-semibold mt-2">Hiện tại không có lịch hẹn nào bị báo bận khẩn!</p>
                  </div>
                ) : (
                  needsReassignmentAppts.map((appt) => (
                    <div
                      key={appt.id}
                      className="p-5 rounded-2xl border-2 border-rose-200 bg-white hover:shadow-soft transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <Badge variant="rose">CẦN XỬ LÝ GẤP</Badge>
                        <h4 className="font-bold text-slate-800 text-base">
                          Bệnh nhân: {appt.patient?.fullName} (Khoa: {appt.specialty?.name})
                        </h4>
                        <p className="text-xs text-slate-500">
                          Giờ khám ban đầu: {formatDate(appt.appointmentDate)} lúc {appt.appointmentTime}
                        </p>
                      </div>

                      <Button
                        variant="danger"
                        onClick={() => {
                          setReassignAppt(appt);
                          setReassignDoctorId('');
                          setReassignDate(appt.appointmentDate);
                          setReassignTime(appt.appointmentTime);
                        }}
                      >
                        Phân Bác Sĩ Thay Thế
                      </Button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 4: QUẢN LÝ CHUYÊN KHOA */}
            {activeTab === 'specialties' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">Danh Sách Chuyên Khoa Khám Chữa Bệnh</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Quản lý danh mục các khoa phòng, bổ sung chuyên khoa mới hoặc cập nhật thông tin tiếp nhận điều trị ({specialties.length} khoa)
                    </p>
                  </div>
                  <Button onClick={() => setIsSpecialtyModalOpen(true)} className="shrink-0">
                    <Plus className="w-4 h-4 mr-1.5" /> Thêm Chuyên Khoa Mới
                  </Button>
                </div>

                {/* SEARCH BAR FOR SPECIALTIES */}
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 relative">
                  <Search className="w-4 h-4 absolute left-7 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm chuyên khoa theo tên hoặc mô tả bệnh lý tiếp nhận..."
                    value={specialtySearchQuery}
                    onChange={(e) => setSpecialtySearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
                  />
                </div>

                {/* SPECIALTIES GRID */}
                {filteredSpecialtiesList.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                    <Layers className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                    <p className="text-sm font-semibold">Không tìm thấy chuyên khoa phù hợp</p>
                    <p className="text-xs text-slate-400 mt-1">Vui lòng thử lại với từ khóa tìm kiếm khác</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredSpecialtiesList.map((s) => {
                      const specDoctors = doctors.filter((d) => d.specialtyId === s.id);
                      const specAppointments = appointments.filter((a) => a.specialtyId === s.id);

                      return (
                        <Card
                          key={s.id}
                          className="p-5 flex flex-col justify-between hover:shadow-md transition-all border border-slate-100 bg-white group"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-3.5 min-w-0">
                                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-200 shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                                  {getSpecialtyIcon(s.iconUrl, s.name)}
                                </div>
                                <div className="space-y-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="font-bold text-slate-900 text-base leading-tight">
                                      {s.name}
                                    </h4>
                                  </div>
                                  <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 font-semibold">
                                      {specDoctors.length} Bác Sĩ
                                    </span>
                                    <span className="text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100 font-semibold">
                                      {specAppointments.length} Ca Hẹn
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* ACTION BUTTONS: SỬA & XÓA */}
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditSpecialty(s)}
                                  className="p-2 rounded-xl text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200 transition-colors"
                                  title="Chỉnh sửa thông tin chuyên khoa"
                                >
                                  <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeletingSpecialty(s)}
                                  className="p-2 rounded-xl text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-rose-200 transition-colors"
                                  title="Xóa chuyên khoa"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* DESCRIPTION */}
                            <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                              {s.description}
                            </p>
                          </div>

                          {/* DOCTORS PREVIEW IN THIS SPECIALTY */}
                          <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                            {specDoctors.length > 0 ? (
                              <div className="flex items-center gap-2">
                                <div className="flex -space-x-2 overflow-hidden">
                                  {specDoctors.slice(0, 4).map((doc) => (
                                    <img
                                      key={doc.id}
                                      src={getDoctorPortrait(doc.user.avatarUrl, doc.user.fullName, doc.id)}
                                      alt={doc.user.fullName}
                                      title={doc.user.fullName}
                                      className="inline-block h-7 w-7 rounded-full ring-2 ring-white bg-sky-50 object-contain object-bottom pt-0.5"
                                    />
                                  ))}
                                </div>
                                <span className="text-[11px] text-slate-500 font-medium">
                                  {specDoctors.map((d) => d.user.fullName).slice(0, 2).join(', ')}
                                  {specDoctors.length > 2 ? ` và +${specDoctors.length - 2} BS khác` : ''}
                                </span>
                              </div>
                            ) : (
                              <span className="text-[11px] text-amber-600 italic">Chưa có bác sĩ thuộc khoa này</span>
                            )}
                            <span className="text-[11px] text-slate-400 font-mono">
                              ID: {s.id.slice(0, 8)}...
                            </span>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: QUẢN LÝ BÁC SĨ */}
            {activeTab === 'doctors' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">Danh Sách Bác Sĩ Phụ Trách</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Quản lý hồ sơ công tác, cập nhật thông tin hoặc cho thôi công tác đội ngũ {doctors.length} bác sĩ
                    </p>
                  </div>
                  <Button onClick={() => setIsDoctorModalOpen(true)} className="shrink-0">
                    <Plus className="w-4 h-4 mr-1.5" /> Thêm Bác Sĩ Mới
                  </Button>
                </div>

                {/* SEARCH & SPECIALTY FILTER BAR */}
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-7 relative">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Tìm kiếm bác sĩ theo họ tên, email, học vị..."
                      value={doctorSearchQuery}
                      onChange={(e) => setDoctorSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <select
                      value={doctorSpecialtyFilter}
                      onChange={(e) => setDoctorSpecialtyFilter(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
                    >
                      <option value="">Tất cả chuyên khoa ({doctors.length} bác sĩ)</option>
                      {specialties.map((s) => {
                        const count = doctors.filter((d) => d.specialtyId === s.id).length;
                        return (
                          <option key={s.id} value={s.id}>
                            {s.name} ({count} BS)
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                {/* DOCTOR CARDS GRID */}
                {filteredDoctorsList.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                    <Users className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                    <p className="text-sm font-semibold">Không tìm thấy bác sĩ phù hợp với điều kiện tìm kiếm</p>
                    <p className="text-xs text-slate-400 mt-1">Vui lòng thử từ khóa khác hoặc bỏ lọc chuyên khoa</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredDoctorsList.map((doc) => (
                      <Card
                        key={doc.id}
                        className="p-5 flex flex-col justify-between hover:shadow-md transition-all border border-slate-100 bg-white group"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3.5 min-w-0">
                              <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-sky-100 to-slate-50 border-2 border-emerald-100 shadow-xs shrink-0 overflow-hidden flex items-end justify-center">
                                <img
                                  src={getDoctorPortrait(doc.user.avatarUrl, doc.user.fullName, doc.id)}
                                  alt={doc.user.fullName}
                                  className="w-full h-full object-contain object-bottom pt-1"
                                />
                              </div>
                              <div className="space-y-1 min-w-0">
                                <Badge variant="emerald" className="text-[10px] py-0.5">
                                  {doc.specialty?.name}
                                </Badge>
                                <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-tight truncate">
                                  {doc.user.fullName}
                                </h4>
                                <p className="text-xs font-medium text-slate-600 truncate">{doc.degree}</p>
                              </div>
                            </div>

                            {/* ACTION BUTTONS: SỬA & XÓA */}
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleOpenEditDoctor(doc)}
                                className="p-2 rounded-xl text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200 transition-colors"
                                title="Chỉnh sửa thông tin bác sĩ"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeletingDoctor(doc)}
                                className="p-2 rounded-xl text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-rose-200 transition-colors"
                                title="Xóa / Cho thôi công tác"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* CONTACT META INFO */}
                          <div className="mt-3.5 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
                            <div className="flex items-center gap-1.5 truncate">
                              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">{doc.user.email}</span>
                            </div>
                            <div className="flex items-center gap-1.5 truncate">
                              <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">{doc.user.phone || 'Chưa cập nhật'}</span>
                            </div>
                          </div>

                          {/* BIO PREVIEW */}
                          {doc.bio && (
                            <p className="text-xs text-slate-500 mt-2.5 line-clamp-2 italic bg-slate-50 p-2 rounded-xl border border-slate-100">
                              "{doc.bio}"
                            </p>
                          )}
                        </div>

                        {/* BOTTOM INFO ROW */}
                        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="font-semibold text-emerald-700 bg-emerald-50/80 px-2.5 py-1 rounded-lg border border-emerald-100">
                            Giá khám: {formatCurrency(doc.consultationFee)}
                          </span>
                          <span className="text-slate-500 font-medium">
                            Kinh nghiệm: <strong className="text-slate-700">{doc.experienceYears} năm</strong>
                          </span>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* ASSIGN DOCTOR MODAL */}
      <Dialog
        isOpen={!!assignAppt}
        onClose={() => setAssignAppt(null)}
        title="Phân Công Bác Sĩ Khám Bệnh"
        description="Chọn bác sĩ còn lịch trống cho thời gian bệnh nhân đã chọn."
        maxWidth="md"
      >
        {assignAppt && (
          <div className="space-y-6 pt-2">
            <div className="bg-slate-50 p-4 rounded-xl text-xs space-y-1 border border-slate-200">
              <p>
                <strong className="text-slate-800">Chuyên Khoa:</strong> {assignAppt.specialty?.name}
              </p>
              <p>
                <strong className="text-slate-800">Thời Gian:</strong>{' '}
                {formatDate(assignAppt.appointmentDate)} lúc {assignAppt.appointmentTime}
              </p>
              <p>
                <strong className="text-slate-800">Bệnh Nhân:</strong> {assignAppt.patient?.fullName}
              </p>
            </div>

            <Select
              label="Chọn Bác Sĩ Phụ Trách Khám *"
              value={selectedDoctorForAssign}
              onChange={(e) => setSelectedDoctorForAssign(e.target.value)}
            >
              <option value="">Chọn bác sĩ...</option>
              {doctors
                .filter((d) => d.specialtyId === assignAppt.specialtyId)
                .map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.user.fullName} ({doc.degree})
                  </option>
                ))}
            </Select>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => setAssignAppt(null)}>
                Hủy
              </Button>
              <Button isLoading={isSubmittingAssign} onClick={handleAssignDoctorSubmit}>
                Xác Nhận Phân Bác Sĩ
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* REASSIGN DOCTOR MODAL */}
      <Dialog
        isOpen={!!reassignAppt}
        onClose={() => setReassignAppt(null)}
        title="Phân Bác Sĩ Thay Thế Khẩn Cấp"
        description="Đổi bác sĩ khám thay thế cho ca bị báo bận đột xuất."
        maxWidth="md"
      >
        {reassignAppt && (
          <div className="space-y-4 pt-2">
            <Select
              label="Bác Sĩ Khám Thay Thế *"
              value={reassignDoctorId}
              onChange={(e) => setReassignDoctorId(e.target.value)}
            >
              <option value="">Chọn bác sĩ thay thế...</option>
              {doctors
                .filter((d) => d.specialtyId === reassignAppt.specialtyId)
                .map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.user.fullName} ({doc.degree})
                  </option>
                ))}
            </Select>

            <Input
              type="date"
              label="Ngày Khám Hẹn Lại"
              value={reassignDate}
              onChange={(e) => setReassignDate(e.target.value)}
            />

            <Input
              type="text"
              label="Giờ Khám (Ví dụ: 15:00)"
              value={reassignTime}
              onChange={(e) => setReassignTime(e.target.value)}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setReassignAppt(null)}>
                Hủy
              </Button>
              <Button
                variant="danger"
                isLoading={isSubmittingReassign}
                onClick={handleReassignSubmit}
              >
                Xác Nhận Đổi Bác Sĩ
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* ADD SPECIALTY MODAL */}
      <Dialog
        isOpen={isSpecialtyModalOpen}
        onClose={() => setIsSpecialtyModalOpen(false)}
        title="Tạo Chuyên Khoa Mới"
        description="Thêm khoa khám bệnh mới vào danh mục dịch vụ của phòng khám CarePlus+."
        maxWidth="md"
      >
        <form onSubmit={handleCreateSpecialty} className="space-y-4 pt-2">
          <Input
            label="Tên Chuyên Khoa *"
            placeholder="Ví dụ: Khoa Thần Kinh Học"
            value={newSpecName}
            onChange={(e) => setNewSpecName(e.target.value)}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Biểu Tượng Đại Diện (Icon)
            </label>
            <select
              value={newSpecIcon}
              onChange={(e) => setNewSpecIcon(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
            >
              {SPECIALTY_ICON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Mô Tả Chuyên Khoa & Bệnh Lý Tiếp Nhận *
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
              placeholder="Mô tả các bệnh lý, triệu chứng và kỹ thuật chuyên sâu khoa tiếp nhận..."
              value={newSpecDesc}
              onChange={(e) => setNewSpecDesc(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setIsSpecialtyModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" isLoading={isSubmittingSpecialty}>
              Lưu Chuyên Khoa
            </Button>
          </div>
        </form>
      </Dialog>

      {/* EDIT SPECIALTY MODAL */}
      <Dialog
        isOpen={!!editingSpecialty}
        onClose={() => setEditingSpecialty(null)}
        title="Chỉnh Sửa Thông Tin Chuyên Khoa"
        description="Cập nhật tên gọi, biểu tượng và mô tả bệnh lý của chuyên khoa."
        maxWidth="md"
      >
        <form onSubmit={handleEditSpecialtySubmit} className="space-y-4 pt-2">
          <Input
            label="Tên Chuyên Khoa *"
            placeholder="Ví dụ: Khoa Tim Mạch"
            value={editSpecName}
            onChange={(e) => setEditSpecName(e.target.value)}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Biểu Tượng Đại Diện (Icon)
            </label>
            <select
              value={editSpecIcon}
              onChange={(e) => setEditSpecIcon(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
            >
              {SPECIALTY_ICON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Mô Tả Chuyên Khoa & Bệnh Lý Tiếp Nhận *
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
              placeholder="Mô tả các bệnh lý, triệu chứng và kỹ thuật chuyên sâu..."
              value={editSpecDesc}
              onChange={(e) => setNewSpecDesc(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setEditingSpecialty(null)}>
              Hủy Bỏ
            </Button>
            <Button type="submit" isLoading={isSubmittingEditSpec}>
              Lưu Thay Đổi
            </Button>
          </div>
        </form>
      </Dialog>

      {/* DELETE SPECIALTY CONFIRMATION MODAL */}
      <Dialog
        isOpen={!!deletingSpecialty}
        onClose={() => setDeletingSpecialty(null)}
        title="Xác Nhận Xóa Chuyên Khoa"
        maxWidth="md"
      >
        {deletingSpecialty && (() => {
          const docCount = doctors.filter((d) => d.specialtyId === deletingSpecialty.id).length;
          const apptCount = appointments.filter((a) => a.specialtyId === deletingSpecialty.id).length;

          return (
            <div className="space-y-4 pt-2">
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3.5">
                <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                <div className="text-xs text-rose-900 space-y-1">
                  <p className="font-bold text-sm text-rose-950">
                    Bạn có chắc chắn muốn xóa chuyên khoa này?
                  </p>
                  <p>
                    Chuyên khoa: <strong className="font-bold">{deletingSpecialty.name}</strong>
                  </p>
                  <p>
                    Hiện có: <strong>{docCount} bác sĩ</strong> và <strong>{apptCount} ca khám</strong> liên kết.
                  </p>
                  <p className="text-rose-700 mt-2 pt-2 border-t border-rose-200/60 leading-relaxed">
                    ⚠️ <strong>Cảnh báo quan trọng:</strong> Khi xóa chuyên khoa, toàn bộ hồ sơ bác sĩ và lịch hẹn thuộc khoa này sẽ được dọn dẹp an toàn khỏi hệ thống để tránh xung đột dữ liệu.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" type="button" onClick={() => setDeletingSpecialty(null)}>
                  Hủy Bỏ
                </Button>
                <Button
                  variant="danger"
                  type="button"
                  isLoading={isSubmittingDeleteSpec}
                  onClick={handleDeleteSpecialtySubmit}
                >
                  Xác Nhận Xóa Chuyên Khoa
                </Button>
              </div>
            </div>
          );
        })()}
      </Dialog>

      {/* ADD DOCTOR MODAL */}
      <Dialog
        isOpen={isDoctorModalOpen}
        onClose={() => setIsDoctorModalOpen(false)}
        title="Thêm Hồ Sơ Bác Sĩ Mới"
        description="Khởi tạo tài khoản bác sĩ mới, cấp quyền truy cập và tự động sinh 5 lịch trực tuần."
        maxWidth="lg"
      >
        <form onSubmit={handleCreateDoctor} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Họ và Tên Bác Sĩ *"
              placeholder="Ví dụ: BS CKII. Nguyễn Văn B"
              value={newDocName}
              onChange={(e) => setNewDocName(e.target.value)}
              required
            />
            <Input
              label="Địa Chỉ Email *"
              type="email"
              placeholder="bacsib@clinic.com"
              value={newDocEmail}
              onChange={(e) => setNewDocEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Số Điện Thoại *"
              placeholder="0912345678"
              value={newDocPhone}
              onChange={(e) => setNewDocPhone(e.target.value)}
              required
            />
            <Select
              label="Chuyên Khoa Phụ Trách *"
              value={newDocSpecialty}
              onChange={(e) => setNewDocSpecialty(e.target.value)}
              required
            >
              <option value="">Chọn Chuyên Khoa</option>
              {specialties.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Bằng Cấp / Học Vị *"
              placeholder="Ví dụ: Thạc sĩ, Bác sĩ CKI"
              value={newDocDegree}
              onChange={(e) => setNewDocDegree(e.target.value)}
              required
            />
            <Input
              type="number"
              label="Kinh Nghiệm (Năm) *"
              value={newDocExp}
              onChange={(e) => setNewDocExp(Number(e.target.value))}
              required
              min={0}
            />
            <Input
              type="number"
              label="Giá Khám Tư Vấn ($) *"
              value={newDocFee}
              onChange={(e) => setNewDocFee(Number(e.target.value))}
              required
              min={0}
            />
          </div>

          <Input
            label="URL Ảnh Đại Diện (Avatar)"
            placeholder="https://images.unsplash.com/..."
            value={newDocAvatar}
            onChange={(e) => setNewDocAvatar(e.target.value)}
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Tóm Tắt Tiểu Sử & Kinh Nghiệm Bác Sĩ *
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
              placeholder="Kinh nghiệm khám chữa bệnh, chứng chỉ hành nghề..."
              value={newDocBio}
              onChange={(e) => setNewDocBio(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setIsDoctorModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" isLoading={isSubmittingDoctor}>
              Lưu Hồ Sơ Bác Sĩ
            </Button>
          </div>
        </form>
      </Dialog>

      {/* EDIT DOCTOR MODAL */}
      <Dialog
        isOpen={!!editingDoctor}
        onClose={() => setEditingDoctor(null)}
        title="Chỉnh Sửa Thông Tin Bác Sĩ"
        description="Cập nhật thông tin công tác, học vị, chuyên khoa và giá khám của bác sĩ."
        maxWidth="lg"
      >
        <form onSubmit={handleEditDoctorSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Họ và Tên Bác Sĩ *"
              placeholder="Ví dụ: BS CKII. Nguyễn Văn A"
              value={editDocName}
              onChange={(e) => setEditDocName(e.target.value)}
              required
            />
            <Input
              label="Địa Chỉ Email *"
              type="email"
              placeholder="bacsi@clinic.com"
              value={editDocEmail}
              onChange={(e) => setEditDocEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Số Điện Thoại *"
              placeholder="0912345678"
              value={editDocPhone}
              onChange={(e) => setEditDocPhone(e.target.value)}
              required
            />
            <Select
              label="Chuyên Khoa Phụ Trách *"
              value={editDocSpecialty}
              onChange={(e) => setEditDocSpecialty(e.target.value)}
              required
            >
              <option value="">Chọn Chuyên Khoa</option>
              {specialties.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Bằng Cấp / Học Vị *"
              placeholder="Ví dụ: Thạc sĩ, Bác sĩ CKI"
              value={editDocDegree}
              onChange={(e) => setEditDocDegree(e.target.value)}
              required
            />
            <Input
              type="number"
              label="Kinh Nghiệm (Năm) *"
              value={editDocExp}
              onChange={(e) => setEditDocExp(Number(e.target.value))}
              required
              min={0}
            />
            <Input
              type="number"
              label="Giá Khám Tư Vấn ($) *"
              value={editDocFee}
              onChange={(e) => setEditDocFee(Number(e.target.value))}
              required
              min={0}
            />
          </div>

          <Input
            label="URL Ảnh Đại Diện (Avatar)"
            placeholder="https://images.unsplash.com/..."
            value={editDocAvatar}
            onChange={(e) => setEditDocAvatar(e.target.value)}
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Tóm Tắt Tiểu Sử & Kinh Nghiệm Khám Bệnh *
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fc3a1]"
              placeholder="Kinh nghiệm khám chữa bệnh, thành tựu..."
              value={editDocBio}
              onChange={(e) => setEditDocBio(e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setEditingDoctor(null)}>
              Hủy Bỏ
            </Button>
            <Button type="submit" isLoading={isSubmittingEditDoc}>
              Lưu Thay Đổi
            </Button>
          </div>
        </form>
      </Dialog>

      {/* DELETE DOCTOR CONFIRMATION MODAL */}
      <Dialog
        isOpen={!!deletingDoctor}
        onClose={() => setDeletingDoctor(null)}
        title="Xác Nhận Xóa / Cho Thôi Công Tác"
        maxWidth="md"
      >
        {deletingDoctor && (
          <div className="space-y-4 pt-2">
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3.5">
              <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-xs text-rose-900 space-y-1">
                <p className="font-bold text-sm text-rose-950">
                  Bạn có chắc chắn muốn xóa bác sĩ này?
                </p>
                <p>
                  Bác sĩ: <strong className="font-bold">{deletingDoctor.user.fullName}</strong>
                </p>
                <p>
                  Chuyên khoa: <strong>{deletingDoctor.specialty?.name}</strong> • Email: {deletingDoctor.user.email}
                </p>
                <p className="text-rose-700 mt-2 pt-2 border-t border-rose-200/60 leading-relaxed">
                  ⚠️ <strong>Lưu ý quan trọng:</strong> Toàn bộ lịch làm việc của bác sĩ sẽ bị hủy. Các ca khám đang chờ của bác sĩ sẽ được tự động chuyển sang trạng thái <strong>"Cần đổi bác sĩ gấp"</strong> để Lễ tân điều phối bác sĩ thay thế kịp thời.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" type="button" onClick={() => setDeletingDoctor(null)}>
                Hủy Bỏ
              </Button>
              <Button
                variant="danger"
                type="button"
                isLoading={isSubmittingDeleteDoc}
                onClick={handleDeleteDoctorSubmit}
              >
                Xác Nhận Xóa Bác Sĩ
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* APPOINTMENT DETAIL & RECEPTION COORDINATION MODAL */}
      <Dialog
        isOpen={!!selectedDetailAppt}
        onClose={() => {
          setSelectedDetailAppt(null);
          setConfirmCancelInModal(false);
        }}
        title="Hồ Sơ Chi Tiết Cuộc Hẹn & Tiếp Đón Bệnh Nhân"
        description="Xem thông tin bệnh nhân đã khai báo khi đặt lịch, điều phối bác sĩ, xác nhận/hủy hẹn hoặc in phiếu khám."
        maxWidth="2xl"
      >
        {selectedDetailAppt && (
          <div className="space-y-5 pt-1">
            {/* TOP META & STATUS BAR */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-extrabold text-emerald-800 bg-emerald-100/80 border border-emerald-300 px-2.5 py-1 rounded-lg">
                  MÃ HẸN: PK-{selectedDetailAppt.id.substring(0, 8).toUpperCase()}
                </span>
                <span className="text-slate-500 font-medium">
                  • Hình thức:{' '}
                  <strong className="text-slate-700">
                    {selectedDetailAppt.bookingType === 'AUTO_ASSIGN'
                      ? 'Hệ thống tự động xếp'
                      : 'Bệnh nhân tự chọn bác sĩ'}
                  </strong>
                </span>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadgeStyle(
                  selectedDetailAppt.status,
                  selectedDetailAppt
                )}`}
              >
                {getStatusLabel(selectedDetailAppt.status, selectedDetailAppt)}
              </span>
            </div>

            {/* SECTION 1: PATIENT PERSONAL INFO */}
            <div className="p-4 sm:p-5 rounded-2xl border-2 border-emerald-100 bg-gradient-to-br from-emerald-50/40 via-white to-slate-50/60 space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-100 pb-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-emerald-600" />
                  1. Thông Tin Cá Nhân Bệnh Nhân (Khai Báo Khi Đặt Lịch)
                </h4>
                {selectedDetailAppt.createdAt && (
                  <span className="text-[11px] text-slate-500 font-medium">
                    Đặt ngày: {formatDate(selectedDetailAppt.createdAt)}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={selectedDetailAppt.patient?.avatarUrl || '/images/default-avatar.svg'}
                  alt={selectedDetailAppt.patient?.fullName || 'Bệnh nhân'}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-300 bg-white shadow-xs shrink-0"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 w-full text-xs">
                  <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Họ và Tên Bệnh Nhân</p>
                    <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                      {selectedDetailAppt.patient?.fullName || 'Chưa cập nhật'}
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Số Điện Thoại Liên Hệ</p>
                      <a
                        href={`tel:${selectedDetailAppt.patient?.phone || ''}`}
                        className="text-sm font-extrabold text-emerald-700 hover:underline mt-0.5 inline-flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {selectedDetailAppt.patient?.phone || 'Chưa cập nhật'}
                      </a>
                    </div>
                    {selectedDetailAppt.patient?.phone && (
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(selectedDetailAppt.patient?.phone || '');
                          toast.success('Đã sao chép số điện thoại bệnh nhân');
                        }}
                        title="Sao chép SĐT"
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200/80 sm:col-span-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Địa Chỉ Email</p>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {selectedDetailAppt.patient?.email &&
                      !selectedDetailAppt.patient.email.startsWith('patient_')
                        ? selectedDetailAppt.patient.email
                        : 'Không khai báo email cá nhân (Khách đặt nhanh bằng SĐT)'}
                    </p>
                  </div>
                </div>
              </div>

              {/* INITIAL SYMPTOMS / NOTES */}
              <div className="bg-amber-50/70 border border-amber-200/90 rounded-xl p-3.5 space-y-1">
                <p className="text-[11px] font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-600" />
                  Triệu Chứng / Ghi Chú Ban Đầu Của Bệnh Nhân:
                </p>
                <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                  {selectedDetailAppt.patientNotes
                    ? `"${selectedDetailAppt.patientNotes}"`
                    : 'Bệnh nhân không ghi chú triệu chứng cụ thể khi đặt lịch.'}
                </p>
              </div>
            </div>

            {/* SECTION 2: SPECIALTY, DOCTOR & COORDINATION CONTROLS */}
            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2.5">
                <Stethoscope className="w-4 h-4 text-[#4fc3a1]" />
                2. Thông Tin Chuyên Khoa & Điều Phối Lịch Khám
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Chuyên Khoa Khám</p>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">
                    {selectedDetailAppt.specialty?.name}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Ngày & Giờ Hẹn</p>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">
                    {formatDate(selectedDetailAppt.appointmentDate)} • {selectedDetailAppt.appointmentTime}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Phí Khám Dự Kiến</p>
                  <p className="font-extrabold text-emerald-700 text-sm mt-0.5">
                    {selectedDetailAppt.doctor
                      ? formatCurrency(selectedDetailAppt.doctor.consultationFee)
                      : 'Theo bác sĩ phân công'}
                  </p>
                </div>
              </div>

              {/* COORDINATION CONTROLS (IF NOT COMPLETED) */}
              {selectedDetailAppt.status !== 'COMPLETED' && (
                <div className="pt-2 border-t border-slate-100 space-y-3.5">
                  <p className="text-xs font-bold text-slate-700">
                    Điều phối Bác sĩ phụ trách / Thay đổi khung giờ hẹn:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-6">
                      <Select
                        label="Bác Sĩ Phụ Trách (Cùng Chuyên Khoa)"
                        value={detailDoctorId}
                        onChange={(e) => setDetailDoctorId(e.target.value)}
                      >
                        <option value="">-- Chọn bác sĩ phụ trách --</option>
                        {doctors
                          .filter((d) => d.specialtyId === selectedDetailAppt.specialtyId)
                          .map((doc) => (
                            <option key={doc.id} value={doc.id}>
                              {doc.user.fullName} ({doc.degree} - {formatCurrency(doc.consultationFee)})
                            </option>
                          ))}
                      </Select>
                    </div>

                    <div className="sm:col-span-3">
                      <Input
                        type="date"
                        label="Ngày Khám"
                        value={detailDate}
                        onChange={(e) => setDetailDate(e.target.value)}
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <Select
                        label="Khung Giờ"
                        value={detailTime}
                        onChange={(e) => setDetailTime(e.target.value)}
                      >
                        {!ALL_STANDARD_SLOTS.includes(detailTime) && detailTime && (
                          <option value={detailTime}>{detailTime}</option>
                        )}
                        {ALL_STANDARD_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  {/* QUICK ACTION BUTTONS */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="sm"
                        isLoading={isUpdatingDetail}
                        onClick={handleSaveDetailCoordination}
                        className="bg-[#10b981] hover:bg-emerald-600 font-bold"
                      >
                        <ClipboardCheck className="w-4 h-4 mr-1.5" />
                        {selectedDetailAppt.doctorId
                          ? 'Cập Nhật Phân Công & Xác Nhận'
                          : 'Phân Bác Sĩ & Xác Nhận Khám'}
                      </Button>

                      {selectedDetailAppt.status !== 'CONFIRMED' && selectedDetailAppt.doctorId && (
                        <Button
                          size="sm"
                          variant="outline"
                          isLoading={isUpdatingDetail}
                          onClick={() => handleQuickStatusUpdate(selectedDetailAppt, 'CONFIRMED')}
                          className="border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-bold"
                        >
                          <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-600" />
                          Xác Nhận Lịch Khám
                        </Button>
                      )}

                      {selectedDetailAppt.status === 'CANCELLED' && !selectedDetailAppt.doctorId && (
                        <Button
                          size="sm"
                          variant="outline"
                          isLoading={isUpdatingDetail}
                          onClick={() => handleQuickStatusUpdate(selectedDetailAppt, 'PENDING')}
                          className="border-amber-300 text-amber-800 hover:bg-amber-50 font-bold"
                        >
                          <RefreshCw className="w-4 h-4 mr-1.5" />
                          Khôi Phục Lịch Chờ
                        </Button>
                      )}
                    </div>

                    {selectedDetailAppt.status !== 'CANCELLED' && !confirmCancelInModal && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setConfirmCancelInModal(true)}
                        className="border-rose-200 text-rose-600 hover:bg-rose-50 font-bold"
                      >
                        <XCircle className="w-4 h-4 mr-1.5" />
                        Hủy Lịch Hẹn
                      </Button>
                    )}
                  </div>

                  {/* INLINE CANCEL CONFIRMATION */}
                  {confirmCancelInModal && (
                    <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-xs text-rose-900">
                        <strong className="font-bold">Xác nhận hủy lịch hẹn?</strong> Trạng thái sẽ chuyển sang{' '}
                        <span className="underline">Đã hủy</span> và giải phóng khung giờ khám của bác sĩ.
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setConfirmCancelInModal(false)}
                        >
                          Không
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          isLoading={isUpdatingDetail}
                          onClick={() => handleQuickStatusUpdate(selectedDetailAppt, 'CANCELLED')}
                        >
                          Xác Nhận Hủy Lịch
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* SECTION 3: COMPLETED MEDICAL RECORD SUMMARY (IF AVAILABLE) */}
            {selectedDetailAppt.status === 'COMPLETED' && selectedDetailAppt.medicalRecord && (
              <div className="p-4 sm:p-5 rounded-2xl border-2 border-blue-100 bg-blue-50/40 space-y-3 text-xs">
                <h4 className="font-extrabold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  3. Kết Quả Khám Lâm Sàng & Đơn Thuốc Đã Cấp
                </h4>
                <div className="bg-white p-3.5 rounded-xl border border-blue-100 space-y-1.5">
                  <p>
                    <strong className="text-slate-700">Chẩn đoán y khoa:</strong>{' '}
                    <span className="font-bold text-slate-900">
                      {selectedDetailAppt.medicalRecord.diagnosis}
                    </span>
                  </p>
                  <p>
                    <strong className="text-slate-700">Triệu chứng ghi nhận:</strong>{' '}
                    {selectedDetailAppt.medicalRecord.symptoms}
                  </p>
                  {selectedDetailAppt.medicalRecord.notes && (
                    <p>
                      <strong className="text-slate-700">Lời dặn của bác sĩ:</strong>{' '}
                      {selectedDetailAppt.medicalRecord.notes}
                    </p>
                  )}
                </div>
                {selectedDetailAppt.medicalRecord.prescriptions?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDetailAppt.medicalRecord.prescriptions.map((rx, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 bg-white text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg font-semibold"
                      >
                        <Pill className="w-3 h-3 text-emerald-600" />
                        {rx.medicineName} ({rx.dosage})
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* MODAL FOOTER: PRINT CHECK-IN SLIP & CLOSE */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <div className="text-[11px] text-slate-500">
                Khi bệnh nhân đến quầy Lễ tân, hãy kiểm tra SĐT và in phiếu tiếp đón để hướng dẫn vào buồng khám.
              </div>
              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end shrink-0">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedDetailAppt(null);
                    setConfirmCancelInModal(false);
                  }}
                >
                  Đóng
                </Button>

                {selectedDetailAppt.status !== 'CANCELLED' && (
                  <Button
                    onClick={() => setPrintSlipAppt(selectedDetailAppt)}
                    className="bg-sky-700 hover:bg-sky-800 text-white font-bold shadow-md"
                  >
                    <Printer className="w-4 h-4 mr-1.5" />
                    In Phiếu Tiếp Đón Khám
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </Dialog>

      {/* PRINTABLE PATIENT CHECK-IN SLIP MODAL */}
      <Dialog
        isOpen={!!printSlipAppt}
        onClose={() => setPrintSlipAppt(null)}
        title="Xem Trước Phiếu Tiếp Đón & Xác Nhận Khám Bệnh"
        description="Phiếu in trao cho bệnh nhân tại quầy Lễ tân khi đến xác nhận lịch khám tại phòng khám."
        maxWidth="2xl"
      >
        {printSlipAppt && (
          <div className="space-y-5">
            {/* PRINTABLE PAPER SHEET */}
            <div
              id="printable-checkin-slip"
              className="bg-white border-2 border-slate-300 rounded-2xl p-6 sm:p-8 text-slate-900 space-y-6 shadow-xs"
            >
              {/* CLINIC HEADER */}
              <div className="flex items-start justify-between border-b-2 border-slate-800 pb-4 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#10b981] text-white flex items-center justify-center font-bold">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-slate-900">
                        PHÒNG KHÁM ĐA KHOA CAREPLUS+
                      </h2>
                      <p className="text-[11px] font-semibold text-emerald-700">
                        Hệ Thống Tiếp Đón & Khám Chữa Bệnh Chất Lượng Cao
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 pt-1">
                    Địa chỉ: Số 123 Đường Y Học, Tòa nhà CarePlus+, Phường Hoàng Mai, TP. Hà Nội
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Hotline: <strong>090-123-4567</strong> • Website: careplus.vn
                  </p>
                </div>

                <div className="text-right shrink-0 space-y-1">
                  <div className="inline-block bg-slate-900 text-white font-black text-xs px-3 py-1 rounded-md tracking-wider">
                    MÃ PHIẾU: PK-{printSlipAppt.id.substring(0, 8).toUpperCase()}
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Ngày in: {new Date().toLocaleDateString('vi-VN')} •{' '}
                    {new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="text-[11px] font-bold text-emerald-700 uppercase">
                    ✓ Đã Xác Nhận Tiếp Đón
                  </p>
                </div>
              </div>

              {/* SLIP TITLE */}
              <div className="text-center space-y-1 py-1">
                <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wide text-slate-900">
                  PHIẾU TIẾP ĐÓN & XÁC NHẬN KHÁM BỆNH
                </h1>
                <p className="text-xs text-slate-500 italic">
                  (Bệnh nhân vui lòng cầm phiếu này di chuyển tới buồng khám chuyên khoa)
                </p>
              </div>

              {/* CLINIC ROOM & SCHEDULE HIGHLIGHT BOX */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-emerald-50/70 border-2 border-emerald-600/40 rounded-2xl p-4 text-xs">
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Chuyên Khoa Tiếp Nhận</p>
                  <p className="text-base font-black text-emerald-900">
                    {printSlipAppt.specialty?.name}
                  </p>
                  <p className="text-slate-700">
                    <strong>Bác sĩ phụ trách:</strong>{' '}
                    {printSlipAppt.doctor
                      ? `${printSlipAppt.doctor.user.fullName} (${printSlipAppt.doctor.degree})`
                      : 'Bác sĩ trực chuyên khoa'}
                  </p>
                </div>

                <div className="space-y-1.5 sm:border-l sm:border-emerald-200 sm:pl-4">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Thời Gian Khám Hẹn</p>
                  <p className="text-base font-black text-slate-900">
                    {printSlipAppt.appointmentTime} — {formatDate(printSlipAppt.appointmentDate)}
                  </p>
                  <p className="text-slate-700">
                    <strong>Phí khám lâm sàng:</strong>{' '}
                    <span className="font-bold text-emerald-800">
                      {printSlipAppt.doctor
                        ? formatCurrency(printSlipAppt.doctor.consultationFee)
                        : 'Theo bảng giá niêm yết'}
                    </span>
                  </p>
                </div>
              </div>

              {/* PATIENT PERSONAL INFORMATION TABLE */}
              <div className="space-y-2.5 text-xs">
                <h3 className="font-extrabold uppercase tracking-wider text-slate-800 text-xs border-b border-slate-200 pb-1">
                  I. Thông Tin Hành Chính Bệnh Nhân
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 pt-1">
                  <p>
                    <span className="text-slate-500">Họ và tên người bệnh:</span>{' '}
                    <strong className="text-sm font-extrabold text-slate-900 uppercase">
                      {printSlipAppt.patient?.fullName}
                    </strong>
                  </p>
                  <p>
                    <span className="text-slate-500">Số điện thoại:</span>{' '}
                    <strong className="text-sm font-bold text-slate-900">
                      {printSlipAppt.patient?.phone}
                    </strong>
                  </p>
                  <p>
                    <span className="text-slate-500">Địa chỉ Email:</span>{' '}
                    <strong className="font-semibold text-slate-800">
                      {printSlipAppt.patient?.email &&
                      !printSlipAppt.patient.email.startsWith('patient_')
                        ? printSlipAppt.patient.email
                        : 'Không đăng ký'}
                    </strong>
                  </p>
                  <p>
                    <span className="text-slate-500">Hình thức đăng ký:</span>{' '}
                    <strong className="font-semibold text-slate-800">
                      Đặt lịch khám trực tuyến
                    </strong>
                  </p>
                </div>
              </div>

              {/* INITIAL SYMPTOMS */}
              <div className="space-y-2 text-xs">
                <h3 className="font-extrabold uppercase tracking-wider text-slate-800 text-xs border-b border-slate-200 pb-1">
                  II. Triệu Chứng / Yêu Cầu Khám Ban Đầu
                </h3>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 min-h-[48px]">
                  {printSlipAppt.patientNotes ||
                    'Khám kiểm tra sức khỏe chuyên khoa và tư vấn theo lịch hẹn.'}
                </div>
              </div>

              {/* PATIENT INSTRUCTIONS */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-[11px] text-slate-700 space-y-1">
                <p className="font-bold text-slate-900 uppercase">Hướng dẫn dành cho Bệnh nhân:</p>
                <p>1. Vui lòng nộp phiếu này tại cửa buồng khám thuộc <strong>{printSlipAppt.specialty?.name}</strong> và ngồi chờ gọi tên.</p>
                <p>2. Sau khi khám xong, kết quả chẩn đoán & đơn thuốc điện tử có thể tra cứu trực tuyến bằng SĐT <strong>{printSlipAppt.patient?.phone}</strong>.</p>
              </div>

              {/* SIGNATURE ROW */}
              <div className="grid grid-cols-2 gap-6 pt-4 text-center text-xs">
                <div className="space-y-12">
                  <div>
                    <p className="font-bold uppercase text-slate-800">Người Bệnh</p>
                    <p className="text-[11px] text-slate-500 italic">(Ký và ghi rõ họ tên)</p>
                  </div>
                  <p className="font-semibold text-slate-800">{printSlipAppt.patient?.fullName}</p>
                </div>

                <div className="space-y-12">
                  <div>
                    <p className="font-bold uppercase text-slate-800">Nhân Viên Lễ Tân Tiếp Đón</p>
                    <p className="text-[11px] text-slate-500 italic">(Ký xác nhận tiếp đón)</p>
                  </div>
                  <p className="font-semibold text-slate-800">{user?.fullName || 'Quầy Lễ Tân CarePlus+'}</p>
                </div>
              </div>
            </div>

            {/* PRINT MODAL FOOTER ACTIONS */}
            <div className="flex items-center justify-end gap-3 pt-2 no-print">
              <Button variant="outline" onClick={() => setPrintSlipAppt(null)}>
                Đóng Xem Trước
              </Button>
              <Button
                onClick={() => window.print()}
                className="bg-[#10b981] hover:bg-emerald-600 font-bold px-6 shadow-md"
              >
                <Printer className="w-4 h-4 mr-2" />
                In Phiếu Ngay / Lưu PDF
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
