import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '@/lib/utils';
const Label = ({ className, ...props }) => <LabelPrimitive.Root className={cn('text-sm font-medium leading-none', className)} {...props} />;
export { Label };
