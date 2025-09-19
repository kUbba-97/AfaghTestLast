/*=============== SHOW/HIDE MENU ===============*/
const navMenu  = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose  = document.getElementById('nav-close');

const openMenu = () => {
  if (!navMenu) return;
  navMenu.classList.add('show-menu');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
  navMenu.setAttribute('aria-hidden', 'false');
  // منع تمرير الخلفية (اختياري)
  document.documentElement.style.overflow = 'hidden';
};

const closeMenu = () => {
  if (!navMenu) return;
  navMenu.classList.remove('show-menu');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  navMenu.setAttribute('aria-hidden', 'true');
  document.documentElement.style.overflow = '';
};

if (navToggle) {
  navToggle.addEventListener('click', openMenu);
}
if (navClose) {
  navClose.addEventListener('click', closeMenu);
}

// إغلاق القائمة عند تغيير الشاشة إلى ديسكتوب
const mql = window.matchMedia('(min-width: 1150px)');
const handleResize = e => { if (e.matches) closeMenu(); };
mql.addEventListener ? mql.addEventListener('change', handleResize)
                     : mql.addListener(handleResize);

// اغلق عند النقر على رابط داخل القائمة (موبايل)
document.addEventListener('click', (e) => {
  const link = e.target.closest('.nav__link');
  if (link && window.innerWidth < 1150) closeMenu();
});





 const tilt = document.getElementById('tilt');
    const img  = document.getElementById('prod');

    function enableTilt(){
      if (window.matchMedia('(max-width: 768px)').matches) { // موبایل
        tilt.onmousemove = null;
        tilt.onmouseleave = null;
        tilt.style.transform = 'none';
        img.style.transform = ''; // يبقى float عبر CSS
        return;
      }
      let rect;
      const setRect = () => rect = tilt.getBoundingClientRect();
      setRect(); addEventListener('resize', setRect);

      tilt.onmousemove = (e) => {
        const x = (e.clientX - rect.left) / rect.width;  // 0..1
        const y = (e.clientY - rect.top) / rect.height;  // 0..1
        const rX = (0.5 - y) * 12;  // up/down
        const rY = (x - 0.5) * 16;  // left/right
        tilt.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg)`;
        img.style.transform = `translateY(-6px) rotate(${(x-.5)*4}deg)`;
      };
      tilt.onmouseleave = () => {
        tilt.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        img.style.transform = '';
      };
    }
    enableTilt();
    addEventListener('resize', enableTilt);

    const swiper = new Swiper('.swiper', {
  // الاتجاه
  direction: 'horizontal',
  loop: true,

  // التشغيل التلقائي
  autoplay: {
    delay: 3000, // الوقت بالميلي ثانية (3000 = 3 ثواني)
    disableOnInteraction: false, // يضل يشتغل حتى لو المستخدم تحكم بالـ swiper
  },

  // Pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});



  // Copy to clipboard with micro feedback
  (function(){
    const btn = document.querySelector('.copy');
    if(!btn) return;
    btn.addEventListener('click', async (e)=>{
      const el = e.currentTarget;
      const text = el.getAttribute('data-copy') || '';
      try{
        await navigator.clipboard.writeText(text);
        const old = el.innerHTML;
        el.classList.add('copied');
        el.innerHTML = '✔ تم النسخ';
        setTimeout(()=>{ el.classList.remove('copied'); el.innerHTML = old; }, 1500);
      }catch(err){ console.warn('Copy failed', err); }
    });
  })();

  
    const btn = document.querySelector('.copy66');
  btn?.addEventListener('click', async (e)=>{
    const el = e.currentTarget;
    const text = el.getAttribute('data-copy') || '';
    try{
      await navigator.clipboard.writeText(text);
      const old = el.innerHTML;
      el.classList.add('copied66');
      el.innerHTML = '✔ تم النسخ';
      setTimeout(()=>{ el.classList.remove('copied66'); el.innerHTML = old; }, 1500);
    }catch(err){ console.warn('Copy failed', err); }
  });


  

