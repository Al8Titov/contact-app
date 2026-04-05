import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {ContactDto} from 'src/types/dto/ContactDto';
import {GroupContactsDto} from 'src/types/dto/GroupContactsDto';

export const contactsApi = createApi({
  reducerPath: 'contactsApi',
  baseQuery: fetchBaseQuery({baseUrl: '/'}),
  endpoints: (builder) => ({
    getContacts: builder.query<ContactDto[], void>({
      query: () => 'contacts.json'
    }),
    getGroups: builder.query<GroupContactsDto[], void>({
      query: () => 'group-contacts.json'
    })
  })
});

export const {useGetContactsQuery, useGetGroupsQuery} = contactsApi;
