'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/axios';
import Spinner from '@/components/ui/Spinner';
import { Product } from '@/types/product';

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // 🔹 โหลดข้อมูลสินค้าเดิม
  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => {
        const p: Product = res.data;
        setProduct(p);
        setName(p.name);
        setPrice(String(p.price));
        setDescription(p.description || '');

        if (p.imageUrl) {
          setPreview(`http://localhost:3000/uploads/${p.imageUrl}`);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  // 🔹 submit แก้ไข
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (Number(price) < 0) {
      alert('ราคาต้องมากกว่า 0');
      return;
    }

    setSaving(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('description', description);

    if (image) {
      formData.append('image', image);
    }

    try {
      await api.patch(`/products/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      router.push('/products');
    } catch (err) {
      alert('บันทึกไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  if (!product) {
    return <p className="text-center text-red-500">ไม่พบสินค้า</p>;
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <div className="bg-white rounded-xl shadow p-6 space-y-5">
        <h1 className="text-2xl font-bold text-slate-800">แก้ไขสินค้า</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* ชื่อสินค้า */}
          <div>
            <label className="text-sm font-medium">ชื่อสินค้า</label>
            <input
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          {/* ราคา */}
          <div>
            <label className="text-sm font-medium">ราคา (บาท)</label>
            <input
              type="number"
              min={0}
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={price}
              onChange={e => setPrice(e.target.value)}
              required
            />
          </div>

          {/* รายละเอียด */}
          <div>
            <label className="text-sm font-medium">รายละเอียดสินค้า</label>
            <textarea
              rows={3}
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {/* รูปภาพ */}
          <div>
            <label className="text-sm font-medium">รูปสินค้า</label>
            <input
              type="file"
              accept="image/*"
              className="mt-1 block w-full text-sm"
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) {
                  setImage(file);
                  setPreview(URL.createObjectURL(file));
                }
              }}
            />

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="mt-3 h-40 w-full object-cover rounded border"
              />
            )}
          </div>

          {/* ปุ่ม */}
          <div className="flex justify-between pt-4">
            <Link
              href="/products"
              className="text-slate-600 hover:underline"
            >
              ← ยกเลิก
            </Link>

            <button
              disabled={saving}
              className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg"
            >
              {saving ? 'กำลังบันทึก...' : 'บันทึกการแก้ไข'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
