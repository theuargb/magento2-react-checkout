import React, { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50',
  { variants: { variant: { default: 'bg-primary text-white hover:bg-primary-darker', secondary: 'bg-secondary text-text-primary hover:bg-secondary-darker', destructive: 'bg-red-600 text-white hover:bg-red-700', outline: 'border border-container-darker bg-white hover:bg-container', ghost: 'hover:bg-container' }, size: { default: 'h-10 px-4 py-2', sm: 'h-9 px-3', lg: 'h-11 px-8', icon: 'h-10 w-10' } }, defaultVariants: { variant: 'default', size: 'default' } }
);

const Button = forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
});
Button.displayName = 'Button';
export { Button, buttonVariants };
