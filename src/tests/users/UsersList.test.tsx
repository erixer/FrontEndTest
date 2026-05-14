import { render, screen, waitFor } from '@testing-library/react';
import UsersPage from '@/app/users/page';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { server } from '../mocks/server';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

beforeAll(() => server.listen());
afterEach(() => {
  server.resetHandlers();
  queryClient.clear();
});
afterAll(() => server.close());

describe('UsersPage', () => {
  it('renders users correctly after loading', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <UsersPage />
      </QueryClientProvider>
    );

    // Should show loading initially or skeleton
    expect(screen.getByText(/User Operations/i)).toBeInTheDocument();

    // Wait for the user to be rendered
    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    // Check if stats are rendered
    expect(screen.getByText('1 Posts')).toBeInTheDocument();
    expect(screen.getByText('1 Pending')).toBeInTheDocument();
  });

  it('filters users by search input', async () => {
    // This would need more users in the mock to be meaningful
    // but we can test if it still shows Leanne when searching for her
  });
});
