import { Box, Container, Typography, Chip } from '@mui/material';
import { motion } from 'framer-motion';

const About = () => {
const skills: Record<string, string[]> = {
  'programming languages': ['C', 'C++', 'Go', 'Python', 'JavaScript / TypeScript'],
  'systems & networking': ['Linux', 'TCP/IP', 'OSI model', 'Network programming', 'System scripting'],
  '5G / O-RAN': ['srsRAN', 'Open5GS', 'O-RAN SC near-RT RIC', 'E2SM-RC', 'USRP X310', 'ZeroMQ'],
  backend: ['Node.js', 'Express.js', 'NestJS', 'FastAPI'],
  databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  'infrastructure & devops': ['Git', 'GitHub', 'Docker', 'Docker Compose', 'CI/CD (GitHub Actions)', 'Prometheus', 'Grafana'],
  'machine learning': ['PyTorch', 'scikit-learn', 'Reinforcement learning'],
};

  const languages = [
    { name: 'French', level: 'Fluent' },
    { name: 'English', level: 'Fluent' },
    { name: 'Arabic', level: 'Native' },
  ];

  const certifications = [
    'NDG Linux Essentials - Cisco Networking Academy',
    'CCNA v7: Introduction to Networks - Cisco Networking Academy',
    'Introduction to IoT and Digital Transformation - Cisco NetAcad',
    'Industrial Control Systems and IIoT Essentials in Manufacturing - Cisco NetAcad',
    'Data Science Essentials with Python - Cisco NetAcad',
  ];

  const softSkills = [
    { name: 'Interpersonal', detail: 'Teamwork, proactive communication, adaptability' },
    { name: 'Training', detail: 'Mental Health First Aid (PSSM / MHFA)' },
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
            ABOUT
          </Typography>
          <Typography variant="h2" sx={{ mb: 3 }}>
            Background
          </Typography>
            <Typography variant="body1" sx={{ mb: 6, maxWidth: 600 }}>
              Master's degree in Computer Science. Systems engineer working across networking,
              backend and low-level programming, most recently deploying a disaggregated 5G /
              O-RAN stack on real radio hardware. I use machine learning where it serves the
              system, not the other way around.
            </Typography>

          {/* Education */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h3" sx={{ mb: 2 }}>
              Education
            </Typography>
            <Box sx={{ borderLeft: '1px solid #222', pl: 3 }}>
              <Typography variant="body1" sx={{ color: '#ccc', fontWeight: 500 }}>
                Master's in Computer Science & Logistics
              </Typography>
              <Typography variant="body2">
                Université de Pau et des Pays de l'Adour (UPPA) - Anglet, France / 2024-2026
              </Typography>
            </Box>
          </Box>

          {/* Skills */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h3" sx={{ mb: 3 }}>
              Stack
            </Typography>
            {Object.entries(skills).map(([category, items]) => (
              <Box key={category} sx={{ mb: 2.5 }}>
                <Typography
                  variant="overline"
                  sx={{ display: 'block', mb: 1, color: '#444', fontSize: '0.65rem' }}
                >
                  {category}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {items.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      size="small"
                      sx={{
                        bgcolor: '#161616',
                        color: '#888',
                        border: '1px solid #222',
                        height: 24,
                      }}
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>

          {/* Languages */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h3" sx={{ mb: 2 }}>
              Languages
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {languages.map((lang) => (
                <Box key={lang.name}>
                  <Typography variant="body1" sx={{ color: '#ccc', fontWeight: 500 }}>
                    {lang.name}
                  </Typography>
                  <Typography variant="body2">{lang.level}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Certifications */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h3" sx={{ mb: 2 }}>
              Certifications
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {certifications.map((cert, i) => (
                <Typography key={i} variant="body2" sx={{ color: '#666' }}>
                  {cert}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Soft skills */}
          <Box>
            <Typography variant="h3" sx={{ mb: 2 }}>
              Beyond code
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {softSkills.map((item) => (
                <Box key={item.name}>
                  <Typography variant="body1" sx={{ color: '#ccc', fontWeight: 500 }}>
                    {item.name}
                  </Typography>
                  <Typography variant="body2">{item.detail}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default About;