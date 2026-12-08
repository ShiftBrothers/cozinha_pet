import { useState } from 'react';

export type KitId = 'kit_degust_150' | 'kit_degust_250';

// Liga o botão do kit degustação à calculadora da mesma página.
export function useKitSelection() {
  const [degustationKit, setDegustationKit] = useState<KitId | null>(null);

  const selectKit = (kit: KitId) => {
    setDegustationKit(kit);
    document.getElementById('calculadora')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return { degustationKit, selectKit, clearKit: () => setDegustationKit(null) };
}
