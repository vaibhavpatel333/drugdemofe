import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';

export const Navbar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: 'primary.main',
        boxShadow: 2,
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <LocalPharmacyIcon
            sx={{
              fontSize: { xs: '1.5rem', sm: '2rem' },
              color: 'white',
            }}
          />
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 600,
              fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
              color: 'white',
            }}
          >
            Drug Information System
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

