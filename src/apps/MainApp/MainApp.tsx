import React, {useEffect} from 'react';
import './MainApp.scss';
import {Alert, Container, Spinner, ThemeProvider} from 'react-bootstrap';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {Layout} from 'src/components/Layout';
import {ContactListPage, GroupPage, ContactPage, FavoritListPage, GroupListPage} from 'src/pages';
import {loadInitialData, useAppDispatch, useAppSelector} from 'src/store';

const themeProps = {
  breakpoints: ['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs'],
  minBreakpoint: 'xxs'
};

export const MainApp = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.isLoading);
  const error = useAppSelector((state) => state.error);

  useEffect(() => {
    dispatch(loadInitialData());
  }, [dispatch]);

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
          <Alert variant="danger">{error}</Alert>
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
};
