import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear(); // برای نمایش سال میلادی جاری

  return (
    <>
      <div className="footer-area pt-100 pb-75">
        <div className="container">
          <div className="row" data-cues="slideInUp">

            {/* ستون اول: درباره کتابخانه */}
            <div className="col-lg-3 col-sm-6">
              <div className="footer-single-item">
                <a href="/" className="logo">
                  {/* لوگوی شما در اینجا نیز استفاده شده */}
                  <img src="/assets/images/my-logo.png" alt="کتابخوان لوگو" style={{ maxHeight: '60px', filter: 'brightness(0) invert(1)' }} />
                </a>
                <p>مکانی برای یادگیری، کشف و ارتباط. به خانه دوم خود خوش آمدید.</p>
              </div>
            </div>

            {/* ستون دوم: دسترسی سریع */}
            <div className="col-lg-3 col-sm-6">
              <div className="footer-single-item ms-lg-5">
                <h3>دسترسی سریع</h3>
                <ul className="useful-link">
                  <li><a href="#">جستجوی کتاب</a></li>
                  <li><a href="#">حساب کاربری من</a></li>
                  <li><a href="#">عضویت در کتابخانه</a></li>
                  <li><a href="#">کتابخانه دیجیتال</a></li>
                  <li><a href="#">ارتباط با ما</a></li>
                </ul>
              </div>
            </div>

            {/* ستون سوم: ارتباط با ما */}
            <div className="col-lg-3 col-sm-6">
              <div className="footer-single-item">
                <h3>ارتباط با ما</h3>
                <ul className="contact-info ms-0">
                  <li><a href="tel:09962383924">09962383924</a></li>
                  <li><a href="mailto:mhdyarhsyny987@gmail.com">mhdyarhsyny987@gmail.com</a></li>
                </ul>
                <h3 className="mt-4">همراه ما باشید</h3>
                <ul className="useful-link">
                  <li><a href="#">حمایت از کتابخانه</a></li>
                  <li><a href="#">داوطلب شوید</a></li>
                  <li><a href="#">وبلاگ / اخبار</a></li>
                </ul>
              </div>
            </div>

            {/* ستون چهارم: خبرنامه */}
            <div className="col-lg-3 col-sm-6">
              <div className="footer-single-item">
                <h3>از تازه‌های کتابخوان باخبر شوید</h3>
                <p>با عضویت در خبرنامه ما، از آخرین اخبار، رویدادها و کتاب‌های جدید مطلع شوید.</p>
                <form className="position-relative z-1">
                  <input type="text" className="form-control" placeholder="ایمیل خود را وارد کنید" />
                  <button type="submit" className="p-0 bg-transparent border-0 send-btn position-absolute top-50 end-0 translate-middle-y">
                    <i className="fa-light fa-paper-plane-top"></i>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* نوار پایینی فوتر */}
      <div className="container">
        <div className="copy-right-area">
          <p>© {currentYear} کتابخوان. تمامی حقوق محفوظ است.</p>
          <ul className="privacy-terms">
            <li><a href="#">سیاست حفظ حریم خصوصی</a></li>
            <li><a href="#">شرایط استفاده از خدمات</a></li>
          </ul>
        </div>
      </div>
      
      <div className="back-to-top text-center"><i className="icofont-simple-up"></i></div>
    </>
  );
};

export default Footer;