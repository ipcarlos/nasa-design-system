// Re-export from centralized hooks and providers
// This file maintains backwards compatibility for imports from '@/components/ui/Toast'
export { useToast, ToastContext } from '@/hooks/useToast';
export type { ToastVariant, ToastData, ToastContextType } from '@/hooks/useToast';
export { ToastProvider } from '@/providers/ToastProvider';
