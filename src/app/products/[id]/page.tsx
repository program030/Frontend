// src/app/products/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/axios';
import { Product } from '@/types/product';
import Link from 'next/link';
import Spinner from '@/components/ui/Spinner';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <Spinner />;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="bg-white rounded-xl shadow p-6 grid md:grid-cols-2 gap-8">
        {product.imageUrl && (
          <img
            src={`http://localhost:3000/uploads/${product.imageUrl}`}
            className="rounded-xl object-cover h-80 w-full"
          />
        )}

        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-3xl text-blue-600 my-4">
            {product.price.toLocaleString()} บาท
          </p>
          <p className="text-slate-600">{product.description}</p>

          <div className="mt-6 flex gap-4">
            <Link href={`/products/${product._id}/edit`} className="btn-warning">
              แก้ไข
            </Link>
            <Link href="/products" className="underline">
              กลับ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
