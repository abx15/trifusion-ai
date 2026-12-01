import Link from 'next/link';
import { Box, Container, Typography, Stack, Divider } from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';

const footerGroups = [
  { title: 'Product', links: [{ label: 'Agents', href: '/agents' }, { label: 'Monitoring', href: '/agent-monitoring' }, { label: 'Platform', href: '/platform' }, { label: 'Features', href: '/features' }, { label: 'Solutions', href: '/solutions' }, { label: 'Pricing', href: '/pricing' }] },
  { title: 'Explore', links: [{ label: 'How it works', href: '/technology' }, { label: 'Security', href: '/security' }, { label: 'About us', href: '/about' }, { label: 'Contact', href: '/contact' }] },
  { title: 'Workspace', links: [{ label: 'Sign in', href: '/login' }, { label: 'Create account', href: '/register' }] },
];

export function Footer() {
  return (
    <Box component="footer" sx={{ background: '#0A0D18', color: '#fff', borderTop: '1px solid rgba(255,255,255,.1)', pt: 7, pb: 3 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1.7fr repeat(3,1fr)' }, gap: { xs: 4, md: 5 }, mb: 6 }}>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Link href="/" aria-label="TriFusion AI home" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'inherit', marginBottom: 15 }}>
              <Box sx={{ width: 36, height: 36, borderRadius: '11px', background: 'linear-gradient(135deg,#9B83FF,#FF876C)', display: 'grid', placeItems: 'center', color: '#111322' }}><LayersIcon /></Box>
              <Typography component="span" sx={{ fontWeight: 850, fontSize: '1.25rem', letterSpacing: '-.05em' }}>TriFusion<span style={{ color: '#B7A5FF' }}>AI</span></Typography>
            </Link>
            <Typography sx={{ color: 'rgba(255,255,255,.57)', maxWidth: 350, lineHeight: 1.8, fontSize: '.9rem' }}>A connected workspace for people, projects, clients and useful intelligence. Make work flow.</Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2.5, color: '#B7A5FF' }}><ShieldOutlinedIcon sx={{ fontSize: 17 }} /><Typography variant="caption" sx={{ color: 'rgba(255,255,255,.6)' }}>Designed with trust and workspace boundaries in mind</Typography></Stack>
          </Box>
          {footerGroups.map((group) => <Box key={group.title}><Typography sx={{ color: '#fff', fontWeight: 750, mb: 2, fontSize: '.85rem' }}>{group.title}</Typography><Stack spacing={1.5}>{group.links.map((item) => <Link key={item.href} href={item.href} style={{ color: 'rgba(255,255,255,.58)', textDecoration: 'none', fontSize: '.86rem' }}>{item.label}</Link>)}</Stack></Box>)}
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,.1)', mb: 2.5 }} />
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 1.5 }}>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.42)' }}>© {new Date().getFullYear()} TriFusion AI. All rights reserved.</Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.42)' }}>Built for clarity. Designed for momentum.</Typography>
        </Box>
      </Container>
    </Box>
  );
}
