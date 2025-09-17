-- Nettoyer les descriptions "Importé automatiquement" existantes
UPDATE commercants 
SET description = NULL 
WHERE description = 'Importé automatiquement' 
   OR description LIKE 'Importé%';

-- Vérifier le résultat
SELECT COUNT(*) as commercants_with_import_description
FROM commercants 
WHERE description LIKE 'Importé%';
