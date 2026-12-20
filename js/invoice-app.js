let qrCodeInstance = null;
    let savedLogoBase64 = null;
    let currentTemplate = 'shop';
    let currentInvoiceFormat = 'format-shop-a4';
    let currentBillMode = 'simple';

    const allFormatClasses = [
      'format-shop-a4', 'format-shop-counter', 'format-shop-corporate',
      'format-med-chemist', 'format-med-hospital', 'format-med-lab',
      'format-rest-thermal', 'format-rest-dining', 'format-rest-taxinv',
      'format-hotel-resort', 'format-hotel-homestay', 'format-hotel-express',
      'format-rent-hra', 'format-rent-monthly', 'format-rent-commercial',
      'format-tuition-coaching', 'format-tuition-tutor', 'format-tuition-school',
      'format-modern', 'format-classic', 'format-executive', 'format-minimal'
    ];

    const formatDetails = {
      // 1. Retail & Shop
      'format-shop-a4': {
        docType: 'TAX INVOICE',
        subtitle: '(Issued under Section 31 of CGST Act, 2017 • Original for Recipient)'
      },
      'format-shop-counter': {
        docType: 'RETAIL CASH MEMO',
        subtitle: '(Retail Store Counter Sales Memo • Non-Credit Cash Voucher)'
      },
      'format-shop-corporate': {
        docType: 'COMMERCIAL TRADE INVOICE',
        subtitle: '(Corporate B2B Trade & Goods Supply Invoice • Triplicate Copy)'
      },

      // 2. Medical & Pharmacy
      'format-med-chemist': {
        docType: 'PHARMACY TAX INVOICE',
        subtitle: '(Retail Chemist Cash Memo • Regd. Under D&C Act 1940 & Rules • Schedule H/H1)'
      },
      'format-med-hospital': {
        docType: 'HOSPITAL & OPD CONSULTATION BILL',
        subtitle: '(Patient OPD Consultation & Clinical Healthcare Services Memo)'
      },
      'format-med-lab': {
        docType: 'PATHOLOGY & DIAGNOSTIC LAB RECEIPT',
        subtitle: '(Medical Diagnostic Tests & Clinical Pathology Investigation Slip)'
      },

      // 3. Restaurant & Dining
      'format-rest-thermal': {
        docType: 'RESTAURANT CASH MEMO',
        subtitle: '(Dining & FSSAI Compliant Food Services Memo • Original Customer Copy)'
      },
      'format-rest-dining': {
        docType: 'DINING GUEST CHECK',
        subtitle: '(Table Service & FSSAI Compliant Food Services Folio)'
      },
      'format-rest-taxinv': {
        docType: 'RESTAURANT TAX INVOICE',
        subtitle: '(Issued under Section 31 of CGST Act • Food Services SAC 9963)'
      },

      // 4. Hotel & Stay
      'format-hotel-resort': {
        docType: 'HOTEL GUEST FOLIO & TAX INVOICE',
        subtitle: '(Guest Stay Invoice • SAC 9963 • Luxury Accommodations)'
      },
      'format-hotel-homestay': {
        docType: 'GUEST HOUSE & HOMESTAY RECEIPT',
        subtitle: '(Homestay Lodging & Room Stay Voucher)'
      },
      'format-hotel-express': {
        docType: 'EXPRESS LODGING CHECKOUT MEMO',
        subtitle: '(Short Stay / Express Lodging Cash Receipt)'
      },

      // 5. Rent (HRA)
      'format-rent-hra': {
        docType: 'HOUSE RENT RECEIPT (HRA EXEMPTION)',
        subtitle: '(Official Proof for Claiming HRA Exemption u/s 10(13A) of Income Tax Act)'
      },
      'format-rent-monthly': {
        docType: 'MONTHLY HOUSE RENT VOUCHER',
        subtitle: '(Landlord Tenancy Rent Payment Confirmation Voucher)'
      },
      'format-rent-commercial': {
        docType: 'COMMERCIAL LEASE & RENT INVOICE',
        subtitle: '(Commercial Property Office/Shop Lease Invoice with GST & TDS Notes)'
      },

      // 6. Tuition Fee
      'format-tuition-coaching': {
        docType: 'COACHING & TUITION FEE RECEIPT',
        subtitle: '(Official Coaching Academy / Institute Monthly Fee Receipt)'
      },
      'format-tuition-tutor': {
        docType: 'PRIVATE HOME TUTOR FEE VOUCHER',
        subtitle: '(Home Tuition / Personal Academic Coaching Fee Slip)'
      },
      'format-tuition-school': {
        docType: 'INSTITUTE / TERM FEE RECEIPT',
        subtitle: '(Academic Term / Semester Fee Receipt • Student Copy)'
      }
    };

    try {
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    } catch(e) {}

    // Mobile Hamburger Menu Drawer Toggle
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


    try {
      const now = new Date();
      const yr = now.getFullYear();
      const mo = String(now.getMonth() + 1).padStart(2, '0');
      const da = String(now.getDate()).padStart(2, '0');
      const dateInp = document.getElementById('invoice-date');
      if (dateInp) {
        dateInp.value = `${yr}-${mo}-${da}`;
      }
    } catch(e) {}
    
    function formatDateDisplay(dateStr) {
      if (!dateStr) return '';
      try {
        const parts = String(dateStr).trim().split('-');
        if (parts.length === 3) {
          const yr = parseInt(parts[0], 10);
          const mo = parseInt(parts[1], 10) - 1;
          const da = parseInt(parts[2], 10);
          const d = new Date(yr, mo, da);
          if (!isNaN(d.getTime())) {
            return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
          }
        }
        const d = new Date(dateStr);
        if (!isNaN(d.getTime())) {
          return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        }
      } catch(e) {}
      return String(dateStr);
    }

    // Toggle GST fields
    const enableGstBox = document.getElementById('enable-gst');
    if (enableGstBox) {
      enableGstBox.addEventListener('change', function(e) {
        const active = e.target.checked;
        const wrapper = document.getElementById('gst-fields-wrapper');
        const indicator = document.getElementById('gst-indicator');
        const docTypeBadge = document.getElementById('prev-doc-type');
        const sellerGstBox = document.getElementById('prev-seller-gstin-box');
        const thHsn = document.getElementById('th-hsn');

        if (active) {
          if (wrapper) wrapper.classList.remove('hidden');
          if (indicator) {
            indicator.innerText = 'GST Active';
            indicator.className = 'text-[10px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded';
          }
          if (docTypeBadge) {
            const fmt = formatDetails[currentInvoiceFormat];
            docTypeBadge.innerText = fmt ? fmt.docType : 'TAX INVOICE';
          }
          if (sellerGstBox) sellerGstBox.classList.remove('hidden');
          if (thHsn) thHsn.classList.remove('hidden');
        } else {
          if (wrapper) wrapper.classList.add('hidden');
          if (indicator) {
            indicator.innerText = 'Non-GST Mode';
            indicator.className = 'text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded';
          }
          if (docTypeBadge) {
            if (currentTemplate === 'shop') {
              docTypeBadge.innerText = 'RETAIL CASH MEMO';
            } else {
              const fmt = formatDetails[currentInvoiceFormat];
              docTypeBadge.innerText = fmt ? fmt.docType : 'RETAIL CASH MEMO';
            }
          }
          if (sellerGstBox) sellerGstBox.classList.add('hidden');
          if (thHsn) thHsn.classList.add('hidden');
        }
        updateInvoice();
      });
    }

    // Official GST State Code Map (01 to 38, 97)
    const GST_STATE_MAP = {
      '01': '01 - Jammu & Kashmir',
      '02': '02 - Himachal Pradesh',
      '03': '03 - Punjab',
      '04': '04 - Chandigarh',
      '05': '05 - Uttarakhand',
      '06': '06 - Haryana',
      '07': '07 - Delhi',
      '08': '08 - Rajasthan',
      '09': '09 - Uttar Pradesh',
      '10': '10 - Bihar',
      '11': '11 - Sikkim',
      '12': '12 - Arunachal Pradesh',
      '13': '13 - Nagaland',
      '14': '14 - Manipur',
      '15': '15 - Mizoram',
      '16': '16 - Tripura',
      '17': '17 - Meghalaya',
      '18': '18 - Assam',
      '19': '19 - West Bengal',
      '20': '20 - Jharkhand',
      '21': '21 - Odisha',
      '22': '22 - Chhattisgarh',
      '23': '23 - Madhya Pradesh',
      '24': '24 - Gujarat',
      '26': '26 - Dadra & Nagar Haveli and Daman & Diu',
      '27': '27 - Maharashtra',
      '29': '29 - Karnataka',
      '30': '30 - Goa',
      '31': '31 - Lakshadweep',
      '32': '32 - Kerala',
      '33': '33 - Tamil Nadu',
      '34': '34 - Puducherry',
      '35': '35 - Andaman & Nicobar Islands',
      '36': '36 - Telangana',
      '37': '37 - Andhra Pradesh',
      '38': '38 - Ladakh',
      '97': '97 - Other Territory'
    };

    function getEffectiveSellerState() {
      const manualWrap = document.getElementById('seller-state-manual-wrapper');
      const customInp = document.getElementById('seller-state-custom');
      const selectEl = document.getElementById('seller-state');

      if (manualWrap && !manualWrap.classList.contains('hidden') && customInp && customInp.value.trim()) {
        return customInp.value.trim();
      }
      if (selectEl && selectEl.value && selectEl.value !== '__custom__') {
        return selectEl.value;
      }
      if (customInp && customInp.value.trim()) {
        return customInp.value.trim();
      }
      return '07 - Delhi';
    }

    function setEffectiveSellerState(stateVal) {
      if (!stateVal) return;
      const selectEl = document.getElementById('seller-state');
      const manualWrap = document.getElementById('seller-state-manual-wrapper');
      const selectWrap = document.getElementById('seller-state-select-wrapper');
      const customInp = document.getElementById('seller-state-custom');
      const toggleText = document.getElementById('seller-state-toggle-text');

      let matched = false;
      if (selectEl) {
        const cleanVal = stateVal.trim().toLowerCase();
        for (let i = 0; i < selectEl.options.length; i++) {
          const optVal = selectEl.options[i].value.toLowerCase();
          const optText = selectEl.options[i].text.toLowerCase();
          if (optVal === cleanVal || optText === cleanVal || optVal.startsWith(cleanVal) || cleanVal.startsWith(optVal)) {
            selectEl.selectedIndex = i;
            matched = true;
            break;
          }
        }
      }

      if (matched) {
        if (selectWrap) selectWrap.classList.remove('hidden');
        if (manualWrap) manualWrap.classList.add('hidden');
        if (toggleText) toggleText.innerText = '✍️ Type Manually';
      } else {
        if (customInp) customInp.value = stateVal;
        if (selectWrap) selectWrap.classList.add('hidden');
        if (manualWrap) manualWrap.classList.remove('hidden');
        if (toggleText) toggleText.innerText = '📋 Choose from List';
      }
      if (typeof updateInvoice === 'function') updateInvoice();
    }

    function toggleSellerStateMode(forceManual) {
      const selectWrap = document.getElementById('seller-state-select-wrapper');
      const manualWrap = document.getElementById('seller-state-manual-wrapper');
      const toggleText = document.getElementById('seller-state-toggle-text');
      const customInp = document.getElementById('seller-state-custom');
      const selectEl = document.getElementById('seller-state');

      const isCurrentlyManual = manualWrap && !manualWrap.classList.contains('hidden');
      const willBeManual = (forceManual !== undefined) ? forceManual : !isCurrentlyManual;

      if (willBeManual) {
        if (selectWrap) selectWrap.classList.add('hidden');
        if (manualWrap) manualWrap.classList.remove('hidden');
        if (toggleText) toggleText.innerText = '📋 Choose from List';
        if (customInp && !customInp.value && selectEl && selectEl.value && selectEl.value !== '__custom__') {
          customInp.value = selectEl.value;
        }
        if (customInp) customInp.focus();
      } else {
        if (manualWrap) manualWrap.classList.add('hidden');
        if (selectWrap) selectWrap.classList.remove('hidden');
        if (toggleText) toggleText.innerText = '✍️ Type Manually';
        if (selectEl && selectEl.value === '__custom__') {
          selectEl.value = '07 - Delhi';
        }
      }
      if (typeof updateInvoice === 'function') updateInvoice();
      if (typeof saveBusinessToLocal === 'function') saveBusinessToLocal();
    }

    function handleSellerStateSelect(val) {
      if (val === '__custom__') {
        toggleSellerStateMode(true);
      } else {
        if (typeof updateInvoice === 'function') updateInvoice();
        if (typeof saveBusinessToLocal === 'function') saveBusinessToLocal();
      }
    }

    // Auto-Uppercase GSTIN Inputs & Auto-Detect State Code
    const sellerGstinInp = document.getElementById('seller-gstin');
    if (sellerGstinInp) {
      sellerGstinInp.addEventListener('input', function() {
        this.value = this.value.toUpperCase();
        const code = this.value.trim().substring(0, 2);
        if (GST_STATE_MAP[code]) {
          const matched = GST_STATE_MAP[code];
          const selectEl = document.getElementById('seller-state');
          const manualWrap = document.getElementById('seller-state-manual-wrapper');
          if (selectEl && manualWrap && manualWrap.classList.contains('hidden')) {
            selectEl.value = matched;
            if (typeof updateInvoice === 'function') updateInvoice();
          }
        }
      });
    }

    const sellerCustomStateInp = document.getElementById('seller-state-custom');
    if (sellerCustomStateInp) {
      sellerCustomStateInp.addEventListener('input', function() {
        if (typeof updateInvoice === 'function') updateInvoice();
        if (typeof saveBusinessToLocal === 'function') saveBusinessToLocal();
      });
    }

    const buyerGstinInp = document.getElementById('buyer-gstin');
    if (buyerGstinInp) {
      buyerGstinInp.addEventListener('input', function() {
        this.value = this.value.toUpperCase();
      });
    }

    function escapeHtmlAttr(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    function createItemRow(desc = '', hsn = '', qty = '1', price = '0') {
      const div = document.createElement('div');
      div.className = 'item-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
      div.innerHTML = `
        <div class="sm:col-span-5 flex items-center gap-1.5">
          <div class="flex-1 min-w-0">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Item / Service Name</label>
            <input type="text" class="item-desc w-full text-sm px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="Item / Service description" value="${escapeHtmlAttr(desc)}">
          </div>
          <button type="button" class="btn-remove-item sm:hidden text-slate-400 hover:text-rose-600 p-2 mt-3.5 rounded-md hover:bg-rose-50 cursor-pointer" title="Delete Item">
            <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
          </button>
        </div>
        <div class="grid grid-cols-3 gap-2 sm:contents">
          <div class="min-w-0 sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">HSN/SAC</label>
            <input type="text" class="item-hsn w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-center font-mono bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="HSN" value="${escapeHtmlAttr(hsn)}">
          </div>
          <div class="min-w-0 sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Quantity</label>
            <input type="number" min="1" class="item-qty w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-center bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="Qty" value="${qty}">
          </div>
          <div class="min-w-0 sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Price (₹)</label>
            <input type="number" min="0" step="any" class="item-price w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-right font-mono bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="Price (₹)" value="${price}">
          </div>
        </div>
        <div class="hidden sm:block sm:col-span-1 text-center">
          <button type="button" class="btn-remove-item text-slate-400 hover:text-rose-600 p-1 cursor-pointer" title="Delete Item">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `;
      return div;
    }

    // Comprehensive Auto-Save Draft
    let autosaveDebounceTimer = null;
    function triggerAutoSave() {
      showAutosaveStatus('saving');
      if (autosaveDebounceTimer) clearTimeout(autosaveDebounceTimer);
      autosaveDebounceTimer = setTimeout(() => {
        saveFullBillDraft();
      }, 350);
    }

    function showAutosaveStatus(state) {
      const badge = document.getElementById('draft-autosave-badge');
      const text = document.getElementById('draft-autosave-text');
      if (!badge || !text) return;
      if (state === 'saving') {
        badge.className = 'text-amber-700 font-semibold bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 flex items-center gap-1 transition-all';
        text.innerText = 'Saving...';
      } else {
        badge.className = 'text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 transition-all';
        text.innerText = 'Auto-Saved Locally';
      }
    }

    function saveFullBillDraft() {
      try {
        const items = [];
        document.querySelectorAll('.item-row').forEach(row => {
          const desc = row.querySelector('.item-desc')?.value || '';
          const hsn = row.querySelector('.item-hsn')?.value || '';
          const qty = row.querySelector('.item-qty')?.value || '1';
          const price = row.querySelector('.item-price')?.value || '0';
          items.push({ desc, hsn, qty, price });
        });

        const draft = {
          template: (typeof currentTemplate !== 'undefined' ? currentTemplate : 'shop'),
          format: (typeof currentInvoiceFormat !== 'undefined' ? currentInvoiceFormat : 'format-shop-a4'),
          creationMode: (typeof currentBillMode !== 'undefined' ? currentBillMode : (localStorage.getItem('upibill_creation_mode') || 'simple')),
          seller: {
            name: document.getElementById('seller-name')?.value || '',
            tagline: document.getElementById('seller-tagline')?.value || '',
            phone: document.getElementById('seller-phone')?.value || '',
            address: document.getElementById('seller-address')?.value || '',
            upi: document.getElementById('seller-upi')?.value || '',
            bankName: document.getElementById('seller-bank-name')?.value || '',
            bankAcc: document.getElementById('seller-bank-acc')?.value || '',
            bankIfsc: document.getElementById('seller-bank-ifsc')?.value || '',
            gstin: document.getElementById('seller-gstin')?.value || '',
            state: (typeof getEffectiveSellerState === 'function') ? getEffectiveSellerState() : (document.getElementById('seller-state')?.value || '07 - Delhi'),
            signatory: document.getElementById('signatory-name')?.value || '',
            isGst: !!document.getElementById('enable-gst')?.checked,
            taxRate: document.getElementById('tax-rate')?.value || '18',
            enableQr: document.getElementById('enable-upi-qr') ? document.getElementById('enable-upi-qr').checked : true,
            enableBranding: true,
            logo: (typeof savedLogoBase64 !== 'undefined' && savedLogoBase64 ? savedLogoBase64 : '')
          },
          invoice: {
            number: document.getElementById('invoice-no')?.value || '',
            date: document.getElementById('invoice-date')?.value || '',
            time: document.getElementById('invoice-time')?.value || '',
            status: document.getElementById('bill-status')?.value || 'online',
            notes: document.getElementById('invoice-notes')?.value || '',
            discount: document.getElementById('discount-amt')?.value || '0',
            discountType: (typeof currentDiscountType !== 'undefined' ? currentDiscountType : 'flat'),
            supplyState: document.getElementById('supply-state')?.value || 'intra'
          },
          client: {
            name: document.getElementById('client-name')?.value || '',
            phone: document.getElementById('client-phone')?.value || '',
            aadhaar: document.getElementById('client-aadhaar')?.value || '',
            gstin: document.getElementById('buyer-gstin')?.value || ''
          },
          industryFields: {},
          items: items,
          updatedAt: Date.now()
        };

        const indIds = [
          'tpl-dl-no', 'tpl-doctor-name', 'tpl-patient-meta', 'tpl-rx-ref',
          'tpl-table-no', 'tpl-kot-no', 'tpl-server-name',
          'tpl-room-no', 'tpl-guest-id', 'tpl-checkin', 'tpl-checkout',
          'tpl-landlord-pan', 'tpl-rent-period', 'tpl-rent-address',
          'tpl-student-roll', 'tpl-course', 'tpl-tuition-month'
        ];
        indIds.forEach(id => {
          const el = document.getElementById(id);
          if (el) draft.industryFields[id] = el.value;
        });

        try {
          localStorage.setItem('upibill_full_draft_v1', JSON.stringify(draft));
        } catch (storageErr) {
          if (draft.seller && draft.seller.logo) {
            draft.seller.logo = '';
            localStorage.setItem('upibill_full_draft_v1', JSON.stringify(draft));
          } else {
            console.warn('Storage quota exceeded:', storageErr);
          }
        }

        showAutosaveStatus('saved');
        return true;
      } catch(e) {
        console.error('saveFullBillDraft failed:', e);
        return false;
      }
    }

    function loadFullBillDraft() {
      try {
        const raw = localStorage.getItem('upibill_full_draft_v1');
        if (!raw) return false;
        const draft = JSON.parse(raw);
        if (!draft || !draft.seller) return false;

        const setVal = (id, val) => {
          const el = document.getElementById(id);
          if (el && val !== undefined && val !== null) el.value = val;
        };

        // 1. Template
        if (draft.template) {
          currentTemplate = draft.template;
          const themeColors = {
            shop: 'text-white bg-brand-600 border-brand-700 shadow-sm font-bold',
            medical: 'text-white bg-teal-600 border-teal-700 shadow-sm font-bold',
            restaurant: 'text-white bg-orange-600 border-orange-700 shadow-sm font-bold',
            hotel: 'text-white bg-indigo-600 border-indigo-700 shadow-sm font-bold',
            rent: 'text-white bg-emerald-600 border-emerald-700 shadow-sm font-bold',
            tuition: 'text-white bg-blue-600 border-blue-700 shadow-sm font-bold'
          };
          ['shop', 'medical', 'restaurant', 'hotel', 'rent', 'tuition'].forEach(t => {
            const btn = document.getElementById(`tab-tpl-${t}`);
            if (!btn) return;
            if (t === draft.template) {
              btn.className = `tpl-btn w-full py-2 px-1 sm:px-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 text-center text-[11px] sm:text-xs ${themeColors[t] || themeColors.shop}`;
            } else {
              btn.className = 'tpl-btn w-full py-2 px-1 sm:px-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 text-center text-[11px] sm:text-xs bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50 font-semibold';
            }
          });

          const indFields = document.getElementById('industry-specific-fields');
          if (draft.template === 'shop') {
            if (indFields) indFields.classList.add('hidden');
          } else {
            if (indFields) indFields.classList.remove('hidden');
          }
          ['medical', 'restaurant', 'hotel', 'rent', 'tuition'].forEach(t => {
            const grp = document.getElementById(`field-group-${t}`);
            if (grp) {
              if (t === draft.template) grp.classList.remove('hidden');
              else grp.classList.add('hidden');
            }
          });

          const previewContainer = document.getElementById('invoice-preview-container');
          if (previewContainer) {
            ['theme-shop', 'theme-medical', 'theme-restaurant', 'theme-hotel', 'theme-rent', 'theme-tuition'].forEach(cls => {
              previewContainer.classList.remove(cls);
            });
            previewContainer.classList.add(`theme-${draft.template}`);
          }

          // Format options for active template
          if (typeof categoryFormats !== 'undefined') {
            const formatSelect = document.getElementById('invoice-format-select');
            const catFormats = categoryFormats[draft.template] || categoryFormats.shop;
            if (formatSelect && catFormats) {
              formatSelect.innerHTML = '';
              catFormats.forEach(fmt => {
                const opt = document.createElement('option');
                opt.value = fmt.id;
                opt.textContent = fmt.label;
                formatSelect.appendChild(opt);
              });
              if (draft.format) formatSelect.value = draft.format;
            }
          }
        }

        // 2. Format
        if (draft.format && typeof setInvoiceFormat === 'function') {
          setInvoiceFormat(draft.format);
        }

        // 3. Creation Mode
        if (draft.creationMode && typeof setBillCreationMode === 'function') {
          setBillCreationMode(draft.creationMode);
        }

        // 4. Seller Details
        if (draft.seller) {
          setVal('seller-name', draft.seller.name);
          setVal('seller-tagline', draft.seller.tagline);
          setVal('seller-phone', draft.seller.phone);
          setVal('seller-address', draft.seller.address);
          setVal('seller-upi', draft.seller.upi);
          setVal('seller-bank-name', draft.seller.bankName);
          setVal('seller-bank-acc', draft.seller.bankAcc);
          setVal('seller-bank-ifsc', draft.seller.bankIfsc);
          setVal('seller-gstin', draft.seller.gstin);
          if (typeof setEffectiveSellerState === 'function') {
            setEffectiveSellerState(draft.seller.state || '07 - Delhi');
          } else {
            setVal('seller-state', draft.seller.state);
          }
          setVal('signatory-name', draft.seller.signatory);
          if (draft.seller.isGst !== undefined && document.getElementById('enable-gst')) {
            document.getElementById('enable-gst').checked = draft.seller.isGst;
            const gstRateSec = document.getElementById('gst-rate-section');
            if (gstRateSec) gstRateSec.style.display = draft.seller.isGst ? 'block' : 'none';
          }
          if (draft.seller.taxRate) setVal('tax-rate', draft.seller.taxRate);
          if (draft.seller.enableQr !== undefined && document.getElementById('enable-upi-qr')) {
            document.getElementById('enable-upi-qr').checked = draft.seller.enableQr;
          }
          if (document.getElementById('prev-branding')) {
            document.getElementById('prev-branding').style.display = 'block';
          }
          if (draft.seller.logo) {
            savedLogoBase64 = draft.seller.logo;
            renderLogoPreview(savedLogoBase64);
          }
        }

        // 5. Invoice Details
        if (draft.invoice) {
          setVal('invoice-no', draft.invoice.number);
          setVal('invoice-date', draft.invoice.date);
          setVal('invoice-time', draft.invoice.time);
          if (draft.invoice.status) setBillStatus(draft.invoice.status);
          setVal('invoice-notes', draft.invoice.notes);
          if (draft.invoice.discountType) {
            setDiscountType(draft.invoice.discountType, false);
          }
          setVal('discount-amt', draft.invoice.discount);
          setVal('supply-state', draft.invoice.supplyState);
        }

        // 6. Client Details
        if (draft.client) {
          setVal('client-name', draft.client.name);
          setVal('client-phone', draft.client.phone);
          setVal('client-aadhaar', draft.client.aadhaar);
          setVal('buyer-gstin', draft.client.gstin);
        }

        // 7. Industry Fields
        if (draft.industryFields) {
          Object.entries(draft.industryFields).forEach(([id, val]) => setVal(id, val));
        }

        // 8. Line Items List
        const itemsContainer = document.getElementById('items-container');
        if (itemsContainer && Array.isArray(draft.items) && draft.items.length > 0) {
          itemsContainer.innerHTML = '';
          draft.items.forEach(it => {
            const row = createItemRow(it.desc, it.hsn, it.qty, it.price);
            itemsContainer.appendChild(row);
            attachRowEvents(row);
          });
          if (window.lucide && typeof lucide.createIcons === 'function') {
            lucide.createIcons();
          }
        }

        showAutosaveStatus('saved');
        return true;
      } catch(e) {
        console.error('Error loading draft', e);
        return false;
      }
    }

    function toggleMemoryMenu(e) {
      if (e) e.stopPropagation();
      const menu = document.getElementById('memory-dropdown-panel');
      if (menu) menu.classList.toggle('hidden');
    }

    function closeMemoryMenu() {
      const menu = document.getElementById('memory-dropdown-panel');
      if (menu) menu.classList.add('hidden');
    }

    document.addEventListener('click', (e) => {
      const panel = document.getElementById('memory-dropdown-panel');
      const btn = document.getElementById('btn-memory-toggle');
      if (panel && !panel.contains(e.target) && btn && !btn.contains(e.target)) {
        panel.classList.add('hidden');
      }
    });

    function startNewBill(keepShop = true) {
      if (keepShop) {
        // Clear customer fields
        ['client-name', 'client-phone', 'client-aadhaar', 'buyer-gstin'].forEach(id => {
          const el = document.getElementById(id); if (el) el.value = '';
        });
        // Clear industry fields
        [
          'tpl-dl-no', 'tpl-doctor-name', 'tpl-patient-meta', 'tpl-rx-ref',
          'tpl-table-no', 'tpl-kot-no', 'tpl-server-name',
          'tpl-room-no', 'tpl-guest-id', 'tpl-checkin', 'tpl-checkout',
          'tpl-landlord-pan', 'tpl-rent-period', 'tpl-rent-address',
          'tpl-student-roll', 'tpl-course', 'tpl-tuition-month'
        ].forEach(id => {
          const el = document.getElementById(id); if (el) el.value = '';
        });
        // Increment invoice number
        const invNumEl = document.getElementById('invoice-no');
        if (invNumEl) {
          const m = invNumEl.value.match(/(\d+)$/);
          if (m) {
            const next = parseInt(m[1], 10) + 1;
            invNumEl.value = invNumEl.value.replace(/\d+$/, String(next).padStart(m[1].length, '0'));
          } else {
            invNumEl.value = 'INV-' + Math.floor(1000 + Math.random() * 9000);
          }
        }
        setCurrentDate();
        // Reset items to 1 blank row
        const itemsContainer = document.getElementById('items-container');
        if (itemsContainer) {
          itemsContainer.innerHTML = '';
          const row = createItemRow('', '', '1', '0');
          itemsContainer.appendChild(row);
          attachRowEvents(row);
          if (window.lucide && typeof lucide.createIcons === 'function') {
            lucide.createIcons();
          }
        }
        updateInvoice();
        saveFullBillDraft();
        showMemoryToast('New bill ready! Shop details preserved.');
      }
    }

    function resetToSampleData() {
      if (confirm('Load sample demo bill? Your current changes will be replaced with sample items.')) {
        localStorage.removeItem('upibill_full_draft_v1');
        switchTemplate(currentTemplate || 'shop');
        saveFullBillDraft();
        showMemoryToast('Sample demo bill loaded.');
      }
    }

    function clearAllDrafts() {
      if (confirm('Clear all saved draft data from your browser?')) {
        localStorage.removeItem('upibill_full_draft_v1');
        localStorage.removeItem('upibill_business_v3');
        localStorage.removeItem('upibill_creation_mode');
        window.location.reload();
      }
    }

    function showMemoryToast(msg) {
      let toast = document.getElementById('memory-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'memory-toast';
        toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 opacity-0 pointer-events-none';
        document.body.appendChild(toast);
      }
      toast.innerText = msg;
      toast.classList.remove('opacity-0', 'pointer-events-none');
      toast.classList.add('opacity-100');
      setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0', 'pointer-events-none');
      }, 2600);
    }

    // Save & Load LocalStorage
    function saveBusinessToLocal() {
      try {
        const data = {
          name: document.getElementById('seller-name')?.value || '',
          tagline: document.getElementById('seller-tagline')?.value || '',
          phone: document.getElementById('seller-phone')?.value || '',
          address: document.getElementById('seller-address')?.value || '',
          upi: document.getElementById('seller-upi')?.value || '',
          gstin: document.getElementById('seller-gstin')?.value || '',
          state: (typeof getEffectiveSellerState === 'function') ? getEffectiveSellerState() : (document.getElementById('seller-state')?.value || ''),
          isGst: document.getElementById('enable-gst')?.checked,
          signatory: document.getElementById('signatory-name')?.value || '',
          logo: savedLogoBase64
        };
        localStorage.setItem('upibill_business_v3', JSON.stringify(data));
      } catch(e) {}
    }

    function loadBusinessFromLocal() {
      try {
        const saved = localStorage.getItem('upibill_business_v3');
        if (saved) {
          const d = JSON.parse(saved);
          if (d.name && document.getElementById('seller-name')) document.getElementById('seller-name').value = d.name;
          if (d.tagline && document.getElementById('seller-tagline')) document.getElementById('seller-tagline').value = d.tagline;
          if (d.phone && document.getElementById('seller-phone')) document.getElementById('seller-phone').value = d.phone;
          if (d.address && document.getElementById('seller-address')) document.getElementById('seller-address').value = d.address;
          if (d.upi && document.getElementById('seller-upi')) document.getElementById('seller-upi').value = d.upi;
          if (d.gstin && document.getElementById('seller-gstin')) document.getElementById('seller-gstin').value = d.gstin;
          if (d.state) {
            if (typeof setEffectiveSellerState === 'function') setEffectiveSellerState(d.state);
            else if (document.getElementById('seller-state')) document.getElementById('seller-state').value = d.state;
          }
          if (d.isGst !== undefined && document.getElementById('enable-gst')) {
            document.getElementById('enable-gst').checked = d.isGst;
            document.getElementById('enable-gst').dispatchEvent(new Event('change'));
          }
          if (d.signatory && document.getElementById('signatory-name')) document.getElementById('signatory-name').value = d.signatory;
          if (d.logo) {
            savedLogoBase64 = d.logo;
            renderLogoPreview(savedLogoBase64);
          }
        }
      } catch(e) {}
    }

    function renderLogoPreview(base64Url) {
      const box = document.getElementById('logo-preview-box');
      const invoiceWrapper = document.getElementById('invoice-logo-wrapper');
      const invoiceImg = document.getElementById('invoice-logo-img');
      const removeBtn = document.getElementById('btn-remove-logo');

      if (base64Url) {
        box.innerHTML = `<img src="${base64Url}" class="w-full h-full object-contain">`;
        if (invoiceImg) invoiceImg.src = base64Url;
        invoiceWrapper.classList.remove('hidden');
        removeBtn.classList.remove('hidden');
      } else {
        box.innerHTML = `<i data-lucide="upload-cloud" class="w-6 h-6 text-slate-400"></i>`;
        if (invoiceImg) invoiceImg.src = '';
        invoiceWrapper.classList.add('hidden');
        removeBtn.classList.add('hidden');
        lucide.createIcons();
      }
    }

    function setBillStatus(status) {
      const statusInput = document.getElementById('bill-status');
      if (statusInput) statusInput.value = status;

      const btnPending = document.getElementById('btn-status-pending');
      const btnCash = document.getElementById('btn-status-cash');
      const btnOnline = document.getElementById('btn-status-online');

      [btnPending, btnCash, btnOnline].forEach(b => {
        if (b) b.className = 'px-2.5 py-1 text-xs font-medium rounded-md text-slate-700 hover:text-slate-900 transition-all';
      });

      if (status === 'cash') {
        if (btnCash) btnCash.className = 'px-2.5 py-1 text-xs font-bold rounded-md bg-emerald-600 text-white shadow-sm transition-all';
      } else if (status === 'online') {
        if (btnOnline) btnOnline.className = 'px-2.5 py-1 text-xs font-bold rounded-md bg-emerald-600 text-white shadow-sm transition-all';
      } else {
        if (btnPending) btnPending.className = 'px-2.5 py-1 text-xs font-bold rounded-md bg-amber-500 text-white shadow-sm transition-all';
      }
      updateInvoice();
    }

    function toggleBillStatus() {
      const current = document.getElementById('bill-status') ? document.getElementById('bill-status').value : 'pending';
      if (current === 'pending') {
        setBillStatus('cash');
      } else if (current === 'cash') {
        setBillStatus('online');
      } else {
        setBillStatus('pending');
      }
    }

    // Discount Switch Mode: ₹ Flat vs % Percent
    let currentDiscountType = 'flat'; // 'flat' | 'percent'

    function setDiscountType(type, triggerUpdate = true) {
      currentDiscountType = type;
      const btnFlat = document.getElementById('btn-disc-flat');
      const btnPercent = document.getElementById('btn-disc-percent');
      const discSymbol = document.getElementById('discount-symbol');
      const discInput = document.getElementById('discount-amt');
      const discLabel = document.getElementById('discount-label');

      if (type === 'percent') {
        if (btnFlat) {
          btnFlat.className = 'px-2 py-0.5 rounded font-bold transition-all text-slate-600 hover:text-slate-900 cursor-pointer';
        }
        if (btnPercent) {
          btnPercent.className = 'px-2 py-0.5 rounded font-bold transition-all bg-emerald-600 text-white shadow-sm cursor-pointer';
        }
        if (discSymbol) discSymbol.textContent = '%';
        if (discInput) discInput.placeholder = 'e.g. 10';
        if (discLabel) discLabel.textContent = 'Discount (%)';
      } else {
        if (btnFlat) {
          btnFlat.className = 'px-2 py-0.5 rounded font-bold transition-all bg-brand-600 text-white shadow-sm cursor-pointer';
        }
        if (btnPercent) {
          btnPercent.className = 'px-2 py-0.5 rounded font-bold transition-all text-slate-600 hover:text-slate-900 cursor-pointer';
        }
        if (discSymbol) discSymbol.textContent = '₹';
        if (discInput) discInput.placeholder = '0';
        if (discLabel) discLabel.textContent = 'Discount (₹)';
      }

      if (triggerUpdate && typeof updateInvoice === 'function') {
        updateInvoice();
      }
      if (typeof triggerAutoSave === 'function') {
        triggerAutoSave();
      }
    }

    // Logo Upload
    document.getElementById('logo-input').addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          alert("Please upload a logo image under 2MB.");
          return;
        }
        const reader = new FileReader();
        reader.onload = function(evt) {
          savedLogoBase64 = evt.target.result;
          renderLogoPreview(savedLogoBase64);
          saveBusinessToLocal();
          triggerAutoSave();
        };
        reader.readAsDataURL(file);
      }
    });

    document.getElementById('btn-remove-logo').addEventListener('click', function() {
      savedLogoBase64 = null;
      document.getElementById('logo-input').value = '';
      renderLogoPreview(null);
      saveBusinessToLocal();
      triggerAutoSave();
    });

    function escapeHTML(str) {
      if (!str) return '';
      return String(str).replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
      );
    }

    function formatINR(val) {
      const num = parseFloat(val) || 0;
      return num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    // Convert Numeric Amount to Official Indian Currency Words (Lakhs & Crores)
    function numberToWordsINR(amount) {
      if (isNaN(amount) || amount === 0) return 'INR Zero Rupees Only';
      const a = ['','One ','Two ','Three ','Four ','Five ','Six ','Seven ','Eight ','Nine ','Ten ','Eleven ','Twelve ','Thirteen ','Fourteen ','Fifteen ','Sixteen ','Seventeen ','Eighteen ','Nineteen '];
      const b = ['', '', 'Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];

      function inWords(num) {
        if ((num = num.toString()).length > 9) return 'Overflow';
        const n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
        if (!n) return '';
        let str = '';
        str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'Crore ' : '';
        str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'Lakh ' : '';
        str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'Thousand ' : '';
        str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'Hundred ' : '';
        str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) : '';
        return str.trim();
      }

      const parts = amount.toFixed(2).split('.');
      const whole = parseInt(parts[0], 10);
      const paise = parseInt(parts[1], 10);

      let result = 'INR ' + (whole > 0 ? inWords(whole) + ' Rupees' : 'Zero Rupees');
      if (paise > 0) {
        result += ' and ' + inWords(paise) + ' Paise';
      }
      result += ' Only';
      return result;
    }

    // Update Invoice Calculations
    function updateInvoice(isInitial = false, forceRender = false) {
      saveBusinessToLocal();
      if (!isInitial) {
        triggerAutoSave();
      } else {
        const raw = localStorage.getItem('upibill_full_draft_v1');
        if (raw) showAutosaveStatus('saved');
      }

      const isGstEnabled = document.getElementById('enable-gst').checked;
      const sellerName = document.getElementById('seller-name').value.trim() || 'Your Business Name';
      const sellerTagline = document.getElementById('seller-tagline').value.trim() || '';
      const sellerPhone = document.getElementById('seller-phone').value.trim() || '';
      const sellerAddress = document.getElementById('seller-address').value.trim() || '';
      const sellerUPI = document.getElementById('seller-upi').value.trim();
      const sellerGSTIN = document.getElementById('seller-gstin').value.trim();
      const sellerState = (typeof getEffectiveSellerState === 'function') ? getEffectiveSellerState() : (document.getElementById('seller-state')?.value || '07 - Delhi');
      const signatory = document.getElementById('signatory-name').value.trim() || 'Authorized Signatory';

      // Safe update only if not currently active element being typed in
      const activeEl = document.activeElement;
      const elSellerName = document.getElementById('prev-seller-name');
      const elSellerTag = document.getElementById('prev-seller-tagline');
      const elSellerPhone = document.getElementById('prev-seller-phone');
      const elSellerAddr = document.getElementById('prev-seller-address');
      const elSellerGstin = document.getElementById('prev-seller-gstin');
      const elSellerState = document.getElementById('prev-seller-state');
      const elSignatory = document.getElementById('prev-signature-cursive');
      const elVpa = document.getElementById('prev-vpa');
      const elSellerSign = document.getElementById('prev-seller-sign-name');

      if (elSellerName && activeEl !== elSellerName) elSellerName.innerText = sellerName;
      if (elSellerTag && activeEl !== elSellerTag) elSellerTag.innerText = sellerTagline;
      if (elSellerPhone && activeEl !== elSellerPhone) elSellerPhone.innerText = sellerPhone;
      if (elSellerAddr && activeEl !== elSellerAddr) elSellerAddr.innerText = sellerAddress;
      if (elSellerGstin && activeEl !== elSellerGstin) elSellerGstin.innerText = sellerGSTIN || 'Not Registered';
      if (elSellerState) elSellerState.innerText = sellerState;
      if (elSignatory && activeEl !== elSignatory) elSignatory.innerText = signatory;
      if (elSellerSign) elSellerSign.innerText = sellerName;

      // Status & Payment Mode Check: Clean, Authentic Accounting Status
      const status = document.getElementById('bill-status').value;
      const statusBadge = document.getElementById('prev-status-badge');
      const upiBlock = document.getElementById('upi-payment-block');

      if (status === 'cash') {
        if (statusBadge) {
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          statusBadge.innerText = 'PAID (CASH)';
        }
        if (upiBlock) upiBlock.classList.add('opacity-40');
      } else if (status === 'online') {
        if (statusBadge) {
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          statusBadge.innerText = 'PAID (UPI / ONLINE)';
        }
        if (upiBlock) upiBlock.classList.remove('opacity-40');
      } else {
        if (statusBadge) {
          statusBadge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-amber-700';
          statusBadge.innerText = 'DUE (PENDING)';
        }
        if (upiBlock) upiBlock.classList.remove('opacity-40');
      }

      // Client Info & Date / Time
      const clientName = document.getElementById('client-name').value || 'Customer Name';
      const clientPhone = document.getElementById('client-phone').value || '';
      const invoiceNo = document.getElementById('invoice-no').value || 'INV-001';
      const invoiceDate = document.getElementById('invoice-date').value;
      const invoiceTime = document.getElementById('invoice-time') ? document.getElementById('invoice-time').value : '';
      const buyerGSTIN = document.getElementById('buyer-gstin').value.trim();
      const supplyType = document.getElementById('supply-state').value;

      const elClientName = document.getElementById('prev-client-name');
      const elClientPhone = document.getElementById('prev-client-phone');
      const elInvoiceNo = document.getElementById('prev-invoice-no');
      const elNotes = document.getElementById('prev-notes');

      if (elClientName && activeEl !== elClientName) elClientName.innerText = clientName;
      if (elClientPhone && activeEl !== elClientPhone) elClientPhone.innerText = clientPhone;
      if (elInvoiceNo && activeEl !== elInvoiceNo) elInvoiceNo.innerText = invoiceNo;

      const formattedDate = formatDateDisplay(invoiceDate);
      const formattedTime = formatTimeDisplay(invoiceTime);
      const prevDateEl = document.getElementById('prev-invoice-date');
      if (prevDateEl) {
        const fullDateStr = formattedTime ? `${formattedDate} • ${formattedTime}` : formattedDate;
        prevDateEl.textContent = fullDateStr;
        prevDateEl.innerText = fullDateStr;
      }

      const clientAadhaar = (document.getElementById('client-aadhaar')?.value || '').trim();
      const clientAadhaarRow = document.getElementById('prev-client-aadhaar-row');
      const prevAadhaarEl = document.getElementById('prev-client-aadhaar');
      if (clientAadhaarRow) {
        if (clientAadhaar) {
          clientAadhaarRow.classList.remove('hidden');
          if (prevAadhaarEl && activeEl !== prevAadhaarEl) prevAadhaarEl.innerText = clientAadhaar;
        } else {
          clientAadhaarRow.classList.add('hidden');
        }
      }

      const buyerGstinRow = document.getElementById('prev-buyer-gstin-row');
      const prevGstinEl = document.getElementById('prev-buyer-gstin');
      if (buyerGstinRow) {
        if (buyerGSTIN) {
          buyerGstinRow.classList.remove('hidden');
          if (prevGstinEl && activeEl !== prevGstinEl) prevGstinEl.innerText = buyerGSTIN;
        } else {
          buyerGstinRow.classList.add('hidden');
        }
      }

      // Optional Bank Account Details
      const bName = (document.getElementById('seller-bank-name')?.value || '').trim();
      const bAcc = (document.getElementById('seller-bank-acc')?.value || '').trim();
      const bIfsc = (document.getElementById('seller-bank-ifsc')?.value || '').trim();
      const bankRow = document.getElementById('prev-bank-details-row');
      if (bankRow) {
        if (bName || bAcc || bIfsc) {
          bankRow.classList.remove('hidden');
          const elBName = document.getElementById('prev-b-name');
          const elBAcc = document.getElementById('prev-b-acc');
          const elBIfsc = document.getElementById('prev-b-ifsc');
          const wrapBName = document.getElementById('prev-b-name-wrap');
          const wrapBAcc = document.getElementById('prev-b-acc-wrap');
          const wrapBIfsc = document.getElementById('prev-b-ifsc-wrap');
          if (wrapBName) wrapBName.style.display = bName ? 'inline' : 'none';
          if (wrapBAcc) wrapBAcc.style.display = bAcc ? 'inline' : 'none';
          if (wrapBIfsc) wrapBIfsc.style.display = bIfsc ? 'inline' : 'none';
          if (elBName && activeEl !== elBName) elBName.innerText = bName;
          if (elBAcc && activeEl !== elBAcc) elBAcc.innerText = bAcc;
          if (elBIfsc && activeEl !== elBIfsc) elBIfsc.innerText = bIfsc;
        } else {
          bankRow.classList.add('hidden');
        }
      }

      const supplyRow = document.getElementById('prev-supply-row');
      if (supplyRow) {
        if (isGstEnabled) {
          supplyRow.classList.remove('hidden');
          document.getElementById('prev-supply-state').innerText = sellerState;
        } else {
          supplyRow.classList.add('hidden');
        }
      }

      if (elNotes && activeEl !== elNotes) {
        elNotes.innerText = document.getElementById('invoice-notes').value || 'Thank you for your business!';
      }

      // Line Items Rendering with S.No Column & Clean Accounting Grid
      const rows = document.querySelectorAll('.item-row');
      let subtotal = 0;
      const itemsBody = document.getElementById('prev-items-body');
      const isEditingItems = !forceRender && activeEl && activeEl.isContentEditable && itemsBody && itemsBody.contains(activeEl);

      if (!isEditingItems && itemsBody) {
        itemsBody.innerHTML = '';
        rows.forEach((row, index) => {
          try {
            const desc = row.querySelector('.item-desc')?.value || 'Item Description';
            const hsn = row.querySelector('.item-hsn')?.value || '-';
            const qty = parseFloat(row.querySelector('.item-qty')?.value) || 1;
            const price = parseFloat(row.querySelector('.item-price')?.value) || 0;
            const amount = qty * price;
            subtotal += amount;

            const tr = document.createElement('tr');
            tr.setAttribute('data-row-index', index);
            tr.className = 'border-b border-slate-200 hover:bg-slate-50/50';
            tr.innerHTML = `
              <td class="td-sno py-2 px-2 text-center font-mono text-slate-600 border-r border-slate-200">${index + 1}</td>
              <td class="td-desc py-2 px-3 font-medium text-slate-900 border-r border-slate-200">
                <span contenteditable="true" spellcheck="false" class="editable-field editable-desc block" data-row-idx="${index}" title="Click to edit item description">${escapeHTML(desc)}</span>
              </td>
              <td class="td-hsn py-2 px-2 text-center font-mono text-slate-600 border-r border-slate-200 ${isGstEnabled ? '' : 'hidden'}">
                <span contenteditable="true" spellcheck="false" class="editable-field editable-hsn inline-block" data-row-idx="${index}" title="Click to edit HSN/SAC">${escapeHTML(hsn)}</span>
              </td>
              <td class="td-qty py-2 px-2 text-center text-slate-800 font-semibold border-r border-slate-200">
                <span contenteditable="true" spellcheck="false" class="editable-field editable-qty inline-block" data-row-idx="${index}" title="Click to edit quantity">${qty}</span>
              </td>
              <td class="td-rate py-2 px-3 text-right font-mono text-slate-800 border-r border-slate-200">
                <span contenteditable="true" spellcheck="false" class="editable-field editable-price inline-block font-semibold" data-row-idx="${index}" title="Click to edit rate">₹${formatINR(price)}</span>
              </td>
              <td class="td-amount py-2 px-3 text-right font-mono font-bold text-slate-900 prev-row-amount">
                ₹${formatINR(amount)}
              </td>
              <td class="py-2 px-2 text-center w-6 no-print">
                <button type="button" onclick="deleteItemRowByIndex(${index})" title="Delete line item" class="text-slate-300 hover:text-rose-600 p-0.5 rounded transition-colors opacity-70 hover:opacity-100 cursor-pointer">
                  <svg class="w-3.5 h-3.5 inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </td>
            `;
            itemsBody.appendChild(tr);
          } catch(e) {}
        });
      } else {
        rows.forEach(row => {
          try {
            const qty = parseFloat(row.querySelector('.item-qty')?.value) || 1;
            const price = parseFloat(row.querySelector('.item-price')?.value) || 0;
            subtotal += (qty * price);
          } catch(e) {}
        });
      }

      // Discount & Taxes (Supports ₹ Flat Amount & % Percentage Switch)
      const discountType = (typeof currentDiscountType !== 'undefined' ? currentDiscountType : 'flat');
      const discountInput = parseFloat(document.getElementById('discount-amt').value) || 0;
      let discountAmount = 0;
      if (discountType === 'percent') {
        discountAmount = Math.round(((subtotal * discountInput) / 100) * 100) / 100;
      } else {
        discountAmount = discountInput;
      }
      discountAmount = Math.max(0, Math.min(discountAmount, subtotal));

      const taxRate = isGstEnabled ? (parseFloat(document.getElementById('tax-rate').value) || 0) : 0;
      const taxableAmount = Math.max(0, subtotal - discountAmount);
      const totalTax = (taxableAmount * taxRate) / 100;
      const grandTotal = Math.round((taxableAmount + totalTax) * 100) / 100;

      const subtotalFormatted = '₹' + subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
      const prevSubtotalEl = document.getElementById('prev-subtotal');
      if (prevSubtotalEl) {
        prevSubtotalEl.textContent = subtotalFormatted;
        prevSubtotalEl.innerText = subtotalFormatted;
      }

      const discountRow = document.getElementById('prev-discount-row');
      const prevDiscountLabel = document.getElementById('prev-discount-label');
      if (discountAmount > 0) {
        discountRow.classList.remove('hidden');
        if (prevDiscountLabel) {
          prevDiscountLabel.textContent = (discountType === 'percent') ? `Discount (${discountInput}%):` : 'Discount:';
        }
        const prevDiscountEl = document.getElementById('prev-discount');
        if (prevDiscountEl) {
          const discountFormatted = '-₹' + discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 });
          prevDiscountEl.textContent = discountFormatted;
          prevDiscountEl.innerText = discountFormatted;
        }
      } else {
        discountRow.classList.add('hidden');
      }

      // GST Breakdown: CGST + SGST vs IGST
      const cgstRow = document.getElementById('prev-cgst-row');
      const sgstRow = document.getElementById('prev-sgst-row');
      const igstRow = document.getElementById('prev-igst-row');

      if (isGstEnabled && taxRate > 0) {
        if (supplyType.includes('Intra-State')) {
          const halfRate = taxRate / 2;
          const halfTax = totalTax / 2;
          cgstRow.classList.remove('hidden');
          sgstRow.classList.remove('hidden');
          igstRow.classList.add('hidden');

          const cgstLabelEl = document.getElementById('prev-cgst-label');
          if (cgstLabelEl) { cgstLabelEl.textContent = `CGST (${halfRate}%):`; cgstLabelEl.innerText = `CGST (${halfRate}%):`; }
          const cgstValEl = document.getElementById('prev-cgst');
          if (cgstValEl) { const v = '₹' + halfTax.toLocaleString('en-IN', { minimumFractionDigits: 2 }); cgstValEl.textContent = v; cgstValEl.innerText = v; }

          const sgstLabelEl = document.getElementById('prev-sgst-label');
          if (sgstLabelEl) { sgstLabelEl.textContent = `SGST (${halfRate}%):`; sgstLabelEl.innerText = `SGST (${halfRate}%):`; }
          const sgstValEl = document.getElementById('prev-sgst');
          if (sgstValEl) { const v = '₹' + halfTax.toLocaleString('en-IN', { minimumFractionDigits: 2 }); sgstValEl.textContent = v; sgstValEl.innerText = v; }
        } else {
          cgstRow.classList.add('hidden');
          sgstRow.classList.add('hidden');
          igstRow.classList.remove('hidden');

          const igstLabelEl = document.getElementById('prev-igst-label');
          if (igstLabelEl) { igstLabelEl.textContent = `IGST (${taxRate}%):`; igstLabelEl.innerText = `IGST (${taxRate}%):`; }
          const igstValEl = document.getElementById('prev-igst');
          if (igstValEl) { const v = '₹' + totalTax.toLocaleString('en-IN', { minimumFractionDigits: 2 }); igstValEl.textContent = v; igstValEl.innerText = v; }
        }
      } else {
        cgstRow.classList.add('hidden');
        sgstRow.classList.add('hidden');
        igstRow.classList.add('hidden');
      }

      const grandTotalFormatted = '₹' + grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
      const prevGrandTotalEl = document.getElementById('prev-grand-total');
      if (prevGrandTotalEl) {
        prevGrandTotalEl.textContent = grandTotalFormatted;
        prevGrandTotalEl.innerText = grandTotalFormatted;
      }
      
      // Amount in Words
      const amountInWordsEl = document.getElementById('prev-amount-in-words');
      if (amountInWordsEl) {
        const words = numberToWordsINR(grandTotal);
        amountInWordsEl.textContent = words;
        amountInWordsEl.innerText = words;
      }

      // Dynamic Industry Meta Strip in Preview
      updateIndustryMetaStrip();

      // Reliable UPI ID & QR Code: Fallback to placeholder so QR is NEVER missing by default
      const cleanUPI = (sellerUPI && sellerUPI.trim() !== '') ? sellerUPI.trim() : 'yourbusiness@upi';
      if (elVpa && activeEl !== elVpa) {
        elVpa.innerText = cleanUPI;
      }

      const enableQrBox = document.getElementById('enable-upi-qr');
      const isQrEnabled = enableQrBox ? enableQrBox.checked : true;

      if (!isQrEnabled) {
        upiBlock.classList.add('hidden');
      } else {
        upiBlock.classList.remove('hidden');
        const cleanPayee = encodeURIComponent(sellerName.substring(0, 25));
        const cleanNote = encodeURIComponent(`Bill ${invoiceNo}`);
        const upiUrl = `upi://pay?pa=${encodeURIComponent(cleanUPI)}&pn=${cleanPayee}&am=${grandTotal.toFixed(2)}&cu=INR&tn=${cleanNote}`;

        const deeplinkEl = document.getElementById('btn-upi-deeplink');
        if (deeplinkEl) deeplinkEl.href = upiUrl;

        const qrContainer = document.getElementById('qrcode-container');
        if (qrContainer) {
          qrContainer.innerHTML = '';
          let rendered = false;
          if (typeof QRCode !== 'undefined') {
            try {
              qrCodeInstance = new QRCode(qrContainer, {
                text: upiUrl,
                width: 112,
                height: 112,
                colorDark: "#0f172a",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.M
              });
              if (qrContainer.querySelector('canvas') || qrContainer.querySelector('img')) {
                rendered = true;
              }
            } catch(e) {}
          }
          if (!rendered) {
            const qrImg = document.createElement('img');
            qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(upiUrl)}&size=120x120`;
            qrImg.alt = 'UPI Payment QR Code';
            qrImg.className = 'w-full h-full object-contain';
            qrImg.crossOrigin = 'anonymous';
            qrContainer.innerHTML = '';
            qrContainer.appendChild(qrImg);
          }
        }
      }
      fitPreviewToScreen();
    }

    // Add Row
    document.getElementById('btn-add-item').addEventListener('click', () => {
      const container = document.getElementById('items-container');
      const div = createItemRow('', '', '1', '0');
      container.appendChild(div);
      if (window.lucide) lucide.createIcons();
      attachRowEvents(div);
      updateInvoice();
    });

    function attachRowEvents(row) {
      row.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', updateInvoice);
      });
      row.querySelectorAll('.btn-remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
          if (document.activeElement && document.activeElement.blur) {
            document.activeElement.blur();
          }
          const totalRows = document.querySelectorAll('.item-row').length;
          if (totalRows > 1) {
            row.remove();
            updateInvoice(false, true);
          } else {
            row.querySelectorAll('input').forEach(inp => {
              if (inp.classList.contains('item-qty')) inp.value = '1';
              else if (inp.classList.contains('item-price')) inp.value = '0';
              else inp.value = '';
            });
            updateInvoice(false, true);
          }
        });
      });
    }

    document.querySelectorAll('.item-row').forEach(row => attachRowEvents(row));

    const billForm = document.getElementById('bill-form');
    if (billForm) {
      billForm.addEventListener('input', () => updateInvoice(false));
      billForm.addEventListener('change', () => updateInvoice(false));
    }

    window.addEventListener('beforeunload', () => {
      saveFullBillDraft();
    });



    function setInvoiceFormat(formatName) {
      currentInvoiceFormat = formatName;
      const container = document.getElementById('invoice-preview-container');
      if (!container) return;
      allFormatClasses.forEach(c => container.classList.remove(c));
      container.classList.add(formatName);

      // Instantly update Document Title & Subtitle based on authentic format
      const details = formatDetails[formatName];
      if (details) {
        const docTypeBadge = document.getElementById('prev-doc-type');
        if (docTypeBadge) docTypeBadge.innerText = details.docType;
        const subtitleEl = document.getElementById('prev-doc-subtitle');
        if (subtitleEl) subtitleEl.innerText = details.subtitle;
      }

      // Re-render industry meta strip with format-specific contextual labels
      if (typeof updateIndustryMetaStrip === 'function') {
        updateIndustryMetaStrip();
      }

      try { localStorage.setItem('upibill_invoice_format_' + (currentTemplate || 'shop'), formatName); } catch(e) {}
      const sel = document.getElementById('invoice-format-select');
      if (sel && sel.value !== formatName) sel.value = formatName;
      try { fitPreviewToScreen(); } catch(e) {}
    }

    // Quick Date & Time Picker Helpers
    function setCurrentDate() {
      const now = new Date();
      const yr = now.getFullYear();
      const mo = String(now.getMonth() + 1).padStart(2, '0');
      const da = String(now.getDate()).padStart(2, '0');
      const dateInput = document.getElementById('invoice-date');
      if (dateInput) {
        dateInput.value = `${yr}-${mo}-${da}`;
        updateInvoice();
      }
    }

    function setYesterdayDate() {
      const now = new Date();
      now.setDate(now.getDate() - 1);
      const yr = now.getFullYear();
      const mo = String(now.getMonth() + 1).padStart(2, '0');
      const da = String(now.getDate()).padStart(2, '0');
      const dateInput = document.getElementById('invoice-date');
      if (dateInput) {
        dateInput.value = `${yr}-${mo}-${da}`;
        updateInvoice();
      }
    }

    function setCurrentDateTime() {
      setCurrentDate();
      const now = new Date();
      const hr = String(now.getHours()).padStart(2, '0');
      const min = String(now.getMinutes()).padStart(2, '0');
      const timeInput = document.getElementById('invoice-time');
      if (timeInput) {
        timeInput.value = `${hr}:${min}`;
        updateInvoice();
      }
    }

    function clearInvoiceTime() {
      const timeInput = document.getElementById('invoice-time');
      if (timeInput) {
        timeInput.value = '';
        updateInvoice();
      }
    }

    function formatTimeDisplay(timeStr) {
      if (!timeStr) return '';
      const parts = timeStr.split(':');
      if (parts.length < 2) return timeStr;
      let hr = parseInt(parts[0], 10);
      const min = parts[1];
      const ampm = hr >= 12 ? 'PM' : 'AM';
      hr = hr % 12;
      if (hr === 0) hr = 12;
      return `${String(hr).padStart(2, '0')}:${min} ${ampm}`;
    }

    function generateAutoInvoiceNo() {
      const prefix = 'INV';
      const rand = Math.floor(1000 + Math.random() * 9000);
      const input = document.getElementById('invoice-no');
      if (input) {
        input.value = `${prefix}-${rand}`;
        updateInvoice();
      }
    }

    function resetFormToClean() {
      document.getElementById('seller-name').value = '';
      document.getElementById('seller-tagline').value = '';
      document.getElementById('seller-phone').value = '';
      document.getElementById('seller-address').value = '';
      document.getElementById('seller-upi').value = '';
      document.getElementById('seller-gstin').value = '';
      document.getElementById('client-name').value = '';
      document.getElementById('client-phone').value = '';
      document.getElementById('buyer-gstin').value = '';
      if (document.getElementById('discount-amt')) document.getElementById('discount-amt').value = '0';
      setDiscountType('flat', false);
      clearInvoiceTime();
      setCurrentDate();
      generateAutoInvoiceNo();
      updateInvoice();
    }

    // Inline Item Actions directly from Live Preview
    function addNewItemRowDirectly() {
      const btnAdd = document.getElementById('btn-add-item');
      if (btnAdd) {
        btnAdd.click();
        const prevTable = document.getElementById('prev-items-body');
        if (prevTable && prevTable.lastElementChild) {
          const descEl = prevTable.lastElementChild.querySelector('.editable-desc');
          if (descEl) {
            setTimeout(() => { descEl.focus(); }, 60);
          }
        }
      }
    }

    function deleteItemRowByIndex(index) {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const rows = document.querySelectorAll('.item-row');
      if (rows && rows[index]) {
        if (rows.length > 1) {
          rows[index].remove();
        } else {
          rows[0].querySelectorAll('input').forEach(inp => {
            if (inp.classList.contains('item-qty')) inp.value = '1';
            else if (inp.classList.contains('item-price')) inp.value = '0';
            else inp.value = '';
          });
        }
        updateInvoice(false, true);
      }
    }

    // Bidirectional Preview Inline Editing Manager
    function initPreviewInlineEditing() {
      const container = document.getElementById('invoice-preview-container');
      if (!container) return;

      container.addEventListener('input', (e) => {
        const target = e.target;
        if (!target.classList.contains('editable-field')) return;

        // Non-table direct bind fields
        const bindId = target.getAttribute('data-bind');
        if (bindId) {
          if (bindId === 'seller-state') {
            if (typeof setEffectiveSellerState === 'function') {
              setEffectiveSellerState(target.innerText.trim());
            }
          } else {
            const formInput = document.getElementById(bindId);
            if (formInput) {
              formInput.value = target.innerText.trim();
              saveBusinessToLocal();
            }
          }
          if (bindId === 'seller-upi' || bindId === 'seller-name' || bindId === 'invoice-no' || bindId === 'seller-state') {
            updateInvoice();
          }
          return;
        }

        // Table inline fields (desc, hsn, qty, price)
        const rowIdx = target.getAttribute('data-row-idx');
        if (rowIdx !== null) {
          const idx = parseInt(rowIdx, 10);
          const formRows = document.querySelectorAll('.item-row');
          const formRow = formRows[idx];
          if (!formRow) return;

          if (target.classList.contains('editable-desc')) {
            formRow.querySelector('.item-desc').value = target.innerText.trim();
          } else if (target.classList.contains('editable-hsn')) {
            formRow.querySelector('.item-hsn').value = target.innerText.trim();
          } else if (target.classList.contains('editable-qty')) {
            const rawVal = target.innerText.replace(/[^0-9.]/g, '');
            const val = parseFloat(rawVal) || 0;
            formRow.querySelector('.item-qty').value = val;
            recalculateFromPreviewRow(target.closest('tr'), idx);
          } else if (target.classList.contains('editable-price')) {
            const rawVal = target.innerText.replace(/[^0-9.]/g, '');
            const val = parseFloat(rawVal) || 0;
            formRow.querySelector('.item-price').value = val;
            recalculateFromPreviewRow(target.closest('tr'), idx);
          }
        }
      });

      // On blur / focusout, execute full clean re-calculation & save
      container.addEventListener('focusout', (e) => {
        const target = e.target;
        if (target.classList.contains('editable-field')) {
          updateInvoice();
        }
      });
    }

    function recalculateFromPreviewRow(tr, idx) {
      const formRows = document.querySelectorAll('.item-row');
      const formRow = formRows[idx];
      if (!formRow) return;

      const qty = parseFloat(formRow.querySelector('.item-qty').value) || 0;
      const price = parseFloat(formRow.querySelector('.item-price').value) || 0;
      const rowAmt = qty * price;

      if (tr) {
        const amtCell = tr.querySelector('.prev-row-amount');
        if (amtCell) amtCell.innerText = '₹' + formatINR(rowAmt);
      }

      // Fast recalculate totals without breaking focus
      let subtotal = 0;
      formRows.forEach(r => {
        const q = parseFloat(r.querySelector('.item-qty').value) || 0;
        const p = parseFloat(r.querySelector('.item-price').value) || 0;
        subtotal += (q * p);
      });

      const isGstEnabled = document.getElementById('enable-gst').checked;
      const discountType = (typeof currentDiscountType !== 'undefined' ? currentDiscountType : 'flat');
      const discountInput = parseFloat(document.getElementById('discount-amt').value) || 0;
      let discountAmount = (discountType === 'percent') ? Math.round(((subtotal * discountInput) / 100) * 100) / 100 : discountInput;
      discountAmount = Math.max(0, Math.min(discountAmount, subtotal));

      const taxRate = isGstEnabled ? (parseFloat(document.getElementById('tax-rate').value) || 0) : 0;
      const taxableAmount = Math.max(0, subtotal - discountAmount);
      const totalTax = (taxableAmount * taxRate) / 100;
      const grandTotal = Math.round((taxableAmount + totalTax) * 100) / 100;

      const subtotalFormatted = '₹' + subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
      const grandTotalFormatted = '₹' + grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
      const prevSubtotalEl = document.getElementById('prev-subtotal');
      if (prevSubtotalEl) {
        prevSubtotalEl.textContent = subtotalFormatted;
        prevSubtotalEl.innerText = subtotalFormatted;
      }
      const prevGrandTotalEl = document.getElementById('prev-grand-total');
      if (prevGrandTotalEl) {
        prevGrandTotalEl.textContent = grandTotalFormatted;
        prevGrandTotalEl.innerText = grandTotalFormatted;
      }
      const amtWordsEl = document.getElementById('prev-amount-in-words');
      if (amtWordsEl) {
        const words = numberToWordsINR(grandTotal);
        amtWordsEl.textContent = words;
        amtWordsEl.innerText = words;
      }
    }

    let isPrintingActive = false;

    // Clean Reset Preview Scale Before Printing so A4 Page Spans 100% Full Width
    function resetPreviewScaleForPrint() {
      const container = document.getElementById('invoice-preview-container');
      const viewport = document.getElementById('invoice-preview-viewport');
      if (container) {
        const isThermal = container.classList.contains('format-rest-thermal');
        container.style.setProperty('transition', 'none', 'important');
        container.style.setProperty('-webkit-transition', 'none', 'important');
        container.style.removeProperty('transform');
        container.style.removeProperty('-webkit-transform');
        container.style.removeProperty('transform-origin');
        container.style.removeProperty('-webkit-transform-origin');
        container.style.removeProperty('min-width');
        container.style.removeProperty('max-width');
        container.style.removeProperty('width');
        container.style.transform = 'none';
        container.style.webkitTransform = 'none';
        container.style.minWidth = '0';
        container.style.width = isThermal ? '380px' : '100%';
        container.style.maxWidth = isThermal ? '380px' : '100%';
      }
      if (viewport) {
        viewport.style.removeProperty('height');
        viewport.style.removeProperty('min-height');
        viewport.style.removeProperty('max-height');
        viewport.style.height = 'auto';
      }
    }

    function restoreScaleAfterPrint() {
      isPrintingActive = false;
      const container = document.getElementById('invoice-preview-container');
      if (container) {
        container.style.removeProperty('transition');
        container.style.removeProperty('-webkit-transition');
      }
      fitPreviewToScreen();
    }

    window.addEventListener('beforeprint', () => {
      isPrintingActive = true;
      resetPreviewScaleForPrint();
    });
    window.addEventListener('afterprint', () => {
      setTimeout(() => {
        restoreScaleAfterPrint();
      }, 300);
    });

    // Helper to generate combined filename: Shopkeeper_Customer_InvNo_UPIBillMaker
    function getInvoiceCombinedFilename(ext = 'pdf') {
      const cleanPart = (str, fallback = '') => {
        if (!str) return fallback;
        const cleaned = str.trim()
          .replace(/[^\w\d\s-]/gi, '')
          .replace(/[\s-]+/g, '_')
          .replace(/^_+|_+$/g, '');
        return cleaned || fallback;
      };

      const shop = cleanPart(document.getElementById('business-name')?.value || document.getElementById('prev-biz-name')?.innerText, 'Store');
      const customer = cleanPart(document.getElementById('customer-name')?.value || document.getElementById('prev-cust-name')?.innerText, 'Customer');
      const invNo = cleanPart(document.getElementById('invoice-no')?.value || document.getElementById('prev-inv-no')?.innerText, 'Bill');

      const base = `${shop}_${customer}_${invNo}_UPIBillMaker`;
      return ext ? `${base}.${ext.replace(/^\./, '')}` : base;
    }

    // High Reliability Print Invocation
    function printInvoice() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const colPreview = document.getElementById('col-main-preview');
      if (colPreview) colPreview.classList.remove('hidden');

      isPrintingActive = true;
      window.scrollTo(0, 0);
      resetPreviewScaleForPrint();

      // Temporarily set document.title to combined filename so browser "Save as PDF" defaults to it
      const originalTitle = document.title;
      document.title = getInvoiceCombinedFilename('');

      const restoreHandler = () => {
        window.removeEventListener('focus', restoreHandler);
        window.removeEventListener('touchstart', restoreHandler);
        window.removeEventListener('pointerdown', restoreHandler);
        document.title = originalTitle;
        setTimeout(() => {
          restoreScaleAfterPrint();
        }, 800);
      };

      // Listen for window re-focus or touch after user dismisses print sheet (delayed to prevent premature firing)
      setTimeout(() => {
        window.addEventListener('focus', restoreHandler, { once: true });
        window.addEventListener('touchstart', restoreHandler, { once: true });
        window.addEventListener('pointerdown', restoreHandler, { once: true });
      }, 1500);

      setTimeout(() => {
        window.print();
      }, 80);
    }

    // Download 100% Guaranteed High-Resolution A4 PDF via jsPDF & html2canvas
    async function downloadAsPDF() {
      const invoiceElem = document.getElementById('invoice-preview-container');
      if (!invoiceElem) return;

      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }

      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating PDF...</span>`;
      }

      const colPreview = document.getElementById('col-main-preview');
      const wasHidden = colPreview && (colPreview.classList.contains('hidden') || window.getComputedStyle(colPreview).display === 'none');
      if (wasHidden) {
        colPreview.classList.remove('hidden');
        colPreview.style.display = 'block';
        void colPreview.offsetHeight;
      }

      try {
        const blob = await getInvoicePDFBlob();
        const filename = getInvoiceCombinedFilename('pdf');
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = filename;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 1500);
        showIndexDownloadToast('Invoice PDF downloaded successfully!');
      } catch (err) {
        console.error('PDF error:', err);
        showIndexDownloadToast('Notice: Opening Print view for PDF...');
        setTimeout(() => { printInvoice(); }, 400);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    async function renderInvoiceCanvas() {
      const invoiceElem = document.getElementById('invoice-preview-container');
      if (!invoiceElem) throw new Error('Invoice container not found');

      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }

      const colPreview = document.getElementById('col-main-preview');
      const wasHidden = colPreview && (colPreview.classList.contains('hidden') || window.getComputedStyle(colPreview).display === 'none');
      if (wasHidden) {
        colPreview.classList.remove('hidden');
        colPreview.style.display = 'block';
        void colPreview.offsetHeight;
      }

      try {
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready; } catch(e) {}
        }

        const canvas = await html2canvas(invoiceElem, {
          scale: 3.5,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          scrollX: 0,
          scrollY: 0,
          windowWidth: 1200,
          windowHeight: 1800,
          onclone: (clonedDoc) => {
            const clonedViewport = clonedDoc.getElementById('invoice-preview-viewport');
            if (clonedViewport) {
              clonedViewport.style.width = '840px';
              clonedViewport.style.minWidth = '840px';
              clonedViewport.style.maxWidth = 'none';
              clonedViewport.style.height = 'auto';
              clonedViewport.style.overflow = 'visible';
              clonedViewport.style.padding = '0';
              clonedViewport.style.margin = '0 auto';
              clonedViewport.style.transform = 'none';
            }
            const clonedCol = clonedDoc.getElementById('col-main-preview');
            if (clonedCol) {
              clonedCol.style.width = '880px';
              clonedCol.style.minWidth = '880px';
              clonedCol.style.maxWidth = 'none';
              clonedCol.style.overflow = 'visible';
            }
            const clonedContainer = clonedDoc.getElementById('invoice-preview-container');
            if (clonedContainer) {
              clonedContainer.style.setProperty('box-shadow', 'none', 'important');
              clonedContainer.style.setProperty('outline', 'none', 'important');
              clonedContainer.style.transform = 'none';
              clonedContainer.style.webkitTransform = 'none';
              clonedContainer.style.setProperty('transform', 'none', 'important');
              clonedContainer.style.setProperty('-webkit-transform', 'none', 'important');
              const isThermal = clonedContainer.classList.contains('format-rest-thermal');
              const targetW = isThermal ? '380px' : '794px';
              clonedContainer.style.width = targetW;
              clonedContainer.style.minWidth = targetW;
              clonedContainer.style.maxWidth = targetW;
              clonedContainer.style.margin = '0 auto';
              clonedContainer.style.borderRadius = '0';
            }
            clonedDoc.querySelectorAll('.editable-field').forEach(el => {
              el.removeAttribute('contenteditable');
              el.style.boxShadow = 'none';
              el.style.background = 'transparent';
              el.style.outline = 'none';
            });
            clonedDoc.querySelectorAll('.no-print').forEach(el => {
              el.style.display = 'none';
            });
            const origQr = document.getElementById('qrcode-container');
            const cloneQr = clonedDoc.getElementById('qrcode-container');
            if (origQr && cloneQr) {
              const origCanvas = origQr.querySelector('canvas');
              const origImg = origQr.querySelector('img');
              let qrSrc = '';
              if (origCanvas) {
                try { qrSrc = origCanvas.toDataURL('image/png'); } catch(e) {}
              } else if (origImg && origImg.src) {
                qrSrc = origImg.src;
              }
              if (qrSrc) {
                cloneQr.innerHTML = `<img src="${qrSrc}" style="width: 84px; height: 84px; display: block; margin: 0 auto; object-fit: contain; image-rendering: crisp-edges;" />`;
              }
            }
          }
        });
        return canvas;
      } finally {
        if (wasHidden && colPreview) {
          colPreview.classList.add('hidden');
          colPreview.style.display = '';
        }
      }
    }

    async function getInvoicePNGBlob() {
      const canvas = await renderInvoiceCanvas();
      return new Promise((resolve, reject) => {
        if (canvas.toBlob) {
          canvas.toBlob(blob => {
            if (blob) resolve(blob);
            else reject(new Error('Canvas toBlob failed'));
          }, 'image/png');
        } else {
          try {
            const dataUrl = canvas.toDataURL('image/png');
            const binStr = atob(dataUrl.split(',')[1]);
            const len = binStr.length;
            const arr = new Uint8Array(len);
            for (let i = 0; i < len; i++) arr[i] = binStr.charCodeAt(i);
            resolve(new Blob([arr], { type: 'image/png' }));
          } catch(e) { reject(e); }
        }
      });
    }

    async function getInvoicePDFBlob() {
      const canvas = await renderInvoiceCanvas();
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
        compress: true
      });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const margin = 8;
      const maxPrintWidth = pdfWidth - (margin * 2);
      const maxSinglePageHeight = pdfHeight - (margin * 2);
      const contentHeight = (canvas.height * maxPrintWidth) / canvas.width;
      
      if (contentHeight <= maxSinglePageHeight * 1.25) {
        const scale = Math.min(1, maxSinglePageHeight / contentHeight);
        const finalW = maxPrintWidth * scale;
        const finalH = contentHeight * scale;
        const xOffset = margin + (maxPrintWidth - finalW) / 2;
        pdf.addImage(imgData, 'PNG', xOffset, margin, finalW, finalH, undefined, 'NONE');
      } else {
        let heightLeft = contentHeight;
        let position = margin;
        pdf.addImage(imgData, 'PNG', margin, position, maxPrintWidth, contentHeight, undefined, 'NONE');
        heightLeft -= maxSinglePageHeight;
        while (heightLeft > 0) {
          position = position - maxSinglePageHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', margin, position, maxPrintWidth, contentHeight, undefined, 'NONE');
          heightLeft -= maxSinglePageHeight;
        }
      }
      return pdf.output('blob');
    }

    // Download PNG with 100% Guaranteed High-Resolution Fidelity & QR Preservation
    async function downloadAsPNG() {
      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating PNG...</span>`;
      }

      try {
        const blob = await getInvoicePNGBlob();
        const filename = getInvoiceCombinedFilename('png');
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = filename;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 1500);

        showIndexDownloadToast('Invoice / Bill PNG saved successfully!');
      } catch (err) {
        console.error('Download error:', err);
        showIndexDownloadToast('Notice: Opening Print/PDF view...');
        setTimeout(() => { printInvoice(); }, 400);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    function fallbackIndexDataURL(canvas, filename) {
      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      setTimeout(() => { document.body.removeChild(link); }, 1000);
    }

    function showIndexDownloadToast(msg) {
      let toast = document.getElementById('download-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'download-toast';
        toast.className = 'fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 transition-all transform duration-300 opacity-0 translate-y-3 pointer-events-none';
        document.body.appendChild(toast);
      }
      toast.innerText = msg;
      toast.classList.remove('opacity-0', 'translate-y-3');
      toast.classList.add('opacity-100', 'translate-y-0');
      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-3');
      }, 3000);
    }

    // Universal Bill Share Modal Trigger (Text, PNG, PDF with Contact Picker)
    function openInvoiceShareModal() {
      const seller = document.getElementById('seller-name')?.value || 'Seller';
      const client = document.getElementById('client-name')?.value || 'Customer';
      const phone = document.getElementById('client-phone')?.value || '';
      const invNo = document.getElementById('invoice-no')?.value || 'INV-001';
      const total = document.getElementById('prev-grand-total')?.innerText || '0.00';
      const upi = document.getElementById('seller-upi')?.value || '';
      const deeplink = document.getElementById('btn-upi-deeplink');
      const upiLink = deeplink ? deeplink.href : '';
      const status = document.getElementById('bill-status')?.value || 'pending';
      const isGst = document.getElementById('enable-gst')?.checked;
      const gstin = document.getElementById('seller-gstin')?.value || '';

      // Clean formatted bill summary text
      let message = `*${isGst ? 'TAX INVOICE' : 'BILL / CASH MEMO'}*\n` +
        `*Seller:* ${seller}\n` +
        (isGst && gstin ? `*GSTIN:* ${gstin}\n` : '') +
        `*Billed To:* ${client}\n` +
        `*Invoice No:* ${invNo}\n` +
        `*Total Amount:* ${total}\n` +
        `*Status:* ${status === 'paid' ? 'PAID / SETTLED' : 'PAYMENT PENDING'}\n\n`;

      const enableQrBox = document.getElementById('enable-upi-qr');
      const isQrOn = enableQrBox ? enableQrBox.checked : true;
      if (status !== 'paid' && isQrOn && upi) {
        message += `*Pay Online via UPI (Pre-filled):*\n` +
          `${upiLink}\n\n` +
          `Or scan the QR code on your invoice. Payee UPI ID: *${upi}*\n`;
      } else if (status === 'paid') {
        message += `Thank you for your payment!\n`;
      } else {
        message += `Thank you for your business.\n`;
      }

      message += `_Generated via upibillmaker.com_`;

      if (window.openBillShareModal) {
        window.openBillShareModal({
          title: `${isGst ? 'Tax Invoice' : 'Bill'} (${invNo})`,
          filename: getInvoiceCombinedFilename('pdf').replace(/\.pdf$/i, ''),
          customerPhone: phone,
          text: message,
          onGetPNGBlob: getInvoicePNGBlob,
          onGetPDFBlob: getInvoicePDFBlob,
          onDownloadPNG: downloadAsPNG,
          onDownloadPDF: downloadAsPDF
        });
      }
    }
    window.openInvoiceShareModal = openInvoiceShareModal;

    const btnShareWhatsApp = document.getElementById('btn-share-whatsapp');
    if (btnShareWhatsApp) {
      btnShareWhatsApp.addEventListener('click', (e) => {
        e.preventDefault();
        openInvoiceShareModal();
      });
    }

    // Reset Form
    const btnReset = document.getElementById('btn-reset');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (confirm('Clear customer and item details? Business & GST settings will remain saved.')) {
          if (document.getElementById('client-name')) document.getElementById('client-name').value = '';
          if (document.getElementById('client-phone')) document.getElementById('client-phone').value = '';
          if (document.getElementById('client-aadhaar')) document.getElementById('client-aadhaar').value = '';
          if (document.getElementById('buyer-gstin')) document.getElementById('buyer-gstin').value = '';
          if (document.getElementById('discount-amt')) document.getElementById('discount-amt').value = 0;
          setDiscountType('flat', false);
          document.getElementById('invoice-no').value = 'GST-' + Math.floor(1000 + Math.random() * 9000);
          updateInvoice();
        }
      });
    }

    // Mobile Tab Switcher
    function switchMainTab(tab) {
      const colForm = document.getElementById('col-main-form');
      const colPreview = document.getElementById('col-main-preview');
      const btnEdit = document.getElementById('main-mob-tab-edit');
      const btnPreview = document.getElementById('main-mob-tab-preview');

      if (tab === 'edit') {
        colForm.classList.remove('hidden');
        colPreview.classList.add('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white flex items-center justify-center gap-1.5 shadow-sm';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
      } else {
        colForm.classList.add('hidden');
        colPreview.classList.remove('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white flex items-center justify-center gap-1.5 shadow-sm';
      }
    }

    // Toggle UPI QR Code on Bill
    document.getElementById('enable-upi-qr').addEventListener('change', function(e) {
      const active = e.target.checked;
      const badge = document.getElementById('qr-toggle-badge');
      const inputGroup = document.getElementById('upi-input-group');
      if (active) {
        badge.innerText = 'Active';
        badge.className = 'text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded';
        inputGroup.classList.remove('opacity-50');
      } else {
        badge.innerText = 'Disabled (Plain Bill)';
        badge.className = 'text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded';
        inputGroup.classList.add('opacity-50');
      }
      updateInvoice();
    });



    function updateIndustryMetaStrip() {
      const strip = document.getElementById('prev-industry-meta-strip');
      if (!strip) return;

      const items = [];

      if (currentTemplate === 'medical') {
        const dl = (document.getElementById('tpl-dl-no')?.value || '').trim();
        const doc = (document.getElementById('tpl-doctor-name')?.value || '').trim();
        const pat = (document.getElementById('tpl-patient-meta')?.value || '').trim();
        const rx = (document.getElementById('tpl-rx-ref')?.value || '').trim();

        let l1 = 'DL No:';
        let l2 = 'Doctor:';
        let l3 = 'Patient:';
        let l4 = 'Rx Ref:';

        if (currentInvoiceFormat === 'format-med-hospital') {
          l1 = 'UHID / Reg:';
          l2 = 'Consultant:';
          l3 = 'Patient / Bed:';
          l4 = 'Dept / Ward:';
        } else if (currentInvoiceFormat === 'format-med-lab') {
          l1 = 'Sample ID:';
          l2 = 'Ref. Doctor:';
          l3 = 'Patient:';
          l4 = 'Test Ref:';
        }

        if (dl) items.push(`<div><span class="font-bold text-slate-900">${l1}</span> ${escapeHTML(dl)}</div>`);
        if (doc) items.push(`<div><span class="font-bold text-slate-900">${l2}</span> ${escapeHTML(doc)}</div>`);
        if (pat) items.push(`<div><span class="font-bold text-slate-900">${l3}</span> ${escapeHTML(pat)}</div>`);
        if (rx) items.push(`<div><span class="font-bold text-slate-900">${l4}</span> ${escapeHTML(rx)}</div>`);

        if (items.length > 0) {
          strip.innerHTML = `<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">${items.join('')}</div>`;
          strip.className = 'border-b border-slate-800 bg-slate-50/30 py-1.5 px-3 text-xs text-slate-800';
          strip.classList.remove('hidden');
        } else {
          strip.classList.add('hidden');
          strip.innerHTML = '';
        }
      } else if (currentTemplate === 'restaurant') {
        const tbl = (document.getElementById('tpl-table-no')?.value || '').trim();
        const kot = (document.getElementById('tpl-kot-no')?.value || '').trim();
        const srv = (document.getElementById('tpl-server-name')?.value || '').trim();

        let l1 = 'Table:';
        let l2 = 'KOT / Order:';
        let l3 = 'Server:';

        if (currentInvoiceFormat === 'format-rest-thermal') {
          l1 = 'TBL:';
          l2 = 'KOT:';
          l3 = 'CASHIER:';
        }

        if (tbl) items.push(`<div><span class="font-bold text-slate-900">${l1}</span> ${escapeHTML(tbl)}</div>`);
        if (kot) items.push(`<div><span class="font-bold text-slate-900">${l2}</span> ${escapeHTML(kot)}</div>`);
        if (srv) items.push(`<div><span class="font-bold text-slate-900">${l3}</span> ${escapeHTML(srv)}</div>`);

        if (items.length > 0) {
          strip.innerHTML = `<div class="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 text-[11px]">${items.join('')}</div>`;
          strip.className = 'border-b border-slate-800 bg-slate-50/30 py-1.5 px-3 text-xs text-slate-800';
          strip.classList.remove('hidden');
        } else {
          strip.classList.add('hidden');
          strip.innerHTML = '';
        }
      } else if (currentTemplate === 'hotel') {
        const rm = (document.getElementById('tpl-room-no')?.value || '').trim();
        const gid = (document.getElementById('tpl-guest-id')?.value || '').trim();
        const cin = (document.getElementById('tpl-checkin')?.value || '').trim();
        const cout = (document.getElementById('tpl-checkout')?.value || '').trim();

        let l1 = 'Room:';
        if (currentInvoiceFormat === 'format-hotel-homestay') l1 = 'Cottage/Room:';

        if (rm) items.push(`<div><span class="font-bold text-slate-900">${l1}</span> ${escapeHTML(rm)}</div>`);
        if (gid) items.push(`<div><span class="font-bold text-slate-900">Guest ID:</span> ${escapeHTML(gid)}</div>`);
        if (cin) items.push(`<div><span class="font-bold text-slate-900">Check-in:</span> ${escapeHTML(cin)}</div>`);
        if (cout) items.push(`<div><span class="font-bold text-slate-900">Check-out:</span> ${escapeHTML(cout)}</div>`);

        if (items.length > 0) {
          strip.innerHTML = `<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">${items.join('')}</div>`;
          strip.className = 'border-b border-slate-800 bg-slate-50/30 py-1.5 px-3 text-xs text-slate-800';
          strip.classList.remove('hidden');
        } else {
          strip.classList.add('hidden');
          strip.innerHTML = '';
        }
      } else if (currentTemplate === 'rent') {
        const pan = (document.getElementById('tpl-landlord-pan')?.value || '').trim();
        const period = (document.getElementById('tpl-rent-period')?.value || '').trim();
        const addr = (document.getElementById('tpl-rent-address')?.value || '').trim();

        let l1 = 'Landlord PAN:';
        let l2 = 'Rent Month:';
        let l3 = 'Rented Property:';

        if (currentInvoiceFormat === 'format-rent-commercial') {
          l1 = 'Lessor PAN:';
          l2 = 'Lease Period:';
          l3 = 'Commercial Unit:';
        }

        if (pan) items.push(`<div><span class="font-bold text-slate-900">${l1}</span> ${escapeHTML(pan)}</div>`);
        if (period) items.push(`<div><span class="font-bold text-slate-900">${l2}</span> ${escapeHTML(period)}</div>`);
        if (addr) items.push(`<div class="w-full"><span class="font-bold text-slate-900">${l3}</span> ${escapeHTML(addr)}</div>`);

        if (items.length > 0) {
          strip.innerHTML = `
            <div class="space-y-0.5 text-[11px]">
              <div class="flex flex-wrap justify-between gap-3">${items.slice(0, 2).join('')}</div>
              ${items[2] || ''}
            </div>
          `;
          strip.className = 'border-b border-slate-800 bg-slate-50/30 py-1.5 px-3 text-xs text-slate-800';
          strip.classList.remove('hidden');
        } else {
          strip.classList.add('hidden');
          strip.innerHTML = '';
        }
      } else if (currentTemplate === 'tuition') {
        const roll = (document.getElementById('tpl-student-roll')?.value || '').trim();
        const course = (document.getElementById('tpl-course')?.value || '').trim();
        const mon = (document.getElementById('tpl-tuition-month')?.value || '').trim();

        let l1 = 'Roll No:';
        let l2 = 'Course:';
        let l3 = 'Fee Month:';

        if (currentInvoiceFormat === 'format-tuition-tutor') {
          l1 = 'Student ID:';
          l2 = 'Subject / Class:';
          l3 = 'Tuition Month:';
        } else if (currentInvoiceFormat === 'format-tuition-school') {
          l1 = 'Admission / Reg:';
          l2 = 'Grade / Stream:';
          l3 = 'Term / Session:';
        }

        if (roll) items.push(`<div><span class="font-bold text-slate-900">${l1}</span> ${escapeHTML(roll)}</div>`);
        if (course) items.push(`<div><span class="font-bold text-slate-900">${l2}</span> ${escapeHTML(course)}</div>`);
        if (mon) items.push(`<div><span class="font-bold text-slate-900">${l3}</span> ${escapeHTML(mon)}</div>`);

        if (items.length > 0) {
          strip.innerHTML = `<div class="flex flex-wrap items-center gap-6 text-[11px]">${items.join('')}</div>`;
          strip.className = 'border-b border-slate-800 bg-slate-50/30 py-1.5 px-3 text-xs text-slate-800';
          strip.classList.remove('hidden');
        } else {
          strip.classList.add('hidden');
          strip.innerHTML = '';
        }
      } else {
        strip.classList.add('hidden');
        strip.innerHTML = '';
      }
    }

    // Attach listeners to industry specific fields
    ['tpl-dl-no', 'tpl-doctor-name', 'tpl-patient-meta', 'tpl-rx-ref',
     'tpl-table-no', 'tpl-kot-no', 'tpl-server-name',
     'tpl-room-no', 'tpl-guest-id', 'tpl-checkin', 'tpl-checkout',
     'tpl-landlord-pan', 'tpl-rent-period', 'tpl-rent-address',
     'tpl-student-roll', 'tpl-course', 'tpl-tuition-month'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateInvoice);
      }
    });

    // Complete Industry Template Presets (Auto-populates full demo bill, items & specific fields)
    const templatePresets = {
      shop: {
        docType: 'TAX INVOICE',
        sellerName: 'Sharma Electronics & Services',
        sellerTagline: 'Laptop, Mobile & CCTV Sales & Repair',
        sellerPhone: '+91 98765 *****',
        sellerEmail: 'contact@demostore.in',
        sellerAddress: 'Shop 12, Commercial Complex, Sector 18, Noida, UP - 201301',
        sellerGstin: '07AABCS****B1Z8',
        sellerPan: 'AABCS****B',
        clientName: 'Rahul Verma',
        clientPhone: '+91 98111 *****',
        clientEmail: 'client@example.com',
        clientAddress: 'B-44, Sector 62, Noida, UP - 201309',
        clientGstin: '',
        signatory: 'Authorized Signatory',
        invoiceNotes: 'Thank you for your business! 30 Days warranty on hardware parts.',
        termsConditions: '1. Goods once sold will not be taken back without original bill.\n2. Warranty covers manufacturer defects only.',
        payeeUpi: 'sharma@demobank',
        enableGst: true,
        taxRate: '18',
        items: [
          { desc: 'Dell 24" FHD IPS Commercial Monitor (P2422H)', hsn: '8471', qty: 1, rate: 14500 },
          { desc: 'Logitech Wireless Keyboard & Mouse Combo (MK270)', hsn: '8471', qty: 2, rate: 1350 }
        ],
        industryFields: {}
      },
      medical: {
        docType: 'PHARMACY TAX INVOICE',
        sellerName: 'Sanjeevani Medicos & Healthcare',
        sellerTagline: 'Retail Chemist, Surgical & Healthcare Supplies',
        sellerPhone: '+91 98234 *****',
        sellerEmail: 'care@demopharmacy.in',
        sellerAddress: 'Shop 4, Civil Lines, Near City Hospital, New Delhi - 110054',
        sellerGstin: '07AAPCS****K1Z3',
        sellerPan: 'AAPCS****K',
        clientName: 'Amitabh Saxena (Age: 42 / M)',
        clientPhone: '+91 98711 *****',
        clientEmail: '',
        clientAddress: 'House No 120, Model Town, Delhi - 110009',
        clientGstin: '',
        signatory: 'Regd. Pharmacist',
        invoiceNotes: 'Schedule H & H1 drugs dispensed strictly against registered medical prescription.',
        termsConditions: '1. Medicines once sold cannot be returned without original batch receipt.\n2. Cold storage items (2-8°C) are non-returnable.',
        payeeUpi: 'sanjeevanimedicos@demobank',
        enableGst: true,
        taxRate: '12',
        items: [
          { desc: 'Amoxicillin & Potassium Clavulanate 625mg (10 Tabs Strip)', hsn: '3004', qty: 3, rate: 145 },
          { desc: 'Paracetamol 650mg Fast Relief (15 Tabs Strip)', hsn: '3004', qty: 2, rate: 42 },
          { desc: 'Digital Flexible Fast-Read Clinical Thermometer', hsn: '9025', qty: 1, rate: 299 }
        ],
        industryFields: {
          'tpl-dl-no': 'DL-20B/**** & DL-21B/****',
          'tpl-doctor-name': 'Dr. K. K. Aggarwal (MBBS - Reg: MCI-*****)',
          'tpl-patient-meta': 'Age: 42 Yrs / Male',
          'tpl-rx-ref': 'OPD Prescription #7741'
        }
      },
      restaurant: {
        docType: 'RESTAURANT CASH MEMO',
        sellerName: 'Royal Spice Kitchen & Cafe',
        sellerTagline: 'Authentic North Indian, Tandoor & Chinese Delicacies',
        sellerPhone: '+91 97112 *****',
        sellerEmail: 'dine@democafe.in',
        sellerAddress: 'Plot 14, Main Market, Connaught Place, New Delhi - 110001',
        sellerGstin: '07AABCR****M1Z9',
        sellerPan: 'AABCR****M',
        clientName: 'Walk-in Guest (Table 04)',
        clientPhone: '+91 98990 *****',
        clientEmail: '',
        clientAddress: 'Dining Hall - Table T-04',
        clientGstin: '',
        signatory: 'Manager / Cashier',
        invoiceNotes: 'Thank you for dining with us! Service charge is purely voluntary. Visit again!',
        termsConditions: '1. GST @ 5% applicable without input tax credit.\n2. FSSAI Central License compliant food preparation.',
        payeeUpi: 'royalspice@demobank',
        enableGst: true,
        taxRate: '5',
        items: [
          { desc: 'Paneer Butter Masala (Chef Special Handi)', hsn: '2106', qty: 1, rate: 360 },
          { desc: 'Dal Makhani (Slow-Cooked Overnight)', hsn: '2106', qty: 1, rate: 290 },
          { desc: 'Butter Naan (Fresh Clay Oven Tandoor)', hsn: '1905', qty: 4, rate: 45 },
          { desc: 'Fresh Lime Soda (Sweet & Salt)', hsn: '2202', qty: 2, rate: 95 }
        ],
        industryFields: {
          'tpl-table-no': 'Table T-04 (AC Hall)',
          'tpl-kot-no': 'KOT-8821',
          'tpl-server-name': 'Steward: Ramesh K.'
        }
      },
      hotel: {
        docType: 'HOTEL & STAY INVOICE',
        sellerName: 'The Grand Heritage Resort & Lodge',
        sellerTagline: 'Luxury Accommodations, Homestay & Dining Experience',
        sellerPhone: '+91 98991 *****',
        sellerEmail: 'stay@demohotel.in',
        sellerAddress: 'Mall Road, Near Lake View, Nainital, Uttarakhand - 263001',
        sellerGstin: '05AABCH****Q1Z4',
        sellerPan: 'AABCH****Q',
        clientName: 'Vikramaditya Rathore',
        clientPhone: '+91 98221 *****',
        clientEmail: 'guest@example.com',
        clientAddress: 'C-18, Malviya Nagar, Jaipur, Rajasthan - 302017',
        clientGstin: '',
        signatory: 'Front Office Manager',
        invoiceNotes: 'Check-in: 12:00 PM | Check-out: 11:00 AM. Thank you for staying with us!',
        termsConditions: '1. All guests must provide valid government photo ID at check-in.\n2. Room tariff includes complimentary Wi-Fi and swimming pool access.',
        payeeUpi: 'grandheritage@demobank',
        enableGst: true,
        taxRate: '12',
        items: [
          { desc: 'Deluxe Lake-View Room Tariff (2 Nights Stay)', hsn: '9963', qty: 2, rate: 3500 },
          { desc: 'Buffet Breakfast & High Tea (2 Guests - 2 Days)', hsn: '9963', qty: 2, rate: 450 },
          { desc: 'Airport / Railway Station AC Cab Pick-up Service', hsn: '9964', qty: 1, rate: 1200 }
        ],
        industryFields: {
          'tpl-room-no': 'Deluxe Suite Room 204 (Lake View)',
          'tpl-guest-id': 'Govt ID Ref: Aadhaar ****-8912',
          'tpl-checkin': '14 Oct 2026, 12:00 PM',
          'tpl-checkout': '16 Oct 2026, 11:00 AM'
        }
      },
      rent: {
        docType: 'HOUSE RENT RECEIPT (HRA)',
        sellerName: 'Rajesh Kumar (Landlord)',
        sellerTagline: 'House Rent Receipt (Income Tax Form 26C Exemption)',
        sellerPhone: '+91 98100 *****',
        sellerEmail: 'landlord@example.com',
        sellerAddress: 'Owner of Property: Flat 402, Green Valley Apartments, Sector 45, Gurgaon - 122003',
        sellerGstin: '',
        sellerPan: 'ABCDE****F',
        clientName: 'Rahul Verma (Tenant)',
        clientPhone: '+91 98111 *****',
        clientEmail: 'tenant@example.com',
        clientAddress: 'Tenant residing at Flat 402, Green Valley Apartments, Sector 45, Gurgaon, HR - 122003',
        clientGstin: '',
        signatory: 'Rajesh Kumar (Landlord)',
        invoiceNotes: 'Received with thanks from tenant towards monthly residential rent. Valid for Income Tax HRA Exemption under Sec 10(13A).',
        termsConditions: '1. Rent received for residential occupancy per Registered Tenancy Agreement.\n2. Landlord PAN is declared valid for Income Tax HRA rebate.',
        payeeUpi: 'rajeshkumar.landlord@demobank',
        enableGst: false,
        taxRate: '0',
        items: [
          { desc: 'Residential House Rent for October 2026 (01 Oct to 31 Oct)', hsn: '9972', qty: 1, rate: 22000 },
          { desc: 'Society Monthly Maintenance & Common Area Charges', hsn: '9972', qty: 1, rate: 2500 }
        ],
        industryFields: {
          'tpl-landlord-pan': 'ABCDE****F',
          'tpl-rent-period': 'October 2026 (01 Oct - 31 Oct)',
          'tpl-rent-address': 'Flat 402, Green Valley Apartments, Sector 45, Gurgaon, HR - 122003'
        }
      },
      tuition: {
        docType: 'TUITION FEE RECEIPT',
        sellerName: 'Apex Mathematics & Science Academy',
        sellerTagline: 'IIT-JEE, NEET & CBSE Board Foundation Coaching',
        sellerPhone: '+91 99887 *****',
        sellerEmail: 'admissions@demoacademy.in',
        sellerAddress: 'B-12, Coaching Hub, Kalu Sarai, Near Hauz Khas, New Delhi - 110016',
        sellerGstin: '',
        sellerPan: 'APEXA****L',
        clientName: 'Aarav Sharma (Student)',
        clientPhone: '+91 98765 *****',
        clientEmail: 'parent@example.com',
        clientAddress: 'D-88, South Extension Part 1, New Delhi - 110049',
        clientGstin: '',
        signatory: 'Director / Academic Head',
        invoiceNotes: 'Monthly tuition fee received with thanks. Classes conducted 5 days a week. Fee once paid is non-refundable.',
        termsConditions: '1. Receipt must be produced for obtaining monthly classroom access card.\n2. Study material issued on fee clearance.',
        payeeUpi: 'apexacademy@demobank',
        enableGst: false,
        taxRate: '0',
        items: [
          { desc: 'Monthly Coaching Tuition Fee (October 2026 - Class 10 Batch)', hsn: '9992', qty: 1, rate: 3500 },
          { desc: 'Comprehensive Study Material & Weekly Practice Test Series', hsn: '9992', qty: 1, rate: 500 }
        ],
        industryFields: {
          'tpl-student-roll': 'APX-2026-****',
          'tpl-course': 'Class 10 CBSE (Maths, Physics, Chemistry)',
          'tpl-tuition-month': 'October 2026'
        }
      }
    };

    // Category-Specific Authentic Indian Invoice Formats
    const categoryFormats = {
      shop: [
        { id: 'format-shop-a4', label: 'Standard B2B Tax Invoice (A4)' },
        { id: 'format-shop-counter', label: 'Retail Store Cash Memo' },
        { id: 'format-shop-corporate', label: 'Corporate Trade Invoice' }
      ],
      medical: [
        { id: 'format-med-chemist', label: 'Retail Pharmacy & Chemist Memo (Rx)' },
        { id: 'format-med-hospital', label: 'Hospital & OPD Consultation Bill' },
        { id: 'format-med-lab', label: 'Diagnostic & Pathology Lab Slip' }
      ],
      restaurant: [
        { id: 'format-rest-thermal', label: 'Thermal POS Slip (80mm Narrow)' },
        { id: 'format-rest-dining', label: 'Dining Guest Check (Table Bill)' },
        { id: 'format-rest-taxinv', label: 'Fine-Dine Food Tax Invoice (A4)' }
      ],
      hotel: [
        { id: 'format-hotel-resort', label: 'Luxury Resort & Hotel Folio' },
        { id: 'format-hotel-homestay', label: 'Homestay & Guest House Voucher' },
        { id: 'format-hotel-express', label: 'Express Checkout Memo' }
      ],
      rent: [
        { id: 'format-rent-hra', label: 'Official HRA Exemption Receipt (Sec 10)' },
        { id: 'format-rent-monthly', label: 'Monthly House Rent Voucher' },
        { id: 'format-rent-commercial', label: 'Commercial Property Lease Memo' }
      ],
      tuition: [
        { id: 'format-tuition-coaching', label: 'Coaching Center & Academy Slip' },
        { id: 'format-tuition-tutor', label: 'Private Home Tutor Voucher' },
        { id: 'format-tuition-school', label: 'School / College Term Fee Receipt' }
      ]
    };

    // 1-Click Professional Industry Template Switcher (Live updates form, items, QR and preview)
    function switchTemplate(type) {
      currentTemplate = type;
      const preset = templatePresets[type] || templatePresets.shop;
      const isGstBox = document.getElementById('enable-gst');
      const taxRate = document.getElementById('tax-rate');
      const indFields = document.getElementById('industry-specific-fields');
      const docTypeBadge = document.getElementById('prev-doc-type');

      // Update Tab Styles
      const themeColors = {
        shop: 'text-white bg-brand-600 border-brand-700 shadow-sm font-bold',
        medical: 'text-white bg-teal-600 border-teal-700 shadow-sm font-bold',
        restaurant: 'text-white bg-orange-600 border-orange-700 shadow-sm font-bold',
        hotel: 'text-white bg-indigo-600 border-indigo-700 shadow-sm font-bold',
        rent: 'text-white bg-emerald-600 border-emerald-700 shadow-sm font-bold',
        tuition: 'text-white bg-blue-600 border-blue-700 shadow-sm font-bold'
      };

      ['shop', 'medical', 'restaurant', 'hotel', 'rent', 'tuition'].forEach(t => {
        const btn = document.getElementById(`tab-tpl-${t}`);
        if (!btn) return;
        if (t === type) {
          btn.className = `tpl-btn w-full py-2 px-1 sm:px-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 text-center text-[11px] sm:text-xs ${themeColors[t] || themeColors.shop}`;
        } else {
          btn.className = 'tpl-btn w-full py-2 px-1 sm:px-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 text-center text-[11px] sm:text-xs bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50 font-semibold';
        }
      });

      const custBtn = document.getElementById('tab-tpl-custom');
      if (custBtn) {
        if (type === 'custom') {
          custBtn.className = 'tpl-btn col-span-3 sm:col-span-1 py-2 px-1 sm:px-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 text-center text-[11px] sm:text-xs text-white bg-purple-600 border-purple-700 shadow-md font-bold';
        } else {
          custBtn.className = 'tpl-btn col-span-3 sm:col-span-1 py-2 px-1 sm:px-2 rounded-xl border transition-all bg-gradient-to-r from-purple-50 to-indigo-50 text-purple-700 border-purple-300 hover:border-purple-400 hover:from-purple-100 hover:to-indigo-100 cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 text-center text-[11px] sm:text-xs font-bold shadow-sm';
        }
      }

      if (type !== 'custom') {
        const thead = document.querySelector('#invoice-preview-container thead tr');
        if (thead) {
          thead.style.background = '';
          thead.style.color = '';
        }
        if (docTypeBadge) docTypeBadge.style.color = '';
        const thHsnSpan = document.querySelector('#th-hsn span');
        if (thHsnSpan) thHsnSpan.innerText = 'HSN/SAC';
      }

      // Show/Hide Field Groups
      if (type === 'shop') {
        if (indFields) indFields.classList.add('hidden');
      } else {
        if (indFields) indFields.classList.remove('hidden');
      }

      ['medical', 'restaurant', 'hotel', 'rent', 'tuition'].forEach(t => {
        const grp = document.getElementById(`field-group-${t}`);
        if (grp) {
          if (t === type) grp.classList.remove('hidden');
          else grp.classList.add('hidden');
        }
      });

      // Update Dedicated Subpage Jump Banner
      const dedicatedBanner = document.getElementById('dedicated-page-banner');
      const dedicatedName = document.getElementById('dedicated-banner-name');
      const dedicatedLink = document.getElementById('dedicated-banner-link');
      if (dedicatedBanner && dedicatedName && dedicatedLink) {
        const subpageInfo = {
          medical: { name: 'Pharmacy & Medical Bill Maker', url: 'medical-bill.html' },
          restaurant: { name: 'Restaurant & Cafe Food Bill Slip', url: 'restaurant-bill.html' },
          hotel: { name: 'Hotel & Stay Guest Folio Maker', url: 'hotel-receipt.html' },
          rent: { name: 'House Rent Receipt (HRA) Generator', url: 'rent-receipt.html' },
          tuition: { name: 'Coaching & Tuition Fee Receipt Maker', url: 'tuition-receipt.html' }
        };
        if (subpageInfo[type]) {
          dedicatedName.innerText = subpageInfo[type].name;
          dedicatedLink.href = subpageInfo[type].url;
          dedicatedBanner.classList.remove('hidden');
        } else {
          dedicatedBanner.classList.add('hidden');
        }
      }

      // Load Complete Preset Values into Form
      if (docTypeBadge) docTypeBadge.innerText = preset.docType;
      const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };

      setVal('seller-name', preset.sellerName);
      setVal('seller-tagline', preset.sellerTagline);
      setVal('seller-phone', preset.sellerPhone);
      setVal('seller-email', preset.sellerEmail);
      setVal('seller-address', preset.sellerAddress);
      setVal('seller-gstin', preset.sellerGstin);
      setVal('seller-pan', preset.sellerPan);
      setVal('seller-upi', preset.payeeUpi);
      setVal('client-name', preset.clientName);
      setVal('client-phone', preset.clientPhone);
      setVal('client-email', preset.clientEmail);
      setVal('client-address', preset.clientAddress);
      setVal('buyer-gstin', preset.clientGstin);
      setVal('signatory-name', preset.signatory || 'Authorized Signatory');
      setVal('invoice-notes', preset.invoiceNotes);
      setVal('terms-conditions', preset.termsConditions);

      const sigCursive = document.getElementById('prev-signature-cursive');
      if (sigCursive) sigCursive.innerText = preset.signatory || 'Authorized Signatory';

      if (isGstBox) {
        isGstBox.checked = preset.enableGst;
        const gstRateSection = document.getElementById('gst-rate-section');
        if (gstRateSection) gstRateSection.style.display = preset.enableGst ? 'block' : 'none';
      }
      if (taxRate) taxRate.value = preset.taxRate;

      // Populate Industry-Specific Input Fields
      if (preset.industryFields) {
        Object.entries(preset.industryFields).forEach(([id, val]) => {
          setVal(id, val);
        });
      }

      // Populate Line Items with Responsive Mobile 2-Line Cards
      const itemsContainer = document.getElementById('items-container');
      if (itemsContainer && preset.items && preset.items.length > 0) {
        itemsContainer.innerHTML = '';
        preset.items.forEach(it => {
          const div = document.createElement('div');
          div.className = 'item-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
          div.innerHTML = `
            <div class="sm:col-span-5 flex items-center gap-1.5">
              <div class="flex-1 min-w-0">
                <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Item / Service Name</label>
                <input type="text" class="item-desc w-full text-sm px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                       placeholder="Item / Service description" value="${it.desc.replace(/"/g, '&quot;')}">
              </div>
              <button type="button" class="btn-remove-item sm:hidden text-slate-400 hover:text-rose-600 p-2 mt-3.5 rounded-md hover:bg-rose-50" title="Delete Item">
                <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
              </button>
            </div>
            <div class="grid grid-cols-3 gap-2 sm:contents">
              <div class="min-w-0 sm:col-span-2">
                <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">HSN/SAC</label>
                <input type="text" class="item-hsn w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-center font-mono bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                       placeholder="HSN" value="${it.hsn}">
              </div>
              <div class="min-w-0 sm:col-span-2">
                <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Quantity</label>
                <input type="number" min="1" class="item-qty w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-center bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                       placeholder="Qty" value="${it.qty}">
              </div>
              <div class="min-w-0 sm:col-span-2">
                <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Price (₹)</label>
                <input type="number" min="0" step="any" class="item-price w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-right font-mono bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                       placeholder="Price (₹)" value="${it.rate}">
              </div>
            </div>
            <div class="hidden sm:block sm:col-span-1 text-center">
              <button type="button" class="btn-remove-item text-slate-400 hover:text-rose-600 p-1" title="Delete Item">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          `;
          itemsContainer.appendChild(div);
          attachRowEvents(div);
        });
        if (window.lucide) lucide.createIcons();
      }

      // Apply Authentic Theme Styling & Subtitle to Invoice Preview
      const previewContainer = document.getElementById('invoice-preview-container');
      if (previewContainer) {
        ['theme-shop', 'theme-medical', 'theme-restaurant', 'theme-hotel', 'theme-rent', 'theme-tuition'].forEach(cls => {
          previewContainer.classList.remove(cls);
        });
        previewContainer.classList.add(`theme-${type}`);
      }

      const subtitleEl = document.getElementById('prev-doc-subtitle');
      if (subtitleEl) {
        const subtitles = {
          shop: '(Issued under Section 31 of CGST Act, 2017 • Original for Recipient)',
          medical: '(Retail Pharmacy Cash Memo • Regd. Under D&C Act 1940 & Rules • Schedule H/H1)',
          restaurant: '(Dining & FSSAI Compliant Food Services Memo • Original Customer Copy)',
          hotel: '(Guest Folio & Stay Invoice • Category SAC 9963 • Luxury Accommodations)',
          rent: '(Official Rent Receipt for Income Tax HRA Exemption u/s 10(13A))',
          tuition: '(Official Coaching / Institute Fee Receipt • Student Copy)'
        };
        subtitleEl.innerText = subtitles[type] || subtitles.shop;
      }

      // Populate Category-Specific Authentic Formats into the single Format dropdown
      const formatSelect = document.getElementById('invoice-format-select');
      const catFormats = categoryFormats[type] || categoryFormats.shop;
      if (formatSelect) {
        formatSelect.innerHTML = '';
        catFormats.forEach(fmt => {
          const opt = document.createElement('option');
          opt.value = fmt.id;
          opt.textContent = fmt.label;
          formatSelect.appendChild(opt);
        });

        // Determine format: saved format for this category or default to first
        let chosenFormat = catFormats[0].id;
        try {
          const saved = localStorage.getItem('upibill_invoice_format_' + type);
          if (saved && catFormats.some(f => f.id === saved)) {
            chosenFormat = saved;
          }
        } catch(e) {}
        formatSelect.value = chosenFormat;
        setInvoiceFormat(chosenFormat);
      }

      // Update Quick Add Item Chips
      renderQuickItemChips(type);

      // Immediately Update Live Preview
      updateInvoice();
    }

    // Quick Add Popular Line Items (Make bill making ultra-fast)
    const templateQuickItems = {
      shop: [
        { desc: 'Mobile Screen / Display Replacement', rate: 1800, hsn: '8471' },
        { desc: 'Laptop OS Installation & Cleanup', rate: 850, hsn: '9987' },
        { desc: 'Logitech Wireless Mouse', rate: 450, hsn: '8471' },
        { desc: '65W Fast Type-C Charger', rate: 650, hsn: '8504' },
        { desc: 'CCTV Camera 2MP HD + Installation', rate: 2800, hsn: '8525' },
        { desc: 'General Service & Diagnostic Fee', rate: 350, hsn: '9987' }
      ],
      medical: [
        { desc: 'Paracetamol 650mg (15 Tabs Strip)', rate: 42, hsn: '3004' },
        { desc: 'Amoxicillin 625mg (10 Tabs Strip)', rate: 145, hsn: '3004' },
        { desc: 'Vitamin C 500mg Chewable (15 Tabs)', rate: 95, hsn: '3004' },
        { desc: 'Cough & Cold Relief Syrup 100ml', rate: 120, hsn: '3004' },
        { desc: 'Fast-Acting Pain Relief Gel 30g', rate: 135, hsn: '3004' },
        { desc: 'Surgical 3-Ply Protective Face Mask (Box of 50)', rate: 150, hsn: '6307' }
      ],
      restaurant: [
        { desc: 'Paneer Butter Masala (Handi)', rate: 360, hsn: '2106' },
        { desc: 'Dal Makhani (Special)', rate: 290, hsn: '2106' },
        { desc: 'Butter Naan (Clay Tandoor)', rate: 45, hsn: '1905' },
        { desc: 'Veg Dum Biryani with Raita', rate: 280, hsn: '2106' },
        { desc: 'Masala Chai / Coffee', rate: 35, hsn: '2202' },
        { desc: 'Fresh Lime Soda (Sweet & Salt)', rate: 95, hsn: '2202' }
      ],
      hotel: [
        { desc: 'Deluxe AC Room - 1 Night Tariff', rate: 2500, hsn: '9963' },
        { desc: 'Executive Suite - 1 Night Tariff', rate: 4500, hsn: '9963' },
        { desc: 'Buffet Breakfast & Morning Coffee', rate: 350, hsn: '9963' },
        { desc: 'Extra Rollaway Bed with Linen', rate: 800, hsn: '9963' },
        { desc: 'Express In-House Laundry Service', rate: 250, hsn: '9997' },
        { desc: 'Airport Cab Transfer Pickup', rate: 1200, hsn: '9964' }
      ],
      rent: [
        { desc: 'Monthly Residential Apartment Rent', rate: 18000, hsn: '9972' },
        { desc: 'Monthly Society Maintenance Charges', rate: 2500, hsn: '9972' },
        { desc: 'Dedicated Covered Car Parking Space', rate: 1500, hsn: '9972' },
        { desc: 'Electricity & Water Utility Contribution', rate: 1850, hsn: '9972' }
      ],
      tuition: [
        { desc: 'Monthly Coaching Tuition Fee', rate: 3500, hsn: '9992' },
        { desc: 'Printed Study Modules & Assignment Booklet', rate: 500, hsn: '9992' },
        { desc: 'Monthly Mock Test & Assessment Series', rate: 750, hsn: '9992' },
        { desc: 'Annual Registration & Library Fee', rate: 1000, hsn: '9992' }
      ]
    };

    function getActiveQuickItems(type) {
      const activeType = type || currentTemplate || 'shop';
      try {
        const saved = localStorage.getItem('upibill_custom_quick_items_' + activeType);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch(e) {}
      return templateQuickItems[activeType] || templateQuickItems.shop;
    }

    function renderQuickItemChips(type) {
      const container = document.getElementById('quick-item-chips');
      if (!container) return;
      const activeType = type || currentTemplate || 'shop';
      const items = getActiveQuickItems(activeType);
      container.innerHTML = '';
      items.forEach(it => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-[11px] font-semibold bg-white hover:bg-amber-100 text-slate-800 border border-amber-300/80 px-2.5 py-1 rounded-md transition-all shadow-sm hover:scale-[1.02] cursor-pointer flex items-center gap-1 active:scale-95';
        btn.innerHTML = `<span class="text-amber-600 font-bold">+</span> <span>${escapeHTML(it.desc)}</span> <span class="font-mono text-emerald-700 font-bold ml-0.5">₹${it.rate}</span>`;
        btn.onclick = () => quickAddItem(it.desc, it.rate, it.hsn || '');
        container.appendChild(btn);
      });

      // Quick Add / Customize Action Button
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'text-[10px] font-bold text-amber-800 hover:text-amber-950 bg-amber-100 hover:bg-amber-200 border border-dashed border-amber-400 px-2.5 py-1 rounded-md transition-all flex items-center gap-1 cursor-pointer';
      editBtn.innerHTML = `<i data-lucide="edit-3" class="w-3 h-3 text-amber-700"></i> <span>Edit / Add Custom</span>`;
      editBtn.onclick = () => openQuickItemsModal();
      container.appendChild(editBtn);

      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function quickAddItem(desc, rate, hsn) {
      const itemsContainer = document.getElementById('items-container');
      if (!itemsContainer) return;

      // If exactly 1 row exists and it's blank, replace it
      const existingRows = itemsContainer.querySelectorAll('.item-row');
      if (existingRows.length === 1) {
        const firstDesc = existingRows[0].querySelector('.item-desc')?.value.trim();
        const firstPrice = parseFloat(existingRows[0].querySelector('.item-price')?.value) || 0;
        if (!firstDesc && firstPrice === 0) {
          existingRows[0].remove();
        }
      }

      const div = document.createElement('div');
      div.className = 'item-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
      div.innerHTML = `
        <div class="sm:col-span-5 flex items-center gap-1.5">
          <div class="flex-1 min-w-0">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Item / Service Name</label>
            <input type="text" class="item-desc w-full text-sm px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="Item / Service description" value="${desc.replace(/"/g, '&quot;')}">
          </div>
          <button type="button" class="btn-remove-item sm:hidden text-slate-400 hover:text-rose-600 p-2 mt-3.5 rounded-md hover:bg-rose-50" title="Delete Item">
            <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
          </button>
        </div>
        <div class="grid grid-cols-3 gap-2 sm:contents">
          <div class="min-w-0 sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">HSN/SAC</label>
            <input type="text" class="item-hsn w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-center font-mono bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="HSN" value="${hsn || ''}">
          </div>
          <div class="min-w-0 sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Quantity</label>
            <input type="number" min="1" class="item-qty w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-center bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="Qty" value="1">
          </div>
          <div class="min-w-0 sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-0.5">Price (₹)</label>
            <input type="number" min="0" step="any" class="item-price w-full text-xs sm:text-sm px-1.5 sm:px-2 py-1.5 text-right font-mono bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500"
                   placeholder="Price (₹)" value="${rate}">
          </div>
        </div>
        <div class="hidden sm:block sm:col-span-1 text-center">
          <button type="button" class="btn-remove-item text-slate-400 hover:text-rose-600 p-1" title="Delete Item">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `;
      itemsContainer.appendChild(div);
      attachRowEvents(div);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
      updateInvoice();
      showMemoryToast(`Added "${desc}" (₹${rate}) to bill`);
    }

    // Modal Operations for Custom Quick Items
    function openQuickItemsModal() {
      const modal = document.getElementById('quick-items-modal');
      const list = document.getElementById('quick-items-editor-list');
      if (!modal || !list) return;

      const activeType = currentTemplate || 'shop';
      const items = getActiveQuickItems(activeType);
      list.innerHTML = '';

      items.forEach(it => {
        renderQuickItemEditorRow(it.desc, it.rate, it.hsn || '');
      });

      if (items.length === 0) {
        addEmptyQuickItemRow();
      }

      modal.classList.remove('hidden');
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function closeQuickItemsModal() {
      const modal = document.getElementById('quick-items-modal');
      if (modal) modal.classList.add('hidden');
    }

    function renderQuickItemEditorRow(desc = '', rate = '', hsn = '') {
      const list = document.getElementById('quick-items-editor-list');
      if (!list) return;
      const div = document.createElement('div');
      div.className = 'quick-editor-row flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200';
      div.innerHTML = `
        <div class="flex-1 min-w-0">
          <input type="text" class="quick-edit-desc w-full text-xs px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-brand-500 font-medium" placeholder="Item Name (e.g. Rice 5kg / Repair Fee)" value="${escapeHTML(desc)}">
        </div>
        <div class="w-24 shrink-0">
          <div class="relative">
            <span class="absolute left-2 top-1.5 text-xs text-slate-400 font-bold">₹</span>
            <input type="number" step="any" min="0" class="quick-edit-rate w-full text-xs pl-5 pr-2 py-1.5 bg-white rounded border border-slate-300 font-mono font-bold text-slate-800 focus:ring-2 focus:ring-brand-500" placeholder="0" value="${rate !== '' ? rate : ''}">
          </div>
        </div>
        <div class="w-20 hidden sm:block shrink-0">
          <input type="text" class="quick-edit-hsn w-full text-xs px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-center text-slate-600 focus:ring-2 focus:ring-brand-500" placeholder="HSN" value="${escapeHTML(hsn || '')}">
        </div>
        <button type="button" onclick="this.closest('.quick-editor-row').remove()" class="text-slate-400 hover:text-rose-600 p-1.5 rounded hover:bg-rose-50 transition-colors cursor-pointer shrink-0" title="Delete">
          <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
        </button>
      `;
      list.appendChild(div);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function addEmptyQuickItemRow() {
      renderQuickItemEditorRow('', '', '');
      const list = document.getElementById('quick-items-editor-list');
      if (list && list.lastElementChild) {
        const inp = list.lastElementChild.querySelector('.quick-edit-desc');
        if (inp) inp.focus();
      }
    }

    function saveCustomQuickItems() {
      const rows = document.querySelectorAll('.quick-editor-row');
      const items = [];
      rows.forEach(r => {
        const desc = r.querySelector('.quick-edit-desc')?.value.trim();
        const rate = parseFloat(r.querySelector('.quick-edit-rate')?.value) || 0;
        const hsn = r.querySelector('.quick-edit-hsn')?.value.trim() || '';
        if (desc) {
          items.push({ desc, rate, hsn });
        }
      });

      if (items.length === 0) {
        alert('Please add at least 1 item name, or click Reset Defaults.');
        return;
      }

      const activeType = currentTemplate || 'shop';
      try {
        localStorage.setItem('upibill_custom_quick_items_' + activeType, JSON.stringify(items));
      } catch(e) {}

      renderQuickItemChips(activeType);
      closeQuickItemsModal();
      showMemoryToast('Quick items saved! 1-Tap buttons updated.');
    }

    function resetQuickItemsToDefault() {
      if (confirm('Reset quick items to standard defaults for this category?')) {
        const activeType = currentTemplate || 'shop';
        try {
          localStorage.removeItem('upibill_custom_quick_items_' + activeType);
        } catch(e) {}
        renderQuickItemChips(activeType);
        openQuickItemsModal();
        showMemoryToast('Reset to standard template items.');
      }
    }

    function importItemsFromCurrentBill() {
      const rows = document.querySelectorAll('.item-row');
      let count = 0;
      rows.forEach(r => {
        const desc = r.querySelector('.item-desc')?.value.trim();
        const rate = parseFloat(r.querySelector('.item-price')?.value) || 0;
        const hsn = r.querySelector('.item-hsn')?.value.trim() || '';
        if (desc) {
          renderQuickItemEditorRow(desc, rate, hsn);
          count++;
        }
      });

      if (count === 0) {
        showMemoryToast('No items currently in your bill to import.');
      } else {
        showMemoryToast(`Imported ${count} item(s) from current bill! Click "Save" below.`);
      }
    }

    // ==========================================
    // Custom Template Builder Operations
    // ==========================================
    function openCustomTemplateBuilder() {
      const modal = document.getElementById('custom-template-modal');
      if (modal) {
        modal.classList.remove('hidden');
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      }
      loadCustomTemplateConfigToModal();
    }

    function closeCustomTemplateBuilder() {
      const modal = document.getElementById('custom-template-modal');
      if (modal) modal.classList.add('hidden');
    }

    function setCustFormat(fmt) {
      const input = document.getElementById('cust-tpl-format-val');
      if (input) input.value = fmt;

      document.querySelectorAll('.cust-fmt-card').forEach(c => {
        c.classList.remove('border-2', 'border-purple-600', 'bg-purple-50/50');
        c.classList.add('border-slate-200', 'bg-white');
      });
      const activeBtnId = {
        'format-shop-a4': 'btn-cust-fmt-a4',
        'format-shop-counter': 'btn-cust-fmt-counter',
        'format-shop-corporate': 'btn-cust-fmt-corporate',
        'format-rest-thermal': 'btn-cust-fmt-thermal'
      }[fmt] || 'btn-cust-fmt-a4';

      const activeBtn = document.getElementById(activeBtnId);
      if (activeBtn) {
        activeBtn.classList.remove('border-slate-200', 'bg-white');
        activeBtn.classList.add('border-2', 'border-purple-600', 'bg-purple-50/50');
      }

      // Auto-suggest contextual title if title matches one of the standard defaults
      const titleInput = document.getElementById('cust-tpl-title');
      if (titleInput && (!titleInput.value || ['TAX INVOICE', 'RETAIL CASH MEMO', 'COMMERCIAL TRADE INVOICE', 'CASH RECEIPT'].includes(titleInput.value.trim()))) {
        if (fmt === 'format-shop-counter') {
          setCustTplTitle('RETAIL CASH MEMO', '(Retail Counter Cash Sales Memo)');
        } else if (fmt === 'format-shop-corporate') {
          setCustTplTitle('COMMERCIAL TRADE INVOICE', '(Corporate B2B Trade & Goods Supply Invoice • Triplicate Copy)');
        } else if (fmt === 'format-rest-thermal') {
          setCustTplTitle('CASH RECEIPT', '(Express Thermal Counter Slip)');
        } else {
          setCustTplTitle('TAX INVOICE', '(Issued under Section 31 of CGST Act, 2017 • Original for Recipient)');
        }
      }
    }

    function setCustTermsPreset(type) {
      const t = document.getElementById('cust-tpl-terms');
      if (!t) return;
      if (type === 'retail') {
        t.value = "1. Goods once sold will not be taken back or exchanged.\n2. Payment strictly upon bill presentation.\n3. All disputes subject to local jurisdiction.";
      } else if (type === 'pharma') {
        t.value = "1. Medicines once sold cannot be returned without original batch verification.\n2. Schedule H/H1 drugs supplied only against valid registered practitioner's prescription.\n3. Retain bill for manufacturer warranty.";
      } else if (type === 'service') {
        t.value = "1. Payment terms: 50% advance, balance on milestone completion.\n2. Intellectual property passes upon full payment settlement.\n3. Late payment interest @18% p.a.";
      } else if (type === 'warranty') {
        t.value = "1. Warranty covers manufacturing defects as per brand policy only.\n2. Physical damage or water ingress voids warranty.\n3. Please keep this invoice and original box safe for warranty claims.";
      }
    }

    function setCustTplTitle(title, sub) {
      const t = document.getElementById('cust-tpl-title');
      const s = document.getElementById('cust-tpl-subtitle');
      if (t) t.value = title;
      if (s) s.value = sub;
    }

    function setCustThemeColor(color, label) {
      const input = document.getElementById('cust-tpl-color-val');
      if (input) input.value = color;
      const customColorPicker = document.getElementById('cust-custom-color');
      if (customColorPicker) customColorPicker.value = color;

      document.querySelectorAll('.cust-color-btn').forEach(btn => {
        btn.classList.remove('border-2', 'border-purple-600');
        btn.classList.add('border', 'border-slate-200');
      });
      if (window.event && window.event.currentTarget && window.event.currentTarget.classList.contains('cust-color-btn')) {
        window.event.currentTarget.classList.add('border-2', 'border-purple-600');
        window.event.currentTarget.classList.remove('border-slate-200');
      }
    }

    function loadCustomTemplateConfigToModal() {
      try {
        const saved = localStorage.getItem('upibill_custom_template');
        if (saved) {
          const config = JSON.parse(saved);
          if (config.format) setCustFormat(config.format);
          if (config.title && document.getElementById('cust-tpl-title')) document.getElementById('cust-tpl-title').value = config.title;
          if (config.subtitle !== undefined && document.getElementById('cust-tpl-subtitle')) document.getElementById('cust-tpl-subtitle').value = config.subtitle;
          if (config.color && document.getElementById('cust-tpl-color-val')) {
            document.getElementById('cust-tpl-color-val').value = config.color;
            if (document.getElementById('cust-custom-color')) document.getElementById('cust-custom-color').value = config.color;
          }
          if (config.descName && document.getElementById('cust-col-desc-name')) document.getElementById('cust-col-desc-name').value = config.descName;
          if (config.hsnName && document.getElementById('cust-col-hsn-name')) document.getElementById('cust-col-hsn-name').value = config.hsnName;
          if (config.terms !== undefined && document.getElementById('cust-tpl-terms')) document.getElementById('cust-tpl-terms').value = config.terms;
          if (config.showSno !== undefined && document.getElementById('cust-col-sno')) document.getElementById('cust-col-sno').checked = config.showSno;
          if (config.showHsn !== undefined && document.getElementById('cust-col-hsn')) document.getElementById('cust-col-hsn').checked = config.showHsn;
          if (config.showQty !== undefined && document.getElementById('cust-col-qty')) document.getElementById('cust-col-qty').checked = config.showQty;
          if (config.showRate !== undefined && document.getElementById('cust-col-rate')) document.getElementById('cust-col-rate').checked = config.showRate;
          if (config.showQr !== undefined && document.getElementById('cust-sec-qr')) document.getElementById('cust-sec-qr').checked = config.showQr;
          if (config.showTerms !== undefined && document.getElementById('cust-sec-terms')) document.getElementById('cust-sec-terms').checked = config.showTerms;
          if (config.showSign !== undefined && document.getElementById('cust-sec-sign')) document.getElementById('cust-sec-sign').checked = config.showSign;
          if (config.showTax !== undefined && document.getElementById('cust-sec-tax')) document.getElementById('cust-sec-tax').checked = config.showTax;
        }
      } catch(e) {}
    }

    function saveAndApplyCustomTemplate() {
      const config = {
        format: document.getElementById('cust-tpl-format-val')?.value || 'format-shop-a4',
        title: document.getElementById('cust-tpl-title')?.value.trim() || 'TAX INVOICE',
        subtitle: document.getElementById('cust-tpl-subtitle')?.value.trim() || '',
        color: document.getElementById('cust-tpl-color-val')?.value || '#7c3aed',
        descName: document.getElementById('cust-col-desc-name')?.value.trim() || 'Description of Goods / Services',
        hsnName: document.getElementById('cust-col-hsn-name')?.value.trim() || 'HSN/SAC',
        terms: document.getElementById('cust-tpl-terms')?.value.trim() || '',
        showSno: document.getElementById('cust-col-sno')?.checked !== false,
        showHsn: document.getElementById('cust-col-hsn')?.checked !== false,
        showQty: document.getElementById('cust-col-qty')?.checked !== false,
        showRate: document.getElementById('cust-col-rate')?.checked !== false,
        showQr: document.getElementById('cust-sec-qr')?.checked !== false,
        showTerms: document.getElementById('cust-sec-terms')?.checked !== false,
        showSign: document.getElementById('cust-sec-sign')?.checked !== false,
        showTax: document.getElementById('cust-sec-tax')?.checked !== false
      };

      try {
        localStorage.setItem('upibill_custom_template', JSON.stringify(config));
      } catch(e) {}

      applyCustomTemplateToInvoice(config);
      closeCustomTemplateBuilder();
      if (typeof showMemoryToast === 'function') {
        showMemoryToast('🎉 Custom template applied successfully!');
      } else if (typeof showDownloadToast === 'function') {
        showDownloadToast('🎉 Custom template applied successfully!');
      }
    }

    function applyCustomTemplateToInvoice(config) {
      currentTemplate = 'custom';

      // 1. Format / Layout
      if (config.format && typeof setInvoiceFormat === 'function') {
        setInvoiceFormat(config.format);
      }

      // 2. Title & Subtitle
      const docTypeBadge = document.getElementById('prev-doc-type');
      if (docTypeBadge) {
        docTypeBadge.innerText = config.title;
        docTypeBadge.style.color = config.color;
      }
      const subtitleEl = document.getElementById('prev-doc-subtitle');
      if (subtitleEl) {
        subtitleEl.innerText = config.subtitle;
      }

      // 3. Accent Color for Table Headers & Borders
      const thead = document.querySelector('#invoice-preview-container thead tr');
      if (thead) {
        thead.style.background = config.color;
        thead.style.color = '#ffffff';
      }

      // 4. Custom Column Names
      const thHsnSpan = document.querySelector('#th-hsn span');
      if (thHsnSpan) {
        thHsnSpan.innerText = config.hsnName || 'HSN/SAC';
      }
      const thDesc = document.getElementById('th-desc');
      if (thDesc && config.descName) {
        thDesc.innerText = config.descName;
      }

      // 5. Terms & Conditions
      if (config.terms !== undefined && config.terms !== '') {
        const termsInput = document.getElementById('invoice-terms');
        if (termsInput) termsInput.value = config.terms;
        const prevTerms = document.getElementById('prev-terms');
        if (prevTerms) prevTerms.innerText = config.terms;
      }

      // 6. Columns Visibility
      if (typeof toggleBillSection === 'function') {
        toggleBillSection('col-sno', config.showSno);
        toggleBillSection('col-hsn', config.showHsn);
        toggleBillSection('col-qty', config.showQty);
        toggleBillSection('col-rate', config.showRate);

        // Sections Visibility
        toggleBillSection('upi-qr', config.showQr);
        toggleBillSection('terms-block', config.showTerms);
        toggleBillSection('signatory-block', config.showSign);
        toggleBillSection('tax-breakdown', config.showTax);
      }

      // 7. Update tab bar styling
      ['shop', 'medical', 'restaurant', 'hotel', 'rent', 'tuition'].forEach(t => {
        const btn = document.getElementById(`tab-tpl-${t}`);
        if (btn) btn.className = 'tpl-btn w-full py-2 px-1 sm:px-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 text-center text-[11px] sm:text-xs bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50 font-semibold';
      });

      if (typeof updateInvoice === 'function') updateInvoice();
    }

    function resetCustomTemplate() {
      setCustFormat('format-shop-a4');
      setCustTplTitle('TAX INVOICE', '(Issued under Section 31 of CGST Act, 2017 • Original for Recipient)');
      setCustThemeColor('#7c3aed', 'Royal Purple');
      if (document.getElementById('cust-col-desc-name')) document.getElementById('cust-col-desc-name').value = 'Description of Goods / Services';
      if (document.getElementById('cust-col-hsn-name')) document.getElementById('cust-col-hsn-name').value = 'HSN/SAC';
      if (document.getElementById('cust-tpl-terms')) document.getElementById('cust-tpl-terms').value = '1. Goods once sold will not be taken back or exchanged.\n2. Interest @18% p.a. will be charged if payment is not cleared within 15 days.';
      if (document.getElementById('cust-col-sno')) document.getElementById('cust-col-sno').checked = true;
      if (document.getElementById('cust-col-hsn')) document.getElementById('cust-col-hsn').checked = true;
      if (document.getElementById('cust-col-qty')) document.getElementById('cust-col-qty').checked = true;
      if (document.getElementById('cust-col-rate')) document.getElementById('cust-col-rate').checked = true;
      if (document.getElementById('cust-sec-qr')) document.getElementById('cust-sec-qr').checked = true;
      if (document.getElementById('cust-sec-terms')) document.getElementById('cust-sec-terms').checked = true;
      if (document.getElementById('cust-sec-sign')) document.getElementById('cust-sec-sign').checked = true;
      if (document.getElementById('cust-sec-tax')) document.getElementById('cust-sec-tax').checked = true;
      try {
        localStorage.removeItem('upibill_custom_template');
      } catch(e) {}
    }

    // Bill Creation Mode Toggle: Simple Quick Bill vs Pro GST Invoice
    function setBillCreationMode(mode) {
      currentBillMode = mode;
      const isSimple = mode === 'simple';
      const btnSimple = document.getElementById('btn-mode-simple');
      const btnPro = document.getElementById('btn-mode-pro');
      const label = document.getElementById('current-mode-label');

      if (btnSimple && btnPro) {
        if (isSimple) {
          btnSimple.className = 'px-3 py-1.5 rounded-md text-xs font-bold transition-all bg-emerald-600 text-white shadow-sm cursor-pointer flex items-center gap-1';
          btnPro.className = 'px-3 py-1.5 rounded-md text-xs font-semibold text-slate-600 hover:text-slate-900 transition-all cursor-pointer flex items-center gap-1';
          if (label) {
            label.innerText = 'Simple Quick Mode';
            label.className = 'text-emerald-700 font-extrabold uppercase tracking-wide';
          }
        } else {
          btnSimple.className = 'px-3 py-1.5 rounded-md text-xs font-semibold text-slate-600 hover:text-slate-900 transition-all cursor-pointer flex items-center gap-1';
          btnPro.className = 'px-3 py-1.5 rounded-md text-xs font-bold transition-all bg-brand-600 text-white shadow-sm cursor-pointer flex items-center gap-1';
          if (label) {
            label.innerText = 'Pro GST Invoice Mode';
            label.className = 'text-brand-700 font-extrabold uppercase tracking-wide';
          }
        }
      }

      // Hide/Show .pro-only-field elements
      document.querySelectorAll('.pro-only-field').forEach(el => {
        el.style.display = isSimple ? 'none' : '';
      });

      try {
        localStorage.setItem('upibill_creation_mode', mode);
      } catch (e) {}
    }

    // Section & Table Column Customizer Drawer Logic
    const billSectionsList = [
      'col-sno', 'col-hsn', 'col-qty', 'col-rate',
      'billed-to', 'seller-tagline', 'payment-status', 'industry-meta',
      'amount-in-words', 'upi-qr', 'terms-block', 'tax-breakdown', 'signatory-block'
    ];

    let sectionVisibilityState = {};

    function toggleSectionCustomizer() {
      const drawer = document.getElementById('section-customizer-drawer');
      if (drawer) {
        drawer.classList.toggle('hidden');
        if (!drawer.classList.contains('hidden')) {
          drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }

    function toggleBillSection(key, isVisible) {
      sectionVisibilityState[key] = isVisible;
      applySectionVisibility(key, isVisible);
      try {
        localStorage.setItem('upibill_section_visibility', JSON.stringify(sectionVisibilityState));
      } catch (e) {}

      if (!isVisible) {
        showDownloadToast(`Removed section from bill. Click "Customize Sections" to restore.`);
      }
    }

    function hideBillSection(key) {
      const chk = document.getElementById(`chk-sec-${key}`);
      if (chk) chk.checked = false;
      toggleBillSection(key, false);
    }

    function applySectionVisibility(key, isVisible) {
      const preview = document.getElementById('invoice-preview-container');
      if (!preview) return;

      if (key === 'col-sno') {
        preview.classList.toggle('hide-col-sno', !isVisible);
      } else if (key === 'col-hsn') {
        preview.classList.toggle('hide-col-hsn', !isVisible);
      } else if (key === 'col-qty') {
        preview.classList.toggle('hide-col-qty', !isVisible);
      } else if (key === 'col-rate') {
        preview.classList.toggle('hide-col-rate', !isVisible);
      } else {
        const idMap = {
          'billed-to': 'sec-billed-to',
          'seller-tagline': 'prev-seller-tagline',
          'payment-status': 'sec-payment-status-row',
          'industry-meta': 'prev-industry-meta-strip',
          'amount-in-words': 'sec-amount-in-words',
          'upi-qr': 'upi-payment-block',
          'terms-block': 'terms-conditions-block',
          'tax-breakdown': 'sec-tax-breakdown-box',
          'signatory-block': 'sec-signatory-block'
        };
        const targetId = idMap[key];
        if (targetId) {
          const el = document.getElementById(targetId);
          if (el) {
            el.style.display = isVisible ? '' : 'none';
          }
        }
      }
    }

    function resetSectionVisibility() {
      billSectionsList.forEach(key => {
        sectionVisibilityState[key] = true;
        const chk = document.getElementById(`chk-sec-${key}`);
        if (chk) chk.checked = true;
        applySectionVisibility(key, true);
      });
      try {
        localStorage.removeItem('upibill_section_visibility');
      } catch (e) {}
      showDownloadToast('All bill sections and table columns restored!');
    }

    function initSectionVisibility() {
      try {
        const saved = localStorage.getItem('upibill_section_visibility');
        if (saved) {
          sectionVisibilityState = JSON.parse(saved);
        }
      } catch (e) {}

      billSectionsList.forEach(key => {
        const isVisible = sectionVisibilityState[key] !== false;
        const chk = document.getElementById(`chk-sec-${key}`);
        if (chk) chk.checked = isVisible;
        applySectionVisibility(key, isVisible);
      });
    }

    // Logo Maker Modal & Canvas Generator Logic (Zero Emojis, Pure Vector Graphics)
    let currentLogoIcon = 'shield';

    function openLogoMakerModal() {
      const modal = document.getElementById('logo-maker-modal');
      if (!modal) return;
      modal.classList.remove('hidden');

      // Auto-prefill intelligent initials if still default
      const bName = (document.getElementById('seller-name')?.value || '').trim();
      const mainInput = document.getElementById('logo-text-main');
      const subInput = document.getElementById('logo-text-sub');
      if (bName && mainInput && (!mainInput.value || mainInput.value === 'SE')) {
        const words = bName.split(/\s+/).filter(Boolean);
        if (words.length >= 2) {
          mainInput.value = (words[0][0] + words[1][0]).toUpperCase();
          if (!subInput.value || subInput.value === 'SERVICES' || subInput.value === 'ELECTRONICS') {
            subInput.value = words[1].toUpperCase().slice(0, 14);
          }
        } else if (words.length === 1) {
          mainInput.value = words[0].slice(0, 3).toUpperCase();
          if (!subInput.value || subInput.value === 'SERVICES' || subInput.value === 'ELECTRONICS') {
            subInput.value = words[0].toUpperCase().slice(0, 14);
          }
        }
      }

      setLogoIcon(currentLogoIcon);
      drawLogoCanvas();
    }

    function closeLogoMakerModal() {
      const modal = document.getElementById('logo-maker-modal');
      if (modal) modal.classList.add('hidden');
    }

    function setLogoIcon(icon) {
      currentLogoIcon = icon;
      document.querySelectorAll('.logo-icon-btn').forEach(btn => {
        if (btn.getAttribute('data-icon-id') === icon) {
          btn.classList.add('ring-2', 'ring-purple-600', 'bg-purple-50', 'border-purple-500');
        } else {
          btn.classList.remove('ring-2', 'ring-purple-600', 'bg-purple-50', 'border-purple-500');
        }
      });
      drawLogoCanvas();
    }

    function drawLogoCanvas() {
      const canvas = document.getElementById('logo-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const mainEl = document.getElementById('logo-text-main');
      const subEl = document.getElementById('logo-text-sub');
      const shapeEl = document.getElementById('logo-shape');
      const colorEl = document.getElementById('logo-color');

      const mainText = (mainEl ? mainEl.value : 'SE').trim() || 'SE';
      const subText = (subEl ? subEl.value : '').trim();
      const shape = shapeEl ? shapeEl.value : 'circle';
      const color = colorEl ? colorEl.value : '#16a34a';

      ctx.clearRect(0, 0, 400, 400);

      // Background Shape
      ctx.fillStyle = color;
      ctx.beginPath();
      if (shape === 'circle') {
        ctx.arc(200, 200, 185, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(200, 200, 172, 0, Math.PI * 2);
        ctx.stroke();
      } else if (shape === 'shield') {
        ctx.moveTo(200, 25);
        ctx.lineTo(365, 80);
        ctx.lineTo(365, 230);
        ctx.bezierCurveTo(365, 330, 200, 385, 200, 385);
        ctx.bezierCurveTo(200, 385, 35, 330, 35, 230);
        ctx.lineTo(35, 80);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.stroke();
      } else if (shape === 'hexagon') {
        const a = 2 * Math.PI / 6;
        const r = 180;
        ctx.moveTo(200 + r * Math.cos(0), 200 + r * Math.sin(0));
        for (let i = 1; i < 6; i++) {
          ctx.lineTo(200 + r * Math.cos(a * i), 200 + r * Math.sin(a * i));
        }
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.stroke();
      } else {
        // Rounded Square
        const r = 40;
        if (ctx.roundRect) {
          ctx.roundRect(25, 25, 350, 350, r);
        } else {
          ctx.rect(25, 25, 350, 350);
        }
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.stroke();
      }

      // Draw Pure Vector Icon Symbol (Crisp, High-Resolution, No Emojis)
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      if (currentLogoIcon === 'cross') {
        // Medical Greek Cross
        ctx.fillRect(185, 95, 30, 65);
        ctx.fillRect(167, 112, 66, 30);
      } else if (currentLogoIcon === 'cart') {
        // Shopping Bag
        ctx.strokeRect(175, 115, 50, 45);
        ctx.beginPath();
        ctx.arc(200, 115, 15, Math.PI, 0, false);
        ctx.stroke();
      } else if (currentLogoIcon === 'utensils') {
        // Cutlery / Plate ring
        ctx.arc(200, 130, 26, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.fillRect(198, 112, 4, 36);
      } else if (currentLogoIcon === 'hotel') {
        // Building
        ctx.fillRect(178, 100, 44, 60);
        ctx.fillStyle = color;
        ctx.fillRect(184, 110, 8, 8);
        ctx.fillRect(196, 110, 8, 8);
        ctx.fillRect(184, 126, 8, 8);
        ctx.fillRect(196, 126, 8, 8);
        ctx.fillRect(190, 145, 20, 15);
      } else if (currentLogoIcon === 'wrench') {
        // Crossed Tools
        ctx.lineWidth = 6;
        ctx.moveTo(175, 105); ctx.lineTo(225, 155);
        ctx.moveTo(225, 105); ctx.lineTo(175, 155);
        ctx.stroke();
      } else {
        // Shield Star
        for (let i = 0; i < 5; i++) {
          ctx.lineTo(Math.cos((18 + i * 72) * 0.01745) * 26 + 200,
                     -Math.sin((18 + i * 72) * 0.01745) * 26 + 130);
          ctx.lineTo(Math.cos((54 + i * 72) * 0.01745) * 12 + 200,
                     -Math.sin((54 + i * 72) * 0.01745) * 12 + 130);
        }
        ctx.closePath();
        ctx.fill();
      }

      // Dynamic Font Sizing for Initials/Short Text (Supports up to 5 letters cleanly)
      ctx.fillStyle = '#ffffff';
      let fontSize = 76;
      if (mainText.length === 1) fontSize = 92;
      else if (mainText.length === 2) fontSize = 78;
      else if (mainText.length === 3) fontSize = 62;
      else if (mainText.length === 4) fontSize = 48;
      else if (mainText.length >= 5) fontSize = 40;

      ctx.font = `900 ${fontSize}px Outfit, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(mainText, 200, 222);

      // Subtitle
      if (subText) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        let subSize = 18;
        if (subText.length > 12) subSize = 13;
        else if (subText.length > 8) subSize = 15;
        ctx.font = `700 ${subSize}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
        if ('letterSpacing' in ctx) {
          try { ctx.letterSpacing = '3px'; } catch (e) {}
        }
        ctx.fillText(subText, 200, 292);
      }
    }

    function applyGeneratedLogo() {
      const canvas = document.getElementById('logo-canvas');
      if (!canvas) return;
      savedLogoBase64 = canvas.toDataURL('image/png');
      renderLogoPreview(savedLogoBase64);
      saveBusinessToLocal();
      updateInvoice();
      closeLogoMakerModal();
    }

    function downloadLogoPNG() {
      const canvas = document.getElementById('logo-canvas');
      if (!canvas) return;
      const a = document.createElement('a');
      const mainText = (document.getElementById('logo-text-main')?.value || 'Brand').trim();
      a.download = `${mainText}_Logo.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    }

    // Modal listeners & Escape key handler
    function initLogoMakerListeners() {
      ['logo-text-main', 'logo-text-sub', 'logo-shape', 'logo-color'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', drawLogoCanvas);
          el.addEventListener('change', drawLogoCanvas);
        }
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeLogoMakerModal();
          closeQuickItemsModal();
        }
      });
    }

    // 1-Click Sample Demo Populator
    function loadSampleDemoData() {
      switchTemplate(currentTemplate || 'shop');
      showDownloadToast('Sample demo data loaded successfully!');
    }

    // Automatic Responsive Mobile Scaling for Invoice Preview (Centered, never forced 100%)
    function fitPreviewToScreen() {
      if (isPrintingActive || (window.matchMedia && window.matchMedia('print').matches)) {
        return;
      }
      const container = document.getElementById('invoice-preview-container');
      const viewport = document.getElementById('invoice-preview-viewport');
      if (!container || !viewport) return;

      const isThermal = container.classList.contains('format-rest-thermal');
      const baseWidth = isThermal ? 380 : 740;

      const cs = window.getComputedStyle(viewport);
      const padLeft = parseFloat(cs.paddingLeft) || 12;
      const padRight = parseFloat(cs.paddingRight) || 12;
      const padTop = parseFloat(cs.paddingTop) || 12;
      const padBottom = parseFloat(cs.paddingBottom) || 12;
      const padX = padLeft + padRight;
      const padY = padTop + padBottom;

      const clientWidth = viewport.clientWidth || window.innerWidth;
      const availableWidth = Math.max(240, clientWidth - padX);

      if (availableWidth < baseWidth) {
        viewport.classList.add('is-fit-screen');
        viewport.classList.remove('is-scrollable');
        const scale = Math.min(1, Math.max(0.35, availableWidth / baseWidth));
        container.style.width = baseWidth + 'px';
        container.style.minWidth = baseWidth + 'px';
        container.style.transformOrigin = 'top center';
        container.style.transform = `scale(${scale})`;
        viewport.style.height = Math.ceil(container.offsetHeight * scale + padY + 36) + 'px';
      } else {
        viewport.classList.remove('is-fit-screen');
        container.style.width = isThermal ? '380px' : '';
        container.style.minWidth = '';
        container.style.transform = 'none';
        viewport.style.height = 'auto';
      }
    }

    // Dynamic Direction for Floating Button (View Bill vs Edit Form)
    function updateFloatingBtnState() {
      const floatBtn = document.getElementById('floating-view-btn');
      const floatText = document.getElementById('floating-view-text');
      const floatIcon = document.getElementById('floating-view-icon');
      if (!floatBtn) return;

      const previewEl = document.getElementById('col-main-preview');
      if (!previewEl) return;

      const rect = previewEl.getBoundingClientRect();
      const isPreviewVisible = rect.top < (window.innerHeight * 0.6) && rect.bottom > 200;

      if (isPreviewVisible) {
        floatBtn.setAttribute('href', '#col-main-form');
        if (floatText) floatText.innerText = 'Edit Form ↓';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'edit-3');
          if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
        }
      } else {
        floatBtn.setAttribute('href', '#col-main-preview');
        if (floatText) floatText.innerText = 'Live Preview ↑';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'eye');
          if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
        }
      }
    }

    // Auto-hide floating button when typing in inputs on mobile to never block virtual keyboard or text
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

    window.addEventListener('resize', fitPreviewToScreen);
    window.addEventListener('scroll', updateFloatingBtnState, { passive: true });

    function initApp() {
      try {
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      } catch(e) {}

      try { initLogoMakerListeners(); } catch(e) {}
      try { initPreviewInlineEditing(); } catch(e) {}
      try { initSectionVisibility(); } catch(e) {}

      try {
        const savedMode = localStorage.getItem('upibill_creation_mode') || 'simple';
        setBillCreationMode(savedMode);
      } catch(e) {}

      let hasDraft = false;
      try {
        hasDraft = loadFullBillDraft();
      } catch(e) {
        console.error('Error loading draft', e);
      }

      if (!hasDraft) {
        try {
          switchTemplate(currentTemplate || 'shop');
        } catch(e) {}
        try { loadBusinessFromLocal(); } catch(e) {}
        try { setCurrentDateTime(); } catch(e) {}
      }

      try { renderQuickItemChips(currentTemplate || 'shop'); } catch(e) {}
      try { updateInvoice(true); } catch(e) {}
      try { fitPreviewToScreen(); } catch(e) {}
      try { updateFloatingBtnState(); } catch(e) {}
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
