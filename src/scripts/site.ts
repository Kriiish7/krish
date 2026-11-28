// Small helpers shared by the header, command menu and contact section.
import { toast } from '@ui-sdk/web/toast';

type Theme = 'light' | 'dark';

export function setTheme(next: Theme) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };
  // Cross-fade where the browser supports it.
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  d.startViewTransition ? d.startViewTransition(apply) : apply();
}

export function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
}

export async function copyEmail(email: string) {
  try {
    await navigator.clipboard.writeText(email);
    toast.success('Email copied', { description: email });
  } catch {
    toast.error('Couldn’t copy', { description: email });
  }
}
