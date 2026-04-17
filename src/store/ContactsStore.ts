import {makeAutoObservable, runInAction} from 'mobx';
import {ContactDto} from 'src/types/dto/ContactDto';
import {FavoriteContactsDto} from 'src/types/dto/FavoriteContactsDto';
import {GroupContactsDto} from 'src/types/dto/GroupContactsDto';

export class ContactsStore {
  contacts: ContactDto[] = [];
  groups: GroupContactsDto[] = [];
  favorites: FavoriteContactsDto = [];
  isLoading = false;
  error: string | null = null;
  hasLoaded = false;

  constructor() {
    makeAutoObservable(this, {}, {autoBind: true});
  }

  async loadData(): Promise<void> {
    if (this.isLoading || this.hasLoaded) {
      return;
    }

    this.isLoading = true;
    this.error = null;

    try {
      const [contactsResponse, groupsResponse] = await Promise.all([
        fetch('/contacts.json'),
        fetch('/group-contacts.json')
      ]);

      if (!contactsResponse.ok || !groupsResponse.ok) {
        throw new Error('Не удалось загрузить данные');
      }

      const [contacts, groups] = await Promise.all([
        contactsResponse.json() as Promise<ContactDto[]>,
        groupsResponse.json() as Promise<GroupContactsDto[]>
      ]);

      runInAction(() => {
        this.contacts = contacts;
        this.groups = groups;
        this.favorites = contacts
          .slice(0, 4)
          .map(({id}) => id)
          .filter((id): id is string => Boolean(id));
        this.hasLoaded = true;
      });
    } catch (error: unknown) {
      runInAction(() => {
        this.error = error instanceof Error ? error.message : 'Не удалось загрузить данные';
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }
}
