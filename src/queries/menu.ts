import { database } from '@config';
import { USER_PERMISSIONS_QUERY } from './user';

export const USER_MENUS_QUERY = `
  WITH permissions AS (
    ${USER_PERMISSIONS_QUERY}
  )
  SELECT m.*
  FROM ${database.schema}.menu m
  LEFT JOIN permissions p ON m.permission_key = p.key
  WHERE
    (
      ($mode = 'admin' AND $is_admin = true AND m.mode = 'admin')
      OR
      (
        m.mode = $mode::varchar
        AND (m.permission_key IS NULL OR ((COALESCE(p.value, 0) & m.permission_value) > 0))
      )
    )
  ORDER BY m.sequence;
`;


