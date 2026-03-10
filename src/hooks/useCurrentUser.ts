import { useAppSelector } from './useAppSelector';
export const useCurrentUser = () => useAppSelector((state) => state.users.currentUser);
