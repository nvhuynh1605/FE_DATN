import { Spin } from "antd";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { getNews } from "../../api/newsApi";
import { STATUS } from "../../constants/status";
import { formatDate } from "../../utils/format";

const fetchPublishedNews = async () =>
  (await getNews()).filter((news) => news.status !== STATUS.INACTIVE);

function News() {
  const { data: newsList, loading } = useFetch(fetchPublishedNews, [], []);

  if (loading) return <Spin size="large" />;

  return (
    <div className="max-w-[1240px] bg-white mx-auto mt-8 p-4 flex justify-center">
      <div className="flex flex-wrap justify-start w-full gap-4">
        {newsList.map((news) => (
          <Link
            key={news._id}
            to={`/news-detail?id=${news._id}`}
            className="flex flex-col gap-2 min-w-[24%] max-w-[24%] min-h-[420px] p-3 border border-gray-200 rounded-lg cursor-pointer"
          >
            <img src={news.image} alt={news.title} className="w-full h-[180px] object-cover" />
            <div className="line-clamp-2 h-[60px] p-2 border-b border-gray-200 font-semibold">
              {news.title}
            </div>
            <div
              className="line-clamp-[4] min-h-[96px]"
              dangerouslySetInnerHTML={{ __html: news.content }}
            />
            <div className="flex justify-end">{formatDate(news.createdAt)}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default News;
