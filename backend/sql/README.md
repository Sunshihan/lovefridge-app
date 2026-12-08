# LoveFridge database migrations

Apply these files in numeric order to an empty MySQL 8 database:

```bash
mysql --host="$DB_HOST" --user="$DB_USER" --password "$DB_NAME" < sql/001_schema.sql
mysql --host="$DB_HOST" --user="$DB_USER" --password "$DB_NAME" < sql/002_seed_reference_data.sql
```

The second migration contains reference categories and allergy names only. It
does not create sample users, households, recipes, inventory, or activity.

The schema follows the Phase 2/4 relational design, with two practical changes:

- Recipes use a generated `recipe_id`, while `(household_id, recipe_key)` stays
  unique. This permits two households to use the same recipe name.
- `USER_APP_STATE` stores UI-only preferences and recommendation history so the
  current frontend can stop using browser `localStorage`. Course entities remain
  normalized in their respective tables.
