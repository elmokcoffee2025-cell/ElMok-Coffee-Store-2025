// src/app/checkout/page.tsx
'use client'; 
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useStore } from '@/context/StoreContext'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// تم فصل استيراد faWhatsapp
import { faCreditCard, faMoneyBillWave, faWallet, faUser, faMapMarkerAlt, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'; // يجب استيرادها من هنا
import { auth, FirebaseUser } from '@/utils/firebaseService'; 
import { onAuthStateChanged } from 'firebase/auth';


// دالة لتنسيق السعر بالجنيه المصري
const formatPrice = (price: number): string => {
    const formattedPrice = new Intl.NumberFormat('ar-EG', {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 0
    }).format(price).replace('EGP', 'جنيه');
    return formattedPrice.replace(/\s/g, '');
};

const CheckoutPage = () => {
    // تم إضافة removeItemFromCart لاستخدامه في تفريغ السلة
    const { cart, getCartTotal, getCartCount, removeItemFromCart } = useStore(); 
    const router = useRouter();
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [userName, setUserName] = useState('');
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState(''); 
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    // بيانات لوجستية
    const WHATSAPP_NUMBER = '201069565078'; 
    const totalAmount = getCartTotal();
    const shippingCost = totalAmount > 0 ? 50 : 0; 
    const finalTotal = totalAmount + shippingCost;

    // 1. جلب بيانات المستخدم المسجل
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                // استخدام display name إذا وجد، وإلا البريد أو نص افتراضي
                setUserName(currentUser.displayName || currentUser.email?.split('@')[0] || 'عميل مسجل');
            }
        });
        
        if (getCartCount() === 0) {
            router.push('/cart');
        }

        return () => unsubscribe();
    }, [router, getCartCount]);
    
    // 2. إنشاء رسالة الواتساب وتوجيه العميل
    const handleCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!userName || !address || !paymentMethod) {
            alert('الرجاء إكمال جميع الحقول واختيار طريقة الدفع.');
            return;
        }

        setIsSubmitting(true);

        // إنشاء نص تفاصيل الطلب
        const orderDetails = cart.map(item => 
            `* ${item.product.name} (${item.weight.label}) × ${item.quantity} - ${formatPrice(item.quantity * (item.weight.discountPrice ?? item.weight.price))}`
        ).join('\n');

        const paymentText = paymentMethod === 'instapay' ? 'InstaPay (بطاقة ميزة)' : 'المحفظة الإلكترونية (فودافون/اتصالات كاش)';
        
        const whatsappMessage = 
            `*طلب جديد من متجر EL-MOK*\n` +
            `\n----------------------------\n` +
            `*اسم العميل:* ${userName}\n` +
            `*العنوان:* ${address}\n` +
            `*البريد الإلكتروني:* ${user?.email || 'غير متوفر (ضيف)'}\n` +
            `*طريقة الدفع:* ${paymentText}\n` +
            `\n----------------------------\n` +
            `*تفاصيل الطلب:*\n` +
            `${orderDetails}\n` +
            `\n*تكلفة الشحن:* ${formatPrice(shippingCost)}\n` +
            `*الإجمالي النهائي:* ${formatPrice(finalTotal)}\n` +
            `\n*ملاحظة:* يرجى تأكيد الطلب لتزويدكم برقم InstaPay أو المحفظة لإتمام التحويل. شكراً لثقتكم في EL-MOK.`;

        const encodedMessage = encodeURIComponent(whatsappMessage);
        
        // التوجيه إلى شات الواتساب
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        
        // إفراغ السلة بعد التوجيه
        cart.forEach(item => removeItemFromCart(item.id));
        
        setTimeout(() => {
             router.push('/'); // توجيه للصفحة الرئيسية
        }, 500);
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <main style={{ flexGrow: 1, padding: '5rem 5% 3rem' }}>
                
                <h1 style={{ color: 'var(--accent-color)', fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
                    <FontAwesomeIcon icon={faCreditCard} style={{ marginLeft: '15px' }} />
                    إتمام الطلب والدفع
                </h1>

                <form onSubmit={handleCheckout} style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gap: '2rem' }}>
                    
                    {/* 1. بيانات الشحن */}
                    <div className="shipping-info" style={{ backgroundColor: 'var(--card-bg-color)', padding: '2rem', borderRadius: '10px', textAlign: 'right' }}>
                        <h2 style={{ color: 'var(--accent-color)', borderBottom: '1px solid #444', paddingBottom: '1rem', marginBottom: '1rem' }}>
                            <FontAwesomeIcon icon={faMapMarkerAlt} style={{ marginLeft: '10px' }} />
                            تفاصيل الشحن
                        </h2>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <label style={{ color: 'white' }}>الاسم الكامل:</label>
                            <input 
                                type="text"
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                placeholder="الاسم"
                                required
                                style={{ padding: '0.8rem', backgroundColor: 'var(--primary-color)', color: 'white', border: '1px solid var(--accent-color)', borderRadius: '5px' }}
                            />
                            <label style={{ color: 'white' }}>العنوان المفصل (المدينة، الحي، الشارع):</label>
                            <textarea 
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="العنوان"
                                required
                                rows={3}
                                style={{ padding: '0.8rem', backgroundColor: 'var(--primary-color)', color: 'white', border: '1px solid var(--accent-color)', borderRadius: '5px' }}
                            />
                        </div>
                    </div>
                    
                    {/* 2. طريقة الدفع */}
                    <div className="payment-method" style={{ backgroundColor: 'var(--card-bg-color)', padding: '2rem', borderRadius: '10px', textAlign: 'right' }}>
                        <h2 style={{ color: 'var(--accent-color)', borderBottom: '1px solid #444', paddingBottom: '1rem', marginBottom: '1rem' }}>
                            <FontAwesomeIcon icon={faMoneyBillWave} style={{ marginLeft: '10px' }} />
                            اختيار طريقة الدفع
                        </h2>
                        
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {/* خيار انستا باي */}
                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: paymentMethod === 'instapay' ? 'var(--primary-color)' : 'transparent', borderRadius: '5px', cursor: 'pointer', border: '1px solid var(--accent-color)' }}>
                                <input 
                                    type="radio" 
                                    name="payment" 
                                    value="instapay" 
                                    checked={paymentMethod === 'instapay'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    style={{ margin: 0, marginLeft: '10px' }}
                                />
                                <span style={{ color: 'white', fontWeight: 'bold' }}>الدفع عبر InstaPay (رقم ميزة: 01069565078)</span>
                            </label>

                            {/* خيار المحافظ الإلكترونية */}
                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: paymentMethod === 'wallets' ? 'var(--primary-color)' : 'transparent', borderRadius: '5px', cursor: 'pointer', border: '1px solid var(--accent-color)' }}>
                                <input 
                                    type="radio" 
                                    name="payment" 
                                    value="wallets" 
                                    checked={paymentMethod === 'wallets'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    style={{ margin: 0, marginLeft: '10px' }}
                                />
                                <span style={{ color: 'white', fontWeight: 'bold' }}>الدفع عبر المحافظ الإلكترونية (فودافون/اتصالات كاش على 01069565078)</span>
                            </label>
                        </div>
                    </div>

                    {/* 3. ملخص الطلب وزر الإرسال */}
                    <div className="order-summary" style={{ backgroundColor: 'var(--card-bg-color)', padding: '2rem', borderRadius: '10px' }}>
                        <h2 style={{ color: 'var(--accent-color)', borderBottom: '1px solid #444', paddingBottom: '1rem', marginBottom: '1rem', textAlign: 'center' }}>
                            ملخص نهائي
                        </h2>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'white' }}>
                            <span>إجمالي المنتجات:</span>
                            <span>{formatPrice(totalAmount)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'white' }}>
                            <span>تكلفة الشحن (تقريبية):</span>
                            <span>{formatPrice(shippingCost)}</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.5rem', borderTop: '2px solid var(--accent-color)', paddingTop: '1rem', color: 'var(--accent-color)' }}>
                            <span>المجموع الكلي:</span>
                            <span>{formatPrice(finalTotal)}</span>
                        </div>
                        
                        <p style={{ textAlign: 'center', color: 'red', marginTop: '1rem' }}>سيتم توجيهك إلى الواتساب لإكمال الدفع.</p>

                        <button type="submit" className="cta-button" disabled={!paymentMethod || isSubmitting} style={{ width: '100%', marginTop: '1.5rem', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FontAwesomeIcon icon={faWhatsapp} style={{ marginLeft: '10px' }} />
                            {isSubmitting ? 'جاري التوجيه...' : `تأكيد الطلب والتوجيه للواتساب`}
                        </button>
                    </div>

                </form>

            </main>
            <Footer />
        </div>
    );
};

export default CheckoutPage;