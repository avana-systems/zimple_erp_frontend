import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@zimple/shared';

/** `useDispatch` typed for this app's store. */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
