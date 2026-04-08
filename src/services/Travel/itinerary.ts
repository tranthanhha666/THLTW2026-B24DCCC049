import useInitService from '@/hooks/useInitService';

const PREFIX = '/api/travel/itinerary';

export const useItineraryService = () => {
  const { getService, postService, putService, deleteService, getByIdService } = useInitService(PREFIX);

  return {
    // Get all itineraries for user
    getItineraries: async (params?: { page?: number; limit?: number }) => {
      return getService({
        page: params?.page || 1,
        limit: params?.limit || 20,
      });
    },

    // Get single itinerary
    getItinerary: async (id: string) => {
      return getByIdService(id);
    },

    // Create itinerary
    createItinerary: async (data: Travel.IItinerary) => {
      return postService(data);
    },

    // Update itinerary
    updateItinerary: async (id: string, data: Partial<Travel.IItinerary>) => {
      return putService(id, data);
    },

    // Delete itinerary
    deleteItinerary: async (id: string) => {
      return deleteService(id);
    },

    // Add destination to itinerary
    addDestination: async (itineraryId: string, dayNumber: number, destination: Travel.IItineraryDestination) => {
      return postService(destination);
    },

    // Remove destination from itinerary
    removeDestination: async (itineraryId: string, dayNumber: number, destinationId: string) => {
      return deleteService(destinationId);
    },

    // Calculate budget for itinerary
    calculateBudget: async (itineraryId: string) => {
      return getByIdService(itineraryId);
    },
  };
};
