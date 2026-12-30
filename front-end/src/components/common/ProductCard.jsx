import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBagShopping, faHeart, faStar } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { Tag } from 'primereact/tag';
import SafeImage from './SafeImage';

const formatPrice = (value) => `${Math.round(Number(value)).toLocaleString('vi-VN')}₫`;

const discountPercent = (price, original) => {
    const sale = Number(price);
    const base = Number(original);
    if (!(base > sale) || sale < 0) return 0;
    return Math.round((1 - sale / base) * 100);
};

const ProductCard = ({ product }) => {
    const discount = discountPercent(product.price, product.original_price);
    return (
        <div className="relative flex flex-col overflow-hidden group rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className='absolute -top-25 right-3 z-10 group-hover:translate-y-27.5 transition-transform duration-300'>
                <button type="button" aria-label="Yêu thích" className='bg-white text-gray-600 hover:text-indigo-500 flex items-center justify-center rounded-full shadow mb-3 cursor-pointer' style={{ width: '40px', height: '40px' }}>
                    <FontAwesomeIcon icon={faHeart} />
                </button>
                <Link to={`/products/${product.id}`} aria-label="Xem sản phẩm" className='bg-white text-gray-600 hover:text-indigo-500 flex items-center justify-center rounded-full shadow' style={{ width: '40px', height: '40px' }}>
                    <FontAwesomeIcon icon={faBagShopping} />
                </Link>
            </div>
            {discount > 0 && (
                <Tag severity="danger" value={`-${discount}%`} className="absolute top-3 left-3 z-10" />
            )}
            <Link to={`/products/${product.id}`} className='h-[260px] p-4 flex items-center justify-center bg-white'>
                <SafeImage value={product.thumbnail} alt={product.name} className='w-full h-full object-contain' />
            </Link>
            <div className='flex flex-col flex-1 p-4 border-t border-gray-100'>
                <div className='mb-1 text-sm'>
                    <FontAwesomeIcon icon={faStar} className='text-amber-400' />
                </div>
                <div className='mb-3 font-medium text-gray-800'>
                    <Link to={`/products/${product.id}`} className="hover:text-indigo-600 transition">
                        {product.name}
                    </Link>
                </div>
                <div className="mt-auto pt-3 border-t border-gray-200">
                    {discount > 0 && (
                        <span className="text-gray-400 line-through decoration-gray-400 mr-3 text-sm">{formatPrice(product.original_price)}</span>
                    )}
                    <span className='text-indigo-600 text-lg font-semibold'>{formatPrice(product.price)}</span>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
