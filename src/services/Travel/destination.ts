import useInitService from '@/hooks/useInitService';

const PREFIX = '/api/travel/destination';

export const useDestinationService = () => {
  const { getService, postService, putService, deleteService, getByIdService } = useInitService(PREFIX);

  return {
    // Get all destinations
    getDestinations: async (params?: { page?: number; limit?: number; [key: string]: any }) => {
      const payload = {
        page: params?.page || 1,
        limit: params?.limit || 20,
        condition: {
          search: params?.search,
          type: params?.type,
          minRating: params?.minRating,
        },
      };
      return getService(payload);
    },

    // Get single destination
    getDestination: async (id: string) => {
      return getByIdService(id);
    },

    // Create destination
    createDestination: async (data: Travel.IDestination) => {
      return postService(data);
    },

    // Update destination
    updateDestination: async (id: string, data: Partial<Travel.IDestination>) => {
      return putService(id, data);
    },

    // Delete destination
    deleteDestination: async (id: string) => {
      return deleteService(id);
    },

    // Upload destination image
    uploadImage: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      const axios = require('@/utils/axios').default;
      return axios.post(`/api/travel/destination/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    },
  };
};
