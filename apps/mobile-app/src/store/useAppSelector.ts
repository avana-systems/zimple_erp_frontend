import { useSelector } from 'react-redux';
import type { RootState } from '@zimple/shared';

/** `useSelector` typed for this app's store. */
export const useAppSelector = useSelector.withTypes<RootState>();
