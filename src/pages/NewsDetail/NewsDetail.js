import { Spin } from "antd";
import { useSearchParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { getNewsById } from "../../api/newsApi";
import { formatDate } from "../../utils/format";

function NewsDetail() {
  const [searchParams] = useSearchParams();
  const newsId = searchParams.get("id");

  const { data: news, loading } = useFetch(
    async () => (newsId ? getNewsById(newsId) : null),
    [newsId]
  );

  if (loading) return <Spin size="large" />;
  if (!news) return <p className="text-center mt-8">Không tìm thấy bài viết.</p>;

  return (
    <div className="max-w-[1240px] mx-auto bg-white p-4 mt-8 min-h-[600px]">
      <div className="p-4">
        <img
          src={news.image}
          alt={news.title}
          className="float-right w-1/3 h-auto ml-4 mb-4 rounded-lg shadow-md"
        />
        <h2 className="text-2xl font-bold mb-2">{news.title}</h2>
        <p className="text-gray-600 mb-4">{formatDate(news.createdAt)}</p>
        <div className="text-gray-600" dangerouslySetInnerHTML={{ __html: news.content }} />
      </div>
    </div>
  );
}

export default NewsDetail;
