import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
const RadioGroup = RadioGroupPrimitive.Root;
const RadioGroupItem = ({ className, ...props }) => <RadioGroupPrimitive.Item className={cn('aspect-square h-4 w-4 rounded-full border border-container-darker text-primary', className)} {...props}><RadioGroupPrimitive.Indicator className="flex items-center justify-center"><Circle className="h-2.5 w-2.5 fill-current" /></RadioGroupPrimitive.Indicator></RadioGroupPrimitive.Item>;
export { RadioGroup, RadioGroupItem };
