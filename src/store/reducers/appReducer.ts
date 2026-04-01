import {AnyAction} from 'redux';
import {ContactDto} from 'src/types/dto/ContactDto';
import {FavoriteContactsDto} from 'src/types/dto/FavoriteContactsDto';
import {GroupContactsDto} from 'src/types/dto/GroupContactsDto';
import {
  LOAD_INITIAL_FAILURE,
  LOAD_INITIAL_REQUEST,
  LOAD_INITIAL_SUCCESS
} from '../actionTypes';
import {LoadInitialFailureAction, LoadInitialSuccessAction} from '../actions';

export interface AppState {
  contacts: ContactDto[];
  groups: GroupContactsDto[];
  favorites: FavoriteContactsDto;
  isLoading: boolean;
  error: string | null;
}

const initialState: AppState = {
  contacts: [],
  groups: [],
  favorites: [],
  isLoading: true,
  error: null
};

export function appReducer(state = initialState, action: AnyAction): AppState {
  switch (action.type) {
    case LOAD_INITIAL_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null
      };
    case LOAD_INITIAL_SUCCESS: {
      const {payload} = action as LoadInitialSuccessAction;
      return {
        ...state,
        contacts: payload.contacts,
        groups: payload.groups,
        favorites: payload.favorites,
        isLoading: false,
        error: null
      };
    }
    case LOAD_INITIAL_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: (action as LoadInitialFailureAction).payload
      };
    default:
      return state;
  }
}
