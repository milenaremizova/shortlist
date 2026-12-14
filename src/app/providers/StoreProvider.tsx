import { useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';

import { createStore } from '@/store';

import { useDependencies } from './dependencies';

interface Props {
  children: ReactNode;
}

/** создаёт стор один раз, с теми же репозиториями, что у DependenciesProvider. */
export function StoreProvider({ children }: Props) {
  const deps = useDependencies();
  const [store] = useState(() => createStore(deps));
  return <Provider store={store}>{children}</Provider>;
}
