import {render, screen} from '@testing-library/react';
import {Provider} from 'react-redux';
import contactsFixture from 'src/__data__/contacts.json';
import groupsFixture from 'src/__data__/group-contacts.json';
import {store} from 'src/store';
import {MainApp} from './MainApp';

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === 'string') {
    return input;
  }
  if (input instanceof URL) {
    return input.href;
  }
  return input.url;
}

function jsonResponse(data: unknown): Response {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {'Content-Type': 'application/json'}
  });
}

beforeEach(() => {
  global.fetch = jest.fn((input: RequestInfo | URL) => {
    const url = requestUrl(input);
    if (url.includes('contacts.json')) {
      return Promise.resolve(jsonResponse(contactsFixture));
    }
    if (url.includes('group-contacts.json')) {
      return Promise.resolve(jsonResponse(groupsFixture));
    }
    return Promise.reject(new Error(`unexpected fetch: ${url}`));
  }) as jest.Mock;
});

test('renders app title after data load', async () => {
  render(
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
  const title = await screen.findByText(/Книга контактов/i);
  expect(title).toBeInTheDocument();
});
