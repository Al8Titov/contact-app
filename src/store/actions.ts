import {ContactDto} from 'src/types/dto/ContactDto';
import {FavoriteContactsDto} from 'src/types/dto/FavoriteContactsDto';
import {GroupContactsDto} from 'src/types/dto/GroupContactsDto';
import {
  LOAD_INITIAL_FAILURE,
  LOAD_INITIAL_REQUEST,
  LOAD_INITIAL_SUCCESS
} from './actionTypes';

export type LoadInitialRequestAction = {
  type: typeof LOAD_INITIAL_REQUEST;
};

export type LoadInitialSuccessAction = {
  type: typeof LOAD_INITIAL_SUCCESS;
  payload: {
    contacts: ContactDto[];
    groups: GroupContactsDto[];
    favorites: FavoriteContactsDto;
  };
};

export type LoadInitialFailureAction = {
  type: typeof LOAD_INITIAL_FAILURE;
  payload: string;
};

export type AppAction =
  | LoadInitialRequestAction
  | LoadInitialSuccessAction
  | LoadInitialFailureAction;

export const loadInitialRequest = (): LoadInitialRequestAction => ({
  type: LOAD_INITIAL_REQUEST
});

export const loadInitialSuccess = (
  contacts: ContactDto[],
  groups: GroupContactsDto[],
  favorites: FavoriteContactsDto
): LoadInitialSuccessAction => ({
  type: LOAD_INITIAL_SUCCESS,
  payload: {contacts, groups, favorites}
});

export const loadInitialFailure = (message: string): LoadInitialFailureAction => ({
  type: LOAD_INITIAL_FAILURE,
  payload: message
});
