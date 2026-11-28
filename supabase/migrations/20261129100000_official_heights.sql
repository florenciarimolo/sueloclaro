-- Altura del robot, solo la que da el fabricante en su tienda oficial de España.
-- Leído el 29 de noviembre de 2026 en las fichas de especificaciones:
--   es.roborock.com/products/roborock-qrevo-s5v-robot   «Dimensiones del producto: 350 x 353 x 96,5 mm»
--   es.roborock.com/products/roborock-qv-35a-set        «Robot aspirador: 350 × 353 × 96,5mm»
--   es.dreametech.com/products/robot-aspirador-l10s-pro-gen-3     «350 x 350 x 97 mm»
--   es.dreametech.com/products/robot-aspirador-l10s-ultra-gen-2   «350 x 350 x 97,2 mm»
--   es.dreametech.com/products/robot-aspirador-l10s-ultra-gen-3-kit «350mm x 350mm x 97mm»
--   es.dreametech.com/products/robot-aspirador-l40-ultra-ae       «350 x 350 x 97mm»
--   www.mi.com/es/product/xiaomi-robot-vacuum-x20-plus/specs/     «350 x 350 x 97 mm»
--   www.mi.com/es/product/xiaomi-robot-vacuum-x20-max/specs/      «Φ350 x 97 mm»
--   www.mi.com/es/product/xiaomi-robot-vacuum-x20-pro/specs/      «Φ350 x 97 mm»
-- Sin ficha oficial en España: Roborock Qrevo 5AE y Dreame L40 Ultra A. Se quedan sin altura.
-- El Qrevo EdgeT (79,8 mm) tampoco está en la tienda oficial; su altura sigue saliendo del título de Amazon.

update public.products set height_mm = 96.5 where slug in ('roborock-qrevo-s5v', 'roborock-qv-35a');
update public.products set height_mm = 97.2 where slug = 'dreame-l10s-ultra-gen-2';
update public.products set height_mm = 97 where slug in (
  'dreame-l10s-pro-gen-3',
  'dreame-l10s-ultra-gen-3',
  'dreame-l40-ultra-ae',
  'xiaomi-robot-vacuum-x20-plus',
  'xiaomi-robot-vacuum-x20-max',
  'xiaomi-robot-vacuum-x20-pro'
);
