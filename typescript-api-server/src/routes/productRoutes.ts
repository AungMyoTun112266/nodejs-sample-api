import express, { Request, Response, Router } from "express";

const router: Router = express.Router();

// Mock product data
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: "Laptop Pro",
    price: 1299.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 29.99,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "Office Chair",
    price: 199.99,
    category: "Furniture",
    inStock: false,
  },
  {
    id: 4,
    name: "Desk Lamp",
    price: 49.99,
    category: "Furniture",
    inStock: true,
  },
];

// GET /api/products - Get all products with optional filtering
router.get("/", (req: Request, res: Response) => {
  const { category, inStock } = req.query;
  let filteredProducts = [...products];

  if (category) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase() === (category as string).toLowerCase()
    );
  }

  if (inStock !== undefined) {
    const stockFilter = inStock === "true";
    filteredProducts = filteredProducts.filter(
      (p) => p.inStock === stockFilter
    );
  }

  res.json({
    success: true,
    data: filteredProducts,
    count: filteredProducts.length,
    filters: { category, inStock },
  });
});

// GET /api/products/:id - Get product by ID
router.get("/:id", (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id);
    const product = products.find((p) => p.id === productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred",
    });
  }
});

// POST /api/products - Create new product
router.post("/", (req: Request, res: Response) => {
  const { name, price, category, inStock } = req.body;

  if (!name || !price || !category) {
    res.status(400).json({
      success: false,
      message: "Name, price, and category are required",
    });
    return;
  }

  const newProduct: Product = {
    id: products.length + 1,
    name,
    price: parseFloat(price),
    category,
    inStock: inStock !== undefined ? Boolean(inStock) : true,
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    data: newProduct,
  });
});

// PUT /api/products/:id - Update product
router.put("/:id", (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex((p) => p.id === productId);

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const { name, price, category, inStock } = req.body;
    products[productIndex] = {
      ...products[productIndex],
      name: name || products[productIndex].name,
      price: price ? parseFloat(price) : products[productIndex].price,
      category: category || products[productIndex].category,
      inStock:
        inStock !== undefined
          ? Boolean(inStock)
          : products[productIndex].inStock,
    };

    return res.json({
      success: true,
      message: "Product updated successfully",
      data: products[productIndex],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred",
    });
  }
});

// DELETE /api/products/:id - Delete product
router.delete("/:id", (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex((p) => p.id === productId);

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    return res.json({
      success: true,
      message: "Product deleted successfully",
      data: deletedProduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred",
    });
  }
});

export { router as productRoutes };
