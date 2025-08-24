import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:3001";

export default function TestFlow() {
  const [log, setLog] = useState([]);

  const addLog = (msg) => setLog((prev) => [...prev, msg]);

  const runFlow = async () => {
    setLog([]);
    try {
      // 1. Đăng nhập
      const loginRes = await axios.post(`${API}/auth/login`, {
        username: "student1",
        password: "123456",
      });
      addLog("Login: " + JSON.stringify(loginRes.data));

      // 2. Xem danh sách giáo viên
      const teachersRes = await axios.get(`${API}/teachers`);
      addLog("Teachers: " + JSON.stringify(teachersRes.data));

      // 3. Xem gói học
      const packagesRes = await axios.get(`${API}/packages`);
      addLog("Packages: " + JSON.stringify(packagesRes.data));

      // 4. Đặt lịch học thử
      const bookingRes = await axios.post(`${API}/bookings`, {
        studentId: 1,
        teacherId: 1,
        slot: "2025-08-23T09:00:00Z",
      });
      addLog("Book trial: " + JSON.stringify(bookingRes.data));

      // 5. Mua gói học
      const purchaseRes = await axios.post(`${API}/packages/purchase`, {
        studentId: 1,
        packageId: 1,
      });
      addLog("Purchase: " + JSON.stringify(purchaseRes.data));
    } catch (err) {
      addLog("Error: " + err.message);
    }
  };

  return (
    <div>
      <button onClick={runFlow} style={{ padding: 8, background: "#4f46e5", color: "#fff", borderRadius: 4 }}>
        Test Full Backend Flow
      </button>
      <pre style={{ background: "#eee", padding: 8, marginTop: 8, maxHeight: 400, overflow: "auto" }}>
        {log.map((l, i) => <div key={i}>{l}</div>)}
      </pre>
    </div>
  );
}
