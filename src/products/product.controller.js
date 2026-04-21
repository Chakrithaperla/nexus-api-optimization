import { getProducts, getProductById } from './product.service.js';

export async function listProducts(req, res) {
  try {
    let { page = 1, limit = 10, sortBy = "id", order = "asc", fields } = req.query;

    page = parseInt(page);
    limit = Math.min(parseInt(limit), 100); // MAX_LIMIT = 100

    if (page < 1 || limit < 1) {
      return res.status(400).json({ error: "Invalid pagination values" });
    }

    const skip = (page - 1) * limit;

    // ✅ Field selection
    const allowedFields = ["id", "name", "price", "category"];
    let select = {};

    if (fields) {
      const requestedFields = fields.split(",");

      for (let field of requestedFields) {
        if (!allowedFields.includes(field)) {
          return res.status(400).json({ error: "Invalid field requested" });
        }
        select[field] = true;
      }
    }

    const result = await getProducts({
      skip,
      take: limit,
      sortBy,
      order,
      select: Object.keys(select).length ? select : undefined
    });

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

export async function getProduct(req, res) {
  try {
    const id = parseInt(req.params.id);

    const product = await getProductById(id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}