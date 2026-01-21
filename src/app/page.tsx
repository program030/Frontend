// src/app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>Home</h1>
      <Link href="/products">ไปหน้ารายการสินค้า</Link>
    </div>
  );
}