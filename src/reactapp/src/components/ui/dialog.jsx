import * as DialogPrimitive from '@radix-ui/react-dialog';
const Dialog = DialogPrimitive.Root; const DialogTrigger = DialogPrimitive.Trigger; const DialogClose = DialogPrimitive.Close; const DialogPortal = DialogPrimitive.Portal;
const DialogOverlay = (props) => <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50" {...props} />;
const DialogContent = ({ className = '', ...props }) => <DialogPortal><DialogOverlay /><DialogPrimitive.Content className={`fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 ${className}`} {...props} /></DialogPortal>;
export { Dialog, DialogTrigger, DialogClose, DialogPortal, DialogOverlay, DialogContent };
