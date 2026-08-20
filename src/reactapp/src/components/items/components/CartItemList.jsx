import React from 'react';

import CartItem from './CartItem';
import { __ } from '../../../i18n';
import { _abs } from '../../../utils';
import useItemsFormContext from '../hooks/useItemsFormContext';

function CartItemList() {
  const { cartItems, setFieldValue, setFieldTouched } = useItemsFormContext();

  /**
   * Handler function deals with qty update.
   *
   * 🚫 We don't want the qty set to a negative value
   */
  const handleQtyUpdate = (event) => {
    const newValue = _abs(event.target.value);
    const fieldName = event.target.name;
    setFieldTouched(fieldName, newValue);
    setFieldValue(fieldName, newValue);
  };

  return (
    <div className="py-4 space-y-3">
      {cartItems.map((cartItem) => (
        <CartItem
          item={cartItem}
          key={cartItem.id}
          actions={{ handleQtyUpdate }}
        />
      ))}
    </div>
  );
}

export default CartItemList;
