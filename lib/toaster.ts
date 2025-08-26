import { toast } from 'sonner';

export const toaster = {
  toastS: (message: string) => {
    toast.success(message, {
      duration: 3000,
      position: 'top-right',
    });
  },
  toastE: (message: string) => {
    toast.error(message, {
      duration: 3000,
      position: 'top-right',
    });
  },
  toastI: (message: string) => {
    toast.info(message, {
      duration: 3000,
      position: 'top-right',
    });
  },
};