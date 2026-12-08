import { useEffect, useState } from "react";
import { BsChevronDoubleUp } from "react-icons/bs";

const SHOW_AFTER_PX = 200;

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > SHOW_AFTER_PX);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-[25px] right-[25px] p-4 text-xl bg-[#007bff] text-white rounded-full cursor-pointer"
    >
      <BsChevronDoubleUp />
    </button>
  );
}

export default ScrollToTopButton;
