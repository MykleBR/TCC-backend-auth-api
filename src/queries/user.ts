import { database } from "@config";

export const USER_PERMISSIONS_QUERY = `
  SELECT 
    p.key AS key,
    COALESCE(BIT_OR(CASE WHEN g.main THEN 65535 ELSE gp.permission_level END), 0) AS value
  FROM ${database.schema}."permission" p
  JOIN ${database.schema}.group_permission gp ON gp.id_permission = p.id
  JOIN ${database.schema}."group" g ON gp.id_group = g.id
  JOIN ${database.schema}.user_group ug ON ug.id_group = g.id
  JOIN ${database.schema}."user" u ON u.id = ug.id_user
  WHERE
      u.id = $id_user::uuid
      AND p.mode = $mode::varchar
      AND ($id_company::uuid IS NULL OR g.id_company = $id_company::uuid)
  GROUP BY p.key
  HAVING COALESCE(BIT_OR(CASE WHEN g.main THEN 65535 ELSE gp.permission_level END), 0) > 0
`;
