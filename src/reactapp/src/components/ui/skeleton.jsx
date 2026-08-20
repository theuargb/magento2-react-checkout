import React from 'react'; import { cn } from '@/lib/utils';
const Skeleton = ({ className, ...props }) => <div className={cn('animate-pulse rounded-md bg-container-darker', className)} {...props} />;
export { Skeleton };
