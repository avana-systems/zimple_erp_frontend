/** Design tokens from the Zimple ERP Figma file. Used by mobile styles; web mirrors them in globals.css. */
export const colors = {
  primary: '#4f46e5',
  primaryStrong: '#3525cd',
  primaryForeground: '#ffffff',
  background: '#faf8ff',
  card: '#ffffff',
  foreground: '#131b2e',
  mutedForeground: '#464555',
  secondary: '#f2f3ff',
  muted: '#e2e7ff',
  border: '#dae2fd',
  success: '#006c49',
  successSoft: 'rgba(111, 251, 190, 0.3)',
  warning: '#b45309',
  warningSoft: '#fef3c7',
  destructive: '#ba1a1a',
  destructiveSoft: '#fde8e8',
} as const

export const radius = { sm: 4, md: 8, lg: 12, full: 9999 } as const
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const
