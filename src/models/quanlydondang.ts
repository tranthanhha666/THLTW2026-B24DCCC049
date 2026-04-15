import useInitModel from '@/hooks/useInitModel';

export default () => {
  const modelState = useInitModel<OrderManagement.Order>('order-management');

  return {
    ...modelState,
  };
};
