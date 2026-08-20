import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
const Checkbox = ({ className, ...props }) => <CheckboxPrimitive.Root className={cn('h-4 w-4 rounded border border-container-darker bg-white data-[state=checked]:bg-primary data-[state=checked]:text-white', className)} {...props}><CheckboxPrimitive.Indicator className="flex items-center justify-center"><Check className="h-3 w-3" /></CheckboxPrimitive.Indicator></CheckboxPrimitive.Root>;
export { Checkbox };
