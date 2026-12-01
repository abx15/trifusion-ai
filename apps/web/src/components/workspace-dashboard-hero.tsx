import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import { Activity, Eye, ShieldCheck, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { WorkspaceRole } from '@trifusion/contracts';

const COPY: Record<WorkspaceRole, { title: string; description: string; access: string; Icon: LucideIcon; accent: string }> = {
  OWNER: { title: 'Workspace command center', description: 'A clear view of delivery, people, projects and the decisions that keep your workspace moving.', access: 'Full workspace control', Icon: ShieldCheck, accent: '#003F5C' },
  TEAM_ADMIN: { title: 'Team operations', description: 'Coordinate delivery, monitor workload and keep day-to-day team operations on track.', access: 'Team administration', Icon: Users, accent: '#58508D' },
  MEMBER: { title: 'Your productivity space', description: 'Stay focused on assigned work, upcoming deadlines and the progress you are making.', access: 'Contributor access', Icon: Activity, accent: '#8A508F' },
  VIEWER: { title: 'Workspace pulse', description: 'Follow project progress and shared team activity with a read-only view of the workspace.', access: 'Read-only access', Icon: Eye, accent: '#64748B' },
};

export function WorkspaceDashboardHero({ role, workspaceName }: { role: WorkspaceRole; workspaceName: string }) {
  const item = COPY[role];
  const Icon = item.Icon;
  return (
    <Paper elevation={0} sx={{ position: 'relative', overflow: 'hidden', mb: 3, p: { xs: 2.5, md: 3.5 }, borderRadius: 4, color: '#fff', background: `linear-gradient(115deg, ${item.accent} 0%, #202B45 100%)` }}>
      <Box sx={{ position: 'absolute', width: 260, height: 260, borderRadius: '50%', right: -70, top: -150, border: '1px solid rgba(255,255,255,.16)', boxShadow: '0 0 0 32px rgba(255,255,255,.035), 0 0 0 68px rgba(255,255,255,.025)' }} />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'flex-start', sm: 'center' }} justifyContent="space-between" sx={{ position: 'relative' }}>
        <Box sx={{ maxWidth: 720 }}>
          <Typography variant="overline" sx={{ letterSpacing: 2, color: 'rgba(255,255,255,.72)' }}>{workspaceName} · WORKSPACE</Typography>
          <Typography variant="h4" sx={{ mt: .5, fontWeight: 800, letterSpacing: -1, fontSize: { xs: 26, md: 34 } }}>{item.title}</Typography>
          <Typography sx={{ mt: 1, maxWidth: 640, color: 'rgba(255,255,255,.78)', lineHeight: 1.7 }}>{item.description}</Typography>
        </Box>
        <Stack spacing={1} alignItems={{ xs: 'flex-start', sm: 'flex-end' }}>
          <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.2)' }}><Icon size={24} /></Box>
          <Chip size="small" label={item.access} sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,.13)', border: '1px solid rgba(255,255,255,.18)', fontWeight: 700 }} />
        </Stack>
      </Stack>
    </Paper>
  );
}
