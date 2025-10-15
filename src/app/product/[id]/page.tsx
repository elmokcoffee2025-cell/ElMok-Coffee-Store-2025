// src/app/product/[id]/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import products, { ProductWeight, Product } from '@/data/products';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faHeart, faCheck, faMinus, faPlus, faRulerVertical, faMoneyBill, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { useStore } from '@/context/StoreContext'; 
import { auth } from '@/utils/firebaseService'; // استيراد خدمات Firebase
import { useRouter } from 'next/navigation'; // لاستخدام التوجيه

// دالة لتنسيق السعر بالجنيه المصري
const formatPrice = (price: number): string => {
    const formattedPrice = new Intl.NumberFormat('ar-EG', {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 0
    }).format(price).replace('EGP', 'جنيه');
    return formattedPrice.replace(/\s/g, '');
};

interface ProductPageProps {
    params: Promise<{
        id: string; 
    }>;
}

const ProductPage: React.FC<ProductPageProps> = ({ params }) => {
    const resolvedParams = React.use(params);
    const router = useRouter(); 
    
    // ربط السياق
    const { addItemToCart, toggleWishlist, isInWishlist } = useStore();

    const productId = parseInt(resolvedParams.id);
    const product = products.find(p => p.id === productId);

    const [selectedWeight, setSelectedWeight] = useState<ProductWeight | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [isCartAlertVisible, setIsCartAlertVisible] = useState(false);
    
    // إعداد الوزن الافتراضي عند التحميل
    useEffect(() => {
        if (product && product.weights.length > 0 && selectedWeight === null) {
            setSelectedWeight(product.weights[0]);
        }
    }, [product, selectedWeight]);

    if (!product) {
        return notFound();
    }
    
    // تحديث الوزن المختار
    const handleWeightChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const weightLabel = e.target.value;
        const weight = product.weights.find(w => w.label === weightLabel);
        if (weight) {
            setSelectedWeight(weight);
        } else {
            setSelectedWeight(null); 
        }
    };
    
    // حساب السعر الحالي بناءً على الوزن المختار
    const currentPrice = selectedWeight 
                        ? (selectedWeight.discountPrice ?? selectedWeight.price)
                        : product.weights[0].price; 
                        
    const oldPrice = selectedWeight?.discountPrice !== undefined ? selectedWeight.price : null;
    const totalPrice = currentPrice * quantity;
    const isWeightSelected = selectedWeight !== null;

    // ** وظيفة الإضافة للسلة الفعلية مع قفل تسجيل الدخول **
    const handleAddToCart = () => {
        // التحقق من تسجيل الدخول
        if (!auth?.currentUser) {
            alert('يجب تسجيل الدخول أولاً لإضافة المنتجات إلى السلة.');
            router.push('/login');
            return;
        }

        if (selectedWeight) {
            addItemToCart(product as Product, selectedWeight, quantity);
            setIsCartAlertVisible(true);
            setTimeout(() => setIsCartAlertVisible(false), 2000);
            setQuantity(1); // إعادة الكمية للواحد
        }
    };
    
    // وظيفة تبديل المفضلة الفعلية
    const handleToggleFavorite = () => {
        toggleWishlist(product.id);
    };
    
    const isProductInWishlist = isInWishlist(product.id);


    return (
        <div className="main-content">
            <Header />
            <main style={{ padding: '5rem 5%', minHeight: '80vh' }}>
                <div className="product-details-container" style={{
                    display: 'flex', 
                    gap: '3rem', 
                    flexWrap: 'wrap',
                    backgroundColor: 'var(--card-bg-color)',
                    padding: '3rem',
                    borderRadius: '10px'
                }}>
                    
                    {/* الصورة والخصائص */}
                    <div className="product-image-info" style={{ flex: '1 1 40%', minWidth: '300px' }}>
                        <Image 
                            src={product.image} 
                            alt={product.name} 
                            width={500} 
                            height={400} 
                            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '10px' }} 
                            unoptimized={true} 
                        />
                        
                        <h3 style={{ marginTop: '2rem', color: 'var(--accent-color)', textAlign: 'right' }}>مواصفات القهوة</h3>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem', textAlign: 'right' }}>
                            {product.details.map((detail, index) => (
                                <li key={index} style={{ marginBottom: '0.5rem', borderBottom: '1px solid #444', paddingBottom: '0.5rem' }}>
                                    <FontAwesomeIcon icon={faCheck} style={{ marginLeft: '10px', color: 'var(--accent-color)' }} />
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    {/* خيارات الشراء والتفاصيل */}
                    <div className="product-options-checkout" style={{ flex: '1 1 50%', minWidth: '350px', textAlign: 'right' }}>
                        <h1 style={{ fontSize: '3rem', color: 'white' }}>{product.name}</h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-color)', marginTop: '0.5rem', marginBottom: '1.5rem' }}>{product.description}</p>
                        
                        {/* السعر */}
                        <div className="price-section" style={{ 
                            display: 'flex', 
                            alignItems: 'baseline', 
                            gap: '1rem', 
                            marginBottom: '2rem', 
                            borderBottom: '1px solid #444', 
                            paddingBottom: '1rem',
                            justifyContent: 'flex-end'
                        }}>
                            <FontAwesomeIcon icon={faMoneyBill} style={{ fontSize: '1.5rem', color: 'var(--accent-color)' }} />
                            {oldPrice && <span className="price-old" style={{ fontSize: '1.5rem', textDecoration: 'line-through', opacity: 0.6 }}>{formatPrice(oldPrice)}</span>}
                            <span className="price-new" style={{ fontSize: '2.5rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>
                                {formatPrice(currentPrice)}
                            </span>
                            {selectedWeight?.discountPrice !== undefined && <span style={{ color: 'red', fontWeight: 'bold' }}>عرض!</span>}
                        </div>

                        {/* 1. اختيار الوزن */}
                        <div className="weight-selector-full" style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="weight-select" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-color)' }}>
                                <FontAwesomeIcon icon={faRulerVertical} style={{ marginLeft: '8px' }} />
                                اختيار الوزن:
                            </label>
                            <select 
                                id="weight-select" 
                                onChange={handleWeightChange} 
                                value={selectedWeight?.label || ''} // القيمة الحالية
                                style={{ 
                                    width: '100%', 
                                    padding: '0.75rem', 
                                    borderRadius: '5px', 
                                    backgroundColor: 'var(--primary-color)', 
                                    color: 'white', 
                                    border: '1px solid var(--accent-color)' 
                                }}
                            >
                                {!selectedWeight && <option value="" disabled>--- اختر الوزن ---</option>}
                                {product.weights.map((weight) => (
                                    <option key={weight.label} value={weight.label}>
                                        {weight.label} - {formatPrice(weight.discountPrice ?? weight.price)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        
                        {/* 2. اختيار الكمية */}
                        <div className="quantity-selector" style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-color)' }}>الكمية:</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'flex-end' }}>
                                <button 
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))} 
                                    className="qty-btn"
                                    style={{ padding: '0.5rem', backgroundColor: 'var(--primary-color)', border: '1px solid var(--accent-color)', borderRadius: '5px', color: 'var(--accent-color)' }}
                                >
                                    <FontAwesomeIcon icon={faMinus} />
                                </button>
                                <input 
                                    type="number" 
                                    value={quantity} 
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} 
                                    min="1"
                                    style={{ 
                                        width: '60px', 
                                        textAlign: 'center', 
                                        padding: '0.5rem',
                                        backgroundColor: 'var(--primary-color)',
                                        color: 'white',
                                        border: '1px solid var(--accent-color)',
                                        borderRadius: '5px'
                                    }}
                                />
                                <button 
                                    onClick={() => setQuantity(q => q + 1)} 
                                    className="qty-btn"
                                    style={{ padding: '0.5rem', backgroundColor: 'var(--primary-color)', border: '1px solid var(--accent-color)', borderRadius: '5px', color: 'var(--accent-color)' }}
                                >
                                    <FontAwesomeIcon icon={faPlus} />
                                </button>
                            </div>
                        </div>

                        {/* 3. أزرار الإضافة والدفع */}
                        <div className="action-buttons" style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            {/* زر المفضلة */}
                            <button 
                                onClick={handleToggleFavorite} 
                                style={{ 
                                    background: 'none', 
                                    border: `2px solid ${isProductInWishlist ? 'red' : 'var(--accent-color)'}`, 
                                    color: isProductInWishlist ? 'red' : 'var(--accent-color)', 
                                    padding: '1rem', 
                                    borderRadius: '5px', 
                                    cursor: 'pointer', 
                                    fontSize: '1.5rem',
                                    flexShrink: 0
                                }}
                            >
                                <FontAwesomeIcon icon={faHeart} />
                            </button>
                            
                            {/* زر أضف للسلة - مع قفل تسجيل الدخول */}
                            <button 
                                onClick={handleAddToCart} 
                                className="cta-button" 
                                disabled={!isWeightSelected || !auth?.currentUser}
                                style={{ flexGrow: 1, padding: '1rem' }}
                            >
                                <FontAwesomeIcon icon={faShoppingCart} style={{ marginLeft: '10px' }} />
                                {auth?.currentUser ? `أضف للسلة (${formatPrice(totalPrice)})` : 'يجب تسجيل الدخول للشراء'}
                            </button>
                        </div>
                        
                        {/* رسالة تأكيد الإضافة للسلة */}
                        {isCartAlertVisible && (
                            <div style={{ 
                                marginTop: '1rem', 
                                padding: '1rem', 
                                backgroundColor: '#d4edda', 
                                color: '#155724', 
                                borderRadius: '5px', 
                                textAlign: 'right',
                                fontWeight: 'bold'
                            }}>
                                <FontAwesomeIcon icon={faCheckCircle} style={{ marginLeft: '10px' }} />
                                تم إضافة المنتج إلى السلة بنجاح!
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProductPage;