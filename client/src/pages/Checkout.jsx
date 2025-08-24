import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

export default function Checkout() {
  const { packageId } = useParams();
  const [pkg, setPkg] = useState(null);
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const run = async () => {
      const { data } = await api.get(`/packages/${packageId}`);
      setPkg(data);
    };
    run().catch(console.error);
  }, [packageId]);

  const createOrder = async () => {
    const { data } = await api.post('/orders', { packageId: Number(packageId) });
    setOrder(data);
  };

  const pay = async () => {
    if (!order) return;
    await api.post(`/orders/${order.orderId || order.id}/pay`);
    alert('Payment success!');
    navigate('/dashboard/student');
  };

  if (!pkg) return <div className="text-center text-gray-500 mt-10">Loading...</div>;

  return (
    <div className="max-w-md mx-auto mt-16 bg-white rounded-xl shadow-lg p-8 flex flex-col gap-6">
      <h2 className="text-2xl font-bold mb-2 text-blue-700 text-center">Checkout</h2>
      <div className="text-lg text-gray-700 mb-2">Package: <span className="font-semibold text-blue-600">{pkg.name}</span> — <span className="text-green-700 font-bold">${pkg.price}</span></div>
      {!order ? (
        <button
          onClick={createOrder}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow"
        >Create Order</button>
      ) : (
        <button
          onClick={pay}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded shadow"
        >Pay (Mock)</button>
      )}
    </div>
  );
}
