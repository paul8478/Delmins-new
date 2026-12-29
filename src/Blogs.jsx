import BlogBanner from "./BlogBanner.jsx";
import FarmInsights from "./FarmInsights.jsx";
import Article from "./Article.jsx";
import { findArticle } from "./articles.js";
import Kanpur from "./Kanpur.jsx";
import "./blogs.css";
import "./blog-type.css";

export default function Blogs({ id, onNavigate }) {
  const post = findArticle(id);
  if (post) return <Article post={post} onBack={() => onNavigate("blogs")} />;

  return (
    <main className="blogs type">
      <BlogBanner />
      <Kanpur onShop={() => onNavigate("products")} />
      <FarmInsights onOpen={(a) => onNavigate("blogs-" + a)} />
    </main>
  );
}
