import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import TeacherCard from '../components/TeacherCard';
import TeacherFilters from '../components/TeacherFilters';

export default function TeachersList() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState({});

  useEffect(() => {
    const load = async () => {
      const params = { ...query };
      let url = '/teachers';
      if (Object.keys(params).length > 0) url = '/teachers/search';
      const { data } = await api.get(url, { params });
      setItems(data || []);
    };
    load().catch(console.error);
  }, [JSON.stringify(query)]);

  return (
    <div className="max-w-4xl mx-auto mt-10 flex flex-col gap-8">
      <h2 className="text-3xl font-bold mb-4 text-center text-blue-700">Teachers</h2>
      <div className="mb-2">
        <TeacherFilters onChange={setQuery} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((t) => <TeacherCard key={t.id} t={t} />)}
      </div>
    </div>
  );
}
