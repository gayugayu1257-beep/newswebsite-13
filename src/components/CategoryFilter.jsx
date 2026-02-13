const categories = [
  "general",
  "business",
  "technology",
  "sports",
  "health",
  "entertainment",
];

const CategoryFilter = ({ setCategory }) => {
  return (
    <div className="text-center my-3">
      {categories.map((cat) => (
        <button
          key={cat}
          className="btn btn-outline-dark m-1"
          onClick={() => setCategory(cat)}
        >
          {cat.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
