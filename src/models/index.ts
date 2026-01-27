import type useStore from './store';

export interface ModelType {
  store: ReturnType<typeof useStore>;
}
