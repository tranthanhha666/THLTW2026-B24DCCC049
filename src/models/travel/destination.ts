import { useInitModel } from '@/hooks/useInitModel';

export const useDestinationModel = () => {
  const model = useInitModel('/api/travel/destination', {
    defaultPage: 1,
    defaultLimit: 20,
  });

  return {
    ...model,
    filterByType: (type: string) => {
      model.setFilter({ type });
      model.getModel();
    },
    filterByRating: (minRating: number) => {
      model.setFilter({ minRating });
      model.getModel();
    },
    getPopular: async () => {
      return model.getModel({ limit: 10 });
    },
  };
};
