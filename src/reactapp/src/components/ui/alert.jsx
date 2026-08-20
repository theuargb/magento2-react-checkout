import React, { forwardRef } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
const alertVariants = cva('relative w-full rounded-lg border p-4 text-sm', { variants: { variant: { default: 'bg-container text-text-primary', destructive: 'border-red-500 text-red-700' } }, defaultVariants: { variant: 'default' } });
const Alert = forwardRef(({ className, variant, ...props }, ref) => <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />);
Alert.displayName = 'Alert';
export { Alert, alertVariants };
