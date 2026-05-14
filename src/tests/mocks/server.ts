import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const users = [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: { lat: '-37.3159', lng: '81.1496' },
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets',
    },
  },
];

const posts = [
  { userId: 1, id: 1, title: 'Test Post', body: 'Test Body' },
];

const todos = [
  { userId: 1, id: 1, title: 'Test Todo', completed: false },
];

export const handlers = [
  http.get('https://jsonplaceholder.typicode.com/users', () => {
    return HttpResponse.json(users);
  }),
  http.get('https://jsonplaceholder.typicode.com/posts', () => {
    return HttpResponse.json(posts);
  }),
  http.get('https://jsonplaceholder.typicode.com/todos', () => {
    return HttpResponse.json(todos);
  }),
];

export const server = setupServer(...handlers);
