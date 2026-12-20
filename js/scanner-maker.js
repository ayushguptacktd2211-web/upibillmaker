// Mobile Hamburger Menu Toggle
    function toggleMobileMenu() {
      var drawer = document.getElementById('mobile-nav-drawer');
      var btn = document.getElementById('mobile-menu-btn');
      if (drawer) {
        var isHidden = drawer.classList.contains('hidden');
        if (isHidden) {
          drawer.classList.remove('hidden');
          if (btn) {
            btn.setAttribute('aria-expanded', 'true');
            btn.innerHTML = '<i data-lucide="x" id="mobile-menu-icon" class="w-5 h-5"></i>';
          }
        } else {
          drawer.classList.add('hidden');
          if (btn) {
            btn.setAttribute('aria-expanded', 'false');
            btn.innerHTML = '<i data-lucide="menu" id="mobile-menu-icon" class="w-5 h-5"></i>';
          }
        }
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      }
    }
    window.toggleMobileMenu = toggleMobileMenu;

    let currentStandeeFormat = 'standee-fmt-counter';
    let currentStandeeColor = '#7c3aed';
    let uploadedLogoData = null;

    function initStandee() {
      if (window.lucide) lucide.createIcons();
      loadStandeeConfig();
      updateStandee();
    }

    function setStandeeFormat(format) {
      currentStandeeFormat = format;
      const card = document.getElementById('standee-print-card');
      if (!card) return;

      ['standee-fmt-counter', 'standee-fmt-sticker', 'standee-fmt-minimal'].forEach(f => card.classList.remove(f));
      card.classList.add(format);

      document.querySelectorAll('.standee-fmt-btn').forEach(btn => {
        btn.classList.remove('border-2', 'border-purple-600', 'bg-purple-50/50');
        btn.classList.add('border-slate-200', 'bg-white');
      });
      const activeBtnId = {
        'standee-fmt-counter': 'btn-standee-fmt-counter',
        'standee-fmt-sticker': 'btn-standee-fmt-sticker',
        'standee-fmt-minimal': 'btn-standee-fmt-minimal'
      }[format] || 'btn-standee-fmt-counter';

      const activeBtn = document.getElementById(activeBtnId);
      if (activeBtn) {
        activeBtn.classList.remove('border-slate-200', 'bg-white');
        activeBtn.classList.add('border-2', 'border-purple-600', 'bg-purple-50/50');
      }

      applyStandeeStyles();
      updateStandee();
      saveStandeeConfig();
    }

    function setStandeeCustomColor(color, label) {
      currentStandeeColor = color;
      const colorVal = document.getElementById('standee-color-val');
      if (colorVal) colorVal.value = color;
      const picker = document.getElementById('standee-custom-color-picker');
      if (picker) picker.value = color;

      document.querySelectorAll('.standee-color-btn').forEach(btn => {
        btn.classList.remove('border-2', 'border-purple-600');
        btn.classList.add('border-slate-200');
      });
      if (window.event && window.event.currentTarget && window.event.currentTarget.classList.contains('standee-color-btn')) {
        window.event.currentTarget.classList.add('border-2', 'border-purple-600');
        window.event.currentTarget.classList.remove('border-slate-200');
      }

      applyStandeeStyles();
      saveStandeeConfig();
    }

    function applyStandeeStyles() {
      const card = document.getElementById('standee-print-card');
      const header = document.getElementById('standee-header-bg');
      const prevShopName = document.getElementById('prev-shop-name');
      if (!card || !header) return;

      if (currentStandeeFormat === 'standee-fmt-minimal') {
        card.style.borderColor = currentStandeeColor;
        header.style.background = '#ffffff';
        header.style.color = '#0f172a';
        if (prevShopName) prevShopName.style.color = currentStandeeColor;
      } else {
        card.style.borderColor = currentStandeeColor;
        header.style.background = `linear-gradient(135deg, ${currentStandeeColor}, #0f172a)`;
        header.style.color = '#ffffff';
        if (prevShopName) prevShopName.style.color = '#ffffff';
      }
    }

    function updateStandee() {
      const shopName = document.getElementById('shop-name')?.value.trim() || 'Sharma Sweets & Dairy';
      const tagline = document.getElementById('shop-tagline')?.value.trim() || 'Pure Desi Ghee Sweets & Fresh Bakery';
      const upiId = document.getElementById('shop-upi')?.value.trim() || 'sharma@demobank';
      const badgeText = document.getElementById('standee-badge-text')?.value.trim() || 'ALL UPI APPS ACCEPTED HERE';
      const modeRadio = document.querySelector('input[name="amt-mode"]:checked');
      const mode = modeRadio ? modeRadio.value : 'open';
      const fixedAmt = parseFloat(document.getElementById('fixed-amount-val')?.value) || 0;

      // Update text in standee preview
      const elShopName = document.getElementById('prev-shop-name');
      if (elShopName) elShopName.innerText = shopName;
      const elTagline = document.getElementById('prev-shop-tagline');
      if (elTagline) elTagline.innerText = tagline;
      const elUpi = document.getElementById('prev-shop-upi');
      if (elUpi) elUpi.innerText = upiId;
      const elBadge = document.getElementById('prev-standee-badge');
      if (elBadge) elBadge.innerText = badgeText;

      // Element visibility toggles
      const showTagline = document.getElementById('toggle-standee-tagline')?.checked !== false;
      const showLogos = document.getElementById('toggle-standee-logos')?.checked !== false;
      const showUpi = document.getElementById('toggle-standee-upi')?.checked !== false;
      const showFooter = document.getElementById('toggle-standee-footer')?.checked !== false;

      if (elTagline) elTagline.style.display = showTagline ? 'block' : 'none';
      const elLogos = document.getElementById('prev-app-logos-bar');
      if (elLogos) elLogos.style.display = showLogos ? 'flex' : 'none';
      const elUpiBox = document.getElementById('prev-shop-upi-box');
      if (elUpiBox) elUpiBox.style.display = showUpi ? 'block' : 'none';
      const elFooter = document.getElementById('prev-standee-footer');
      if (elFooter) elFooter.style.display = showFooter ? 'flex' : 'none';

      // Update Amount Badge & UPI URL
      const amtBadge = document.getElementById('standee-amount-badge');
      const fixedAmtBox = document.getElementById('fixed-amt-box');
      let upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(shopName.substring(0, 25))}&cu=INR`;

      if (mode === 'fixed' && fixedAmt > 0) {
        if (fixedAmtBox) fixedAmtBox.classList.remove('hidden');
        if (amtBadge) amtBadge.innerHTML = `<span class="text-[11px] uppercase tracking-wider block text-slate-500 font-sans font-semibold">Fixed Amount</span><span class="text-2xl text-purple-700 font-black">₹${fixedAmt.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>`;
        upiUrl += `&am=${fixedAmt}&tn=${encodeURIComponent('Payment to ' + shopName.substring(0, 15))}`;
      } else {
        if (fixedAmtBox) fixedAmtBox.classList.add('hidden');
        if (amtBadge) amtBadge.innerHTML = `<span>Scan to Pay Any Amount</span>`;
      }

      // Generate High-Res QR Code
      const qrContainer = document.getElementById('standee-qrcode');
      if (qrContainer) {
        qrContainer.innerHTML = '';
        const qrSize = currentStandeeFormat === 'standee-fmt-sticker' ? 176 : 208;
        qrContainer.style.width = qrSize + 'px';
        qrContainer.style.height = qrSize + 'px';
        let qrRendered = false;
        if (typeof QRCode !== 'undefined') {
          try {
            new QRCode(qrContainer, {
              text: upiUrl,
              width: qrSize,
              height: qrSize,
              colorDark: '#0f172a',
              colorLight: '#ffffff',
              correctLevel: QRCode.CorrectLevel.H
            });
            qrRendered = true;
          } catch (e) {
            console.warn('QRCode JS error:', e);
          }
        }

        if (!qrRendered || !qrContainer.hasChildNodes()) {
          const fallbackImg = document.createElement('img');
          fallbackImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=' + qrSize + 'x' + qrSize + '&data=' + encodeURIComponent(upiUrl);
          fallbackImg.alt = 'UPI QR Code';
          fallbackImg.className = 'w-full h-full object-contain mx-auto';
          qrContainer.appendChild(fallbackImg);
        }
      }

      // Update Branding (Always Visible)
      const prevBranding = document.getElementById('prev-branding');
      if (prevBranding) {
        prevBranding.style.display = 'block';
      }

      applyStandeeStyles();
      saveStandeeConfig();
      if (window.lucide) lucide.createIcons();
    }

    function saveStandeeConfig() {
      try {
        const config = {
          format: currentStandeeFormat,
          color: currentStandeeColor,
          badgeText: document.getElementById('standee-badge-text')?.value || 'ALL UPI APPS ACCEPTED HERE',
          showTagline: document.getElementById('toggle-standee-tagline')?.checked !== false,
          showLogos: document.getElementById('toggle-standee-logos')?.checked !== false,
          showUpi: document.getElementById('toggle-standee-upi')?.checked !== false,
          showFooter: document.getElementById('toggle-standee-footer')?.checked !== false
        };
        localStorage.setItem('upibill_standee_config', JSON.stringify(config));
      } catch(e) {}
    }

    function loadStandeeConfig() {
      try {
        const saved = localStorage.getItem('upibill_standee_config');
        if (saved) {
          const config = JSON.parse(saved);
          if (config.format) setStandeeFormat(config.format);
          if (config.color) setStandeeCustomColor(config.color, 'Custom');
          if (config.badgeText && document.getElementById('standee-badge-text')) {
            document.getElementById('standee-badge-text').value = config.badgeText;
          }
          if (config.showTagline !== undefined && document.getElementById('toggle-standee-tagline')) {
            document.getElementById('toggle-standee-tagline').checked = config.showTagline;
          }
          if (config.showLogos !== undefined && document.getElementById('toggle-standee-logos')) {
            document.getElementById('toggle-standee-logos').checked = config.showLogos;
          }
          if (config.showUpi !== undefined && document.getElementById('toggle-standee-upi')) {
            document.getElementById('toggle-standee-upi').checked = config.showUpi;
          }
          if (config.showFooter !== undefined && document.getElementById('toggle-standee-footer')) {
            document.getElementById('toggle-standee-footer').checked = config.showFooter;
          }
        }
      } catch(e) {}
    }

    // Logo Upload Handling
    const logoFileInput = document.getElementById('logo-file');
    if (logoFileInput) {
      logoFileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function(evt) {
            uploadedLogoData = evt.target.result;
            document.getElementById('card-logo-wrapper').innerHTML = `<img src="${uploadedLogoData}" alt="Shop Logo" class="max-h-full max-w-full object-contain">`;
            document.getElementById('standee-logo-box').innerHTML = `<img src="${uploadedLogoData}" alt="Uploaded" class="max-h-full max-w-full object-contain">`;
            document.getElementById('btn-del-logo').classList.remove('hidden');
          };
          reader.readAsDataURL(file);
        }
      });
    }

    const btnDelLogo = document.getElementById('btn-del-logo');
    if (btnDelLogo) {
      btnDelLogo.addEventListener('click', function() {
        uploadedLogoData = null;
        if (logoFileInput) logoFileInput.value = '';
        document.getElementById('card-logo-wrapper').innerHTML = `<svg class="w-8 h-8 text-purple-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>`;
        document.getElementById('standee-logo-box').innerHTML = `<i data-lucide="upload" class="w-5 h-5 text-slate-400"></i>`;
        this.classList.add('hidden');
        if (window.lucide) lucide.createIcons();
      });
    }

    // Sample & Clear functions
    function loadStandeeSampleData() {
      if (document.getElementById('shop-name')) document.getElementById('shop-name').value = 'Sharma Sweets & Dairy';
      if (document.getElementById('shop-tagline')) document.getElementById('shop-tagline').value = 'Pure Desi Ghee Sweets & Fresh Bakery';
      if (document.getElementById('shop-upi')) document.getElementById('shop-upi').value = 'sharma@demobank';
      if (document.getElementById('mode-open')) document.getElementById('mode-open').checked = true;
      if (document.getElementById('fixed-amount-val')) document.getElementById('fixed-amount-val').value = '150';
      if (document.getElementById('standee-badge-text')) {
        document.getElementById('standee-badge-text').value = 'ALL UPI APPS ACCEPTED HERE';
      }
      if (document.getElementById('toggle-standee-tagline')) document.getElementById('toggle-standee-tagline').checked = true;
      if (document.getElementById('toggle-standee-logos')) document.getElementById('toggle-standee-logos').checked = true;
      if (document.getElementById('toggle-standee-upi')) document.getElementById('toggle-standee-upi').checked = true;
      if (document.getElementById('toggle-standee-footer')) document.getElementById('toggle-standee-footer').checked = true;
      setStandeeFormat('standee-fmt-counter');
      setStandeeCustomColor('#7c3aed', 'PhonePe Purple');
      updateStandee();
    }

    function clearStandeeForm() {
      if (document.getElementById('shop-name')) document.getElementById('shop-name').value = '';
      if (document.getElementById('shop-tagline')) document.getElementById('shop-tagline').value = '';
      if (document.getElementById('shop-upi')) document.getElementById('shop-upi').value = '';
      if (document.getElementById('fixed-amount-val')) document.getElementById('fixed-amount-val').value = '';
      if (document.getElementById('standee-badge-text')) {
        document.getElementById('standee-badge-text').value = 'ALL UPI APPS ACCEPTED HERE';
      }
      try {
        localStorage.removeItem('upibill_standee_config');
      } catch(e) {}
      updateStandee();
    }

    // Combined filename generator: [Shopkeeper]_Standee_UPIBillMaker.[ext]
    function getStandeeCombinedFilename(ext = 'png') {
      const cleanPart = (str, fallback = '') => {
        if (!str) return fallback;
        const cleaned = str.trim()
          .replace(/[^\w\d\s-]/gi, '')
          .replace(/[\s-]+/g, '_')
          .replace(/^_+|_+$/g, '');
        return cleaned || fallback;
      };

      const shop = cleanPart(document.getElementById('shop-name')?.value || document.getElementById('prev-shop-name')?.innerText, 'Store');
      const base = `${shop}_Standee_UPIBillMaker`;
      return ext ? `${base}.${ext.replace(/^\./, '')}` : base;
    }

    // Download Standee PNG
    async function downloadStandeePNG() {
      const card = document.getElementById('standee-print-card');
      if (!card) return;

      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating...</span>`;
      }

      try {
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready; } catch(e) {}
        }

        const canvas = await html2canvas(card, {
          scale: 3,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          onclone: (clonedDoc) => {
            const origQr = document.getElementById('standee-qrcode');
            const cloneQr = clonedDoc.getElementById('standee-qrcode');
            if (origQr && cloneQr) {
              const origCanvas = origQr.querySelector('canvas');
              const origImg = origQr.querySelector('img');
              if (origCanvas) {
                cloneQr.innerHTML = '';
                const newCvs = clonedDoc.createElement('canvas');
                newCvs.width = origCanvas.width;
                newCvs.height = origCanvas.height;
                const ctx = newCvs.getContext('2d');
                ctx.drawImage(origCanvas, 0, 0);
                newCvs.style.display = 'block';
                newCvs.style.margin = '0 auto';
                cloneQr.appendChild(newCvs);
              } else if (origImg) {
                cloneQr.innerHTML = '';
                const newImg = clonedDoc.createElement('img');
                newImg.src = origImg.src;
                newImg.style.width = '208px';
                newImg.style.height = '208px';
                newImg.style.display = 'block';
                newImg.style.margin = '0 auto';
                cloneQr.appendChild(newImg);
              }
            }
          }
        });

        const filename = getStandeeCombinedFilename('png');
        const a = document.createElement('a');
        a.download = filename;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); }, 1000);
      } catch (err) {
        console.error('Download error:', err);
        printStandee();
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    // Download Standee PDF (High-Resolution A4 Centered)
    async function downloadStandeePDF() {
      const card = document.getElementById('standee-print-card');
      if (!card) return;

      if (!window.jspdf || !window.jspdf.jsPDF) {
        printStandee();
        return;
      }

      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating PDF...</span>`;
      }

      try {
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready; } catch(e) {}
        }

        const canvas = await html2canvas(card, {
          scale: 3,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          onclone: (clonedDoc) => {
            const origQr = document.getElementById('standee-qrcode');
            const cloneQr = clonedDoc.getElementById('standee-qrcode');
            if (origQr && cloneQr) {
              const origCanvas = origQr.querySelector('canvas');
              const origImg = origQr.querySelector('img');
              if (origCanvas) {
                cloneQr.innerHTML = '';
                const newCvs = clonedDoc.createElement('canvas');
                newCvs.width = origCanvas.width;
                newCvs.height = origCanvas.height;
                const ctx = newCvs.getContext('2d');
                ctx.drawImage(origCanvas, 0, 0);
                newCvs.style.display = 'block';
                newCvs.style.margin = '0 auto';
                cloneQr.appendChild(newCvs);
              } else if (origImg) {
                cloneQr.innerHTML = '';
                const newImg = clonedDoc.createElement('img');
                newImg.src = origImg.src;
                newImg.style.width = '208px';
                newImg.style.height = '208px';
                newImg.style.display = 'block';
                newImg.style.margin = '0 auto';
                cloneQr.appendChild(newImg);
              }
            }
          }
        });

        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();   // 210mm
        const pdfHeight = pdf.internal.pageSize.getHeight(); // 297mm

        const targetW = 150; // 150mm width centered on A4
        const targetH = (canvas.height * targetW) / canvas.width;
        const maxH = pdfHeight - 24;

        let finalW = targetW;
        let finalH = targetH;
        if (finalH > maxH) {
          const scale = maxH / finalH;
          finalW *= scale;
          finalH = maxH;
        }

        const xOffset = (pdfWidth - finalW) / 2;
        const yOffset = Math.max(12, (pdfHeight - finalH) / 2);

        pdf.addImage(imgData, 'PNG', xOffset, yOffset, finalW, finalH, undefined, 'FAST');
        const filename = getStandeeCombinedFilename('pdf');
        pdf.save(filename);
      } catch (err) {
        console.error('Standee PDF error:', err);
        printStandee();
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    function printStandee() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const origTitle = document.title;
      try {
        document.title = getStandeeCombinedFilename('');
      } catch (e) {}

      window.scrollTo(0, 0);

      const restoreTitle = () => {
        window.removeEventListener('focus', restoreTitle);
        window.removeEventListener('touchstart', restoreTitle);
        window.removeEventListener('pointerdown', restoreTitle);
        setTimeout(() => {
          document.title = origTitle;
        }, 800);
      };

      setTimeout(() => {
        window.addEventListener('focus', restoreTitle, { once: true });
        window.addEventListener('touchstart', restoreTitle, { once: true });
        window.addEventListener('pointerdown', restoreTitle, { once: true });
      }, 1500);

      setTimeout(() => {
        window.print();
      }, 80);
    }

    // Attach listeners
    document.querySelectorAll('#col-form input').forEach(i => {
      i.addEventListener('input', updateStandee);
      i.addEventListener('change', updateStandee);
    });
    document.querySelectorAll('input[name="amt-mode"]').forEach(r => r.addEventListener('change', updateStandee));

    // Dynamic Direction for Floating Button (View Standee vs Edit Form)
    function updateStandeeFloatingBtnState() {
      const floatBtn = document.getElementById('floating-view-btn');
      const floatText = document.getElementById('floating-view-text');
      const floatIcon = document.getElementById('floating-view-icon');
      if (!floatBtn) return;

      const previewEl = document.getElementById('col-preview');
      if (!previewEl) return;

      const rect = previewEl.getBoundingClientRect();
      const isPreviewVisible = rect.top < (window.innerHeight * 0.6) && rect.bottom > 200;

      if (isPreviewVisible) {
        floatBtn.setAttribute('href', '#col-form');
        if (floatText) floatText.innerText = 'Edit Details ↓';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'edit-3');
          if (window.lucide) lucide.createIcons();
        }
      } else {
        floatBtn.setAttribute('href', '#col-preview');
        if (floatText) floatText.innerText = 'Live Preview ↑';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'eye');
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    // Auto-hide floating button when typing in inputs on mobile
    document.addEventListener('focusin', (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) {
        document.body.classList.add('input-is-focused');
      }
    });

    document.addEventListener('focusout', (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) {
        document.body.classList.remove('input-is-focused');
      }
    });

    function openStandeeCustomTemplateModal() {
      const modal = document.getElementById('standee-custom-template-modal');
      if (modal) {
        modal.classList.remove('hidden');
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      }
    }

    function closeStandeeCustomTemplateModal() {
      const modal = document.getElementById('standee-custom-template-modal');
      if (modal) modal.classList.add('hidden');
    }

    window.addEventListener('scroll', updateStandeeFloatingBtnState, { passive: true });

    window.addEventListener('DOMContentLoaded', () => {
      initStandee();
      updateStandeeFloatingBtnState();
    });
