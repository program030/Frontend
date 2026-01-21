'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import axios from 'axios'

type Product = {
  _id: string
  name: string
  price: number
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    axios.get('http://localhost:3000/products')
      .then(res => setProducts(res.data))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">📦 รายการสินค้า</h1>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-6 py-3">สินค้า</th>
              <th className="text-right px-6 py-3">ราคา</th>
              <th className="text-center px-6 py-3">จัดการ</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-3">{p.name}</td>
                <td className="px-6 py-3 text-right">
                  {p.price.toLocaleString()} บาท
                </td>
                <td className="px-6 py-3 text-center">
                  <Link
                    href={`/products/${p._id}/edit`}
                    className="text-blue-600 hover:underline"
                  >
                    แก้ไข
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            ยังไม่มีสินค้า
          </div>
        )}
      </div>
    </div>
  )
}
