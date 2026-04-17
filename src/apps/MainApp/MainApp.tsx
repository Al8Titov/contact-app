import './MainApp.scss';
import {Alert, Container, Spinner, ThemeProvider} from 'react-bootstrap';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {observer} from 'mobx-react-lite';
import {Layout} from 'src/components/Layout';
import {ContactListPage, GroupPage, ContactPage, FavoritListPage, GroupListPage} from 'src/pages';
import {useGetContactsQuery, useGetGroupsQuery} from 'src/store';

const themeProps = {
  breakpoints: ['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs'],
  minBreakpoint: 'xxs'
};

function getQueryErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const data = (error as {data: unknown}).data;
    if (typeof data === 'string') {
      return data;
    }
  }
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String((error as {message: unknown}).message);
  }
  return 'Не удалось загрузить данные';
}

export const MainApp = observer(() => {
  const {isLoading: contactsLoading, error: contactsError} = useGetContactsQuery();
  const {isLoading: groupsLoading, error: groupsError} = useGetGroupsQuery();

  const isLoading = contactsLoading || groupsLoading;
  const error = contactsError || groupsError;

  if (isLoading) {
    return (
      <ThemeProvider {...themeProps}>
        <Container className="d-flex justify-content-center align-items-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </Spinner>
        </Container>
      </ThemeProvider>
    );
  }

  if (error) {
    return (
      <ThemeProvider {...themeProps}>
        <Container className="py-3">
          <Alert variant="danger">{getQueryErrorMessage(error)}</Alert>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider {...themeProps}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ContactListPage />} />
            <Route path="contact">
              <Route index element={<ContactListPage />} />
              <Route path=":contactId" element={<ContactPage />} />
            </Route>
            <Route path="groups">
              <Route index element={<GroupListPage />} />
              <Route path=":groupId" element={<GroupPage />} />
            </Route>
            <Route path="favorit" element={<FavoritListPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
});
