import { Box, Container, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Logo from '../components/Logo';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 48px)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="overline"
              sx={{
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                color: '#555',
                '&::before': {
                  content: '""',
                  width: 24,
                  height: '1px',
                  bgcolor: '#8b7355',
                },
              }}
            >
              Systems engineer
            </Typography>
            <Typography variant="h1" sx={{ mb: 2 }}>
              Mohammed Tamimi
            </Typography>
            <Typography
              variant="body1"
              sx={{ mb: 5, maxWidth: 520, color: '#666', lineHeight: 1.8 }}
            >
              I love systems engineering, low-level programming, security, and machine learning.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                size="small"
                endIcon={<ArrowForwardIcon sx={{ fontSize: '0.9rem !important' }} />}
                onClick={() => navigate('/projects')}
                sx={{
                  bgcolor: '#e0e0e0',
                  color: '#0a0a0a',
                  '&:hover': { bgcolor: '#fff' },
                  '& .MuiButton-endIcon': { transition: 'transform 0.2s ease' },
                  '&:hover .MuiButton-endIcon': { transform: 'translateX(3px)' },
                }}
              >
                projects
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={() => navigate('/contact')}
                sx={{
                  borderColor: '#333',
                  color: '#888',
                  '&:hover': { borderColor: '#8b7355', color: '#ccc', bgcolor: 'transparent' },
                }}
              >
                contact
              </Button>
            </Box>
          </motion.div>

          <Box
            component={motion.div}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            aria-hidden
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'relative',
              flexShrink: 0,
              '&::before': {
                content: '""',
                position: 'absolute',
                inset: '-40%',
                background:
                  'radial-gradient(circle, rgba(139, 115, 85, 0.14) 0%, rgba(139, 115, 85, 0) 60%)',
                pointerEvents: 'none',
              },
            }}
          >
            <Logo size={200} animated />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
