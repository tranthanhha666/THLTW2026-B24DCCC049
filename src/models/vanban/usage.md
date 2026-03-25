/**
 * Models configuration for VanBan module
 * This file shows how to integrate with your models/import.ts
 */

// Add this to src/models/import.ts:
import vanban from '@/models/vanban';

export default {
  // ... other models
  vanban,
};

/**
 * Usage in components:
 * 
 * import { useModel } from 'umi';
 * 
 * const MyComponent = () => {
 *   const vanbanModel = useModel('vanban');
 *   // Access model data and methods
 * };
 */
