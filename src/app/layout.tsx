// src/app/layout.tsx
import './globals.css';
import { Tajawal } from 'next/font/google'; 
import { StoreProvider } from '@/context/StoreContext'; // استيراد مزود السياق

// تعريف الخط
const tajawal = Tajawal({ 
    subsets: ['arabic'],
    display: 'swap',
    weight: ['400', '700', '900'] 
});

export const metadata = {
  title: 'EL-MOK Coffee Store | القهوة الأصيلة',
  description: 'متجر EL-MOK للقهوة الفاخرة، أجود الخلطات مع خدمة الاشتراك الأسبوعي والشهري.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.className}>
        {/* تغليف التطبيق بالكامل بمزود السياق */}
        <StoreProvider>
            {children}
        </StoreProvider>
      </body>
    </html>
  );
}