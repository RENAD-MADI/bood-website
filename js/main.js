/* Contact form opens a pre-filled WhatsApp message; no backend submission happens. */
(() => {
  const form = document.querySelector('#contactForm');
  if(form){
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if(!form.reportValidity()) return;
      const data = new FormData(form);
      const fields = [
        ['الاسم', 'name'], ['الجهة', 'company'], ['وسيلة التواصل', 'phone'],
        ['الخدمة', 'service'], ['الاحتياج', 'details'], ['رابط المشروع', 'url'],
        ['الميزانية المتوقعة', 'budget']
      ];
      const lines = ['مرحبًا بُعد، أود مناقشة مشروعي معكم:'];
      fields.forEach(([label, key]) => {
        const value = String(data.get(key) || '').trim();
        if(value) lines.push(`${label}: ${value}`);
      });
      const url = 'https://wa.me/966552722330?text=' + encodeURIComponent(lines.join('\n'));
      const note = document.querySelector('#formNote');
      if(note) note.textContent = 'سيتم فتح واتساب برسالة جاهزة. راجعها ثم اضغط إرسال.';
      const newWindow = window.open(url,'_blank','noopener,noreferrer');
      if(!newWindow) window.location.href = url;
    });
  }
  const tocLinks = [...document.querySelectorAll('.toc-link')];
  if(tocLinks.length && 'IntersectionObserver' in window){
    const linkMap = new Map(tocLinks.map(link => [link.getAttribute('href').slice(1),link]));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
      if(visible.length){
        tocLinks.forEach(link => link.classList.remove('is-active'));
        const link = linkMap.get(visible[0].target.id);
        if(link) link.classList.add('is-active');
      }
    }, {rootMargin:'-12% 0px -68% 0px',threshold:0});
    document.querySelectorAll('.legal-section,.legal-contact').forEach(section => observer.observe(section));
  }
})();
