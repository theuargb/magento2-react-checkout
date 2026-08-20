import React from 'react';
import { arrayOf, shape } from 'prop-types';

import Card from '../common/Card';
import ToggleBox from '../common/ToggleBox';
import CartItemList from './components/CartItemList';
import NoItemsInfoBox from './components/NoItemsInfoBox';
import CartItemsFormManager from './components/CartItemsFormManager';
import { __ } from '../../i18n';
import { formikDataShape } from '../../utils/propTypes';

function CartItemsMemorized({ formikData, cartItems }) {
  const cartItemsAvailable = cartItems.length > 0;

  return (
    <CartItemsFormManager cartItems={cartItems} formikData={formikData}>
      <Card classes={cartItemsAvailable ? '' : 'opacity-75'}>
        <ToggleBox show title={__('Product Details')}>
          {cartItemsAvailable ? <CartItemList /> : <NoItemsInfoBox />}
        </ToggleBox>
      </Card>
    </CartItemsFormManager>
  );
}

CartItemsMemorized.propTypes = {
  cartItems: arrayOf(shape({})).isRequired,
  formikData: formikDataShape.isRequired,
};

export default CartItemsMemorized;
