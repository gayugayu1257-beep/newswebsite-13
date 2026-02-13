const NewsCard = ({ news }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm hover-card">
        <img src={news.urlToImage} className="card-img-top" />
        <div className="card-body">
          <h6 className="card-title">{news.title}</h6>
          <p className="text-muted">{news.source.name}</p>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
