import {createSlice} from '@reduxjs/toolkit';
import {contactsApi} from '../api/contactsApi';
import {FavoriteContactsDto} from 'src/types/dto/FavoriteContactsDto';

const initialState: FavoriteContactsDto = [];

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(
      contactsApi.endpoints.getContacts.matchFulfilled,
      (_state, action) => {
        const contacts = action.payload;
        return [
          contacts[0]?.id,
          contacts[1]?.id,
          contacts[2]?.id,
          contacts[3]?.id
        ].filter((id): id is string => Boolean(id));
      }
    );
  }
});

export const favoritesReducer = favoritesSlice.reducer;
