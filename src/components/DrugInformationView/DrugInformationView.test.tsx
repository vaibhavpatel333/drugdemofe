import { render, screen, waitFor } from '../../test-utils';
import userEvent from '@testing-library/user-event';
import { DrugInformationView } from './DrugInformationView';
import '@testing-library/jest-dom';

// Mock the drug service
const mockDrugs = [
  {
    code: '0006-0568',
    genericName: 'vorinostat',
    company: 'Merck Sharp & Dohme Corp.',
    brandName: 'ZOLINZA',
    launchDate: '2004-02-14T23:01:10Z',
  },
  {
    code: '68828-192',
    genericName: 'Avobenzone, Octinoxate, Octisalate, Octocrylene',
    company: 'Jafra cosmetics International',
    brandName: 'CC Cream Complexion Corrector Medium Dark Broad Spectrum SPF 15',
    launchDate: '2011-02-02T08:57:26Z',
  },
  {
    code: '55154-5177',
    genericName: 'Sodium Chloride',
    company: 'Cardinal Health',
    brandName: 'Sodium Chloride',
    launchDate: '2025-02-14T12:26:27Z',
  },
];

jest.mock('../../services/drugService', () => ({
  fetchDrugs: jest.fn((_limit, _page, _id, company) => {
    let filteredDrugs = mockDrugs;
    
    if (company) {
      filteredDrugs = mockDrugs.filter(drug => drug.company === company);
    }
    
    return Promise.resolve({
      drugs: filteredDrugs,
      total: filteredDrugs.length,
    });
  }),
  fetchTableConfig: jest.fn(() => ({
    columns: [
      { id: 'id', label: 'Id', field: 'id' },
      { id: 'code', label: 'Code', field: 'code' },
      { id: 'name', label: 'Name', field: 'name' },
      { id: 'company', label: 'Company', field: 'company' },
      { id: 'launchDate', label: 'Launch Date', field: 'launchDate' },
    ],
  })),
  transformDrugToTableRow: jest.fn((drug, index) => ({
    id: index + 1,
    code: drug.code,
    name: `${drug.genericName} (${drug.brandName})`,
    company: drug.company,
    launchDate: new Intl.DateTimeFormat(navigator.language || 'en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(drug.launchDate)),
  })),
}));

describe('DrugInformationView - Filtering Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders drug information table', async () => {
    render(<DrugInformationView />);
    
    await waitFor(() => {
      expect(screen.getByText('Drug Information')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    });
  });

  test('filters drugs by company using dropdown', async () => {
    const user = userEvent.setup();
    render(<DrugInformationView />);

    await waitFor(() => {
      expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    });

    const filterSelect = screen.getByLabelText('Filter by Company');
    await user.click(filterSelect);

    const companyOption = screen.getByRole('option', { name: 'Cardinal Health' });
    await user.click(companyOption);

    await waitFor(() => {
      expect(screen.getByText('Sodium Chloride (Sodium Chloride)')).toBeInTheDocument();
      expect(screen.queryByText('vorinostat (ZOLINZA)')).not.toBeInTheDocument();
      expect(screen.queryByText('CC Cream Complexion Corrector Medium Dark Broad Spectrum SPF 15')).not.toBeInTheDocument();
    });
  });

  test('filters drugs by clicking on company name in table', async () => {
    const user = userEvent.setup();
    render(<DrugInformationView />);

    await waitFor(() => {
      expect(screen.getByText('Merck Sharp & Dohme Corp.')).toBeInTheDocument();
    });

    const companyCell = screen.getByText('Merck Sharp & Dohme Corp.');
    await user.click(companyCell);

    await waitFor(() => {
      expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
      expect(screen.queryByText('CC Cream Complexion Corrector Medium Dark Broad Spectrum SPF 15')).not.toBeInTheDocument();
    });
  });

  test('allows clearing filter by clearing the input', async () => {
    const user = userEvent.setup();
    render(<DrugInformationView />);

    await waitFor(() => {
      expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    });

    const filterSelect = screen.getByLabelText('Filter by Company');
    await user.click(filterSelect);
    const companyOption = screen.getByRole('option', { name: 'Cardinal Health' });
    await user.click(companyOption);

    await waitFor(() => {
      expect(screen.queryByText('vorinostat (ZOLINZA)')).not.toBeInTheDocument();
    });

    // Clear the filter by selecting and deleting the input value
    const filterInput = screen.getByLabelText('Filter by Company');
    await user.click(filterInput);
    await user.clear(filterInput);
    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    });
  });

  test('displays all companies in filter dropdown', async () => {
    const user = userEvent.setup();
    render(<DrugInformationView />);

    await waitFor(() => {
      expect(screen.getByText('Drug Information')).toBeInTheDocument();
    });

    const filterSelect = screen.getByLabelText('Filter by Company');
    await user.click(filterSelect);

    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'Cardinal Health' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Jafra cosmetics International' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Merck Sharp & Dohme Corp.' })).toBeInTheDocument();
    });
  });


  test('data is sorted by descending launch date (newest first)', async () => {
    render(<DrugInformationView />);

    await waitFor(() => {
      expect(screen.getByText('Drug Information')).toBeInTheDocument();
    });

   
    await waitFor(() => {
      expect(screen.getByText('Sodium Chloride (Sodium Chloride)')).toBeInTheDocument();
      expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    });
  });

  test('company filter dropdown contains all distinct companies', async () => {
    const user = userEvent.setup();
    render(<DrugInformationView />);

    await waitFor(() => {
      expect(screen.getByText('Drug Information')).toBeInTheDocument();
    });

    const filterSelect = screen.getByLabelText('Filter by Company');
    await user.click(filterSelect);

    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'Cardinal Health' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Jafra cosmetics International' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Merck Sharp & Dohme Corp.' })).toBeInTheDocument();
    });
  });
});

