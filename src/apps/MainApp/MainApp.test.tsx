import React from 'react';
import {render, screen} from '@testing-library/react';
import {Provider} from 'react-redux';
import {store} from 'src/store';
import {MainApp} from './MainApp';

test('renders app title after data load', async () => {
  render(
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
  const title = await screen.findByText(/Книга контактов/i);
  expect(title).toBeInTheDocument();
});
