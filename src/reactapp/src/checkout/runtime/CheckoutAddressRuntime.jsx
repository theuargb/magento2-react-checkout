import React from 'react';
import { node } from 'prop-types';
import { AddressWrapper } from '@/components/address';

// Address country state is runtime infrastructure, not a layout requirement.
export default function CheckoutAddressRuntime({ children }) {
  return <AddressWrapper>{children}</AddressWrapper>;
}

CheckoutAddressRuntime.propTypes = { children: node.isRequired };
