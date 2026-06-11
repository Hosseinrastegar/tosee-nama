'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Hexagon, 
  Sun, 
  Moon, 
  MapPin, 
  Phone, 
  Layers, 
  Hammer, 
  Calculator, 
  Star, 
  CheckCircle,
  ArrowLeft,
  ChevronDown
} from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // documentElement already has 'dark' class by default from layout
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    } else {
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'parametric-grid-dark' : 'parametric-grid-light'} relative overflow-hidden transition-colors duration-500`}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-slate-dark/90 border-b border-gray-200 dark:border-cyan-neon/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-cyan-neon to-cyan-glow rounded-lg clip-panel flex items-center justify-center transform rotate-45">
                <Hexagon className="w-6 h-6 text-slate-dark transform -rotate-45" />
              </div>
              <span className="font-bold text-xl md:text-2xl tracking-tight text-glow dark:text-white">
                توسعه نما
              </span>
            </div>
            
            <div className="hidden md:flex space-x-reverse space-x-8">
              <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-cyan-glow transition-colors font-medium">خانه</a>
              <a href="#gallery" className="text-gray-700 dark:text-gray-300 hover:text-cyan-glow transition-colors font-medium">آلبوم نمونه کارها</a>
              <a href="#services" className="text-gray-700 dark:text-gray-300 hover:text-cyan-glow transition-colors font-medium">خدمات سی‌ان‌سی</a>
              <a href="#estimator" className="text-gray-700 dark:text-gray-300 hover:text-cyan-glow transition-colors font-medium">مشاوره تخصصی</a>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={toggleTheme} 
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle theme"
              >
                {mounted && (isDark ? <Sun className="w-5 h-5 text-orange-arch" /> : <Moon className="w-5 h-5 text-slate-dark" />)}
              </button>
              <a href="tel:09144850402" className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-cyan-glow to-cyan-neon text-slate-dark px-4 py-2 rounded-full font-bold hover:shadow-[0_0_15px_#00f2fe] transition-shadow">
                <Phone className="w-4 h-4" />
                <span>۰۹۱۴۴۸۵۰۴۰۲</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-20 pb-32 flex items-center justify-center min-h-[90vh] perspective-1000">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50 dark:to-slate-dark pointer-events-none z-0"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="transform-3d"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                طراحی و اجرای نماهای <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-cyan-glow text-glow block mt-2">
                  سه بعدی و پارامتریک
                </span>
              </h1>
              
              <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                اجرای لوکس‌ترین تابلوهای مغازه، ستون‌های مشبک و نماهای مدرن ساختمان با پیشرفته‌ترین دستگاه‌های CNC در <span className="text-orange-arch font-bold">آذربایجان غربی و کردستان</span>
              </p>

              <div className="mt-8 flex items-center justify-center gap-2 text-sm md:text-base font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 py-2 px-4 rounded-full w-max mx-auto border border-emerald-200 dark:border-emerald-800/50">
                <CheckCircle className="w-5 h-5" />
                با شرایط پرداخت چکی و نازلترین قیمت در منطقه
              </div>

              <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="#estimator" className="group relative w-full sm:w-auto overflow-hidden rounded-md bg-transparent px-8 py-3 font-bold text-cyan-neon border-2 border-cyan-neon glow-cyan hover:bg-cyan-neon hover:text-slate-dark transition-all duration-300">
                  درخواست طراحی سه بعدی رایگان
                </a>
                <a href="tel:09144850402" className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 rounded-md font-bold bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-cyan-neon hover:text-cyan-neon transition-colors">
                  <Phone className="w-5 h-5" />
                  تماس مستقیم
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-24 bg-white dark:bg-slate-metallic/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold dark:text-white mb-4">خدمات تخصصی ما</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-cyan-neon to-cyan-glow mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'نمای پارامتریک و کامپوزیت ساختمان', icon: Layers, desc: 'طراحی پیچیده و اجرای دقیق پنل‌های آلومینیوم کامپوزیت.' },
                { title: 'ساخت تابلوهای سه بعدی', icon: Hexagon, desc: 'طراحی تابلوهای مغازه و ستون‌های مشبک با نورپردازی ویژه.' },
                { title: 'برش و شیار حروف PVC', icon: Hammer, desc: 'خدمات تخصصی حروف برجسته برای نئون سیلیکونی.' },
                { title: 'خدمات پیشرفته CNC', icon: Settings2Icon, desc: 'برشکاری دقیق انواع متریال با دستگاه‌های روز دنیا.' }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-gray-50 dark:bg-slate-dark/80 p-8 rounded-lg clip-panel border border-gray-200 dark:border-cyan-neon/30 glow-cyan transition-all duration-300"
                >
                  <service.icon className="w-12 h-12 text-cyan-neon mb-6" />
                  <h3 className="text-xl font-bold dark:text-white mb-3">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold dark:text-white mb-4">آلبوم نمونه کارها</h2>
              <p className="text-gray-600 dark:text-gray-400">برخی از پروژه‌های فاخر اجرا شده</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'پروژه ۱: نمای پارامتریک متالیک', type: 'نمای ساختمان' },
                { title: 'پروژه ۲: تابلوی ۳بعدی چلنیوم', type: 'تابلو سازی' },
                { title: 'پروژه ۳: پترن‌های CNC توسعه نما', type: 'خدمات CNC' }
              ].map((project, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  className="group relative h-80 rounded-xl overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-800 dark:to-slate-900 border border-gray-200 dark:border-slate-700 perspective-1000 transform-3d cursor-pointer"
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10 duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center z-0">
                    <Hexagon className="w-24 h-24 text-gray-400/50 dark:text-slate-700/50" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-xs font-bold text-orange-arch mb-2 block">{project.type}</span>
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Estimator Widget */}
        <section id="estimator" className="py-24 bg-gray-50 dark:bg-slate-metallic/10 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-white dark:bg-slate-dark/90 rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-200 dark:border-cyan-neon/30 relative overflow-hidden">
               {/* Decorative background glow */}
               <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-neon/20 rounded-full blur-3xl pointer-events-none"></div>
              
              <EstimatorWidget />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-dark border-t border-gray-200 dark:border-cyan-neon/30 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Hexagon className="w-8 h-8 text-cyan-neon" />
                <span className="font-bold text-2xl dark:text-white">توسعه نما</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                طراحی و اجرای نماهای سه بعدی و پارامتریک کامپوزیت با بالاترین دقت و کیفیت.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold dark:text-white mb-6">مناطق تحت پوشش</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-5 h-5 text-cyan-neon" /> آذربایجان غربی (ارومیه و حومه)
                </li>
                <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-5 h-5 text-cyan-neon" /> استان کردستان
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold dark:text-white mb-6">تماس با ما</h4>
              <ul className="space-y-3">
                <li>
                  <a href="tel:09144850402" className="flex items-center gap-2 text-xl font-bold text-orange-arch hover:text-cyan-neon transition-colors">
                    <Phone className="w-6 h-6" /> ۰۹۱۴۴۸۵۰۴۰۲
                  </a>
                </li>
                <li className="text-gray-600 dark:text-gray-400 mt-4">
                  پاسخگویی: روزهای کاری، ساعت ۸ الی ۱۸
                </li>
              </ul>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-gray-200 dark:border-slate-800 text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} گروه معماری توسعه نما. تمامی حقوق محفوظ است.
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function Settings2Icon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <circle cx="17" cy="17" r="3" />
      <circle cx="7" cy="7" r="3" />
    </svg>
  );
}

function EstimatorWidget() {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState('');
  const [size, setSize] = useState(50);
  const [payment, setPayment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => {
    if (step === 1 && projectType) setStep(2);
    if (step === 2) setStep(3);
    if (step === 3 && payment) setStep(4);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6 glow-cyan">
          <CheckCircle className="w-10 h-10 text-emerald-500" />
        </div>
        <h3 className="text-2xl font-bold dark:text-white mb-4">درخواست شما ثبت شد!</h3>
        <p className="text-gray-600 dark:text-gray-400">تکنسین‌های ما به زودی جهت هماهنگی بازدید حضوری با شما تماس خواهند گرفت.</p>
        <button 
          onClick={() => { setStep(1); setIsSubmitted(false); setProjectType(''); setPayment(''); }}
          className="mt-8 text-cyan-neon font-medium hover:underline"
        >
          ثبت درخواست جدید
        </button>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex justify-between items-center border-b border-gray-200 dark:border-slate-700 pb-4">
        <div>
          <h3 className="text-2xl font-bold dark:text-white flex items-center gap-2">
            <Calculator className="w-6 h-6 text-cyan-neon" /> تخصیص هوشمند پروژه
          </h3>
          <p className="text-sm text-gray-500 mt-1">تخمین اولیه و ثبت بازدید</p>
        </div>
        <div className="text-gray-400 font-mono text-xl">{step} / 4</div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-medium dark:text-white mb-6">۱. نوع پروژه خود را انتخاب کنید</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['نمای ساختمان', 'تابلوی مغازه', 'خدمات CNC'].map(type => (
                <button
                  key={type}
                  onClick={() => setProjectType(type)}
                  className={`p-6 rounded-xl border-2 text-center transition-all ${projectType === type ? 'border-cyan-neon bg-cyan-neon/10 dark:bg-cyan-neon/20 glow-cyan' : 'border-gray-200 dark:border-slate-700 hover:border-cyan-neon/50'}`}
                >
                  <div className={`text-lg font-bold ${projectType === type ? 'text-cyan-600 dark:text-cyan-neon' : 'text-gray-700 dark:text-gray-300'}`}>{type}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-medium dark:text-white mb-6">۲. ابعاد تقریبی پروژه (متر مربع)</h4>
            <div className="py-8">
              <input 
                type="range" 
                min="10" max="500" 
                value={size} 
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full accent-cyan-neon h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700" 
              />
              <div className="text-center mt-6 text-3xl font-bold dark:text-white font-mono break-words">
                {size} <span className="text-lg text-gray-500 font-sans">مترمربع</span>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-medium dark:text-white mb-6">۳. شرایط پرداخت مدنظر</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['نقدی (کف قیمت)', 'شرایط چکی'].map(method => (
                <button
                  key={method}
                  onClick={() => setPayment(method)}
                  className={`p-6 rounded-xl border-2 text-center transition-all ${payment === method ? 'border-orange-arch bg-orange-100 dark:bg-orange-900/30 text-orange-arch' : 'border-gray-200 dark:border-slate-700 hover:border-orange-arch/50 text-gray-700 dark:text-gray-300'}`}
                >
                  <div className="text-lg font-bold">{method}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.form 
            key="step4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <h4 className="text-xl font-medium dark:text-white mb-6">۴. ثبت درخواست بازدید قطعی</h4>
            
            <div className="bg-gray-100 dark:bg-slate-800 p-6 rounded-xl mb-8">
              <h5 className="font-bold mb-4 dark:text-gray-300">خلاصه درخواست:</h5>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>نوع: <span className="font-bold dark:text-white">{projectType}</span></li>
                <li>متراژ تقریبی: <span className="font-bold dark:text-white">{size} مترمربع</span></li>
                <li>روش پرداخت: <span className="font-bold dark:text-white">{payment}</span></li>
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">نام و نام خانوادگی</label>
                <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-neon" placeholder="مثال: علی رضایی" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">شماره تماس (موبایل)</label>
                <input required type="tel" dir="ltr" className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-neon text-right" placeholder="0912..." />
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="mt-10 flex justify-between items-center pt-6 border-t border-gray-200 dark:border-slate-700">
        {step > 1 && step < 4 && (
          <button 
            onClick={() => setStep(step - 1)}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 flex items-center gap-1 font-medium"
          >
            مرحله قبل
          </button>
        )}
        {step === 1 && <div></div>}
        
        {step < 4 ? (
          <button 
            onClick={handleNext}
            disabled={(step === 1 && !projectType) || (step === 3 && !payment)}
            className="bg-cyan-600 dark:bg-cyan-neon text-white dark:text-slate-dark px-8 py-3 rounded-lg font-bold hover:bg-cyan-700 dark:hover:bg-cyan-glow transition-colors disabled:opacity-50 disabled:cursor-not-allowed glow-cyan mr-auto"
          >
            مرحله بعدی
          </button>
        ) : (
          <button 
            onClick={handleSubmit}
            className="bg-orange-arch text-white px-10 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors shadow-lg mr-auto"
          >
            تکمیل و ارسال درخواست
          </button>
        )}
      </div>
    </div>
  );
}
