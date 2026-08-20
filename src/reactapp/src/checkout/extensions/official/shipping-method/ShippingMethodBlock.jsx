import React from 'react'; import ShippingMethod from '@/components/shippingMethod'; import useCartContext from '@/hook/useCartContext';
export default function ShippingMethodBlock() { const { isVirtualCart } = useCartContext(); return isVirtualCart ? null : <ShippingMethod />; }
