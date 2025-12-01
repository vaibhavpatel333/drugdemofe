import { render, screen, waitFor } from '../../test-utils';
import userEvent from '@testing-library/user-event';
import { CompanyFilter } from './CompanyFilter';
import '@testing-library/jest-dom';

describe('CompanyFilter', () => {
  const mockCompanies = ['Company A', 'Company B', 'Company C'];
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders searchable filter dropdown with all companies', async () => {
    const user = userEvent.setup();
    render(
      <CompanyFilter
        companies={mockCompanies}
        selectedCompany=""
        onCompanyChange={mockOnChange}
      />
    );

    const filterInput = screen.getByLabelText('Filter by Company');
    expect(filterInput).toBeInTheDocument();

    await user.click(filterInput);

    await waitFor(() => {
      expect(screen.getByText('Company A')).toBeInTheDocument();
      expect(screen.getByText('Company B')).toBeInTheDocument();
      expect(screen.getByText('Company C')).toBeInTheDocument();
    });
  });

  test('calls onCompanyChange when a company is selected', async () => {
    const user = userEvent.setup();
    render(
      <CompanyFilter
        companies={mockCompanies}
        selectedCompany=""
        onCompanyChange={mockOnChange}
      />
    );

    const filterInput = screen.getByLabelText('Filter by Company');
    await user.click(filterInput);
    
    await waitFor(() => {
      expect(screen.getByText('Company A')).toBeInTheDocument();
    });
    await user.click(screen.getByText('Company A'));

    expect(mockOnChange).toHaveBeenCalledWith('Company A');
  });

  test('displays selected company', () => {
    render(
      <CompanyFilter
        companies={mockCompanies}
        selectedCompany="Company B"
        onCompanyChange={mockOnChange}
      />
    );

    const filterInput = screen.getByLabelText('Filter by Company') as HTMLInputElement;
    expect(filterInput).toBeInTheDocument();
    
    expect(filterInput.value).toBe('Company B');
  });

  test('allows searching for companies', async () => {
    const user = userEvent.setup();
    render(
      <CompanyFilter
        companies={mockCompanies}
        selectedCompany=""
        onCompanyChange={mockOnChange}
      />
    );

    const filterInput = screen.getByLabelText('Filter by Company');
    await user.click(filterInput);
    await user.type(filterInput, 'Company B');

    await waitFor(() => {
      expect(screen.getByText('Company B')).toBeInTheDocument();
    });
  });
});

