-- LoveFridge production schema for MySQL 8.0+
-- This migration intentionally contains no sample users or application data.

CREATE TABLE IF NOT EXISTS ALLERGY (
  allergy_name VARCHAR(100) NOT NULL,
  PRIMARY KEY (allergy_name)
);

CREATE TABLE IF NOT EXISTS INGREDIENT_CATEGORY (
  category_name VARCHAR(100) NOT NULL,
  PRIMARY KEY (category_name)
);

CREATE TABLE IF NOT EXISTS `USER` (
  user_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(254) NOT NULL,
  name VARCHAR(120) NOT NULL,
  date_of_birth DATE NULL,
  phone_number VARCHAR(30) NULL,
  password_hash VARCHAR(255) NOT NULL,
  creation_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login DATETIME NULL,
  login_status ENUM('active', 'inactive', 'locked') NOT NULL DEFAULT 'active',
  PRIMARY KEY (user_id),
  UNIQUE KEY uq_user_email (email),
  CONSTRAINT ck_user_name_not_blank CHECK (CHAR_LENGTH(TRIM(name)) > 0)
);

CREATE TABLE IF NOT EXISTS DB_ADMIN (
  admin_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  password_hash VARCHAR(255) NOT NULL,
  admin_level ENUM('support', 'standard', 'super') NOT NULL,
  PRIMARY KEY (admin_id)
);

CREATE TABLE IF NOT EXISTS HOUSEHOLD (
  household_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  status ENUM('active', 'inactive', 'archived') NOT NULL DEFAULT 'active',
  open_date DATE NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (household_id),
  CONSTRAINT ck_household_name_not_blank CHECK (CHAR_LENGTH(TRIM(name)) > 0)
);

CREATE TABLE IF NOT EXISTS USER_ALLERGY (
  user_id BIGINT UNSIGNED NOT NULL,
  allergy_name VARCHAR(100) NOT NULL,
  severity ENUM('mild', 'moderate', 'severe') NOT NULL,
  PRIMARY KEY (user_id, allergy_name),
  CONSTRAINT fk_user_allergy_user FOREIGN KEY (user_id) REFERENCES `USER` (user_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_user_allergy_allergy FOREIGN KEY (allergy_name) REFERENCES ALLERGY (allergy_name)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS HOUSEHOLD_MEMBER (
  user_id BIGINT UNSIGNED NOT NULL,
  household_id BIGINT UNSIGNED NOT NULL,
  join_date DATE NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (user_id, household_id),
  CONSTRAINT fk_hm_user FOREIGN KEY (user_id) REFERENCES `USER` (user_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_hm_household FOREIGN KEY (household_id) REFERENCES HOUSEHOLD (household_id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS HOUSEHOLD_ADMIN (
  user_id BIGINT UNSIGNED NOT NULL,
  household_id BIGINT UNSIGNED NOT NULL,
  admin_since DATE NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (user_id, household_id),
  CONSTRAINT fk_ha_member FOREIGN KEY (user_id, household_id)
    REFERENCES HOUSEHOLD_MEMBER (user_id, household_id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS INGREDIENT (
  ingredient_name VARCHAR(100) NOT NULL,
  category_name VARCHAR(100) NOT NULL,
  PRIMARY KEY (ingredient_name),
  CONSTRAINT fk_ingredient_category FOREIGN KEY (category_name)
    REFERENCES INGREDIENT_CATEGORY (category_name)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS INGREDIENT_ALLERGY (
  ingredient_name VARCHAR(100) NOT NULL,
  allergy_name VARCHAR(100) NOT NULL,
  PRIMARY KEY (ingredient_name, allergy_name),
  CONSTRAINT fk_ia_ingredient FOREIGN KEY (ingredient_name) REFERENCES INGREDIENT (ingredient_name)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_ia_allergy FOREIGN KEY (allergy_name) REFERENCES ALLERGY (allergy_name)
    ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS RECIPE (
  recipe_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  household_id BIGINT UNSIGNED NOT NULL,
  recipe_key VARCHAR(120) NOT NULL,
  recipe_name VARCHAR(120) NOT NULL,
  instructions TEXT NOT NULL,
  serving_size INT UNSIGNED NOT NULL DEFAULT 1,
  preparation_time INT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (recipe_id),
  UNIQUE KEY uq_recipe_household_key (household_id, recipe_key),
  CONSTRAINT fk_recipe_household FOREIGN KEY (household_id) REFERENCES HOUSEHOLD (household_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT ck_recipe_serving CHECK (serving_size > 0),
  CONSTRAINT ck_recipe_prep CHECK (preparation_time > 0)
);

CREATE TABLE IF NOT EXISTS RECIPE_REQUIREMENT (
  recipe_id BIGINT UNSIGNED NOT NULL,
  ingredient_name VARCHAR(100) NOT NULL,
  quantity DECIMAL(10,2) UNSIGNED NOT NULL,
  PRIMARY KEY (recipe_id, ingredient_name),
  CONSTRAINT fk_req_recipe FOREIGN KEY (recipe_id) REFERENCES RECIPE (recipe_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_req_ingredient FOREIGN KEY (ingredient_name) REFERENCES INGREDIENT (ingredient_name)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT ck_req_qty CHECK (quantity > 0)
);

CREATE TABLE IF NOT EXISTS INVENTORY (
  inventory_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  household_id BIGINT UNSIGNED NOT NULL,
  ingredient_name VARCHAR(100) NOT NULL,
  quantity DECIMAL(10,2) UNSIGNED NOT NULL,
  purchase_date DATE NOT NULL DEFAULT (CURRENT_DATE),
  expiration_date DATE NULL,
  PRIMARY KEY (inventory_id),
  KEY idx_inventory_household_ingredient (household_id, ingredient_name),
  KEY idx_inventory_expiration (expiration_date),
  CONSTRAINT fk_inventory_household FOREIGN KEY (household_id) REFERENCES HOUSEHOLD (household_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_inventory_ingredient FOREIGN KEY (ingredient_name) REFERENCES INGREDIENT (ingredient_name)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT ck_inventory_dates CHECK (expiration_date IS NULL OR expiration_date >= purchase_date)
);

CREATE TABLE IF NOT EXISTS MEAL_PLAN (
  meal_plan_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  household_id BIGINT UNSIGNED NOT NULL,
  plan_date DATE NOT NULL,
  date_created DATE NOT NULL DEFAULT (CURRENT_DATE),
  status ENUM('Planned', 'Ready', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Planned',
  PRIMARY KEY (meal_plan_id),
  KEY idx_meal_plan_household_date (household_id, plan_date),
  CONSTRAINT fk_meal_plan_household FOREIGN KEY (household_id) REFERENCES HOUSEHOLD (household_id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS MEAL_PLAN_RECIPE (
  meal_plan_id BIGINT UNSIGNED NOT NULL,
  recipe_id BIGINT UNSIGNED NOT NULL,
  multiplier DECIMAL(7,2) UNSIGNED NOT NULL DEFAULT 1.00,
  PRIMARY KEY (meal_plan_id, recipe_id),
  CONSTRAINT fk_mpr_plan FOREIGN KEY (meal_plan_id) REFERENCES MEAL_PLAN (meal_plan_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_mpr_recipe FOREIGN KEY (recipe_id) REFERENCES RECIPE (recipe_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT ck_mpr_multiplier CHECK (multiplier > 0)
);

CREATE TABLE IF NOT EXISTS INVENTORY_RESERVATION (
  inventory_id BIGINT UNSIGNED NOT NULL,
  meal_plan_id BIGINT UNSIGNED NOT NULL,
  quantity_reserved DECIMAL(10,2) UNSIGNED NOT NULL,
  PRIMARY KEY (inventory_id, meal_plan_id),
  CONSTRAINT fk_res_inventory FOREIGN KEY (inventory_id) REFERENCES INVENTORY (inventory_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_res_plan FOREIGN KEY (meal_plan_id) REFERENCES MEAL_PLAN (meal_plan_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT ck_res_quantity CHECK (quantity_reserved > 0)
);

CREATE TABLE IF NOT EXISTS SHOPPING_CART (
  shopping_cart_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  household_id BIGINT UNSIGNED NOT NULL,
  date_created DATE NOT NULL DEFAULT (CURRENT_DATE),
  status ENUM('active', 'completed', 'cancelled') NOT NULL DEFAULT 'active',
  PRIMARY KEY (shopping_cart_id),
  KEY idx_cart_household_status (household_id, status),
  CONSTRAINT fk_cart_household FOREIGN KEY (household_id) REFERENCES HOUSEHOLD (household_id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS SHOPPING_CART_ITEM (
  item_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  shopping_cart_id BIGINT UNSIGNED NOT NULL,
  ingredient_name VARCHAR(100) NOT NULL,
  meal_plan_id BIGINT UNSIGNED NULL,
  quantity DECIMAL(10,2) UNSIGNED NOT NULL,
  purchased BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (item_id),
  UNIQUE KEY uq_cart_ingredient_plan (shopping_cart_id, ingredient_name, meal_plan_id),
  CONSTRAINT fk_item_cart FOREIGN KEY (shopping_cart_id) REFERENCES SHOPPING_CART (shopping_cart_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_item_ingredient FOREIGN KEY (ingredient_name) REFERENCES INGREDIENT (ingredient_name)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_item_plan FOREIGN KEY (meal_plan_id) REFERENCES MEAL_PLAN (meal_plan_id)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT ck_item_qty CHECK (quantity > 0)
);

CREATE TABLE IF NOT EXISTS PURCHASE (
  purchase_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  household_id BIGINT UNSIGNED NOT NULL,
  purchased_by BIGINT UNSIGNED NOT NULL,
  ingredient_name VARCHAR(100) NOT NULL,
  inventory_id BIGINT UNSIGNED NULL,
  shopping_cart_id BIGINT UNSIGNED NULL,
  purchased_date DATE NOT NULL DEFAULT (CURRENT_DATE),
  quantity DECIMAL(10,2) UNSIGNED NOT NULL,
  PRIMARY KEY (purchase_id),
  CONSTRAINT fk_purchase_household FOREIGN KEY (household_id) REFERENCES HOUSEHOLD (household_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_purchase_user FOREIGN KEY (purchased_by) REFERENCES `USER` (user_id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_purchase_ingredient FOREIGN KEY (ingredient_name) REFERENCES INGREDIENT (ingredient_name)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_purchase_inventory FOREIGN KEY (inventory_id) REFERENCES INVENTORY (inventory_id)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT fk_purchase_cart FOREIGN KEY (shopping_cart_id) REFERENCES SHOPPING_CART (shopping_cart_id)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT ck_purchase_qty CHECK (quantity > 0)
);

CREATE TABLE IF NOT EXISTS AUDIT_LOG (
  audit_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NULL,
  household_id BIGINT UNSIGNED NULL,
  action VARCHAR(100) NOT NULL,
  event_timestamp DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  changed_value JSON NULL,
  PRIMARY KEY (audit_id),
  CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES `USER` (user_id)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT fk_audit_household FOREIGN KEY (household_id) REFERENCES HOUSEHOLD (household_id)
    ON UPDATE CASCADE ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS DB_ADMIN_AUDIT (
  admin_id BIGINT UNSIGNED NOT NULL,
  audit_id BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (admin_id, audit_id),
  CONSTRAINT fk_admin_audit_admin FOREIGN KEY (admin_id) REFERENCES DB_ADMIN (admin_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_admin_audit_log FOREIGN KEY (audit_id) REFERENCES AUDIT_LOG (audit_id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

-- The UI snapshot is stored per user so all existing frontend preferences and
-- recommendation history can move from localStorage without losing behavior.
-- Normalized entity routes remain the source for course database operations.
CREATE TABLE IF NOT EXISTS USER_APP_STATE (
  user_id BIGINT UNSIGNED NOT NULL,
  state_json JSON NOT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id),
  CONSTRAINT fk_state_user FOREIGN KEY (user_id) REFERENCES `USER` (user_id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

INSERT IGNORE INTO INGREDIENT_CATEGORY (category_name) VALUES ('uncategorized');
