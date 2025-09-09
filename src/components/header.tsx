import React from 'react';

const Header = () => {
  return (
    <>
      {/* ============== نوار بالایی هدر (Top Bar) ============== */}
      <div className="header-area bg-black">
        <div className="container mw-1680">
          <div className="header-wrapper">
            <div className="row align-items-center">
              {/* بخش چپ: لینک های اجتماعی شما */}
              <div className="col-lg-6 col-md-6">
                <div className="header-left-content text-center text-md-start">
                  <ul className="social-link ps-0 mb-0 list-unstyled d-inline-flex">
                    <li>
                      <a href="https://www.instagram.com/mahdiyar_hussini/" target="_blank" rel="noreferrer">
                        <i className="fa-brands fa-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a href="https://www.linkedin.com/in/mahdiyar-hoseyni-2149b22aa?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BEFRYInmPRYOKUcpcYkVIYw%3D%3D" target="_blank" rel="noreferrer">
                        <i className="fa-brands fa-linkedin-in"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              {/* بخش راست: اطلاعات تماس شما */}
              <div className="col-lg-6 col-md-6">
                <ul className="ps-0 mb-0 list-unstyled d-flex justify-content-center justify-content-md-end header-right-content gap-1 gap-sm-4 flex-wrap">
                  <li><a href="mailto:mhdyarhsyny987@gmail.com">mhdyarhsyny987@gmail.com</a></li>
                  <li><a href="tel:09962383924">09962383924</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============== نوار اصلی ناوبری (Main Navigation) ============== */}
      <div className="navbar-area bg-black">
        <div className="main-nav">
          <div className="container mw-1680">
            <nav className="navbar navbar-expand-md navbar-light">
              {/* لوگوی شما در سمت راست */}
              <a className="navbar-brand" href="/">
                <img src="/assets/images/my-logo.png" alt="کتابخوان لوگو" style={{ maxHeight: '80px' }} />
              </a>
              {/* منوی اصلی در سمت چپ */}
              <div className="collapse navbar-collapse for-mobile-menu" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto">
                  <li className="nav-item">
                    <a href="#" className="nav-link dropdown-toggle active">صفحه اصلی</a>
                    <ul className="dropdown-menu">
                      <li className="nav-item"><a href="#" className="nav-link active">کتاب های صوتی</a></li>
                      <li className="nav-item"><a href="#" className="nav-link">کتاب های آنلاین</a></li>
                      <li className="nav-item"><a href="#" className="nav-link">کتاب های فیزیکی</a></li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a href="#" className="nav-link dropdown-toggle">صفحات</a>
                    <ul className="dropdown-menu">
                      <li className="nav-item"><a href="#" className="nav-link">درباره ما</a></li>
                      <li className="nav-item"><a href="#" className="nav-link">تیم</a></li>
                      <li className="nav-item"><a href="#" className="nav-link">با ما تماس بگیرید</a></li>
                    </ul>
                  </li>
                  {/* سایر آیتم های منو */}
                </ul>
              </div>
            </nav>
          </div>
        </div>
        {/* منوی نسخه موبایل */}
        <div className="mobile-nav">
          <div className="container">
            <div className="mobile-menu">
              <div className="logo">
                <a href="/">
                  <img src="/assets/images/my-logo.png" alt="کتابخوان لوگو" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;