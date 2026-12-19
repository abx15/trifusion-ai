import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import { Activity, BarChart3, Headphones, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PlatformRole } from '../lib/platform-access';

const COPY: Record<PlatformRole, { title: string; description: string; scope: string; Icon: LucideIcon; accent: string }> = {
  SUPERADMIN: { title: 'Platform control center', description: 'Govern platform access, tenant operations, security posture and the health of the entire TriFusion environment.', scope: 'Global platform authority', Icon: ShieldCheck, accent: '#003F5C' },
  PLATFORM_ADMIN: { title: 'Operations command', description: 'Keep customer workspaces, account lifecycle and platform operations running smoothly from one place.', scope: 'Platform operations', Icon: Activity, accent: '#58508D' },
  ANALYST: { title: 'Platform insights studio', description: 'Understand adoption, usage patterns, service performance and operational signals from verified platform data.', scope: 'Aggregated analytics', Icon: BarChart3, accent: '#25213F' },
  SUPPORT_AGENT: { title: 'Support command center', description: 'Triage customer requests, work your assigned queue and manage consent-based support sessions.', scope: 'Bounded support access', Icon: Headphones, accent: '#8A508F' },
};

export function PlatformDashboardHero({ role }: { role: PlatformRole }) {
  const item = COPY[role];
  const Icon = item.Icon;
  return (
    <Paper elevation={0} sx={{ position: 'relative', overflow: 'hidden', mb: 3, p: { xs: 2.5, md: 3.5 }, borderRadius: 4, color: '#fff', background: `linear-gradient(115deg, ${item.accent} 0%, #172033 100%)` }}>
      <Box sx={{ position: 'absolute', width: 280, height: 280, borderRadius: '50%', right: -80, top: -160, border: '1px solid rgba(255,255,255,.16)', boxShadow: '0 0 0 34px rgba(255,255,255,.035), 0 0 0 72px rgba(255,255,255,.025)' }} />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'flex-start', sm: 'center' }} justifyContent="space-between" sx={{ position: 'relative' }}>
        <Box sx={{ maxWidth: 760 }}>
          <Typography variant="overline" sx={{ letterSpacing: 2, color: 'rgba(255,255,255,.72)' }}>TRIFUSION AI · PLATFORM ADMINISTRATION</Typography>
          <Typography variant="h4" sx={{ mt: .5, fontWeight: 800, letterSpacing: -1, fontSize: { xs: 26, md: 34 } }}>{item.title}</Typography>
          <Typography sx={{ mt: 1, maxWidth: 680, color: 'rgba(255,255,255,.78)', lineHeight: 1.7 }}>{item.description}</Typography>
        </Box>
        <Stack spacing={1} alignItems={{ xs: 'flex-start', sm: 'flex-end' }}>
          <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.2)' }}><Icon size={24} /></Box>
          <Chip size="small" label={item.scope} sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,.13)', border: '1px solid rgba(255,255,255,.18)', fontWeight: 700 }} />
        </Stack>
      </Stack>
    </Paper>
  );
}
