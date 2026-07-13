import db from '../config/database';
import { categoriasSeed, productosSeed } from './initialData';

const runSeeder = () => {
  console.log('🌱 Ejecutando seeder...');

  try {
    // Opcional: vaciar tablas (descomentar si se desea reiniciar)
    // db.exec('DELETE FROM productos; DELETE FROM categorias; VACUUM;');
    // console.log('🧹 Tablas limpiadas.');

    // Verificar si ya hay datos
    const countCats = db
      .prepare('SELECT COUNT(*) as count FROM categorias')
      .get() as { count: number };
    if (countCats.count > 0) {
      console.log(
        `⚠️ Ya existen ${countCats.count} categorías. Si quieres reiniciar, descomenta las líneas de DELETE en el seeder.`,
      );
      // Si quieres abortar para no duplicar, puedes hacer return;
    }

    // Insertar categorías
    const insertCategoria = db.prepare(
      'INSERT INTO categorias (nombre, orden) VALUES (?, ?)',
    );
    const insertCategoriasTx = db.transaction((cats) => {
      for (const cat of cats) {
        insertCategoria.run(cat.nombre, cat.orden);
      }
    });
    insertCategoriasTx(categoriasSeed);
    console.log(`✅ ${categoriasSeed.length} categorías insertadas.`);

    // Obtener mapa nombre -> id
    const getCategoriaId = db.prepare(
      'SELECT id FROM categorias WHERE nombre = ?',
    );
    const categoriaMap: Record<string, number> = {};
    for (const cat of categoriasSeed) {
      const row = getCategoriaId.get(cat.nombre) as { id: number };
      if (row) categoriaMap[cat.nombre] = row.id;
    }

    // Insertar productos
    const insertProducto = db.prepare(`
      INSERT INTO productos (nombre, descripcion, precio, precioUSD, categoriaId, subcategoria)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const insertProductosTx = db.transaction((prods) => {
      for (const prod of prods) {
        const categoriaId = categoriaMap[prod.categoriaNombre];
        if (!categoriaId) {
          console.warn(
            `⚠️ Categoría no encontrada para producto: ${prod.nombre}`,
          );
          continue;
        }
        insertProducto.run(
          prod.nombre,
          prod.descripcion || null,
          prod.precio,
          prod.precioUSD,
          categoriaId,
          prod.subcategoria || null,
        );
      }
    });
    insertProductosTx(productosSeed);
    console.log(`✅ ${productosSeed.length} productos insertados.`);

    // Verificar totales
    const totalCats = db
      .prepare('SELECT COUNT(*) as count FROM categorias')
      .get() as { count: number };
    const totalProds = db
      .prepare('SELECT COUNT(*) as count FROM productos')
      .get() as { count: number };
    console.log(
      `📊 Total en BD: ${totalCats.count} categorías, ${totalProds.count} productos.`,
    );

    console.log('🎉 Seeder completado con éxito.');
  } catch (error) {
    console.error('❌ Error en el seeder:', error);
  }
};

// Ejecutar solo si se llama directamente al script
if (require.main === module) {
  runSeeder();
}

export default runSeeder;
