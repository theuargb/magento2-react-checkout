import React from 'react';
import { bool, func, node, oneOf, string } from 'prop-types';
import { Button as PrimitiveButton } from '@/components/ui/button';

function Button({ children, click, variant, disable, size }) {
  return (
    <PrimitiveButton
      variant={{ success: 'default', warning: 'secondary', primary: 'default', secondary: 'secondary', danger: 'destructive' }[variant]}
      size={{ sm: 'sm', md: 'default', lg: 'lg' }[size]}
      type="button"
      onClick={click}
      disabled={disable}
    >
      {children}
    </PrimitiveButton>
  );
}

Button.propTypes = {
  click: func,
  size: string,
  disable: bool,
  children: node.isRequired,
  variant: oneOf(['success', 'warning', 'primary', 'secondary', 'danger']),
};

Button.defaultProps = {
  size: 'md',
  variant: '',
  disable: false,
  click: () => {},
};

export default Button;
