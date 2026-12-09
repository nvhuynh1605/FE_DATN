import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import banner1 from "../../../assets/images/banner3.png";
import banner2 from "../../../assets/images/banner4.png";

const BANNERS = [banner1, banner2];

function BoxBanner() {
  return (
    <Swiper
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      spaceBetween={10}
      modules={[Pagination, Autoplay]}
      className="mySwiper"
    >
      {BANNERS.map((src) => (
        <SwiperSlide key={src}>
          <div className="w-[1240px] aspect-[5/2] justify-center mx-auto items-center flex mt-10">
            <img
              src={src}
              width={1000}
              height={200}
              alt="Banner"
              className="!w-full object-cover !h-full rounded-md sm:rounded-none"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default BoxBanner;
