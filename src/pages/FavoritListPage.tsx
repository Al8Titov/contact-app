import {useMemo} from 'react';
import {Col, Row} from 'react-bootstrap';
import {observer} from 'mobx-react-lite';
import {ContactCard} from 'src/components/ContactCard';
import {useAppSelector, useGetContactsQuery} from 'src/store';

export const FavoritListPage = observer(() => {
  const favoriteContactsState = useAppSelector((state) => state.favorites);
  const {data: contactsState = []} = useGetContactsQuery();
  const contacts = useMemo(
    () => contactsState.filter(({id}) => favoriteContactsState.includes(id)),
    [contactsState, favoriteContactsState]
  );

  return (
    <Row xxl={4} className="g-4">
      {contacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  );
});
