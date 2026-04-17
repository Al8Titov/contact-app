import {useEffect, useState} from 'react';
import {Col, Row} from 'react-bootstrap';
import {observer} from 'mobx-react-lite';
import {ContactCard} from 'src/components/ContactCard';
import {FilterForm, FilterFormValues} from 'src/components/FilterForm';
import {useGetContactsQuery, useGetGroupsQuery} from 'src/store';
import {ContactDto} from 'src/types/dto/ContactDto';

export const ContactListPage = observer(() => {
  const {data: contactsFromStore = []} = useGetContactsQuery();
  const {data: groupsFromStore = []} = useGetGroupsQuery();
  const [contacts, setContacts] = useState<ContactDto[]>(contactsFromStore);

  useEffect(() => {
    setContacts(contactsFromStore);
  }, [contactsFromStore]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    let findContacts: ContactDto[] = contactsFromStore;

    if (fv.name) {
      const fvName = fv.name.toLowerCase();
      findContacts = findContacts.filter(({name}) => (
        name.toLowerCase().indexOf(fvName) > -1
      ));
    }

    if (fv.groupId) {
      const groupContacts = groupsFromStore.find(({id}) => id === fv.groupId);

      if (groupContacts) {
        findContacts = findContacts.filter(({id}) => (
          groupContacts.contactIds.includes(id)
        ));
      }
    }

    setContacts(findContacts);
  };

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm groupContactsList={groupsFromStore} initialValues={{}} onSubmit={onSubmit} />
      </Col>
      <Col>
        <Row xxl={4} className="g-4">
          {contacts.map((contact) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
});
