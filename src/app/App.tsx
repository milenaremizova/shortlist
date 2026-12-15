import { RouterProvider } from 'react-router';

import { DependenciesProvider } from './providers/DependenciesProvider';
import { StoreProvider } from './providers/StoreProvider';
import { router } from './router';

export function App() {
  return (
    <DependenciesProvider>
      <StoreProvider>
        <RouterProvider router={router} />
      </StoreProvider>
    </DependenciesProvider>
  );
}
