import { useAppTheme } from '@/contexts/app-theme-context';

export function useColorScheme(): 'light' | 'dark' {
  return useAppTheme().colorScheme;
}
