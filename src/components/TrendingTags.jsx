const TrendingTags = ({ articles }) => {
  const tags = articles
    .map((a) => a.title.split(" ")[0])
    .slice(0, 6);

  return (
    <div className="d-flex flex-wrap justify-content-center mb-3">
      {tags.map((tag, i) => (
        <span key={i} className="badge bg-secondary m-1">
          #{tag}
        </span>
      ))}
    </div>
  );
};

export default TrendingTags;
