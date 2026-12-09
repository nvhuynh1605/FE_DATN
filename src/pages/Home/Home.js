import "./index.css";
import bg from "../../assets/images/home_bg.png";
import BoxBanner from "./BoxBanner/BoxBanner";
import BoxContent from "./BoxContent/BoxContent";
import BoxProduct from "./BoxProduct/BoxProduct";
import TopWeek from "./TopWeek/TopWeek";
import useFetch from "../../hooks/useFetch";
import { getCategories } from "../../api/categoryApi";

function Home() {
  const { data: categories } = useFetch(getCategories, [], []);

  return (
    <div className="relative">
      <div className="w-full overflow-hidden top-0 left-0 z-0 max-h-[700px] absolute">
        <img
          className="!w-screen aspect-[2/1] overflow-hidden object-cover !h-1/2"
          src={bg}
          alt="Background Home"
          width={1920}
          height={1000}
        />
      </div>
      <div className="flex flex-col justify-center">
        <BoxBanner />
        <BoxContent />
        {categories.map((category) => (
          <BoxProduct key={category._id} category={category} />
        ))}
        <TopWeek />
      </div>
    </div>
  );
}

export default Home;
