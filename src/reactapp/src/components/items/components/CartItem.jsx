import React from 'react';
import { get as _get } from 'lodash-es';
import { func, shape, string } from 'prop-types';
import { ArrowPathIcon } from '@heroicons/react/24/solid';

import Button from '../../common/Button';
import TextInput from '../../common/Form/TextInput';
import { __ } from '../../../i18n';
import { _emptyFunc } from '../../../utils';
import { CART_ITEMS_FORM } from '../../../config';
import useItemsFormContext from '../hooks/useItemsFormContext';

function CartItem({ item, actions }) {
  const { formikData, handleKeyDown, cartItemsTouched, itemUpdateHandler } =
    useItemsFormContext();
  const qtyField = `${item.id}_qty`;
  const itemQtyField = `${CART_ITEMS_FORM}.${qtyField}`;
  const isQtyFieldTouched = _get(cartItemsTouched, qtyField);

  return (
    <div className="grid gap-3 p-3 border rounded-md border-container-darker md:grid-cols-5 md:items-center">
      <div className="flex items-center col-span-2 gap-3">
        <img
          className="w-12 h-auto"
          alt={item.productSku}
          src={item.productSmallImgUrl}
        />
        <div className="text-sm">
          <div>{item.productName}</div>
          {item.isConfigurable ? (
            <ul className="flex flex-wrap space-x-3 text-xs text-gray-400">
              {item.selectedConfigOptions.map((configOption) => (
                <li key={configOption.optionId}>{configOption.label}</li>
              ))}
            </ul>
          ) : (
            <div className="text-xs text-gray-400">{`SKU: ${item.productSku}`}</div>
          )}
        </div>
      </div>
      <div>
        <div className="text-xs text-gray-400">{__('Qty')}</div>
        <TextInput
          min="0"
          width="w-20"
          type="number"
          name={itemQtyField}
          formikData={formikData}
          onKeyDown={handleKeyDown}
          id={`${itemQtyField}-quantity`}
          onChange={actions.handleQtyUpdate}
        />
      </div>
      <div>
        <div className="text-xs text-gray-400">{__('Price')}</div>
        <div>{item.price}</div>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-xs text-gray-400">{__('Subtotal')}</div>
          <div>{item.rowTotal}</div>
        </div>
        <Button
          size="sm"
          variant="secondary"
          click={itemUpdateHandler}
          disable={!isQtyFieldTouched}
        >
          <ArrowPathIcon className="w-5 h-5 text-black" />
          <span className="sr-only">{__('Update')}</span>
        </Button>
      </div>
    </div>
  );
}

CartItem.propTypes = {
  item: shape({
    id: string,
  }).isRequired,
  actions: shape({ handleQtyUpdate: func }),
};

CartItem.defaultProps = {
  actions: { handleQtyUpdate: _emptyFunc() },
};

export default CartItem;
