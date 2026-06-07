import image from "../assets/depositphotos_1514188-stock-photo-news.jpg";

const Newsitem = ({ title, description, src, url }) => {
  return (
    <div className="card bg-dark text-light h-100 shadow-sm border-0">
      <img
        src={src ? src : image}
        className="card-img-top"
        alt="news"
        style={{
          height: "180px",
          width: "100%",
          objectFit: "cover",
          borderTopLeftRadius: "0.5rem",
          borderTopRightRadius: "0.5rem",
        }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title mb-2">
          {title ? title.slice(0, 60) : "Untitled News"}
        </h5>
        <p className="card-text flex-grow-1">
          {description
            ? description.slice(0, 100)
            : "This news item currently has no description available."}
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-auto w-100"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default Newsitem;

