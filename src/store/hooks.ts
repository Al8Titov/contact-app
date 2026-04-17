import {useContactsStore} from './StoreProvider';
import {ContactDto} from 'src/types/dto/ContactDto';
import {GroupContactsDto} from 'src/types/dto/GroupContactsDto';
import {FavoriteContactsDto} from 'src/types/dto/FavoriteContactsDto';

export type RootState = {
  contacts: ContactDto[];
  groups: GroupContactsDto[];
  favorites: FavoriteContactsDto;
  isLoading: boolean;
  error: string | null;
};

export const useAppSelector = <TSelected,>(
  selector: (state: RootState) => TSelected
): TSelected => {
  const store = useContactsStore();

  return selector({
    contacts: store.contacts,
    groups: store.groups,
    favorites: store.favorites,
    isLoading: store.isLoading,
    error: store.error
  });
};

export const useGetContactsQuery = () => {
  const store = useContactsStore();

  return {
    data: store.contacts,
    isLoading: store.isLoading,
    error: store.error
  };
};

export const useGetGroupsQuery = () => {
  const store = useContactsStore();

  return {
    data: store.groups,
    isLoading: store.isLoading,
    error: store.error
  };
};
