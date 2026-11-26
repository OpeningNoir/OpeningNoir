import { Box, Container, Typography, Chip, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';

const Projects = () => {
const projects: { title: string; desc: string; tech: string[]; category: string; href?: string }[] = [
  {
    title: 'Olive Oil Supply Chain Management',
    desc: 'Distributed backend of independent services for grove inventory, batch logistics, quality control, warehouse stock, producer profiles and reporting. Services talk over asynchronous messaging, with centralized monitoring and automated deployment.',
    tech: ['Go', 'Protocol Buffers', 'PostgreSQL', 'MongoDB', 'Redis', 'NATS', 'Docker', 'Prometheus', 'Grafana', 'GitHub Actions'],
    category: 'distributed systems',
  },
  {
    title: 'Dynamic Network Resource Allocation',
    desc: 'IoT network simulation modelling resource contention across three QoS tiers (critical, performance, business). Dynamic allocation engine redistributing bandwidth based on demand and SLA constraints.',
    tech: ['C++', 'Python', 'Linux (Ubuntu)', 'Docker', 'Prometheus', 'Grafana'],
    category: 'systems / networking',
  },
  {
    title: 'Olive Oil Batch Traceability Platform',
    desc: 'Producer registry and harvest traceability API. Producers register groves and harvest batches with agronomic metadata (region, variety, harvest date, acidity, yield). JWT auth, role-based access control, containerized deployment.',
    tech: ['TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions'],
    category: 'backend',
  },
  {
    title: 'Wine Quality Prediction',
    desc: 'Physicochemical wine dataset analysis: feature engineering, correlation analysis and comparative evaluation of classification models, with results visualized in Python.',
    tech: ['Python', 'scikit-learn', 'matplotlib', 'JupyterLab'],
    category: 'machine learning',
  },
];

  return (
    <Box sx={{ minHeight: '100vh', py: 8 }}>
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="overline" sx={{ display: 'block', mb: 1, color: '#444' }}>
            PROJECTS
          </Typography>
          <Typography variant="h2" sx={{ mb: 5 }}>
            Selected Work
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
              >
                <Box
                  sx={{
                    p: 3,
                    bgcolor: '#111',
                    border: '1px solid #1a1a1a',
                    borderRadius: 1,
                    transition: 'border-color 0.2s ease',
                    '&:hover': { borderColor: '#333' },
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                    <Box>
                      <Typography variant="h3" sx={{ mb: 0.5 }}>
                        {project.title}
                      </Typography>
                      <Typography variant="overline" sx={{ color: '#444' }}>
                        {project.category}
                      </Typography>
                    </Box>
                    {project.href && (
                      <IconButton
                        size="small"
                        component="a"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source`}
                        sx={{ color: '#444', '&:hover': { color: '#888' } }}
                      >
                        <GitHubIcon fontSize="small" />
                      </IconButton>
                    )}
                  </Box>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    {project.desc}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {project.tech.map((t) => (
                      <Chip
                        key={t}
                        label={t}
                        size="small"
                        sx={{
                          bgcolor: '#0e0e0e',
                          color: '#555',
                          border: '1px solid #1a1a1a',
                          height: 22,
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Projects;