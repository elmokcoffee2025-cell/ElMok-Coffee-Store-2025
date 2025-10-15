// src/data/products.ts

export type ProductWeight = {
    label: string; 
    weightKg: number; 
    price: number; 
    discountPrice?: number; 
};

export type Product = {
    id: number;
    name: string;
    image: string; 
    category: 'beans' | 'ground' | 'limited';
    description: string;
    isFeatured: boolean;
    weights: ProductWeight[]; 
    details: string[]; 
};

// أسعار الكيلو جرام التقريبية 
const BASE_PRICES = {
    mok_special: 550, 
    beans_full: 680,   
    kings_limited: 850, 
    mocha: 600,       
};

const products: Product[] = [
    {
        id: 101,
        name: "قهوة EL MOK المطحونة المميزة",
        image: "/media/product-1.jpg", 
        category: 'ground',
        description: "مزيج مختار بعناية، مثالي للإسبريسو والفلتر. نكهة غنية ومتوازنة.",
        isFeatured: true,
        weights: [
            // تم إضافة 1/8 كيلو
            { label: "ثُمن كيلو (١٢٥ جرام)", weightKg: 0.125, price: BASE_PRICES.mok_special * 0.125 },
            { label: "ربع كيلو (٢٥٠ جرام)", weightKg: 0.25, price: BASE_PRICES.mok_special * 0.25, discountPrice: 120 }, 
            { label: "نصف كيلو (٥٠٠ جرام)", weightKg: 0.5, price: BASE_PRICES.mok_special * 0.5 },
            { label: "كيلو كامل (١٠٠٠ جرام)", weightKg: 1, price: BASE_PRICES.mok_special * 1 },
        ],
        details: ["درجة حمص: متوسطة داكنة", "التحضير: إسبريسو وقهوة فلتر", "ملاحظات النكهة: شوكولاتة داكنة، مكسرات، كراميل"]
    },
    {
        id: 102,
        name: "حبوب قهوة EL MOK الكاملة",
        image: "/media/product-2.jpg",
        category: 'beans',
        description: "حبوب كاملة محمصة باحترافية، تُطحن في المنزل للحصول على أقصى درجات النضارة.",
        isFeatured: false,
        weights: [
            // الأوزان متوفرة بالكامل
            { label: "ثُمن كيلو (١٢٥ جرام)", weightKg: 0.125, price: BASE_PRICES.beans_full * 0.125 },
            { label: "ربع كيلو (٢٥٠ جرام)", weightKg: 0.25, price: BASE_PRICES.beans_full * 0.25 },
            { label: "نصف كيلو (٥٠٠ جرام)", weightKg: 0.5, price: BASE_PRICES.beans_full * 0.5 },
            { label: "كيلو كامل (١٠٠٠ جرام)", weightKg: 1, price: BASE_PRICES.beans_full * 1 },
        ],
        details: ["درجة حمص: متوسطة", "الأصل: مزيج أمريكا اللاتينية", "ملاحظات النكهة: حمضية معتدلة، قوام حليبي، شوكولاتة بالحليب"]
    },
    {
        id: 103,
        name: "قهوة الملوك (إصدار إثيوبي محدود)",
        image: "/media/product-3.jpg",
        category: 'limited',
        description: "إصدار محدود من قهوة فاخرة ذات نكهات فاكهية زاهية وقوام حريري. متوفر لفترة محدودة.",
        isFeatured: true,
        weights: [
            // الأوزان متوفرة بالكامل
            { label: "ثُمن كيلو (١٢٥ جرام)", weightKg: 0.125, price: BASE_PRICES.kings_limited * 0.125 },
            { label: "ربع كيلو (٢٥٠ جرام)", weightKg: 0.25, price: BASE_PRICES.kings_limited * 0.25 },
            { label: "نصف كيلو (٥٠٠ جرام)", weightKg: 0.5, price: BASE_PRICES.kings_limited * 0.5 },
            // إضافة الكيلو للتوحيد
            { label: "كيلو كامل (١٠٠٠ جرام)", weightKg: 1, price: BASE_PRICES.kings_limited * 1 },
        ],
        details: ["درجة حمص: فاتحة", "الأصل: إثيوبيا يرجاشيف", "ملاحظات النكهة: توت بري، ياسمين، قوام حريري"]
    },
    {
        id: 104,
        name: "خلاصة الموكا اليمنية",
        image: "/media/product-4.jpg",
        category: 'ground',
        description: "نكهة كلاسيكية من الموكا مع لمسة من الشوكولاتة والتوابل، قهوة تقليدية أصيلة.",
        isFeatured: false,
        weights: [
             // الأوزان متوفرة بالكامل
             { label: "ثُمن كيلو (١٢٥ جرام)", weightKg: 0.125, price: BASE_PRICES.mocha * 0.125 },
             { label: "ربع كيلو (٢٥٠ جرام)", weightKg: 0.25, price: BASE_PRICES.mocha * 0.25 },
             { label: "نصف كيلو (٥٠٠ جرام)", weightKg: 0.5, price: BASE_PRICES.mocha * 0.5, discountPrice: 280 }, 
             { label: "كيلو كامل (١٠٠٠ جرام)", weightKg: 1, price: BASE_PRICES.mocha * 1 },
        ],
        details: ["درجة حمص: داكنة", "الأصل: اليمن، موكا", "التحضير: مثالي للقهوة التركية والعربية التقليدية", "ملاحظات النكهة: كاكاو، توابل، قوام سميك"]
    },
];

export default products;