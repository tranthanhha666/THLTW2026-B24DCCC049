import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<Registration.IRecord>('dang-ky');
	return { ...objInit };
};
