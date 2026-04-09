import React, { useState } from 'react';

export default function LandingPage2({ onNavigate }: { onNavigate: (screen: string, transition: string) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const scriptUrl = import.meta.env.VITE_GAS_WEBHOOK_URL || 'https://script.google.com/macros/s/AKfycbwQPbDZg8YTWMeLXUbw8JCNEMsHfV1GoUSiuNW-yIJsTnylajVpU9-OMZBAklcKrQrP/exec';

    try {
      const response = await fetch(scriptUrl, {
        method: 'POST',
        body: JSON.stringify({ name, email, phone }),
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
      });

      if (response.ok) {
        setSubmitStatus('success');
        setName('');
        setEmail('');
        setPhone('');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-xl bg-teal-950/80 dark:bg-teal-950/90">
        <div className="flex justify-between items-center px-8 py-4 w-full max-w-7xl mx-auto">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('LandingPage1', 'push_back')}
          >
            <span className="material-symbols-outlined text-amber-200">waves</span>
            <span className="text-xl font-serif tracking-tighter text-amber-200 dark:text-amber-400">VINHOMES CẦN GIỜ</span>
          </div>
          <button 
            className="text-white/80 hover:text-amber-200 transition-colors duration-300"
            onClick={() => onNavigate('LandingPage1', 'push_back')}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>
      <main className="pt-0">
        {/* Hero Section */}
        <section className="relative h-[795px] flex items-end pb-32 px-8 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover brightness-75" alt="Hero" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0rsCAU9F2MzKfcxIyQAxfJNPXdiSrkuEwRitHZVDeNVXLb7TJ3Sw4GL7Fc0L6SyeDZ3T0w4479LCn3KZePtyqh5hB4KRJA6HYFoJGcha5Jp1O8u5aU4oWdu0FZbT7AJrmaAtx_5ZFe5peXUmS67L4TCuyCnGSUkn2834qqFWNNUmm_azBcQJKJUILl0gYj2ezc7YqQHL19RI_owQIqkgF8FDPRAhfiRw2rTyFASGOhn5popMpmlIO6RoPkKCATGRZReYJJ_UgdxE" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent opacity-60"></div>
          </div>
          <div className="relative z-10 max-w-2xl">
            <p className="font-label text-amber-200 tracking-[0.3em] uppercase text-xs mb-4">The Coastal Curator</p>
            <h1 className="font-headline text-5xl italic text-white leading-tight mb-8">
              Vinhomes Cần Giờ - <br />
              <span className="font-bold not-italic">Siêu Đô Thị Biển Quốc Tế</span>
            </h1>
            <button className="bg-secondary text-white font-label font-bold uppercase tracking-widest px-10 py-4 hover:scale-95 transition-transform duration-200">
              Nhận Báo Giá
            </button>
          </div>
        </section>
        {/* Statistics Section (Overview) */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="font-label text-secondary tracking-widest uppercase text-xs">Biểu Tượng Mới</span>
                <h2 className="font-headline text-4xl text-primary mt-4 mb-6 leading-snug">Quy mô tầm vóc quốc tế giữa lòng thiên nhiên</h2>
                <p className="text-on-surface-variant leading-relaxed max-w-md">Kiến tạo một chuẩn sống thượng lưu mới, nơi giá trị nghỉ dưỡng hòa quyện cùng tiềm năng tăng trưởng vượt trội của đặc khu kinh tế biển.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-lowest p-8 rounded-lg shadow-[0_32px_64px_-12px_rgba(0,41,46,0.06)] border-b-2 border-secondary/20">
                  <span className="block font-headline text-3xl text-primary mb-2">2,870 ha</span>
                  <span className="font-label text-xs uppercase tracking-widest text-outline">Diện Tích Tổng Thể</span>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-lg shadow-[0_32px_64px_-12px_rgba(0,41,46,0.06)] border-b-2 border-secondary/20">
                  <span className="block font-headline text-3xl text-primary mb-2">10 Tỷ USD</span>
                  <span className="font-label text-xs uppercase tracking-widest text-outline">Vốn Đầu Tư</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Prime Location */}
        <section className="py-24 px-8 bg-surface overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-16">
              <div className="md:w-1/2 order-2 md:order-1">
                <div className="relative rounded-lg overflow-hidden h-[400px] shadow-[0_32px_64px_-12px_rgba(0,41,46,0.06)]">
                  <img className="w-full h-full object-cover" alt="Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSFccMH4X5vlRwxdlapIQX1tmEUV8Nrey0aCdy-PIPENz3GGmEuD95X6V4Ue1XY_amiHztBEK4wg54cdDddryBuxGTS_QiwjTzHVHHlh-3IacrwHn9ZsE9ztA6atuqDLon0WXwsuOBp5aIt40l5Z9otQ2dEF4RvrkP6A895FnD-ZaFbR4ARqjCeucz_KBcpW_Chq-DjH2rW66JnUAzpZ6lXBAjY7COdHnNbKKHVoScJUtUnvmgYkF9riYoXBdM7BHJErPSRyd1Rys" />
                  <div className="absolute inset-0 bg-primary/10"></div>
                </div>
              </div>
              <div className="md:w-1/2 order-1 md:order-2 flex flex-col justify-center">
                <span className="font-label text-secondary tracking-widest uppercase text-xs">Vị Thế Độc Tôn</span>
                <h2 className="font-headline text-4xl text-primary mt-4 mb-6">Cửa ngõ ra biển Đông của TP. Hồ Chí Minh</h2>
                <p className="text-on-surface-variant leading-relaxed mb-8 italic font-headline text-lg">
                  "Vị trí chiến lược kết nối trực tiếp với trung tâm kinh tế sôi động nhất Việt Nam, sở hữu hệ sinh thái rừng ngập mặn UNESCO."
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <span className="material-symbols-outlined text-secondary mt-1">location_on</span>
                    <p className="text-on-surface-variant">Xã Long Hòa &amp; Thị trấn Cần Thạnh, Huyện Cần Giờ, TP.HCM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Featured Subdivisions */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <span className="font-label text-secondary tracking-widest uppercase text-xs">Các Phân Khu</span>
            <h2 className="font-headline text-4xl text-primary mt-4 italic">Kiệt tác kiến trúc ven biển</h2>
          </div>
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Subdivision 1 */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-6 h-[500px]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="The Haven Bay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyT8Te8gImt1Jt42snZul81pmESg9jxlP7DTsErUCu7PNuPMmSUwYRf6WVQ8zOVxW8rX6KMjxz_aKb5B5t5u9HN4NfSY7NaCm4yNwSlJx4jcVoAhtCaZQhK8ktkLZzS380H4DeZ_zBXe4XgMasJQ12cQktrlUypsvDJgpWK2ovr4gX0v2k76peQe263VzSDzrfnOjVXgZUV671vFMeI_-uAbH-rHESkIZl6mxyrRQOhMkgMjc4ZmwanISaXzS7ofwkQ3Dns6GbliE" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-40"></div>
                <div className="absolute bottom-8 left-8">
                  <h3 className="font-headline text-3xl text-white mb-2 italic">The Haven Bay</h3>
                </div>
              </div>
              <p className="text-on-surface-variant font-body leading-relaxed px-2">Phân khu biệt thự nghỉ dưỡng đẳng cấp bậc nhất, nơi sự riêng tư và sang trọng được ưu tiên hàng đầu với tầm nhìn trực diện biển.</p>
            </div>
            {/* Subdivision 2 */}
            <div className="group mt-12 md:mt-24">
              <div className="relative overflow-hidden rounded-lg mb-6 h-[500px]">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="The Green Bay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWhX-FX8KeQ4LgmlnxAoBNfHPqFvlmiH88SdFPEBfuLg2GoNC-7AF7-PLPz_T2rOVPzQz_AXfW9BsCObynOzOAfFmncs6uWT3K4aK4mtTsmLeB4BwujIZEX_wJ87cbi6Jp1ED6nWTsRzUlqCfMH3d0MPUobcEnehUUd6GaKJnfc9r9LExBfRvCeeO6Qd0Zdvmhvk65dJoCn5hUduzeugdWzXmLf8niPF515QGH8ZBMAaOIaiaVCb-fChTifRG7K8kTfrJl93PJcDU" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-40"></div>
                <div className="absolute bottom-8 left-8">
                  <h3 className="font-headline text-3xl text-white mb-2 italic">The Green Bay</h3>
                </div>
              </div>
              <p className="text-on-surface-variant font-body leading-relaxed px-2">Không gian sống xanh chuẩn sinh thái với công viên nội khu rộng lớn và các tiện ích thể thao hiện đại ven biển.</p>
            </div>
          </div>
        </section>
        {/* Ecosystem Section */}
        <section className="py-24 px-8 bg-primary-container text-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="font-label text-amber-200 tracking-widest uppercase text-xs">Hệ Sinh Thái Vingroup</span>
              <h2 className="font-headline text-4xl mt-4 italic">Đặc quyền sống trọn vẹn</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="flex flex-col items-center p-8 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-4xl text-amber-200 mb-4">hotel</span>
                <span className="font-label font-bold uppercase tracking-widest text-sm">Vinpearl</span>
              </div>
              <div className="flex flex-col items-center p-8 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-4xl text-amber-200 mb-4">medical_services</span>
                <span className="font-label font-bold uppercase tracking-widest text-sm">Vinmec</span>
              </div>
              <div className="flex flex-col items-center p-8 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-4xl text-amber-200 mb-4">school</span>
                <span className="font-label font-bold uppercase tracking-widest text-sm">Vinschool</span>
              </div>
              <div className="flex flex-col items-center p-8 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-4xl text-amber-200 mb-4">directions_bus</span>
                <span className="font-label font-bold uppercase tracking-widest text-sm">Vinbus</span>
              </div>
            </div>
          </div>
        </section>
        {/* Registration Form */}
        <section className="py-24 px-8 bg-surface">
          <div className="max-w-xl mx-auto bg-surface-container-lowest p-10 shadow-[0_32px_64px_-12px_rgba(0,41,46,0.06)] rounded-lg">
            <div className="text-center mb-10">
              <h2 className="font-headline text-3xl text-primary italic">Đăng Ký Nhận Tư Vấn</h2>
              <p className="text-on-surface-variant text-sm mt-2">Chuyên viên sẽ liên hệ lại trong 15 phút</p>
            </div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <input 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface-container-low border-b border-outline-variant focus:border-secondary outline-none px-4 py-3 transition-colors text-on-surface" 
                  placeholder="Họ và Tên" 
                  type="text" 
                />
              </div>
              <div>
                <input 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low border-b border-outline-variant focus:border-secondary outline-none px-4 py-3 transition-colors text-on-surface" 
                  placeholder="Email" 
                  type="email" 
                />
              </div>
              <div>
                <input 
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-surface-container-low border-b border-outline-variant focus:border-secondary outline-none px-4 py-3 transition-colors text-on-surface" 
                  placeholder="Số điện thoại" 
                  type="tel" 
                />
              </div>
              <div className="space-y-3">
                <label className="font-label text-xs uppercase tracking-widest text-outline ml-1">Nhu cầu của quý khách</label>
                <div className="grid grid-cols-1 gap-3">
                  <label className="flex items-center space-x-3 cursor-pointer p-3 border border-outline-variant/20 hover:bg-amber-50/30 rounded-lg transition-colors">
                    <input className="text-secondary focus:ring-secondary" name="nhu-cau" type="radio" />
                    <span className="text-sm font-medium">Mua để ở</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer p-3 border border-outline-variant/20 hover:bg-amber-50/30 rounded-lg transition-colors">
                    <input className="text-secondary focus:ring-secondary" name="nhu-cau" type="radio" />
                    <span className="text-sm font-medium">Đầu tư</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer p-3 border border-outline-variant/20 hover:bg-amber-50/30 rounded-lg transition-colors">
                    <input className="text-secondary focus:ring-secondary" name="nhu-cau" type="radio" />
                    <span className="text-sm font-medium">Cho thuê</span>
                  </label>
                </div>
              </div>

              {submitStatus === 'success' && (
                <div className="text-green-600 text-sm text-center font-medium">Đăng ký thành công! Chúng tôi sẽ liên hệ sớm.</div>
              )}
              {submitStatus === 'error' && (
                <div className="text-red-600 text-sm text-center font-medium">Có lỗi xảy ra. Vui lòng thử lại sau.</div>
              )}

              <button 
                disabled={isSubmitting}
                className="w-full bg-secondary text-white font-label font-bold uppercase tracking-widest py-5 mt-6 hover:brightness-110 transition-all disabled:opacity-70" 
                type="submit"
              >
                {isSubmitting ? 'ĐANG GỬI...' : 'GỬI THÔNG TIN'}
              </button>
            </form>
          </div>
        </section>
        {/* Quick Contact Section */}
        <section className="py-12 px-8 bg-surface-container-low border-t border-primary/5">
          <div className="max-w-7xl mx-auto flex flex-col items-center space-y-4">
            <span className="font-label text-xs uppercase tracking-widest text-outline">Liên hệ trực tiếp 24/7</span>
            <a className="font-headline text-4xl text-primary font-bold hover:text-secondary transition-colors" href="tel:0984140108">0984140108</a>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="w-full py-12 px-8 bg-teal-950 dark:bg-black text-center flex flex-col items-center space-y-6">
        <div 
          className="font-serif text-lg text-amber-400 cursor-pointer"
          onClick={() => onNavigate('LandingPage1', 'push_back')}
        >
          VINHOMES CẦN GIỜ
        </div>
        <nav className="flex space-x-8">
          <a className="text-teal-100/60 hover:text-white transition-opacity font-serif text-sm italic" href="#">Privacy Policy</a>
          <a className="text-teal-100/60 hover:text-white transition-opacity font-serif text-sm italic" href="#">Terms of Service</a>
          <a className="text-teal-100/60 hover:text-white transition-opacity font-serif text-sm italic" href="#">Contact Us</a>
        </nav>
        <div className="font-serif text-sm italic text-amber-200">
          © 2024 Vinhomes Cần Giờ. The Coastal Curator Edition.
        </div>
      </footer>
      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-white/95 dark:bg-teal-950/95 z-50 shadow-2xl shadow-emerald-900/20 border-t border-emerald-900/10">
        <a className="flex flex-col items-center justify-center text-emerald-900 dark:text-amber-200/70 px-4 py-2 hover:bg-amber-50 dark:hover:bg-teal-900 transition-all" href="tel:0984140108">
          <span className="material-symbols-outlined mb-1">call</span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Call</span>
        </a>
        <a className="flex flex-col items-center justify-center text-emerald-900 dark:text-amber-200/70 px-4 py-2 hover:bg-amber-50 dark:hover:bg-teal-900 transition-all" href="#">
          <span className="material-symbols-outlined mb-1">chat</span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Zalo</span>
        </a>
        <a className="flex flex-col items-center justify-center bg-amber-700 text-white rounded-sm px-6 py-2 scale-95 transition-transform" href="#">
          <span className="material-symbols-outlined mb-1">mail</span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Inquiry</span>
        </a>
      </nav>
      {/* Visual Polish: Spacer for Bottom Nav */}
      <div className="h-20 bg-surface"></div>
    </div>
  );
}
