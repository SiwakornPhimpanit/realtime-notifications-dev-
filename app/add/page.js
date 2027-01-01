"use client";
import { useState } from "react";
import Link from "next/link";
import { SERVER } from "../config";

export default function Add() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [message, setMessage] = useState("");

  async function send(event) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name");
    if (!name.trim() || !message.trim()) return setNotice("กรุณากรอกชื่อและข้อความ");
    setBusy(true);
    setNotice("");
    try {
      const result = await fetch(SERVER + "/api/notifications", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }), signal: AbortSignal.timeout(10000)
      });
      const data = await result.json();
      if (!result.ok) return setNotice(data.error);
      setMessage("");
      setNotice("ส่งแจ้งเตือนแล้ว");
    } catch {
      setNotice("ยืนยันการส่งไม่ได้ กรุณาตรวจสอบหน้าการแจ้งเตือนและเซิร์ฟเวอร์");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Link href="/" className="text-indigo-700">← กลับไปหน้าการแจ้งเตือน</Link>
      <h1 className="mt-6">ส่งแจ้งเตือน</h1>
      <p className="mt-2 mb-7 text-slate-600">ทุกคนที่เปิดหน้าการแจ้งเตือนจะเห็นข้อความนี้</p>
      <form onSubmit={send} className="panel p-6 sm:p-9 space-y-6">
        <label className="block">ชื่อผู้ส่ง
          <input name="name" required maxLength={50} placeholder="เช่น Stamp" disabled={busy}/>
        </label>
        <label className="block">ข้อความ
          <textarea required rows={5} maxLength={500} value={message} disabled={busy}
            onChange={e => { setMessage(e.target.value); setNotice(""); }}
            placeholder="เช่น เริ่มประชุมเวลา 10.00 น."/>
        </label>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">{message.length} / 500</span>
          <button className="primary" disabled={busy}>{busy ? "กำลังส่ง…" : "ส่งข้อความ"}</button>
        </div>
        <p role="status" className="text-indigo-800 empty:hidden">{notice}</p>
      </form>
    </>
  );
}
