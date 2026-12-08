import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation"; // chỉ dùng để lấy style cho 2 nút mũi tên
import ProductCard from "../ProductCard/ProductCard";

const BREAKPOINTS = {
  640: { slidesPerView: 2, spaceBetween: 10 },
  768: { slidesPerView: 3, spaceBetween: 15 },
  1024: { slidesPerView: 5, spaceBetween: 12 },
};

/** Slider ngang hiển thị danh sách sản phẩm. */
function ProductSlider({ products }) {
  const swiperRef = useRef(null);

  if (!products.length) return null;

  return (
    <div className="relative p-3 bg-white mb-2 rounded-lg">
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        loop
        spaceBetween={8}
        slidesPerView={2.5}
        breakpoints={BREAKPOINTS}
      >
        {products.map((product) => (
          <SwiperSlide key={product._id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="swiper-button-prev" onClick={() => swiperRef.current?.slidePrev()} />
      <button className="swiper-button-next" onClick={() => swiperRef.current?.slideNext()} />
    </div>
  );
}

export default ProductSlider;
