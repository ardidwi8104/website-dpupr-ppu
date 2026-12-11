'use client';

import { AuthProvider } from '@/admin/context/AuthContext';
import ContentInitializer from '@/components/ContentInitializer';

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <ContentInitializer />
      {children}
    </AuthProvider>
  );
}
