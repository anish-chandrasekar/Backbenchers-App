import { useAppTheme } from '@/contexts/app-theme-context';

export function useBrand() {
  return useAppTheme().brand;
}
