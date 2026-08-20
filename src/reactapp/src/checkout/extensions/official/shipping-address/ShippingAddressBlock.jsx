import React from 'react';
import ShippingAddress from '@/components/shippingAddress';
import useCartContext from '@/hook/useCartContext';
export default function ShippingAddressBlock() { const { isVirtualCart } = useCartContext(); return isVirtualCart ? null : <ShippingAddress />; }
