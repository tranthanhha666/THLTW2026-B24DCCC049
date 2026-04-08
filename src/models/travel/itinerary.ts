import { useInitModel } from '@/hooks/useInitModel';

export const useItineraryModel = () => {
  const model = useInitModel('/api/travel/itinerary', {
    defaultPage: 1,
    defaultLimit: 20,
  });

  return {
    ...model,
    getUserItineraries: async () => {
      return model.getModel({}, '/api/travel/itinerary/user');
    },
  };
};
