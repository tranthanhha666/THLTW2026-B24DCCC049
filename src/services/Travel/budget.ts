import useInitService from '@/hooks/useInitService';

const PREFIX = '/api/travel/budget';

export const useBudgetService = () => {
  const { getService, postService, putService, deleteService, getByIdService } = useInitService(PREFIX);

  return {
    // Get budget items for itinerary
    getBudgets: async (itineraryId: string, params?: { page?: number; limit?: number }) => {
      return getService({
        page: params?.page || 1,
        limit: params?.limit || 100,
        condition: { itineraryId },
      });
    },

    // Get single budget item
    getBudget: async (id: string) => {
      return getByIdService(id);
    },

    // Create budget item
    createBudget: async (data: Travel.IBudget) => {
      return postService(data);
    },

    // Update budget item
    updateBudget: async (id: string, data: Partial<Travel.IBudget>) => {
      return putService(id, data);
    },

    // Delete budget item
    deleteBudget: async (id: string) => {
      return deleteService(id);
    },

    // Get budget summary
    getBudgetSummary: async (itineraryId: string): Promise<Travel.IBudgetSummary> => {
      const response = await getService({
        page: 1,
        limit: 1,
        condition: { itineraryId, isSummary: true },
      }, 'summary');
      return response?.data?.data || {};
    },

    // Get budget statistics
    getStatistics: async (params?: {
      startDate?: string;
      endDate?: string;
    }): Promise<Travel.IStatistics> => {
      const response = await getService({
        page: 1,
        limit: 1,
        condition: params,
      }, 'statistics');
      return response?.data?.data || {};
    },
  };
};
