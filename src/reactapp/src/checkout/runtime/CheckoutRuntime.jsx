import React, { useEffect, useState } from 'react';
import Message from '@/components/common/Message';
import PageLoader from '@/components/common/Loader';
import { config } from '@/config';
import { aggregatedQueryRequest } from '@/api';
import LocalStorage from '@/utils/localStorage';
import useCheckoutFormContext from '@/hook/useCheckoutFormContext';
import useCheckoutFormAppContext from '@/components/CheckoutForm/hooks/useCheckoutFormAppContext';
import useCheckoutFormCartContext from '@/components/CheckoutForm/hooks/useCheckoutFormCartContext';
import CheckoutComposition from './CheckoutComposition';

export default function CheckoutRuntime() {
  const [isRequestSent, setIsRequestSent] = useState(false);
  const { storeAggregatedFormStates } = useCheckoutFormContext();
  const { orderId, storeAggregatedCartStates } = useCheckoutFormCartContext();
  const { pageLoader, appDispatch, setPageLoader, storeAggregatedAppStates } = useCheckoutFormAppContext();
  useEffect(() => {
    if (isRequestSent) return;
    if (!LocalStorage.getCartId()) LocalStorage.saveCartId(config.cartId);
    (async () => { try { setPageLoader(true); setIsRequestSent(true); const data = await aggregatedQueryRequest(appDispatch); storeAggregatedCartStates(data); storeAggregatedAppStates(data); storeAggregatedFormStates(data); } catch (error) { console.error(error); } finally { setPageLoader(false); } })();
  }, [appDispatch, isRequestSent, setPageLoader, storeAggregatedAppStates, storeAggregatedCartStates, storeAggregatedFormStates]);
  if (orderId && config.isDevelopmentMode) return <div className="flex flex-col items-center justify-center mx-10 my-10"><h1 className="text-2xl font-bold">Order Details</h1><div>{`Order Number: #${orderId}`}</div></div>;
  return <><Message /><CheckoutComposition />{pageLoader && <PageLoader />}</>;
}
