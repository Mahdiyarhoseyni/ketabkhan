// src/components/BannerSlider.tsx

import React from 'react';
// وارد کردن کامپوننت‌های Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
// وارد کردن ماژول‌های مورد نیاز برای اسلایدر (مانند ناوبری، صفحه‌بندی و پخش خودکار)
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// وارد کردن فایل‌های CSS اصلی Swiper (بسیار مهم)
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const BannerSlider = () => {
  return (
    <div className="testimonial-area pb-100"> {/* از استایل همین بخش برای فاصله گذاری استفاده می کنیم */}
      <div className="container">
        <Swiper
          // نصب ماژول‌ها
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={50} // فاصله بین اسلایدها
          slidesPerView={1} // تعداد اسلایدهایی که در هر لحظه نمایش داده می شود
          loop={true} // فعال کردن حالت چرخشی و بی‌نهایت
          autoplay={{
            delay: 3000, // تاخیر 3 ثانیه بین هر اسلاید
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }} // فعال کردن نقطه‌های پایین اسلایدر
          navigation={true} // فعال کردن دکمه‌های چپ و راست
          className="mySwiper"
        >
          <SwiperSlide>
            <img src="/assets/images/banner-slide-1.jpg" alt="بنر ۱" style={{ width: '100%', borderRadius: '15px' }} />
          </SwiperSlide>
          <SwiperSlide>
            <img src="/assets/images/banner-slide-2.jpg" alt="بنر ۲" style={{ width: '100%', borderRadius: '15px' }} />
          </SwiperSlide>
          {/* می توانید به راحتی اسلایدهای بیشتری به اینجا اضافه کنید */}
        </Swiper>
      </div>
    </div>
  );
};

export default BannerSlider;