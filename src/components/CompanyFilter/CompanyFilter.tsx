import { Autocomplete, TextField } from '@mui/material';

interface CompanyFilterProps {
  companies: string[];
  selectedCompany: string;
  onCompanyChange: (company: string) => void;
}

export const CompanyFilter = ({ companies, selectedCompany, onCompanyChange }: CompanyFilterProps) => {
  const handleChange = (_event: unknown, newValue: string | null) => {
    onCompanyChange(newValue || '');
  };

  return (
    <Autocomplete
      id="company-filter"
      options={companies}
      value={selectedCompany || null}
      onChange={handleChange}
      getOptionLabel={(option) => option}
      isOptionEqualToValue={(option, value) => option === value}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Filter by Company"
          placeholder="Type to search companies..."
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'background.paper',
              width: '100%',
              minWidth: 0,
              '&:hover': {
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'primary.main',
                },
              },
            },
            '& .MuiInputBase-input': {
              width: '100% !important',
              minWidth: 0,
            },
          }}
        />
      )}
      sx={{
        width: '100%',
        '& .MuiAutocomplete-inputRoot': {
          borderRadius: 1,
          width: '100%',
        },
        '& .MuiAutocomplete-input': {
          width: '100% !important',
          minWidth: 0,
        },
      }}
      fullWidth
      clearOnEscape
      selectOnFocus
      handleHomeEndKeys
      noOptionsText="No companies found"
      disableListWrap
    />
  );
};

