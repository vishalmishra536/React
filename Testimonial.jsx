import { useState } from "react";
function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = ["Review 1", "Review 2", "Review 3", "Review 4"];

  const prevSlide = () => {
    setCurrentIndex(
      currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1,
    );
  };

  const nextSlide = () => {
    setCurrentIndex(
      currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1,
    );
  };

  return (
    <>
      <div className="container border mt-2 mb-2">
        <div className="row g-3">
          <div className="testm-header">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="text-white">
                <h3>TESTIMONIAL</h3>
                <h2>What Our Guests Say</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-star-fill"
                viewBox="0 0 16 16"
              >
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-star-fill"
                viewBox="0 0 16 16"
              >
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-star-fill"
                viewBox="0 0 16 16"
              >
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-star-fill"
                viewBox="0 0 16 16"
              >
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-star-fill"
                viewBox="0 0 16 16"
              >
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
              </svg>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="d-flex">
                <button
                  type="button"
                  onClick={prevSlide}
                  id="btn1"
                  className="btn btn-1"
                >
                  &laquo;
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  id="btn2"
                  className="btn btn-2"
                >
                  &raquo;
                </button>
              </div>
            </div>
          </div>

          <div className="testm-Userbox">
            <div className="col-lg-3 col-md-6 col-12">
              <div className="d-flex flex-wrap gap-3">
                <div
                  className={`user h-100 ${currentIndex === 0 ? "active" : ""}`}
                >
                  <h6>
                    {testimonials[currentIndex].text}
                    "Our stay was absolutely wonderful! The room was clean,
                    spacious, and beautifully maintained. The staff was friendly
                    and always ready to help. The breakfast was delicious, and
                    the overall experience exceeded our expectations. We would
                    definitely stay here again!"
                  </h6>

                  <img src="user.jpg" alt="" width={50} height={50} />
                  <h5>{testimonials[currentIndex].text}— John Smith, Guest</h5>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="d-flex flex-wrap gap-3">
                <div
                  className={`user h-100 ${currentIndex === 1 ? "active" : ""}`}
                >
                  <h6>
                    "Our stay was absolutely wonderful! The room was clean,
                    spacious, and beautifully maintained. The staff was friendly
                    and always ready to help. The breakfast was delicious, and
                    the overall experience exceeded our expectations. We would
                    definitely stay here again!"
                  </h6>

                  <img src="user.jpg" alt="" width={50} height={50} />
                  <h5>— John Smith, Guest</h5>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="d-flex flex-wrap gap-3">
                <div
                  className={`user h-100 ${currentIndex === 2 ? "active" : ""}`}
                >
                  <h6>
                    "Our stay was absolutely wonderful! The room was clean,
                    spacious, and beautifully maintained. The staff was friendly
                    and always ready to help. The breakfast was delicious, and
                    the overall experience exceeded our expectations. We would
                    definitely stay here again!"
                  </h6>

                  <img src="user.jpg" alt="" width={50} height={50} />
                  <h5>— John Smith, Guest</h5>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12">
              <div className="d-flex flex-wrap gap-3">
                <div
                  className={`user h-100 ${currentIndex === 3 ? "active" : ""}`}
                >
                  <h6>
                    "Our stay was absolutely wonderful! The room was clean,
                    spacious, and beautifully maintained. The staff was friendly
                    and always ready to help. The breakfast was delicious, and
                    the overall experience exceeded our expectations. We would
                    definitely stay here again!"
                  </h6>

                  <img src="user.jpg" alt="" width={50} height={50} />
                  <h5>— John Smith, Guest</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testimonial;
