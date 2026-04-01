import {ThunkAction} from 'redux-thunk';
import {AnyAction} from 'redux';
import {DATA_CONTACT, DATA_GROUP_CONTACT} from 'src/__data__';
import {ContactDto} from 'src/types/dto/ContactDto';
import {FavoriteContactsDto} from 'src/types/dto/FavoriteContactsDto';
import {GroupContactsDto} from 'src/types/dto/GroupContactsDto';
import {loadInitialFailure, loadInitialRequest, loadInitialSuccess} from '../actions';
import {AppState} from '../reducers/appReducer';

const simulateNetworkDelay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

export const loadInitialData = (): ThunkAction<
  void,
  AppState,
  unknown,
  AnyAction
> => async (dispatch) => {
  dispatch(loadInitialRequest());
  try {
    await simulateNetworkDelay(600);
    const contacts = DATA_CONTACT as ContactDto[];
    const groups = DATA_GROUP_CONTACT as GroupContactsDto[];
    const favorites: FavoriteContactsDto = [
      contacts[0].id,
      contacts[1].id,
      contacts[2].id,
      contacts[3].id
    ];
    dispatch(loadInitialSuccess(contacts, groups, favorites));
  } catch {
    dispatch(loadInitialFailure('Не удалось загрузить данные'));
  }
};
