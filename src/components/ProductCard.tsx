// src/components/ProductCard.tsx
'use client'; 
import React, { useState } from 'react'; 
import Image from 'next/image';
import Link from 'next/link';
import { Product, ProductWeight } from '@/data/products'; // استيراد الهيكل من ملف البيانات
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons'; 
import { useStore } from '@/context/StoreContext'; // لاستخدام المفضلة

interface ProductCardProps {
    product: Product;
}

// دالة لتنسيق السعر بالجنيه المصري
const formatPrice = (price: number): string => {
    const formattedPrice = new Intl.NumberFormat('ar-EG', {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 0
    }).format(price).replace('EGP', 'جنيه');
    return formattedPrice.replace(/\s/g, '');
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { toggleWishlist, isInWishlist } = useStore();
    
    // نعتمد على الوزن الأول فقط للعرض الأولي والسعر
    const defaultWeight = product.weights[0];
    const currentPrice = defaultWeight.discountPrice !== undefined 
                           ? defaultWeight.discountPrice 
                           : defaultWeight.price;
                           
    const oldPrice = defaultWeight.discountPrice !== undefined 
                       ? defaultWeight.price 
                       : null;
                       
    // حالة زر المفضلة (Wishlist) في الكارت
    const isFavorite = isInWishlist(product.id);

    // وظيفة وهمية لإضافة المنتج للسلة (تشجع على الذهاب لصفحة المنتج)
    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        alert(`الرجاء زيارة صفحة المنتج لاختيار الوزن والكمية.`);
    };
    
    // وظيفة إضافة للمفضلة
    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault(); 
        toggleWishlist(product.id);
    };
    
    // بما أننا لا نحتاج لتغيير الوزن في هذه الصفحة، هذا ثابت
    const handleWeightChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        e.preventDefault(); 
        alert("الرجاء النقر على المنتج لتغيير الوزن في صفحته الخاصة.");
    };


    return (
        <div className="product-card">
            <Link href={`/product/${product.id}`}>
                <div className="product-image-wrapper">
                    <Image 
                        src={product.image} 
                        alt={product.name} 
                        width={300} 
                        height={250} 
                        priority={product.isFeatured} 
                        unoptimized={true} 
                    />
                </div>
            </Link>
            
            <Link href={`/product/${product.id}`}>
                <h3>{product.name}</h3>
            </Link>

            {/* سلكتور اختيار الوزن - عرض القائمة فقط (للتوضيح) */}
            <div className="weight-selector" style={{ padding: '0 1rem' }}>
                <label htmlFor={`weight-${product.id}`}>الوزن:</label>
                <select id={`weight-${product.id}`} onChange={handleWeightChange} value={defaultWeight.label}>
                    {product.weights.map((weight) => (
                        <option key={weight.label} value={weight.label}>
                            {weight.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* عرض السعر مع الخصم */}
            <div className="product-price">
                {oldPrice && <span className="price-old">{formatPrice(oldPrice)}</span>}
                <span className="price-new">{formatPrice(currentPrice)}</span>
                {defaultWeight.discountPrice !== undefined && <span style={{ marginRight: '10px', color: 'red' }}>عرض!</span>}
            </div>
            
            {/* أزرار الإضافة والمفضلة */}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                <button 
                    onClick={handleToggleFavorite} 
                    style={{ 
                        background: 'none', 
                        border: `2px solid ${isFavorite ? 'red' : 'var(--accent-color)'}`, 
                        color: isFavorite ? 'red' : 'var(--accent-color)', 
                        padding: '0.75rem 1rem', 
                        borderRadius: '5px', 
                        cursor: 'pointer', 
                        fontSize: '1.2rem',
                        flexShrink: 0
                    }}
                >
                    <FontAwesomeIcon icon={faHeart} />
                </button>
                <button className="add-to-cart-btn" onClick={handleAddToCart} style={{ flexGrow: 1 }}>
                    أضف للسلة
                </button>
            </div>
        </div>
    );
};

export default ProductCard;