'use client';

import { useAuth } from '../context/AuthContext';
import { User, Menu } from 'lucide-react';

const AdminHeader = ({ title, subtitle, onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:bg-white lg:hidden"
            aria-label="Buka menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 truncate text-xs text-ink-soft sm:text-sm">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex flex-shrink-0 items-center gap-3">
          <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-gold">
              <User className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="hidden md:block">
              <p className="text-sm font-medium leading-tight text-ink">{user?.name}</p>
              <p className="text-xs text-ink-muted">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
