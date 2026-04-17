import {Col, Row} from 'react-bootstrap';
import {observer} from 'mobx-react-lite';
import {GroupContactsCard} from 'src/components/GroupContactsCard';
import {useGetGroupsQuery} from 'src/store';

export const GroupListPage = observer(() => {
  const {data: groupContactsList = []} = useGetGroupsQuery();

  return (
    <Row xxl={4}>
      {groupContactsList.map((groupContacts) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  );
});
