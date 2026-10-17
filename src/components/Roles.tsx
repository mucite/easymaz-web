import { Box, Typography } from '@mui/material';
import { SPACE } from './layout';

/** Who uses it: four roles, ruled rather than boxed, four across on a wide screen and two on a tablet. */
export function RoleList({ roles }: { roles: { name: string; body: string }[] }) {
  return (
    <Box
      component="ul"
      sx={{
        listStyle: 'none',
        m: 0,
        p: 0,
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', lg: 'repeat(4, minmax(0,1fr))' },
        columnGap: { sm: 4, md: 6 },
        rowGap: SPACE.item,
      }}
    >
      {roles.map((role) => (
        <Box component="li" key={role.name} sx={{ pt: 2, borderTop: '1px solid var(--rule)' }}>
          <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
            {role.name}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)' }}>
            {role.body}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
