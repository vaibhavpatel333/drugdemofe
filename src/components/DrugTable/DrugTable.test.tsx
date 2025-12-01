import { render, screen } from '../../test-utils';
import userEvent from '@testing-library/user-event';
import { DrugTable } from './DrugTable';
import type { DrugTableRow, TableColumn } from '../../types/drug';
import '@testing-library/jest-dom';

describe('DrugTable', () => {
  const mockColumns: TableColumn[] = [
    { id: 'id', label: 'Id', field: 'id' },
    { id: 'code', label: 'Code', field: 'code' },
    { id: 'name', label: 'Name', field: 'name' },
    { id: 'company', label: 'Company', field: 'company' },
    { id: 'launchDate', label: 'Launch Date', field: 'launchDate' },
  ];

  const mockRows: DrugTableRow[] = [
    {
      id: 1,
      code: '0006-0568',
      name: 'vorinostat (ZOLINZA)',
      company: 'Merck Sharp & Dohme Corp.',
      launchDate: '02/14/2004',
    },
    {
      id: 2,
      code: '55154-5177',
      name: 'Sodium Chloride (Sodium Chloride)',
      company: 'Cardinal Health',
      launchDate: '02/14/2025',
    },
  ];

  const mockOnCompanyClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders table with correct columns', () => {
    render(
      <DrugTable
        rows={mockRows}
        columns={mockColumns}
        onCompanyClick={mockOnCompanyClick}
      />
    );

    expect(screen.getByText('Id')).toBeInTheDocument();
    expect(screen.getByText('Code')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Company')).toBeInTheDocument();
    expect(screen.getByText('Launch Date')).toBeInTheDocument();
  });

  test('renders table rows with data', () => {
    render(
      <DrugTable
        rows={mockRows}
        columns={mockColumns}
        onCompanyClick={mockOnCompanyClick}
      />
    );

    expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    expect(screen.getByText('Sodium Chloride (Sodium Chloride)')).toBeInTheDocument();
    expect(screen.getByText('Merck Sharp & Dohme Corp.')).toBeInTheDocument();
    expect(screen.getByText('Cardinal Health')).toBeInTheDocument();
  });

  test('calls onCompanyClick when company cell is clicked', async () => {
    const user = userEvent.setup();
    render(
      <DrugTable
        rows={mockRows}
        columns={mockColumns}
        onCompanyClick={mockOnCompanyClick}
      />
    );

    const companyCell = screen.getByText('Merck Sharp & Dohme Corp.');
    await user.click(companyCell);

    expect(mockOnCompanyClick).toHaveBeenCalledWith('Merck Sharp & Dohme Corp.');
  });
});

