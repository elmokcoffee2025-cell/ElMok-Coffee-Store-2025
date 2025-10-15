// src/app/subscriptions/page.tsx
'use client'; 
import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faCalendarWeek, faCalendarAlt, faMoneyBillWave } from '@fortawesome/free-solid-svg-icons';
import { auth } from '@/utils/firebaseService'; // استيراد خدمات Firebase
import { useRouter } from 'next/navigation';

// تعريف خطط الاشتراكات (الأسعار تقريبية تشمل الخصم)
const subscriptions = [
    {
        id: 1,
        title: "الخطة الأسبوعية (٢٥٠ جرام)",
        price: 135, // سعر أسبوعي تقريبي بخصم
        duration: "أسبوعي",
        weight: "٢٥٠ جرام أسبوعياً (ما يعادل ٤-٥ أكواب)",
        features: [
            "توصيل أسبوعي ثابت",
            "خصم ١٠٪ على سعر التجزئة",
            "إمكانية اختيار نوع قهوة واحد",
            "أولوية في التحميص والتجهيز"
        ],
        buttonText: "اشترك الآن",
        paymentDetails: "الدفع أسبوعياً أو شهرياً",
    },
    {
        id: 2,
        title: "الخطة الشهرية المميزة (١٠٠٠ جرام)",
        price: 520, // سعر شهري تقريبي بخصم أكبر
        duration: "شهري",
        weight: "١٠٠٠ جرام شهرياً (٤ × ٢٥٠ جرام)",
        features: [
            "توصيل شهري لدفعة واحدة أو أسبوعي مجزأ",
            "خصم ١٥٪ على سعر التجزئة",
            "تنوع في أنواع القهوة (حسب اختيارك)",
            "علبة تخزين قهوة مجانية (للاشتراك الأول)"
        ],
        buttonText: "اشترك الآن",
        paymentDetails: "الدفع شهرياً",
    },
    {
        id: 3,
        title: "خطة عشاق القهوة (نصف سنوية)",
        price: 2900, // سعر نصف سنوي تقريبي بخصم كبير
        duration: "كل ٦ أشهر",
        weight: "٦ كيلو قهوة خلال ٦ أشهر (كيلو شهرياً)",
        features: [
            "أكبر خصم: ٢٠٪ على سعر التجزئة",
            "تنوع غير محدود في أنواع القهوة",
            "توصيل مجاني لجميع الدفعات",
            "دعوة لحضور ورشة عمل مجانية للتحضير"
        ],
        buttonText: "اشترك الآن ووفر",
        paymentDetails: "الدفع نصف سنوياً مقدماً",
    },
];

const SubscriptionsPage = () => {
    const router = useRouter();
    // التحقق من حالة تسجيل الدخول باستخدام Firebase
    const isLoggedIn = !!auth?.currentUser;
    
    // دالة للتعامل مع النقر على الاشتراك (مع قفل الشراء)
    const handleSubscribe = (e: React.MouseEvent, planId: number) => {
        if (!isLoggedIn) {
            e.preventDefault();
            alert('يجب تسجيل الدخول أولاً للاشتراك. سيتم توجيهك لصفحة تسجيل الدخول.');
            router.push('/login');
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <main style={{ flexGrow: 1, padding: '5rem 5% 3rem', textAlign: 'right' }}>
                
                <h1 style={{ color: 'var(--accent-color)', fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>
                    <FontAwesomeIcon icon={faCalendarAlt} style={{ marginLeft: '15px' }} />
                    صناديق الاشتراك الشهرية
                </h1>
                <p style={{ textAlign: 'center', color: 'white', marginBottom: '3rem', fontSize: '1.1rem' }}>
                    اختر خطتك المفضلة واستمتع بأفضل أنواع القهوة الطازجة على عتبة دارك.
                </p>

                <div className="subscription-plans-grid" style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    
                    {subscriptions.map((plan) => (
                        <div key={plan.id} style={{ 
                            backgroundColor: 'var(--card-bg-color)', 
                            padding: '2rem', 
                            borderRadius: '10px', 
                            textAlign: 'center',
                            border: plan.id === 2 ? '3px solid var(--accent-color)' : '1px solid #444'
                        }}>
                            <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: '0.5rem' }}>{plan.title}</h2>
                            <p style={{ color: 'var(--accent-color)', fontSize: '1.1rem', marginBottom: '1rem' }}>{plan.duration} ({plan.weight})</p>
                            
                            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--accent-color)', borderBottom: '1px solid #444', paddingBottom: '1rem' }}>
                                {plan.price} ج.م
                            </p>
                            
                            <ul style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0', textAlign: 'right' }}>
                                {plan.features.map((feature, index) => (
                                    <li key={index} style={{ marginBottom: '0.5rem', color: 'white' }}>
                                        <FontAwesomeIcon icon={faCheckCircle} style={{ marginLeft: '10px', color: 'var(--accent-color)' }} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            
                            <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '1rem' }}>{plan.paymentDetails}</p>

                            {/* زر الاشتراك مع التوجيه لصفحة الدفع وقفل تسجيل الدخول */}
                            <Link 
                                // نرسل المستخدم لصفحة الدفع مع معرّف الخطة في الـ query
                                href={isLoggedIn ? `/checkout?plan=${plan.id}` : '#'} 
                                onClick={(e) => handleSubscribe(e, plan.id)}
                                className="cta-button"
                                style={{ backgroundColor: isLoggedIn ? 'var(--accent-color)' : '#777', cursor: isLoggedIn ? 'pointer' : 'not-allowed' }}
                            >
                                {isLoggedIn ? plan.buttonText : 'سجّل الدخول للاشتراك'}
                            </Link>
                        </div>
                    ))}
                    
                </div>

                {/* قسم طرق الدفع الرئيسية */}
                <div style={{ marginTop: '4rem', padding: '2rem', backgroundColor: 'var(--secondary-color)', borderRadius: '10px', maxWidth: '800px', margin: '4rem auto 0', textAlign: 'right' }}>
                    <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem', textAlign: 'center' }}>
                        <FontAwesomeIcon icon={faMoneyBillWave} style={{ marginLeft: '10px' }} />
                        طرق الدفع الرئيسية
                    </h3>
                    <p style={{ color: 'white', lineHeight: '1.8' }}>
                        نحن ندعم الدفع السهل والسريع لتجربة اشتراك مريحة:
                        <br />
                        - **InstaPay (انستا باي):** تحويل فوري ومجاني بين البنوك.
                        <br />
                        - **المحافظ الإلكترونية:** فودافون كاش، اتصالات كاش، أورنج موني.
                        <br />
                        - **تحويل بنكي:** عبر بنوك مختارة.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default SubscriptionsPage;