import { useInitModel } from '@/hooks/useInitModel';

export const useBudgetModel = () => {
  const model = useInitModel('/api/travel/budget', {
    defaultPage: 1,
    defaultLimit: 100,
  });

  return {
    ...model,
    getByItinerary: async (itineraryId: string) => {
      return model.getModel({}, `/api/travel/budget/itinerary/${itineraryId}`);
    },
    getSummary: async (itineraryId: string) => {
      return model.getModel({}, `/api/travel/budget/itinerary/${itineraryId}/summary`);
    },
  };
};
