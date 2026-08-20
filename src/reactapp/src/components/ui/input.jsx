import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';
const Input = forwardRef(({ className, type = 'text', ...props }, ref) => <input type={type} ref={ref} className={cn('flex h-10 w-full rounded-md border border-container-darker bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50', className)} {...props} />);
Input.displayName = 'Input';
export { Input };
