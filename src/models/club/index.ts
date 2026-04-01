import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<Club.IRecord>('clb');
	return { ...objInit };
};
