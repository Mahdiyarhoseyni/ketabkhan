import React, { useEffect } from 'react';
import BannerSlider from '../components/BannerSlider'; // وارد کردن کامپوننت اسلایدر جدید

const Homepage = () => {
  const bannerStyle = {
    backgroundImage: `url('/assets/images/banner-bg-shape.png')`
  };

  useEffect(() => {
    // این کد تلاش می‌کند اسکریپت‌های انیمیشن قالب را پس از رندر شدن اجرا کند
    if (typeof window !== 'undefined' && (window as any).jQuery) {
      if ((window as any).scrollCue) {
        (window as any).scrollCue.init();
      }
    }
  }, []);

  return (
    <>
      {/* Banner Section */}
      <div className="banner-area bg-black bg-img" style={bannerStyle}>
        <div className="container mw-1680"><div className="position-relative z-1" data-cues="slideInUp" data-group="images">
          <div className="banner-content">
            <h1 className="mb-0">کتابخوان</h1>
            <p style={{ fontSize: '2rem', color: 'rgba(255, 255, 255, 0.9)' }}>جایی برای شروع دنیای تازه در هر صفحه</p>
          </div>
          <div className="creative-agency">
            <div className="position-relative d-block text-center m-auto video-img">
              <img src="/assets/images/video-img.jpg" className="rounded-pill" alt="کتابخانه ابری" style={{ width: '80%', height: 'auto' }} />
            </div>
          </div>
          <a href="#about-us" className="scroll-btn"><i className="fa-sharp fa-light fa-arrow-down"></i></a>
        </div></div>
      </div>

      {/* Brands Section */}
      <div className="brands-area pt-100">
        <div className="container">
          <div className="brands-title"><span data-cues="slideInUp">ناشران و همکاران برتر ما</span></div>
          <div className="d-flex justify-content-center justify-content-lg-between flex-wrap gap-2" data-cues="slideInUp">
            <div className="brands-item"><a href="#"><img src="/assets/images/brands-1.png" alt="brands" /></a></div>
            <div className="brands-item"><a href="#"><img src="/assets/images/brands-2.png" alt="brands" /></a></div>
            <div className="brands-item"><a href="#"><img src="/assets/images/brands-3.png" alt="brands" /></a></div>
            <div className="brands-item"><a href="#"><img src="/assets/images/brands-4.png" alt="brands" /></a></div>
            <div className="brands-item"><a href="#"><img src="/assets/images/brands-5.png" alt="brands" /></a></div>
            <div className="brands-item"><a href="#"><img src="/assets/images/brands-6.png" alt="brands" /></a></div>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="about-us-area ptb-100" id="about-us">
        <div className="container"><div className="row align-items-center">
          <div className="col-lg-6"><div className="about-us-img" data-cues="slideInUp"><img src="/assets/images/about-us.png" alt="درباره کتابخوان" /></div></div>
          <div className="col-lg-6"><div className="about-us-content" data-cues="slideInUp">
            <span className="top-title">ورود به دنیای کتاب ها</span>
            <h2>سفری به دنیای داستان‌ها، هر زمان، هر کجا</h2>
            <p>در «کتابخوان»، ما بهترین کتاب‌های صوتی و آنلاین را گرد هم آورده‌ایم تا شما بتوانید در هر لحظه و هر مکان، وارد یک ماجرای جدید شوید. چه در مسیر کار، چه در حال استراحتی، یک داستان شنیدنی یا خواندنی منتظر شماست.</p>
            <div className="d-inline-block"><a href="#" className="circle-btn d-inline-block text-decoration-none d-flex align-items-center"><span>شروع ماجراجویی</span><i className="fa-solid fa-arrow-up-right"></i></a></div>
          </div></div>
        </div></div>
      </div>

      {/* Services Section */}
      <div className="services-area bg-color-030303 ptb-100">
        <div className="container">
          <div className="section-title white-title" data-cues="slideInUp">
            <span className="top-title">ویژگی‌هایی که ما را متمایز می‌کند</span>
            <h2>تجربه‌ای متفاوت از کتابخوانی</h2>
          </div>
          <div className="row justify-content-center d-flex" data-cues="slideInUp">
            <div className="col-xl-3 col-sm-6"><div className="services-single-item" style={{ height: '100%' }}><div className="icon"><i className="fa-solid fa-cloud" style={{ fontSize: '50px' }}></i></div><h3><a href="#">دسترسی در هر مکان</a></h3><p>کتابخانه شما همیشه همراهتان است؛ در موبایل، تبلت یا کامپیوتر.</p></div></div>
            <div className="col-xl-3 col-sm-6"><div className="services-single-item" style={{ height: '100%' }}><div className="icon"><i className="fa-solid fa-headphones-simple" style={{ fontSize: '50px' }}></i></div><h3><a href="#">کیفیت صدای استودیویی</a></h3><p>با صدای گویندگان حرفه‌ای، لذت شنیدن کتاب را دوچندان کنید.</p></div></div>
            <div className="col-xl-3 col-sm-6"><div className="services-single-item" style={{ height: '100%' }}><div className="icon"><i className="fa-solid fa-infinity" style={{ fontSize: '50px' }}></i></div><h3><a href="#">آرشیوی بی‌پایان</a></h3><p>هزاران کتاب صوتی و آنلاین در اختیار شماست و هر روز بیشتر می‌شود.</p></div></div>
            <div className="col-xl-3 col-sm-6"><div className="services-single-item" style={{ height: '100%' }}><div className="icon"><i className="fa-solid fa-credit-card" style={{ fontSize: '50px' }}></i></div><h3><a href="#">خرید آسان و امن</a></h3><p>با چند کلیک ساده، کتاب مورد نظر خود را به کتابخانه‌تان اضافه کنید.</p></div></div>
          </div>
        </div>
      </div>
      
      {/* Who We Are Section */}
      <div className="who-we-are-area ptb-100">
        <div className="container"><div className="row align-items-center">
          <div className="col-lg-6"><div className="who-we-are-content" data-cues="slideInUp">
            <span className="top-title">داستان ما</span>
            <h2>ما به قدرت داستان‌ها برای تغییر ایمان داریم</h2>
            <p>دنیای امروز پر از شلوغی و سرعت است. «کتابخوان» با این باور شکل گرفت که هر فردی، فارغ از مشغله‌هایش، شایسته لحظاتی برای آرامش، یادگیری و فرار به دنیای داستان‌هاست. ما اینجا هستیم تا بهترین کتاب‌ها را به آسان‌ترین شکل ممکن به دست و گوش شما برسانیم.</p>
            <ul className="list-unstyled about-list mt-4">
              <li>✔ انتخاب بهترین‌ها: ما با وسواس بهترین آثار ادبی و غیرداستانی را برای شما گلچین می‌کنیم.</li>
              <li>✔ تجربه شنیداری بی‌نظیر: کیفیت صدای استودیویی و گویندگان حرفه‌ای، اولویت اصلی ماست.</li>
              <li>✔ دسترسی آسان برای همه: خواندن و شنیدن کتاب نباید پیچیده باشد؛ ما این مسیر را برایتان هموار کرده‌ایم.</li>
            </ul>
            <div className="d-inline-block"><a href="#" className="circle-btn d-inline-block text-decoration-none mt-4 mt-xl-5 d-flex align-items-center"><span>با داستان ما بیشتر آشنا شوید</span><i className="fa-solid fa-arrow-up-right"></i></a></div>
          </div></div>
          <div className="col-lg-6"><div className="who-we-are-img" data-cues="slideInUp"><img src="/assets/images/who-we-are-img.png" alt="داستان کتابخوان" /></div></div>
        </div></div>
      </div>

      {/* Collections Section */}
      <div className="case-study-area overflow-hidden pb-100">
        <div className="container-fluid p-0">
          <div className="section-title" data-cues="slideInUp">
            <span className="top-title">پیشنهاد کتابخوان</span>
            <h2>کتاب بعدی شما در این لیست‌ها پنهان شده است</h2>
          </div>
          <div className="case-study-content-wrap">
            <ul className="slider" data-cues="slideInUp">
              <li style={{ backgroundImage: "url('/assets/images/case-study-1.jpg')", backgroundPosition: 'center center', backgroundSize: 'cover' }}><h1>01</h1><a href="#"><div className="case-study-content"><h4>ذهن‌های برتر</h4><p>مجموعه‌ای از کتاب‌های کسب‌وکار، موفقیت و خودسازی که دیدگاه شما را متحول می‌کنند.</p></div></a></li>
              <li style={{ backgroundImage: "url('/assets/images/case-study-2.jpg')", backgroundPosition: 'center center', backgroundSize: 'cover' }}><h1>02</h1><a href="#"><div className="case-study-content"><h4>آرامش با کلمات</h4><p>داستان‌های الهام‌بخش و کتاب‌های حال‌خوب‌کنی که روحتان را تازه می‌کنند.</p></div></a></li>
              <li style={{ backgroundImage: "url('/assets/images/case-study-3.jpg')", backgroundPosition: 'center center', backgroundSize: 'cover' }}><h1>03</h1><a href="#"><div className="case-study-content"><h4>معما و هیجان</h4><p>خود را برای پیچیدگی‌های داستانی، تعلیق و هیجانی بی‌وقفه تا آخرین صفحه آماده کنید.</p></div></a></li>
              <li style={{ backgroundImage: "url('/assets/images/case-study-4.jpg')", backgroundPosition: 'center center', backgroundSize: 'cover' }}><h1>04</h1><a href="#"><div className="case-study-content"><h4>شاهکارهای ادبی</h4><p>سفری در میان برترین رمان‌های تاریخ ادبیات جهان که هر کتاب‌خوانی را به وجد می‌آورد.</p></div></a></li>
              <li style={{ backgroundImage: "url('/assets/images/case-study-5.jpg')", backgroundPosition: 'center center', backgroundSize: 'cover' }}><h1>05</h1><a href="#"><div className="case-study-content"><h4>سفر در زمان</h4><p>با روایت‌هایی جذاب از زندگی شخصیت‌ها و رویدادهای بزرگ تاریخ همراه شوید.</p></div></a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* New Banner Slider Section */}
      <BannerSlider />

      {/* FAQ Section */}
      <div className="faq-area ptb-100">
        <div className="container">
          <div className="section-title text-start ms-0" data-cues="slideInUp">
            <span className="top-title">پاسخ به پرسش‌های شما</span>
            <h2>راهنمای شما برای تجربه‌ای بی‌نقص از کتابخوان</h2>
          </div>
          <div className="faq-img" data-cues="slideInUp"><img src="/assets/images/faq-img.jpg" alt="faq-img" /></div>
          <div className="accordion accordion-content" id="accordionExample" data-cues="slideInUp">
            <div className="accordion-item">
                <h2 className="accordion-header"><button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne"><span className="d-sm-flex align-items-center"><span className="flex-shrink-0"><span className="count">01</span></span><span className="flex-grow-1 mt-3 mt-sm-0"><span>چگونه می‌توانم در کتابخوان عضو شوم؟</span></span></span></button></h2>
                <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample"><div className="accordion-body"><p>با ساخت حساب کاربری.</p></div></div>
            </div>
            <div className="accordion-item">
                <h2 className="accordion-header"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo"><span className="d-sm-flex align-items-center"><span className="flex-shrink-0"><span className="count">02</span></span><span className="flex-grow-1 mt-3 mt-sm-0"><span>آیا می‌توانم کتاب‌ها را دانلود کنم؟</span></span></span></button></h2>
                <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample"><div className="accordion-body"><p>خیر، کتاب‌ها فقط در بستر سایت و اپلیکیشن رسمی کتابخوان قابل استفاده است.</p></div></div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Us Section */}
      <div className="contact-us-area bg-color-030303 ptb-100">
        <div className="container">
          <div className="section-title white-title" data-cues="slideInUp">
            <span className="top-title">ارتباط با ما</span>
            <h2>نظرات و پیشنهادات شما برای ما ارزشمند است</h2>
          </div>
          <form className="appointment-form"><div className="row" data-cues="slideInUp">
            <div className="col-lg-6"><div className="form-group"><input type="text" className="form-control" placeholder="نام شما *" /></div></div>
            <div className="col-lg-6"><div className="form-group"><input type="email" className="form-control" placeholder="ایمیل شما *" /></div></div>
            <div className="col-lg-12"><div className="form-group"><textarea cols={30} rows={5} className="form-control" placeholder="پیام شما *"></textarea></div></div>
            <div className="col-lg-12"><div className="services-btn d-inline-block"><button type="submit" className="circle-btn text-decoration-none d-flex align-items-center bg-transparent"><span>ارسال پیام</span><i className="fa-solid fa-arrow-up-right"></i></button></div></div>
          </div></form>
        </div>
      </div>
    </>
  );
};

export default Homepage;