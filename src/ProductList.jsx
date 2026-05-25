import { ShoppingCart } from "lucide-react";
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addItem } from "./CartSlice.jsx";

const plants = [
  {
    id: "snake-plant",
    category: "Air Purifying Plants",
    name: "Snake Plant",
    image:
      "https://images.unsplash.com/photo-1593482892290-f54927ae2b6d?w=800",
    description:
      "A resilient upright plant known for filtering indoor air and tolerating low light.",
    cost: 24.99,
  },
  {
    id: "peace-lily",
    category: "Air Purifying Plants",
    name: "Peace Lily",
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=800",
    description:
      "Elegant deep-green leaves with white blooms that bring a soft, fresh look indoors.",
    cost: 29.99,
  },
  {
    id: "lavender",
    category: "Aromatic Fragrant Plants",
    name: "Lavender",
    image:
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=800",
    description:
      "A calming fragrant favorite with purple blooms and a soothing herbal scent.",
    cost: 18.99,
  },
  {
    id: "jasmine",
    category: "Aromatic Fragrant Plants",
    name: "Jasmine",
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800",
    description:
      "A graceful flowering plant prized for its sweet evening fragrance.",
    cost: 32.99,
  },
  {
    id: "citronella",
    category: "Insect Repellent Plants",
    name: "Citronella",
    image:
      "https://images.unsplash.com/photo-1620803366004-119b57f54cd6?w=800",
    description:
      "A bright patio-friendly plant with a citrusy scent often used near outdoor seating.",
    cost: 21.99,
  },
  {
    id: "peppermint",
    category: "Insect Repellent Plants",
    name: "Peppermint",
    image:
      "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=800",
    description:
      "A fast-growing herb with a crisp aroma and many kitchen uses.",
    cost: 14.99,
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const cartItemIds = new Set(cartItems.map((item) => item.id));
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const plantsByCategory = useMemo(() => {
    return plants.reduce((groups, plant) => {
      groups[plant.category] = groups[plant.category] || [];
      groups[plant.category].push(plant);
      return groups;
    }, {});
  }, []);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <main className="shop-page">
      <header className="shop-header">
        <Link className="brand-link" to="/">
          Paradise Nursery
        </Link>
        <button
          className="cart-button"
          type="button"
          aria-label={`Shopping cart with ${totalCount} items`}
          onClick={() => navigate("/cart")}
        >
          <ShoppingCart size={24} aria-hidden="true" />
          <span>{totalCount}</span>
        </button>
      </header>

      <section className="content-wrap product-intro">
        <p className="eyebrow">Plant Collection</p>
        <h1>Shop plants by purpose</h1>
        <p>
          Choose from air purifying plants, aromatic favorites, and natural
          insect repellent plants curated for beautiful homes.
        </p>
      </section>

      <div className="content-wrap category-stack">
        {Object.entries(plantsByCategory).map(([category, categoryPlants]) => (
          <section className="category-section" key={category}>
            <h2>{category}</h2>
            <div className="product-grid">
              {categoryPlants.map((plant) => {
                const isAdded = cartItemIds.has(plant.id);

                return (
                  <article className="product-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} />
                    <div className="product-card-body">
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <div className="product-footer">
                        <strong>${plant.cost.toFixed(2)}</strong>
                        <button
                          type="button"
                          disabled={isAdded}
                          onClick={() => handleAddToCart(plant)}
                        >
                          {isAdded ? "Added to Cart" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

export default ProductList;
