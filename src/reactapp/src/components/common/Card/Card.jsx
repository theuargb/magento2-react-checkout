import React from 'react';
import { node, oneOf, string } from 'prop-types';
import { Card as PrimitiveCard } from '@/components/ui/card';

function Card({ children, bg, classes }) {
  return (
    <PrimitiveCard
      className={`w-full relative ${
        bg === 'dark' ? 'bg-container' : ''
      } ${bg === 'darker' ? 'bg-container-darker' : ''} ${
        bg === 'white' ? 'bg-white' : ''
      } ${classes}`}
    >
      {children}
    </PrimitiveCard>
  );
}

Card.propTypes = {
  children: node,
  classes: string,
  bg: oneOf(['dark', 'darker', 'white', '']),
};

Card.defaultProps = {
  bg: '',
  classes: '',
  children: null,
};

export default Card;
