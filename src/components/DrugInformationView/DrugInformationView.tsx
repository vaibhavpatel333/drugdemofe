import { useState, useEffect, useMemo } from 'react';
import {
  Typography,
  Box,
  CircularProgress,
  Alert,
  Pagination,
  Select,
  MenuItem,
  FormControl,
} from '@mui/material';
import type { Drug, TableConfig } from '../../types/drug';
import { DrugTable } from '../DrugTable/DrugTable';
import { CompanyFilter } from '../CompanyFilter/CompanyFilter';
import {
  fetchDrugs,
  fetchTableConfig,
  transformDrugToTableRow,
  fetchAllCompanies,
} from '../../services/drugService';


export const DrugInformationView = () => {
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [allCompanies, setAllCompanies] = useState<Set<string>>(new Set());
  const [tableConfig] = useState<TableConfig>(fetchTableConfig());
  const [selectedCompany, setSelectedCompany] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [tableLoading, setTableLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [totalCount, setTotalCount] = useState<number>(0);

  const updateCompanies = (drugsArray: Drug[]) => {
    if (drugsArray.length === 0) return;
    
    setAllCompanies((prevCompanies) => {
      const newCompanies = new Set(prevCompanies);
      drugsArray.forEach((drug) => {
        if (drug.company) {
          newCompanies.add(drug.company);
        }
      });
      return newCompanies;
    });
  };

  const validateAndResetPage = (apiTotal: number): boolean => {
    const calculatedTotalPages = Math.ceil(apiTotal / rowsPerPage);
    if (page > calculatedTotalPages && calculatedTotalPages > 0) {
      setPage(1);
      return true;
    }
    
    return false;
  };

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        const companies = await fetchAllCompanies();
        if (isMounted) {
          setAllCompanies(new Set(companies));
        }
      } catch (err) {
        console.error('Failed to load companies:', err);
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    let isCancelled = false;

    const loadData = async () => {
      try {
        const isInitialLoad = drugs.length === 0;
        if (isInitialLoad) {
          setLoading(true);
        } else {
          setTableLoading(true);
        }
        setError(null);
        
        const companyFilter = selectedCompany || undefined;
        const drugsResult = await fetchDrugs(rowsPerPage, page, undefined, companyFilter);
        
        if (isCancelled || !isMounted) {
          return;
        }
        
        const drugsArray = drugsResult.drugs || [];
        const apiTotal = drugsResult.total;
        
        setTotalCount(apiTotal);
        
        const shouldResetPage = validateAndResetPage(apiTotal);
        
        if (!shouldResetPage) {
          setDrugs(drugsArray);
          updateCompanies(drugsArray);
        }
      } catch (err) {
        if (!isMounted) return;
        const errorMessage = err instanceof Error ? err.message : 'Failed to load drug information';
        setError(errorMessage);
      } finally {
        if (isMounted) {
          setLoading(false);
          setTableLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isCancelled = true;
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage, selectedCompany]);

  const tableRows = useMemo(() => {
    return drugs.map((drug, index) => transformDrugToTableRow(drug, index));
  }, [drugs]);

  const totalPages = useMemo(() => {
    return totalCount > 0 ? Math.ceil(totalCount / rowsPerPage) : 1;
  }, [totalCount, rowsPerPage]);

  const companies = useMemo(() => {
    return Array.from(allCompanies).sort();
  }, [allCompanies]);

  const paginationText = useMemo(() => {
    const start = (page - 1) * rowsPerPage + 1;
    const end = Math.min(page * rowsPerPage, totalCount);
    return `Showing ${start}-${end} of ${totalCount}`;
  }, [page, rowsPerPage, totalCount]);

  const handleCompanyFilter = (company: string) => {
    setSelectedCompany(company);
    setPage(1);
    setTotalCount(0);
  };

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRowsPerPageChange = (event: { target: { value: unknown } }) => {
    const value = Number(event.target.value);
    setRowsPerPage(value);
    setPage(1);
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'background.default',
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          flex: 1,
          backgroundColor: 'background.default',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Alert severity="error" sx={{ borderRadius: 2 }}>
            {error}
          </Alert>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        flex: 1,
        backgroundColor: 'background.default',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          backgroundColor: 'background.paper',
          borderRadius: 0,
          p: { xs: 2, sm: 3, md: 4 },
          boxShadow: 2,
          width: '100%',
          minHeight: 'calc(100vh - 64px)',
          flex: 1,
        }}
      >
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: 600,
                  color: 'text.primary',
                  fontSize: { xs: '1.75rem', sm: '2rem', md: '2.125rem' },
                }}
              >
                Drug Information
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  px: 2,
                  py: 1,
                  backgroundColor: 'primary.light',
                  color: 'white',
                  borderRadius: 2,
                  fontSize: { xs: '0.75rem', sm: '0.875rem' },
                }}
              >
                {totalCount} {totalCount === 1 ? 'Drug' : 'Drugs'}
                {selectedCompany && ` from ${selectedCompany}`}
              </Typography>
            </Box>
            
            <CompanyFilter
              companies={companies}
              selectedCompany={selectedCompany}
              onCompanyChange={handleCompanyFilter}
            />
          </Box>

          {tableLoading ? (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '400px',
                py: 4,
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <DrugTable
              rows={tableRows}
              columns={tableConfig.columns}
              onCompanyClick={handleCompanyFilter}
            />
          )}

          {tableRows.length > 0 && (
            <Box
              sx={{
                mt: 4,
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'stretch', sm: 'center' },
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  flexDirection: { xs: 'column', sm: 'row' },
                }}
              >
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Rows per page:
                </Typography>
                <FormControl size="small" sx={{ minWidth: 80 }}>
                  <Select<number>
                    value={rowsPerPage}
                    onChange={handleRowsPerPageChange}
                    sx={{
                      height: '36px',
                    }}
                  >
                    <MenuItem value={5}>5</MenuItem>
                    <MenuItem value={10}>10</MenuItem>
                    <MenuItem value={25}>25</MenuItem>
                    <MenuItem value={50}>50</MenuItem>
                    <MenuItem value={100}>100</MenuItem>
                  </Select>
                </FormControl>
                <Typography variant="body2" sx={{ color: 'text.secondary', ml: { sm: 1 } }}>
                  {paginationText}
                </Typography>
              </Box>

              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                size="medium"
                showFirstButton
                showLastButton
                sx={{
                  '& .MuiPagination-ul': {
                    justifyContent: { xs: 'center', sm: 'flex-end' },
                  },
                }}
              />
            </Box>
          )}
      </Box>
    </Box>
  );
};

