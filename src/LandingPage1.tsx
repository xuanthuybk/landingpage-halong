import React, { useState } from 'react';

export default function LandingPage1({ onNavigate }: { onNavigate: (screen: string, transition: string) => void }) {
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
    <div className="bg-surface font-body text-on-surface min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-emerald-950/80 backdrop-blur-md dark:bg-emerald-950/80 shadow-xl shadow-emerald-950/20 flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-[#ffd085] scale-95 duration-300">menu</span>
          <h1 
            className="font-serif text-xl font-bold tracking-tighter text-[#ffd085] cursor-pointer"
            onClick={() => onNavigate('LandingPage2', 'push')}
          >
            VINHOMES CẦN GIỜ
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-[#ffd085] scale-95 duration-300">account_circle</span>
        </div>
      </header>
      <main className="pt-16 pb-24">
        {/* Hero Section */}
        <section className="relative h-[751px] flex items-end overflow-hidden">
          <img alt="Vinhomes Cần Giờ Hero" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCesR13SBc4RFkFNNOMfXKqYVeO9HACyERh7qi-mvNiqI3ah1Y4UrxKUoHqcqjQ9jMne4L34pts7oNAwRFN48mWKzg2a_ZPnKX4mzsA0UXIMd1iTsgILpPeJpEmq0YeKle9iM4l80rqzg9BrZXedR2G6oBlW-fQOOMYWes8xK_h8kqdHpjytb8X0_b-2K3UYUeQcHW2-62CwRfAfSrtmeEqGYr6-MbrXikabQj3Lapy0BzZykihvPr76UAIBjx4_q1sLv-MGNfvyzw" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent"></div>
          <div className="relative z-10 px-6 pb-16 w-full">
            <p className="font-label text-secondary-container uppercase tracking-[0.3em] text-[10px] mb-4">Biểu tượng mới của vịnh biển</p>
            <h2 className="font-headline text-4xl md:text-6xl text-white leading-tight mb-8">Vinhomes Hạ Long - Siêu Đô Thị Biển Quốc Tế</h2>
            <button 
              className="bg-secondary text-white font-label font-bold px-8 py-4 tracking-widest text-sm hover:bg-on-secondary-fixed-variant transition-all"
              onClick={() => onNavigate('LandingPage2', 'push')}
            >
              NHẬN BÁO GIÁ
            </button>
          </div>
        </section>
        {/* Project Overview (Bento Style) */}
        <section className="py-20 px-6 bg-surface">
          <div className="mb-12 text-center">
            <span className="font-label text-secondary uppercase tracking-[0.2em] text-xs">Tổng quan dự án</span>
            <h3 className="font-headline text-3xl text-primary mt-2">Quy Mô Tầm Cỡ Toàn Cầu</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 bg-surface-container-low p-8 flex flex-col justify-center items-center text-center">
              <span className="font-headline text-5xl text-secondary mb-2">2,870<span className="text-2xl">ha</span></span>
              <p className="font-label text-[10px] uppercase tracking-widest text-outline">Tổng diện tích quy hoạch</p>
            </div>
            <div className="bg-primary p-6 flex flex-col justify-center items-center text-center">
              <span className="font-headline text-3xl text-secondary-container mb-2">10B<span className="text-lg">USD</span></span>
              <p className="font-label text-[9px] uppercase tracking-widest text-on-primary-container">Vốn đầu tư dự kiến</p>
            </div>
            <div className="bg-surface-container-highest p-6 flex flex-col justify-center items-center text-center">
              <span className="font-headline text-3xl text-primary mb-2">04</span>
              <p className="font-label text-[9px] uppercase tracking-widest text-outline">Phân khu chính</p>
            </div>
          </div>
          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-4 p-4 border-b border-outline-variant/30">
              <span className="font-headline text-secondary text-xl">01</span>
              <span className="font-label font-bold text-primary tracking-wide">THE HAVEN BAY</span>
            </div>
            <div className="flex items-center gap-4 p-4 border-b border-outline-variant/30">
              <span className="font-headline text-secondary text-xl">02</span>
              <span className="font-label font-bold text-primary tracking-wide">THE GREEN BAY</span>
            </div>
            <div className="flex items-center gap-4 p-4 border-b border-outline-variant/30">
              <span className="font-headline text-secondary text-xl">03</span>
              <span className="font-label font-bold text-primary tracking-wide">THE PARADISE</span>
            </div>
            <div className="flex items-center gap-4 p-4">
              <span className="font-headline text-secondary text-xl">04</span>
              <span className="font-label font-bold text-primary tracking-wide">THE GRAND ISLAND</span>
            </div>
          </div>
        </section>
        {/* Location & Connectivity */}
        <section className="py-20 bg-primary-container relative overflow-hidden">
          <div className="px-6 relative z-10">
            <h3 className="font-headline text-3xl text-secondary-container mb-6 italic">Vị Thế Độc Tôn</h3>
            <p className="text-on-primary-container/80 leading-relaxed font-body mb-10">
              Tọa lạc tại xã Long Hòa và thị trấn Cần Thạnh, Vinhomes Cần Giờ chiếm lĩnh quỹ đất ven biển duy nhất của TP.HCM, kết nối trực tiếp với trung tâm qua cầu Cần Giờ tương lai.
            </p>
            <div className="w-full h-64 bg-surface-container-highest rounded-lg overflow-hidden shadow-2xl">
              <img alt="Cần Giờ Map" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7T0iCF9S2RYRyeAfg-nUFxjho4MPn0tJH4fDF5hEnE8obykJGYq0FYtLjPcf0iOnb1Djfli1LUWqAv5Q54POrSiBHnZ8HkGE7zod4-gpcNG-LTtqH3bH-I8vErAxjPNWqYOSMyPoTLv9iV6qi3cLaVuD3ESDmWwPUYSUD868Z3ipMBelVRdju76wDPgDl2KDavOjO408hBTBYf4sK_a_h7S7YGgXu1YAYW4DpP6buavayj3rmYtnRtQJSgMn6_4edBjZWYRcl4Go" />
            </div>
          </div>
          {/* Aesthetic decorative element */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
        </section>
        {/* Phân Khu Highlights */}
        <section className="py-20 px-6">
          <div className="mb-12">
            <span className="font-label text-secondary uppercase tracking-[0.2em] text-xs">Sản phẩm nổi bật</span>
            <h3 className="font-headline text-3xl text-primary mt-2">Phân Khu Đẳng Cấp</h3>
          </div>
          <div className="space-y-12">
            {/* Card 1 */}
            <div className="group cursor-pointer" onClick={() => onNavigate('LandingPage2', 'push')}>
              <div className="aspect-[4/5] overflow-hidden rounded-lg mb-6 shadow-lg">
                <img alt="The Haven Bay" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4Y4WAlSlYZvv02pEB_6VZtrA8HaDvfRkXWK0wTmksRoEQFue9Kbx9NPtOXdmStLq8_s1giamGdGO9tf5qTb_b2ynQH388mgSNVePHJvLbtg5svfDuyrHPhDGTbxBGURg-Wrwj2QiIbD9ra280vGMdvK_TOyesWcGfkjBsqHFpNXpeVlhRmkXWfNtJ6yBt99OEEUtAWXMbJFqA8XSVkeeuqhWNZzFt5i9LAOzrjZsXnJsT5bpwdJKaK1kjY_G6lR2y6UqAcDGYvAM" />
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="font-headline text-2xl text-primary">The Haven Bay</h4>
                  <p className="font-label text-xs text-outline mt-1 uppercase tracking-widest">Shophouse &amp; Boutique Hotel</p>
                </div>
                <span className="material-symbols-outlined text-secondary">arrow_forward</span>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group cursor-pointer" onClick={() => onNavigate('LandingPage2', 'push')}>
              <div className="aspect-[4/5] overflow-hidden rounded-lg mb-6 shadow-lg">
                <img alt="The Green Bay" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaqtcVDUAH9wWbPYkHode6xYzK1iratIM019r5yST0tA5dXrmdW0lUO_m97U3INz20uCmPYFh6WKKQvXerND2EpMptGAGBXU8JO-sstkPlR0G8gp2hygeLonkCqw7QY0H2yBCd12-UTNX4G7HAAJQ1H_1M4y949YHQLeVq94U1rNiXie7fVDKZpCZjX0VNW-nwQuDZb2QyXqBQrHd68pMQhPkcuG5Gy2XDpYfRaja9W2dJGTfCNfIFHESFTeya2b9g3KJpbJvNbCc" />
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="font-headline text-2xl text-primary">The Green Bay</h4>
                  <p className="font-label text-xs text-outline mt-1 uppercase tracking-widest">Villas &amp; Luxury Retreat</p>
                </div>
                <span className="material-symbols-outlined text-secondary">arrow_forward</span>
              </div>
            </div>
          </div>
        </section>
        {/* Utilities/Ecosystem */}
        <section className="py-20 bg-surface-container-low px-6">
          <h3 className="font-headline text-2xl text-primary text-center mb-12">Hệ Sinh Thái Vingroup</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-8 text-center flex flex-col items-center">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4">beach_access</span>
              <span className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Vinpearl</span>
            </div>
            <div className="bg-white p-8 text-center flex flex-col items-center">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4">medical_services</span>
              <span className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Vinmec</span>
            </div>
            <div className="bg-white p-8 text-center flex flex-col items-center">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4">school</span>
              <span className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">Vinschool</span>
            </div>
            <div className="bg-white p-8 text-center flex flex-col items-center">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4">directions_bus</span>
              <span className="font-label font-bold text-[10px] uppercase tracking-widest text-primary">VinBus</span>
            </div>
          </div>
        </section>
        {/* Registration Form */}
        <section className="py-20 px-8 bg-primary">
          <div className="mb-10 text-center">
            <h3 className="font-headline text-3xl text-secondary-container mb-2">Đăng Ký Nhận Tư Vấn</h3>
            <p className="text-on-primary-container/60 text-sm font-body">Để lại thông tin để nhận bảng giá và ưu đãi mới nhất</p>
          </div>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="relative">
              <input 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 text-white focus:ring-0 focus:border-secondary transition-colors placeholder:text-on-primary-container/40" 
                placeholder="Họ và tên" 
                type="text" 
              />
            </div>
            <div className="relative">
              <input 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 text-white focus:ring-0 focus:border-secondary transition-colors placeholder:text-on-primary-container/40" 
                placeholder="Email" 
                type="email" 
              />
            </div>
            <div className="relative">
              <input 
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 text-white focus:ring-0 focus:border-secondary transition-colors placeholder:text-on-primary-container/40" 
                placeholder="Số điện thoại" 
                type="tel" 
              />
            </div>
            
            {submitStatus === 'success' && (
              <div className="text-green-400 text-sm text-center">Đăng ký thành công! Chúng tôi sẽ liên hệ sớm.</div>
            )}
            {submitStatus === 'error' && (
              <div className="text-red-400 text-sm text-center">Có lỗi xảy ra. Vui lòng thử lại sau.</div>
            )}

            <button 
              disabled={isSubmitting}
              className="w-full bg-secondary text-white font-label font-bold py-4 tracking-[0.2em] shadow-lg active:scale-95 transition-all disabled:opacity-70" 
              type="submit"
            >
              {isSubmitting ? 'ĐANG GỬI...' : 'GỬI THÔNG TIN'}
            </button>
          </form>
          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <p className="font-label text-[10px] uppercase tracking-widest text-on-primary-container/60 mb-2">Liên hệ trực tiếp (24/7)</p>
            <a className="font-headline text-2xl text-secondary-container" href="tel:0984140108">0984 140 108</a>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="w-full block bg-[#f7f9ff] dark:bg-slate-900 px-8 py-12 text-center flex flex-col gap-4">
        <h5 className="text-[#00292e] font-serif font-bold text-lg">VINHOMES CẦN GIỜ</h5>
        <div className="flex justify-center gap-6">
          <a className="text-slate-500 font-sans text-sm tracking-normal hover:underline transition-colors" href="#">Privacy Policy</a>
          <a className="text-slate-500 font-sans text-sm tracking-normal hover:underline transition-colors" href="#">Terms of Service</a>
          <a className="text-slate-500 font-sans text-sm tracking-normal hover:underline transition-colors" href="#">Contact Us</a>
        </div>
        <p className="text-slate-500 font-sans text-sm tracking-normal opacity-60">© 2024 Vinhomes Cần Giờ. All Rights Reserved.</p>
      </footer>
      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-16 px-4 pb-safe bg-[#00292e] dark:bg-[#00292e] z-50 border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
        <a className="flex flex-col items-center justify-center text-white/60 hover:bg-white/10 active:scale-95" href="tel:0984140108">
          <span className="material-symbols-outlined">call</span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-wider">Call Now</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#ffd085] bg-white/5 rounded-lg px-4 py-1 active:scale-95" href="https://zalo.me/0984140108">
          <span className="material-symbols-outlined">chat</span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-wider">Zalo Chat</span>
        </a>
        <a className="flex flex-col items-center justify-center text-white/60 hover:bg-white/10 active:scale-95" href="#inquiry">
          <span className="material-symbols-outlined">edit_note</span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-wider">Inquiry</span>
        </a>
      </nav>
    </div>
  );
}
