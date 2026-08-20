import React from 'react';
import { get as _get } from 'lodash-es';
import { useFormikContext } from 'formik';

import Button from '../../common/Button';
import {
  LOGIN_FORM,
  SHIPPING_METHOD,
  BILLING_ADDR_FORM,
  SHIPPING_ADDR_FORM,
  PAYMENT_METHOD_FORM,
  CHECKOUT_AGREEMENTS_FORM,
} from '../../../config';
import {
  hasLoginErrors,
  hasPaymentMethodErrors,
  hasBillingAddressErrors,
  hasShippingMethodErrors,
  hasShippingAddressErrors,
  hasTermsAndConditionsAgreed,
} from '../utility';
import { __ } from '../../../i18n';
import usePlaceOrder from '../hooks/usePlaceOrder';
import usePlaceOrderAppContext from '../hooks/usePlaceOrderAppContext';
import usePlaceOrderCartContext from '../hooks/usePlaceOrderCartContext';
import useCheckoutFormContext from '../../../hook/useCheckoutFormContext';
import { focusOnFormErrorElement, scrollToElement } from '../../../utils/form';

const customerWantsToSignInField = `${LOGIN_FORM}.customerWantsToSignIn`;

function PlaceOrder() {
  const formikData = useFormikContext();
  const validateThenPlaceOrder = usePlaceOrder();
  const { isVirtualCart } = usePlaceOrderCartContext();
  const { executeBeforePlaceOrderActions } = useCheckoutFormContext();
  const { setMessage, setErrorMessage, setPageLoader } =
    usePlaceOrderAppContext();
  const { values, dirty, setFieldTouched, validateForm } = formikData;
  const focusActions = { setFieldTouched };

  const handlePerformPlaceOrder = async () => {
    setMessage(false);

    if (!dirty) {
      return;
    }

    // Formik updates errors asynchronously while sections register and
    // reinitialize. Validate the values being submitted instead of using an
    // errors snapshot from a previous render.
    const validationErrors = await validateForm(values);

    if (hasLoginErrors(validationErrors)) {
      const customerWantsToSignIn = _get(values, customerWantsToSignInField);
      setErrorMessage(
        __(
          customerWantsToSignIn
            ? 'Please provide your login details.'
            : 'Please provide your email address.'
        )
      );
      focusOnFormErrorElement(LOGIN_FORM, validationErrors, focusActions);
      return;
    }

    if (hasShippingAddressErrors(validationErrors)) {
      setErrorMessage(__('Please provide your shipping address information.'));
      focusOnFormErrorElement(
        SHIPPING_ADDR_FORM,
        validationErrors,
        focusActions
      );
      return;
    }

    if (hasBillingAddressErrors(validationErrors, values, isVirtualCart)) {
      setErrorMessage(__('Please provide your billing address information.'));
      focusOnFormErrorElement(BILLING_ADDR_FORM, validationErrors, focusActions);
      return;
    }

    if (hasShippingMethodErrors(validationErrors)) {
      setErrorMessage(__('Please select your shipping method.'));
      scrollToElement(SHIPPING_METHOD);
      return;
    }

    if (hasPaymentMethodErrors(validationErrors)) {
      setErrorMessage(__('Please select your payment method.'));
      scrollToElement(PAYMENT_METHOD_FORM);
      return;
    }

    if (hasTermsAndConditionsAgreed(validationErrors)) {
      setErrorMessage(__('Please agree with the terms & conditions'));
      scrollToElement(CHECKOUT_AGREEMENTS_FORM);
      return;
    }

    try {
      setPageLoader(true);
      await executeBeforePlaceOrderActions(formikData);
      await validateThenPlaceOrder(values);
      setPageLoader(false);
    } catch (error) {
      console.error(error);
      setPageLoader(false);
    }
  };

  return (
    <div className="flex items-center justify-center py-4">
      <Button
        size="lg"
        disable={!dirty}
        variant="primary"
        click={handlePerformPlaceOrder}
      >
        {__('Place Order')}
      </Button>
    </div>
  );
}

export default PlaceOrder;
