-- Reference values only. No sample users, households, recipes, or activity.
INSERT IGNORE INTO INGREDIENT_CATEGORY (category_name) VALUES
  ('uncategorized'), ('dairy'), ('vegetable'), ('fruit'), ('seafood'),
  ('grain'), ('oil'), ('poultry'), ('nut'), ('egg'), ('legume'), ('meat');

INSERT IGNORE INTO ALLERGY (allergy_name) VALUES
  ('dairy'), ('egg'), ('fish'), ('gluten'), ('peanut'), ('sesame'),
  ('shellfish'), ('soy'), ('tree nut'), ('wheat');
