// src/app/products/create/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';

export default function CreateProduct() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const fd = new FormData();
    fd.append('name', name);
    fd.append('price', price);
    fd.append('description', description);
    if (image) fd.append('image', image);

    await api.post('/products', fd);
    router.push('/products');
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto bg-white p-8 rounded-xl shadow space-y-4">
      <h1 className="text-2xl font-bold">เพิ่มสินค้า</h1>

      <input className="w-full rounded-lg border px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="ชื่อสินค้า" onChange={e => setName(e.target.value)} />
      <input className="w-full rounded-lg border px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="number" placeholder="ราคา" onChange={e => setPrice(e.target.value)} />
      <textarea className="w-full rounded-lg border px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="รายละเอียด" onChange={e => setDescription(e.target.value)} />

      <input
        type="file"
        accept="image/*"
        onChange={e => {
          const f = e.target.files?.[0];
          if (f) {
            setImage(f);
            setPreview(URL.createObjectURL(f));
          }
        }}
      />

      {preview && <img src={preview} className="h-40 w-full object-cover rounded" />}

      <button disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">
        {loading ? 'กำลังบันทึก...' : 'บันทึก'}
      </button>
    </form>
  );
}
