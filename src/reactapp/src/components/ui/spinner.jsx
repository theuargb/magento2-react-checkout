import React from 'react'; import { LoaderCircle } from 'lucide-react'; import { cn } from '@/lib/utils';
const Spinner = ({ className, ...props }) => <LoaderCircle className={cn('h-5 w-5 animate-spin', className)} aria-label="Loading" {...props} />;
export { Spinner };
