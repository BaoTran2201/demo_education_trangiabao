import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import SlotPicker from '../components/SlotPicker';

export default function BookTrial() {
  const { teacherId } = useParams();
  const [teacher, setTeacher] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const run = async () => {
      try {
        const { data } = await api.get(`/teachers/${teacherId}`);
        setTeacher(data);
        const av = await api.get(`/teachers/${teacherId}/availability`);
        setSlots(av.data?.slots || []);
      } catch (e) {
        setError('Không tìm thấy giáo viên hoặc lỗi mạng.');
      }
    };
    run();
  }, [teacherId]);

  const submit = async () => {
    if (!selected) {
      setError('Vui lòng chọn khung giờ!');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.post('/trials', { teacherId: Number(teacherId), slot: selected });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard/student'), 1500);
    } catch (e) {
      setError('Đặt lịch thất bại. Vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  if (!teacher) return (
    <div className="flex flex-col items-center justify-center mt-20">
      <svg className="animate-spin h-8 w-8 text-blue-500 mb-2" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>
      <div className="text-center text-gray-500">Đang tải thông tin giáo viên...</div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded-xl shadow-lg p-8 flex flex-col gap-6 relative">
      <h2 className="text-2xl font-bold mb-2 text-center text-blue-700 flex items-center justify-center gap-2">
  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><rect x="7" y="14" width="3" height="3" rx="1" fill="currentColor" className="text-blue-300"/><rect x="14" y="14" width="3" height="3" rx="1" fill="currentColor" className="text-blue-300"/></svg>
        Book a trial with <span className="text-blue-500">{teacher.name}</span>
      </h2>
      <div className="text-gray-600 text-center mb-2">Chọn một khung giờ phù hợp để đặt lịch học thử. Bạn sẽ nhận được xác nhận sau khi giáo viên duyệt lịch.</div>
      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded text-center animate-fade-in mb-2">{error}</div>
      )}
      {success && (
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded text-center animate-fade-in mb-2 flex items-center justify-center gap-2">
          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          Đặt lịch thành công! Đang chuyển hướng...
        </div>
      )}
      <SlotPicker slots={slots} selected={selected} onSelect={setSelected} />
      <button
        onClick={submit}
        disabled={loading || !selected}
        className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 ${loading ? 'animate-pulse' : ''}`}
      >
        {loading && (
          <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>
        )}
        {loading ? 'Đang đặt...' : 'Xác nhận đặt lịch'}
      </button>
      <div className="text-xs text-gray-400 text-center mt-2">* Lưu ý: Lịch học thử sẽ được xác nhận sau khi giáo viên duyệt.</div>
    </div>
  );
}
