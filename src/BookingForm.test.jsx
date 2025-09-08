import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from './BookingForm';

test('renders booking form fields', () => {
  render(<BookingForm />);
  expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/guests/i)).toBeInTheDocument();
});

test('validates required fields', async () => {
  render(<BookingForm />);

  // Find button and click
  const button = await screen.findByRole('button', { name: /reserve/i });
  await userEvent.click(button);

  // Wait for errors to appear
  expect(await screen.findByText(/name is required/i)).toBeInTheDocument();
  expect(await screen.findByText(/date is required/i)).toBeInTheDocument();
  expect(await screen.findByText(/time is required/i)).toBeInTheDocument();
});
