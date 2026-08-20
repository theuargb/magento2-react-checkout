import React from 'react';
import { getSlotEntries } from '@/checkout/extensions';
import CheckoutAddressRuntime from './CheckoutAddressRuntime';

function Slot({ name }) {
  return getSlotEntries(name).map(({ Component, id }) => <Component key={id} />);
}

export default function CheckoutComposition() {
  return (
    <CheckoutAddressRuntime>
      <Slot name="checkout.top" />
      <div className="flex justify-center"><div className="container"><div className="flex flex-col gap-4 my-6 md:flex-row">
        <main className="w-full lg:w-3/5"><div className="grid w-full gap-4 md:max-w-md xl:max-w-full"><Slot name="checkout.main" /></div></main>
        <aside className="sticky self-start w-full lg:w-2/5"><div className="grid w-full gap-4"><Slot name="checkout.sidebar" /></div></aside>
      </div><Slot name="checkout.bottom" /></div></div>
      <Slot name="checkout.overlay" />
    </CheckoutAddressRuntime>
  );
}
