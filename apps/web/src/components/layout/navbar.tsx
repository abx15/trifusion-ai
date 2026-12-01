'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../contexts/auth-context';
import {
  AppBar, Toolbar, Typography, Button, Box, Container, Chip,
  IconButton, Menu, MenuItem,
} from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const publicLinks = [
  { label: 'Agents', href: '/agents' },
  { label: 'Monitoring', href: '/agent-monitoring' },
  { label: 'Agents', href: '/agents' },
  { label: 'Monitoring', href: '/agent-monitoring' },
  { label: 'Platform', href: '/platform' },
  { label: 'Features', href: '/features' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Security', href: '/security' },
  { label: 'Pricing', href: '/pricing' },
];

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileAnchor, setMobileAnchor] = useState<null | HTMLElement>(null);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const personalWorkspace = user?.workspaces?.find((w) => w.type === 'PERSONAL') || user?.workspaces?.[0];
  const closeMenu = () => setMobileAnchor(null);
  const handleLogout = async () => {
    setLogoutError(null);
    try { await logout(); } catch { setLogoutError('Sign out failed. Please try again.'); }
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{
      backgroundColor: 'rgba(10, 13, 24, 0.91)', backdropFilter: 'blur(22px)',
      borderBottom: '1px solid rgba(255,255,255,.09)', color: '#fff',
      zIndex: (t) => t.zIndex.drawer + 1,
    }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 76, justifyContent: 'space-between', gap: 2 }}>
          <Link href="/" aria-label="TriFusion AI home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 11, flexShrink: 0 }}>
            <Box sx={{ width: 38, height: 38, borderRadius: '12px', background: 'linear-gradient(135deg,#9B83FF,#FF876C)', display: 'grid', placeItems: 'center', color: '#111322', boxShadow: '0 5px 24px rgba(155,131,255,.35)' }}><LayersIcon sx={{ fontSize: 23 }} /></Box>
            <Typography component="span" sx={{ fontWeight: 850, fontSize: '1.22rem', letterSpacing: '-.055em', color: '#fff' }}>TriFusion<span style={{ color: '#B7A5FF' }}>AI</span></Typography>
          </Link>
          <Box sx={{ display: { xs: 'none', xl: 'flex' }, alignItems: 'center', gap: .35 }}>
            {publicLinks.map((item) => <Button key={item.href} component={Link} href={item.href} sx={{ color: 'rgba(255,255,255,.72)', fontSize: '.82rem', fontWeight: 600, px: 1.25, textTransform: 'none', '&:hover': { color: '#fff', background: 'rgba(255,255,255,.07)' } }}>{item.label}</Button>)}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
            {isAuthenticated && user ? (
              <>
                {personalWorkspace && <Chip label={personalWorkspace.name} size="small" sx={{ display: { xs: 'none', sm: 'inline-flex' }, maxWidth: 140, background: 'rgba(183,165,255,.12)', color: '#D7CCFF' }} />}
                <Button component={Link} href="/dashboard" variant="outlined" size="small" startIcon={<PersonOutlineIcon />} sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.22)', textTransform: 'none' }}><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>{user.firstName || 'Dashboard'}</Box><Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>Workspace</Box></Button>
                <IconButton onClick={() => void handleLogout()} aria-label="Sign out" size="small" sx={{ color: '#fff' }}><LogoutIcon fontSize="small" /></IconButton>
              </>
            ) : (
              <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
                <Button component={Link} href="/login" sx={{ color: 'rgba(255,255,255,.8)', textTransform: 'none', fontWeight: 650 }}>Sign in</Button>
                <Button component={Link} href="/register" variant="contained" endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />} sx={{ color: '#111322', background: 'linear-gradient(110deg,#B7A5FF,#FF987C)', textTransform: 'none', fontWeight: 800, px: 2.2, borderRadius: '999px', boxShadow: '0 8px 24px rgba(155,131,255,.2)', '&:hover': { background: 'linear-gradient(110deg,#C6B9FF,#FFAA91)' } }}>Get started</Button>
              </Box>
            )}
            <IconButton aria-label={mobileAnchor ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={Boolean(mobileAnchor)} onClick={(e) => setMobileAnchor(e.currentTarget)} sx={{ display: { xs: 'inline-flex', xl: 'none' }, color: '#fff' }}>{mobileAnchor ? <CloseIcon /> : <MenuIcon />}</IconButton>
            <Menu anchorEl={mobileAnchor} open={Boolean(mobileAnchor)} onClose={closeMenu} PaperProps={{ sx: { width: 260, mt: 1, borderRadius: 3 } }}>
              {publicLinks.map((item) => <MenuItem key={item.href} component={Link} href={item.href} onClick={closeMenu}>{item.label}</MenuItem>)}
              {!isAuthenticated && <><MenuItem component={Link} href="/login" onClick={closeMenu}>Sign in</MenuItem><MenuItem component={Link} href="/register" onClick={closeMenu}>Get started</MenuItem></>}
              {isAuthenticated && <><MenuItem component={Link} href="/dashboard" onClick={closeMenu}>Workspace</MenuItem><MenuItem onClick={() => { closeMenu(); void handleLogout(); }}>Sign out</MenuItem></>}
            </Menu>
          </Box>
        </Toolbar>
        {logoutError && <Typography role="alert" variant="caption" sx={{ display: 'block', pb: 1, color: '#FF987C' }}>{logoutError}</Typography>}
      </Container>
    </AppBar>
  );
}
