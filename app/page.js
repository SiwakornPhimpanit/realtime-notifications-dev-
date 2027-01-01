"use client";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Link from "next/link";
import { SERVER } from "./config";

export default function Inbox() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("กำลังเชื่อมต่อ");
  useEffect(() => {
    const socket = io(SERVER, { autoConnect: false });
    const retry = () => setStatus("กำลังเชื่อมต่อใหม่");
    socket.on("connect", () => setStatus("ออนไลน์"));
    socket.on("disconnect", retry);
    socket.on("connect_error", retry);
    socket.on("history", setItems);
    socket.on("notification", item => setItems(old => [item, ...old].slice(0, 50)));
    socket.connect();
    return () => { socket.removeAllListeners(); socket.disconnect(); };
  }, []);

  const online = status === "ออนไลน์";
  return (
    <>
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <h1>การแจ้งเตือน</h1>
        <span role="status" className={"rounded-full px-3 py-1 text-sm " +
          (online ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900")}>● {status}</span>
      </div>
      <p className="text-slate-600 mt-2 mb-7">แสดง {items.length} รายการ · เรียงจากใหม่ไปเก่า</p>
      {!online && <p className="mb-4 text-amber-900">หากรอนาน ให้ตรวจสอบว่าเปิดเซิร์ฟเวอร์พอร์ต 4000 แล้ว</p>}
      {online && !items.length && (
        <section className="panel py-16 text-center">
          <svg className="mx-auto mb-5 rounded-full bg-indigo-50 p-4" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#5145dc" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4zM10 20q2 3 4 0"/>
          </svg>
          <h2 className="text-xl font-bold">ยังไม่มีการแจ้งเตือน</h2>
          <p className="my-3 text-slate-600">เมื่อมีคนส่งข้อความ ข้อความจะปรากฏที่นี่ทันที</p>
          <Link href="/add" className="text-indigo-700 font-semibold">ส่งข้อความแรก →</Link>
        </section>
      )}
      <ul aria-live="polite" className="space-y-3">
        {items.map(item => (
          <li key={item.id} className="panel flex gap-4 p-5">
            <span aria-hidden="true" className="grid place-items-center shrink-0 size-11 rounded-full bg-indigo-50 text-indigo-700 font-bold">
              {Array.from(item.name)[0]}
            </span>
            <div className="flex-1 min-w-0 wrap-anywhere">
              <div className="flex flex-wrap justify-between items-baseline gap-1">
                <strong>{item.name}</strong>
                <time className="text-sm text-slate-500" dateTime={item.createdAt}>
                  {new Date(item.createdAt).toLocaleString("th-TH")}
                </time>
              </div>
              <p className="mt-2 whitespace-pre-wrap">{item.message}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
