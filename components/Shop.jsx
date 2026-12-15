'use client';
import { createContext, useContext, useState, useRef, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { recipe } from '../lib/blend';
import { mountShop } from '../lib/shop';
import { items, paths, warePaths } from '../lib/catalog';

const context = createContext(null);
export const useShop = () => useContext(context);
const supported = new Set([
  'tea',
  'teaware',
  'custom',
  'ceremony',
  ...items.map((p) => p.path),
  ...paths.map((p) => 'tea/' + p),
  ...warePaths.map((p) => 'teaware/' + p),
]);

export default function Shop({ children }) {
  const pathname = usePathname(),
    router = useRouter(),
    controller = useRef(null);
  const [draft, setDraft] = useState(() => recipe()),
    [tickets, setTickets] = useState([]),
    [filter, setFilter] = useState(0);
  useEffect(() => {
    const shop = mountShop(router, setDraft, setTickets, setFilter);
    controller.current = shop;
    const legacy = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'main') router.replace('/');
      else if (supported.has(hash)) router.replace('/' + hash + '/');
    };
    legacy();
    window.addEventListener('hashchange', legacy);
    return () => {
      window.removeEventListener('hashchange', legacy);
      shop.destroy();
    };
  }, [router]);
  useEffect(() => controller.current.enter(pathname), [pathname, router]);
  useEffect(() => controller.current.syncDraft(draft), [draft, router]);
  return <context.Provider value={{ draft, setDraft, tickets, filter }}>{children}</context.Provider>;
}
