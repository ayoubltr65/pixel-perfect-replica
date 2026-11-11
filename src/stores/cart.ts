import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { mutateCart, readCart, type Cart, type Variant } from '@/lib/shopify';
import { isPurchasable } from '@/lib/catalog-rules';
type State = { cart: Cart | null; busy: boolean; error: string | null; sync: () => Promise<void>; add: (variant: Variant, quantity: number) => Promise<boolean>; update: (lineId: string, quantity: number) => Promise<void> };
export const useCart = create<State>()(persist((set, get) => ({
  cart: null, busy: false, error: null,
  sync: async () => { const id = get().cart?.id; if (!id || get().busy) return; set({ busy: true }); try { set({ cart: await readCart(id), error: null }); } catch (e) { set({ error: e instanceof Error ? e.message : 'Unable to refresh your bag.' }); } finally { set({ busy: false }); } },
  add: async (variant, quantity) => { if (get().busy || !isPurchasable(variant)) return false; set({ busy: true, error: null }); try {
    const cart = get().cart; const existing = cart?.lines.edges.find(e => e.node.merchandise.id === variant.id)?.node;
    const next = !cart ? await mutateCart('cartCreate', { input: { lines: [{ merchandiseId: variant.id, quantity }] } }) : existing ? await mutateCart('cartLinesUpdate', { cartId: cart.id, lines: [{ id: existing.id, quantity: existing.quantity + quantity }] }) : await mutateCart('cartLinesAdd', { cartId: cart.id, lines: [{ merchandiseId: variant.id, quantity }] });
    set({ cart: next }); return true;
  } catch(e) { const message = e instanceof Error ? e.message : 'Unable to add this iPhone.'; set({ error: message, ...(message.toLowerCase().includes('cart not found') ? { cart: null } : {}) }); return false; } finally { set({ busy: false }); } },
  update: async (id, quantity) => { const cart = get().cart; if (!cart || get().busy) return; set({ busy: true, error: null }); try { set({ cart: quantity > 0 ? await mutateCart('cartLinesUpdate', { cartId: cart.id, lines: [{ id, quantity }] }) : await mutateCart('cartLinesRemove', { cartId: cart.id, lineIds: [id] }) }); } catch(e) { const message = e instanceof Error ? e.message : 'Unable to update your bag.'; set({ error: message, ...(message.toLowerCase().includes('cart not found') ? { cart: null } : {}) }); } finally { set({ busy: false }); } },
}), { name: 'iphone-shopping-bag', storage: createJSONStorage(() => localStorage), skipHydration: true, partialize: s => ({ cart: s.cart }) }));