import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../store/auth';
import api from '../api/axios';
import { formatSlot } from '../ultils/time';

export default function TeacherDetail() {
  const { id } = useParams();
  const [t, setT] = useState(null);
  const [slots, setSlots] = useState([]);
  const navigate = useNavigate();
  const { auth } = useAuth();

  useEffect(() => {
    const run = async () => {
      const { data } = await api.get(`/teachers/${id}`);
      setT(data);
      const av = await api.get(`/teachers/${id}/availability`);
      setSlots(av.data?.slots || []);
    };
    run().catch(console.error);
  }, [id]);

  if (!t) return <div className="text-center text-gray-500 mt-10">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-2">{t.name}</h2>
      <div className="text-lg text-gray-700 mb-1">{t.headline}</div>
      <div className="text-base text-gray-600 mb-1">Price/hour: <span className="font-semibold text-blue-600">${t.pricePerHour}</span></div>
      <div className="text-gray-700 mb-2">{t.bio}</div>
      {t.introVideo && (
        <video src={t.introVideo} controls className="w-full max-w-lg rounded shadow mx-auto" />
      )}
      <h3 className="text-lg font-semibold mt-4">Available trial slots</h3>
      <div className="flex flex-col gap-2">
        {slots.length ? (
          slots.map((s) => <div key={s} className="px-3 py-1 bg-blue-50 rounded text-blue-700 w-fit">{formatSlot(s)}</div>)
        ) : (
          <div className="text-gray-400">No slots</div>
        )}
      </div>
      <button
        onClick={() => {
          if (!auth) {
            alert('You need to log in first');
            navigate('/login');
          } else {
            navigate(`/book-trial/${t.id}`);
          }
        }}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow mt-2"
      >Book a trial</button>
    </div>
  );
}
