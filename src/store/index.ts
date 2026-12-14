import { configureStore } from '@reduxjs/toolkit';

import type { Dependencies } from '@/app/providers/dependencies';

// временно: пустой корень, первый настоящий слайс заменит его на объект { имя: редьюсер }
const rootReducer = (state: Record<string, never> = {}) => state;

/** создаёт стор; репозитории попадают в каждый thunk третьим аргументом extra. */
export function createStore(deps: Dependencies) {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: deps } }),
  });
}

export type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
