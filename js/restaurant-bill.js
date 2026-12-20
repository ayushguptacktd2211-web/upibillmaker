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
      const dateInp = document.getElementById('cafe-date');
      if (dateInp) dateInp.value = `${yr}-${mo}-${da}`;
    } catch(e) {}

    let currentCafeStatus = 'pending';

    function setCafeStatus(status) {
      currentCafeStatus = status;
      const hiddenInput = document.getElementById('cafe-status');
      if (hiddenInput) hiddenInput.value = status;
      const btnPending = document.getElementById('btn-cafe-status-pending');
      const btnCash = document.getElementById('btn-cafe-status-cash');
      const btnOnline = document.getElementById('btn-cafe-status-online');
      const stamp = document.getElementById('cafe-paid-stamp');
      const stampText = document.getElementById('cafe-paid-stamp-text');
      const badge = document.getElementById('prev-cafe-status-badge');
      const qrBlock = document.getElementById('prev-restaurant-qr-block');

      [btnPending, btnCash, btnOnline].forEach(b => {
        if (b) b.className = 'px-2.5 py-1 text-xs font-medium rounded text-slate-700 hover:text-slate-900';
      });

      if (status === 'cash') {
        if (btnCash) btnCash.className = 'px-2 py-0.5 text-xs font-bold rounded bg-orange-600 text-white';
        if (stamp) {
          stamp.classList.remove('hidden');
          stamp.className = 'mt-1 border-2 border-emerald-600 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-center font-heading font-black tracking-wider uppercase text-[10px] shadow-sm';
          if (stampText) stampText.innerText = 'PAID IN CASH';
        }
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          badge.innerText = 'PAID (CASH)';
        }
        if (qrBlock) qrBlock.classList.add('opacity-40');
      } else if (status === 'online') {
        if (btnOnline) btnOnline.className = 'px-2 py-0.5 text-xs font-bold rounded bg-orange-600 text-white';
        if (stamp) {
          stamp.classList.remove('hidden');
          stamp.className = 'mt-1 border-2 border-blue-600 text-blue-700 bg-blue-50 px-2 py-0.5 rounded text-center font-heading font-black tracking-wider uppercase text-[10px] shadow-sm';
          if (stampText) stampText.innerText = 'PAID VIA UPI / ONLINE';
        }
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          badge.innerText = 'PAID (UPI)';
        }
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      } else {
        if (btnPending) btnPending.className = 'px-2 py-0.5 text-xs font-bold rounded bg-amber-500 text-white';
        if (stamp) stamp.classList.add('hidden');
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-amber-700';
          badge.innerText = 'DUE (PENDING)';
        }
        if (qrBlock) qrBlock.classList.remove('opacity-40');
      }
    }

    function toggleCafeStatus() {
      if (currentCafeStatus === 'pending') setCafeStatus('cash');
      else if (currentCafeStatus === 'cash') setCafeStatus('online');
      else setCafeStatus('pending');
    }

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

    function switchMobileTab(tab) {
      const colForm = document.getElementById('col-form');
      const colPreview = document.getElementById('col-preview');
      const btnEdit = document.getElementById('mob-tab-edit');
      const btnPreview = document.getElementById('mob-tab-preview');

      if (tab === 'edit') {
        colForm.classList.remove('hidden');
        colPreview.classList.add('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-rose-600 text-white flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
      } else {
        colForm.classList.add('hidden');
        colPreview.classList.remove('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-rose-600 text-white flex items-center justify-center gap-1.5';
      }
    }

    function updateRestaurantBill() {
      const activeEl = document.activeElement;

      const name = document.getElementById('cafe-name').value.trim();
      const table = document.getElementById('table-no').value.trim();
      const gstin = document.getElementById('cafe-gstin').value.trim();
      const address = document.getElementById('cafe-address').value.trim();
      const upi = document.getElementById('cafe-upi').value.trim();

      const elName = document.getElementById('prev-c-name');
      const elAddress = document.getElementById('prev-c-address');
      const elUpi = document.getElementById('prev-c-upi');
      const elTable = document.getElementById('prev-c-table');
      const elGstin = document.getElementById('prev-c-gstin');

      if (elName && activeEl !== elName) elName.innerText = name || 'Your Restaurant / Cafe';
      if (elAddress && activeEl !== elAddress) elAddress.innerText = address || 'Location / Area';
      if (elUpi && activeEl !== elUpi) elUpi.innerText = upi || 'yourcafe@upi';

      // Table row
      const tableRow = document.getElementById('prev-c-table-row');
      if (table) {
        tableRow.style.display = 'block';
        if (elTable && activeEl !== elTable) elTable.innerText = table;
      } else {
        tableRow.style.display = 'none';
      }

      // Customer Details (Optional)
      const cName = (document.getElementById('cust-name')?.value || '').trim();
      const cAadhaar = (document.getElementById('cust-aadhaar')?.value || '').trim();
      const custSec = document.getElementById('sec-c-customer');
      const custNameRow = document.getElementById('prev-c-cust-name-row');
      const custAadhaarRow = document.getElementById('prev-c-cust-aadhaar-row');
      if (custSec) {
        if (cName || cAadhaar) {
          custSec.classList.remove('hidden');
          if (cName) {
            custNameRow.classList.remove('hidden');
            document.getElementById('prev-c-cust-name').innerText = cName;
          } else {
            custNameRow.classList.add('hidden');
          }
          if (cAadhaar) {
            custAadhaarRow.classList.remove('hidden');
            document.getElementById('prev-c-cust-aadhaar').innerText = cAadhaar;
          } else {
            custAadhaarRow.classList.add('hidden');
          }
        } else {
          custSec.classList.add('hidden');
        }
      }

      // Optional Cafe Bank Details
      const cBName = (document.getElementById('cafe-bank-name')?.value || '').trim();
      const cBAcc = (document.getElementById('cafe-bank-acc')?.value || '').trim();
      const cBIfsc = (document.getElementById('cafe-bank-ifsc')?.value || '').trim();
      const cBankRow = document.getElementById('prev-c-bank-row');
      if (cBankRow) {
        if (cBName || cBAcc || cBIfsc) {
          cBankRow.classList.remove('hidden');
          const wrapN = document.getElementById('prev-c-b-name-wrap');
          const wrapA = document.getElementById('prev-c-b-acc-wrap');
          const wrapI = document.getElementById('prev-c-b-ifsc-wrap');
          if (wrapN) wrapN.style.display = cBName ? 'inline' : 'none';
          if (wrapA) wrapA.style.display = cBAcc ? 'inline' : 'none';
          if (wrapI) wrapI.style.display = cBIfsc ? 'inline' : 'none';
          const elN = document.getElementById('prev-c-b-name');
          const elA = document.getElementById('prev-c-b-acc');
          const elI = document.getElementById('prev-c-b-ifsc');
          if (elN && activeEl !== elN) elN.innerText = cBName;
          if (elA && activeEl !== elA) elA.innerText = cBAcc;
          if (elI && activeEl !== elI) elI.innerText = cBIfsc;
        } else {
          cBankRow.classList.add('hidden');
        }
      }

      // GSTIN row
      const gstinRow = document.getElementById('prev-c-gstin-row');
      if (gstin) {
        gstinRow.style.display = 'block';
        if (elGstin && activeEl !== elGstin) elGstin.innerText = gstin;
      } else {
        gstinRow.style.display = 'none';
      }

      // Date & Time
      const now = new Date();
      document.getElementById('prev-c-date').innerText = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      document.getElementById('prev-c-time').innerText = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

      // Line items
      const rows = document.querySelectorAll('.food-row');
      let subtotal = 0;
      const body = document.getElementById('prev-f-body');
      body.innerHTML = '';

      rows.forEach((r, idx) => {
        const desc = r.querySelector('.f-desc').value.trim() || `Food Item ${idx + 1}`;
        const qty = parseFloat(r.querySelector('.f-qty').value) || 1;
        const price = parseFloat(r.querySelector('.f-price').value) || 0;
        const amt = qty * price;
        subtotal += amt;

        const tr = document.createElement('tr');
        tr.className = 'py-1 border-b border-dotted border-slate-300';
        tr.innerHTML = `
          <td class="td-sno py-1 text-slate-500 font-mono text-[10px]">${idx + 1}</td>
          <td class="td-desc py-1 font-medium text-slate-900">${escapeHTML(desc)}</td>
          <td class="td-qty py-1 text-center font-mono text-slate-700">${qty}</td>
          <td class="td-rate py-1 text-right font-mono text-slate-700">₹${formatINR(price)}</td>
          <td class="td-amount py-1 text-right font-bold font-mono text-slate-900">₹${formatINR(amt)}</td>
        `;
        body.appendChild(tr);
      });

      const disc = parseFloat(document.getElementById('cafe-discount').value) || 0;
      const discRow = document.getElementById('prev-f-disc-row');
      if (disc > 0) {
        discRow.classList.remove('hidden');
        document.getElementById('prev-f-disc').innerText = '-₹' + disc.toFixed(2);
      } else {
        discRow.classList.add('hidden');
      }

      const taxRate = parseFloat(document.getElementById('cafe-gst').value) || 0;
      const taxable = Math.max(0, subtotal - disc);
      const halfRate = taxRate / 2;
      const halfTax = (taxable * halfRate) / 100;
      const totalTax = halfTax * 2;
      const grandTotal = Math.round((taxable + totalTax) * 100) / 100;

      const taxBreakdown = document.getElementById('prev-f-tax-breakdown');
      if (taxRate === 0) {
        taxBreakdown.style.display = 'none';
      } else {
        taxBreakdown.style.display = 'block';
        const cgstLabelEl = document.getElementById('prev-f-cgst-label');
        if (cgstLabelEl) { cgstLabelEl.textContent = `CGST (${halfRate}%):`; cgstLabelEl.innerText = `CGST (${halfRate}%):`; }
        const sgstLabelEl = document.getElementById('prev-f-sgst-label');
        if (sgstLabelEl) { sgstLabelEl.textContent = `SGST (${halfRate}%):`; sgstLabelEl.innerText = `SGST (${halfRate}%):`; }
        const cgstEl = document.getElementById('prev-f-cgst');
        if (cgstEl) { const v = '₹' + halfTax.toFixed(2); cgstEl.textContent = v; cgstEl.innerText = v; }
        const sgstEl = document.getElementById('prev-f-sgst');
        if (sgstEl) { const v = '₹' + halfTax.toFixed(2); sgstEl.textContent = v; sgstEl.innerText = v; }
      }

      const subtotalEl = document.getElementById('prev-f-subtotal');
      if (subtotalEl) {
        const v = '₹' + subtotal.toFixed(2);
        subtotalEl.textContent = v;
        subtotalEl.innerText = v;
      }
      const totalEl = document.getElementById('prev-f-total');
      if (totalEl) {
        const v = '₹' + grandTotal.toFixed(2);
        totalEl.textContent = v;
        totalEl.innerText = v;
      }

      // Amount in Words
      const amtWords = document.getElementById('prev-amount-in-words');
      if (amtWords) {
        const words = numberToWordsINR(grandTotal);
        amtWords.textContent = words;
        amtWords.innerText = words;
      }

      // QR Code
      const qrBox = document.getElementById('cafe-qr');
      qrBox.innerHTML = '';
      const enableQr = document.getElementById('enable-upi-qr').checked;
      const qrBlock = document.getElementById('prev-restaurant-qr-block');
      if (!enableQr) {
        if (qrBlock) qrBlock.style.display = 'none';
      } else {
        if (qrBlock) qrBlock.style.display = 'block';
        const receiverUpi = upi || 'yourcafe@upi';
        const upiUrl = `upi://pay?pa=${encodeURIComponent(receiverUpi)}&pn=${encodeURIComponent((name || 'Restaurant').substring(0,25))}&am=${grandTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent('Bill ' + (table || 'Counter'))}`;
        let rendered = false;
        if (typeof QRCode !== 'undefined') {
          try {
            new QRCode(qrBox, { text: upiUrl, width: 96, height: 96 });
            if (qrBox.querySelector('canvas') || qrBox.querySelector('img')) rendered = true;
          } catch(e) {}
        }
        if (!rendered) {
          const qrImg = document.createElement('img');
          qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(upiUrl)}&size=100x100`;
          qrImg.alt = 'UPI Payment QR Code';
          qrImg.className = 'w-full h-full object-contain';
          qrImg.crossOrigin = 'anonymous';
          qrBox.innerHTML = '';
          qrBox.appendChild(qrImg);
        }
      }
      fitRestPreviewToScreen();
      try { debounceSaveCafeDraft(); } catch(e) {}
    }

    // Add Row
    document.getElementById('btn-add-food').addEventListener('click', () => {
      const c = document.getElementById('food-items-container');
      const div = document.createElement('div');
      div.className = 'food-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
      div.innerHTML = `
        <div class="sm:col-span-7 flex items-center gap-1.5">
          <div class="flex-1 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Item Name / Description</label>
            <input type="text" class="f-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-rose-500" placeholder="Food item name">
          </div>
          <button type="button" class="sm:hidden btn-del-food text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
        <div class="grid grid-cols-2 gap-2 sm:contents">
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Qty</label>
            <input type="number" class="f-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" placeholder="Qty" value="1">
          </div>
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
            <input type="number" step="0.5" class="f-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" placeholder="Rate ₹" value="0">
          </div>
        </div>
        <div class="hidden sm:block sm:col-span-1 text-center">
          <button type="button" class="btn-del-food text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
      `;
      c.appendChild(div);
      attachFoodEvents(div);
      updateRestaurantBill();
    });

    // Quick Add Popular Food Items (1-Tap) & Custom Quick Items Manager
    const defaultQuickCafeItems = [
      { desc: 'Masala Chai / Coffee', price: 35 },
      { desc: 'Paneer Butter Masala (Handi)', price: 360 },
      { desc: 'Butter Naan (Tandoor)', price: 45 },
      { desc: 'Veg Dum Biryani with Raita', price: 280 },
      { desc: 'Cold Drink / Fresh Lime', price: 60 },
      { desc: 'Gulab Jamun (2 Pcs)', price: 80 }
    ];

    function getActiveQuickCafeItems() {
      try {
        const saved = localStorage.getItem('upibill_custom_quick_cafe_items');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch(e) {}
      return defaultQuickCafeItems;
    }

    function renderQuickCafeChips() {
      const container = document.getElementById('quick-cafe-chips-container');
      if (!container) return;
      const items = getActiveQuickCafeItems();
      container.innerHTML = '';
      items.forEach(it => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-[11px] font-semibold bg-white hover:bg-amber-100 text-slate-800 border border-amber-300/80 px-2.5 py-1 rounded-md transition-all shadow-sm hover:scale-[1.02] cursor-pointer flex items-center gap-1 active:scale-95';
        const label = it.desc.length > 25 ? it.desc.substring(0, 23) + '..' : it.desc;
        btn.innerHTML = `<span class="text-amber-600 font-bold">+</span> <span>${escapeHTML(label)}</span> <span class="font-mono text-emerald-700 font-bold ml-0.5">₹${it.price}</span>`;
        btn.onclick = () => quickAddCafeItem(it.desc, it.price);
        container.appendChild(btn);
      });

      // Edit / Customize Action Button
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'text-[10px] font-bold text-amber-800 hover:text-amber-950 bg-amber-100 hover:bg-amber-200 border border-dashed border-amber-400 px-2.5 py-1 rounded-md transition-all flex items-center gap-1 cursor-pointer';
      editBtn.innerHTML = `<i data-lucide="edit-3" class="w-3 h-3 text-amber-700"></i> <span>Edit / Add Custom ⚙️</span>`;
      editBtn.onclick = () => openQuickCafeModal();
      container.appendChild(editBtn);

      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function quickAddCafeItem(desc, price) {
      const c = document.getElementById('food-items-container');
      if (!c) return;

      // If only 1 row exists and it's empty, replace it
      const existingRows = c.querySelectorAll('.food-row');
      if (existingRows.length === 1) {
        const firstDesc = existingRows[0].querySelector('.f-desc')?.value.trim();
        const firstPrice = parseFloat(existingRows[0].querySelector('.f-price')?.value) || 0;
        if (!firstDesc && firstPrice === 0) {
          existingRows[0].remove();
        }
      }

      const div = document.createElement('div');
      div.className = 'food-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
      div.innerHTML = `
        <div class="sm:col-span-7 flex items-center gap-1.5">
          <div class="flex-1 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Item Name / Description</label>
            <input type="text" class="f-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-rose-500" placeholder="Food item name" value="${escapeHTML(desc)}">
          </div>
          <button type="button" class="sm:hidden btn-del-food text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
        <div class="grid grid-cols-2 gap-2 sm:contents">
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Qty</label>
            <input type="number" class="f-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" placeholder="Qty" value="1">
          </div>
          <div class="sm:col-span-2 min-w-0">
            <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
            <input type="number" step="0.5" class="f-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" placeholder="Rate ₹" value="${price}">
          </div>
        </div>
        <div class="hidden sm:block sm:col-span-1 text-center">
          <button type="button" class="btn-del-food text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
        </div>
      `;
      c.appendChild(div);
      attachFoodEvents(div);
      updateRestaurantBill();
      showDownloadToast(`Added "${desc}" (₹${price}) to bill`);
    }

    // Modal Operations for Custom Quick Food Items
    function openQuickCafeModal() {
      const modal = document.getElementById('quick-cafe-modal');
      const list = document.getElementById('quick-cafe-editor-list');
      if (!modal || !list) return;

      const items = getActiveQuickCafeItems();
      list.innerHTML = '';
      items.forEach(it => {
        renderQuickCafeEditorRow(it.desc, it.price);
      });
      if (items.length === 0) {
        addEmptyQuickCafeRow();
      }
      modal.classList.remove('hidden');
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function closeQuickCafeModal() {
      const modal = document.getElementById('quick-cafe-modal');
      if (modal) modal.classList.add('hidden');
    }

    function renderQuickCafeEditorRow(desc = '', price = '') {
      const list = document.getElementById('quick-cafe-editor-list');
      if (!list) return;
      const div = document.createElement('div');
      div.className = 'quick-cafe-row flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200';
      div.innerHTML = `
        <div class="flex-1 min-w-0">
          <input type="text" class="qc-desc w-full text-xs px-2.5 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-amber-500 font-medium" placeholder="Food / Drink Name" value="${escapeHTML(desc)}">
        </div>
        <div class="w-24 shrink-0">
          <div class="relative">
            <span class="absolute left-2 top-1.5 text-xs text-slate-400 font-bold">₹</span>
            <input type="number" step="any" min="0" class="qc-price w-full text-xs pl-5 pr-2 py-1.5 bg-white rounded border border-slate-300 font-mono font-bold text-slate-800 focus:ring-2 focus:ring-amber-500" placeholder="0" value="${price !== '' ? price : ''}">
          </div>
        </div>
        <button type="button" onclick="this.closest('.quick-cafe-row').remove()" class="text-slate-400 hover:text-rose-600 p-1.5 rounded hover:bg-rose-50 transition-colors cursor-pointer shrink-0" title="Delete">
          <i data-lucide="trash-2" class="w-4 h-4 text-rose-500"></i>
        </button>
      `;
      list.appendChild(div);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function addEmptyQuickCafeRow() {
      renderQuickCafeEditorRow('', '');
      const list = document.getElementById('quick-cafe-editor-list');
      if (list && list.lastElementChild) {
        const inp = list.lastElementChild.querySelector('.qc-desc');
        if (inp) inp.focus();
      }
    }

    function saveCustomQuickCafeItems() {
      const rows = document.querySelectorAll('.quick-cafe-row');
      const items = [];
      rows.forEach(r => {
        const desc = r.querySelector('.qc-desc')?.value.trim();
        const price = parseFloat(r.querySelector('.qc-price')?.value) || 0;
        if (desc) {
          items.push({ desc, price });
        }
      });

      if (items.length === 0) {
        alert('Please add at least 1 food item name, or click Reset Defaults.');
        return;
      }

      try {
        localStorage.setItem('upibill_custom_quick_cafe_items', JSON.stringify(items));
      } catch(e) {}

      renderQuickCafeChips();
      closeQuickCafeModal();
      showDownloadToast('Quick food items saved! 1-Tap buttons updated.');
    }

    function resetQuickCafeToDefault() {
      if (confirm('Reset quick food items to standard restaurant defaults?')) {
        try {
          localStorage.removeItem('upibill_custom_quick_cafe_items');
        } catch(e) {}
        renderQuickCafeChips();
        openQuickCafeModal();
        showDownloadToast('Reset to standard food menu items.');
      }
    }

    function importCafeFromCurrentBill() {
      const rows = document.querySelectorAll('#food-items-container .food-row');
      let count = 0;
      rows.forEach(r => {
        const desc = r.querySelector('.f-desc')?.value.trim();
        const price = parseFloat(r.querySelector('.f-price')?.value) || 0;
        if (desc) {
          renderQuickCafeEditorRow(desc, price);
          count++;
        }
      });

      if (count === 0) {
        showDownloadToast('No food items currently in your bill to import.');
      } else {
        showDownloadToast(`Imported ${count} item(s) from current bill! Click "Save My Food Items".`);
      }
    }

    // Section Customizer Logic for Restaurant Bill
    const cafeSectionsList = ['col-sno', 'col-qty', 'col-rate', 'table-kot', 'tax-breakdown', 'amount-in-words', 'upi-qr', 'footer-notice'];
    let cafeSectionState = {};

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
      cafeSectionState[key] = isVisible;
      applyCafeSectionVisibility(key, isVisible);
      try {
        localStorage.setItem('upibill_cafe_sections', JSON.stringify(cafeSectionState));
      } catch(e) {}
      if (!isVisible) {
        showDownloadToast('Removed section from bill. Click "Customize Bill" to restore.');
      }
    }

    function hideBillSection(key) {
      const chk = document.getElementById(`chk-sec-${key}`);
      if (chk) chk.checked = false;
      toggleBillSection(key, false);
    }

    function applyCafeSectionVisibility(key, isVisible) {
      const preview = document.getElementById('food-bill-preview');
      if (!preview) return;

      if (key === 'col-sno') {
        preview.classList.toggle('hide-col-sno', !isVisible);
      } else if (key === 'col-qty') {
        preview.classList.toggle('hide-col-qty', !isVisible);
      } else if (key === 'col-rate') {
        preview.classList.toggle('hide-col-rate', !isVisible);
      } else {
        const idMap = {
          'table-kot': 'sec-table-kot',
          'tax-breakdown': 'sec-calc-breakdown',
          'amount-in-words': 'sec-amount-in-words',
          'upi-qr': 'prev-restaurant-qr-block',
          'footer-notice': 'sec-footer-notice'
        };
        const el = document.getElementById(idMap[key]);
        if (el) el.style.display = isVisible ? '' : 'none';
      }
    }

    function resetSectionVisibility() {
      cafeSectionsList.forEach(key => {
        cafeSectionState[key] = true;
        const chk = document.getElementById(`chk-sec-${key}`);
        if (chk) chk.checked = true;
        applyCafeSectionVisibility(key, true);
      });
      try { localStorage.removeItem('upibill_cafe_sections'); } catch(e) {}
      showDownloadToast('All bill sections and table columns restored!');
    }

    function initSectionVisibility() {
      try {
        const saved = localStorage.getItem('upibill_cafe_sections');
        if (saved) cafeSectionState = JSON.parse(saved);
      } catch(e) {}

      cafeSectionsList.forEach(key => {
        const isVisible = cafeSectionState[key] !== false;
        const chk = document.getElementById(`chk-sec-${key}`);
        if (chk) chk.checked = isVisible;
        applyCafeSectionVisibility(key, isVisible);
      });
    }

    function attachFoodEvents(row) {
      row.querySelectorAll('input').forEach(i => i.addEventListener('input', updateRestaurantBill));
      row.querySelector('.btn-del-food').addEventListener('click', () => {
        if (document.querySelectorAll('.food-row').length > 1) {
          row.remove();
          updateRestaurantBill();
        }
      });
    }

    document.querySelectorAll('.food-row').forEach(r => attachFoodEvents(r));
    document.querySelectorAll('input, select').forEach(i => i.addEventListener('input', updateRestaurantBill));

    // UPI QR Toggle
    const upiQrCb = document.getElementById('enable-upi-qr');
    if (upiQrCb) {
      upiQrCb.addEventListener('change', function(e) {
        const qrBlock = document.getElementById('prev-restaurant-qr-block');
        const badge = document.getElementById('cafe-qr-toggle-badge');
        const inputGroup = document.getElementById('cafe-upi-input-group');
        if (e.target.checked) {
          if (badge) { badge.innerText = 'Active'; badge.className = 'text-[10px] font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.remove('opacity-40');
        } else {
          if (badge) { badge.innerText = 'Disabled'; badge.className = 'text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.add('opacity-40');
        }
        updateRestaurantBill();
      });
    }

    function loadCafeSampleData() {
      document.getElementById('cafe-name').value = 'Royal Spice Kitchen & Cafe';
      document.getElementById('table-no').value = 'Table #04 (Dine-in)';
      document.getElementById('cafe-gstin').value = '07AABCR****P1ZK';
      document.getElementById('cafe-address').value = 'Civil Lines, Near Metro Station';
      document.getElementById('cafe-upi').value = 'royalspice@demobank';
      document.getElementById('cafe-discount').value = '20';
      document.getElementById('cafe-gst').value = '5';

      const c = document.getElementById('food-items-container');
      c.innerHTML = `
        <div class="food-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center">
          <div class="sm:col-span-7 flex items-center gap-1.5">
            <div class="flex-1 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Item Name / Description</label>
              <input type="text" class="f-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-rose-500" value="Paneer Butter Masala (Full)">
            </div>
            <button type="button" class="sm:hidden btn-del-food text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:contents">
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Qty</label>
              <input type="number" class="f-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" value="1">
            </div>
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
              <input type="number" step="0.5" class="f-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" value="280">
            </div>
          </div>
          <div class="hidden sm:block sm:col-span-1 text-center">
            <button type="button" class="btn-del-food text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
        </div>
        <div class="food-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center">
          <div class="sm:col-span-7 flex items-center gap-1.5">
            <div class="flex-1 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Item Name / Description</label>
              <input type="text" class="f-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-rose-500" value="Butter Naan (2 Pcs)">
            </div>
            <button type="button" class="sm:hidden btn-del-food text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:contents">
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Qty</label>
              <input type="number" class="f-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" value="2">
            </div>
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
              <input type="number" step="0.5" class="f-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" value="50">
            </div>
          </div>
          <div class="hidden sm:block sm:col-span-1 text-center">
            <button type="button" class="btn-del-food text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
        </div>
        <div class="food-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center">
          <div class="sm:col-span-7 flex items-center gap-1.5">
            <div class="flex-1 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Item Name / Description</label>
              <input type="text" class="f-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-rose-500" value="Cold Coffee with Ice Cream">
            </div>
            <button type="button" class="sm:hidden btn-del-food text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:contents">
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Qty</label>
              <input type="number" class="f-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" value="2">
            </div>
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
              <input type="number" step="0.5" class="f-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" value="120">
            </div>
          </div>
          <div class="hidden sm:block sm:col-span-1 text-center">
            <button type="button" class="btn-del-food text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
        </div>
      `;
      c.querySelectorAll('.food-row').forEach(r => attachFoodEvents(r));
      updateRestaurantBill();
    }

    function clearCafeForm() {
      document.getElementById('cafe-name').value = '';
      document.getElementById('table-no').value = '';
      if (document.getElementById('cust-name')) document.getElementById('cust-name').value = '';
      if (document.getElementById('cust-aadhaar')) document.getElementById('cust-aadhaar').value = '';
      document.getElementById('cafe-gstin').value = '';
      document.getElementById('cafe-address').value = '';
      document.getElementById('cafe-upi').value = '';
      if (document.getElementById('cafe-bank-name')) document.getElementById('cafe-bank-name').value = '';
      if (document.getElementById('cafe-bank-acc')) document.getElementById('cafe-bank-acc').value = '';
      if (document.getElementById('cafe-bank-ifsc')) document.getElementById('cafe-bank-ifsc').value = '';
      document.getElementById('cafe-discount').value = '';

      const c = document.getElementById('food-items-container');
      c.innerHTML = `
        <div class="food-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center">
          <div class="sm:col-span-7 flex items-center gap-1.5">
            <div class="flex-1 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Item Name / Description</label>
              <input type="text" class="f-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-rose-500" placeholder="Food item name (e.g. Paneer Butter Masala)">
            </div>
            <button type="button" class="sm:hidden btn-del-food text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:contents">
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Qty</label>
              <input type="number" class="f-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" placeholder="Qty" value="1">
            </div>
            <div class="sm:col-span-2 min-w-0">
              <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
              <input type="number" step="0.5" class="f-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" placeholder="Rate ₹">
            </div>
          </div>
          <div class="hidden sm:block sm:col-span-1 text-center">
            <button type="button" class="btn-del-food text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
          </div>
        </div>
      `;
      c.querySelectorAll('.food-row').forEach(r => attachFoodEvents(r));
      try { localStorage.removeItem('upibill_cafe_draft_v1'); } catch(e){}
      updateRestaurantBill();
    }

    // Auto-Save Draft & Cross-Page Business Sync
    function saveCafeDraft() {
      try {
        const draft = {
          cafeName: document.getElementById('cafe-name')?.value || '',
          tableNo: document.getElementById('table-no')?.value || '',
          custName: document.getElementById('cust-name')?.value || '',
          custAadhaar: document.getElementById('cust-aadhaar')?.value || '',
          cafeGstin: document.getElementById('cafe-gstin')?.value || '',
          cafeAddress: document.getElementById('cafe-address')?.value || '',
          cafeUpi: document.getElementById('cafe-upi')?.value || '',
          bankName: document.getElementById('cafe-bank-name')?.value || '',
          bankAcc: document.getElementById('cafe-bank-acc')?.value || '',
          bankIfsc: document.getElementById('cafe-bank-ifsc')?.value || '',
          discount: document.getElementById('cafe-discount')?.value || '',
          gst: document.getElementById('cafe-gst')?.value || '5',
          items: []
        };
        document.querySelectorAll('#food-items-container .food-row').forEach(row => {
          draft.items.push({
            desc: row.querySelector('.f-desc')?.value || '',
            qty: row.querySelector('.f-qty')?.value || '',
            price: row.querySelector('.f-price')?.value || ''
          });
        });
        localStorage.setItem('upibill_cafe_draft_v1', JSON.stringify(draft));

        if (draft.cafeUpi || (draft.cafeName && draft.cafeName !== 'Royal Spice Kitchen & Cafe')) {
          let biz = {};
          try { biz = JSON.parse(localStorage.getItem('upibill_business_v3')) || {}; } catch(e){}
          if (draft.cafeName && draft.cafeName !== 'Royal Spice Kitchen & Cafe') biz.name = draft.cafeName;
          if (draft.cafeUpi && !draft.cafeUpi.includes('demobank')) biz.upi = draft.cafeUpi;
          if (draft.cafeAddress && !draft.cafeAddress.includes('Civil Lines')) biz.address = draft.cafeAddress;
          if (draft.cafeGstin && !draft.cafeGstin.includes('*****')) biz.gstin = draft.cafeGstin;
          localStorage.setItem('upibill_business_v3', JSON.stringify(biz));
        }
      } catch(e) {}
    }

    let cafeSaveTimer;
    function debounceSaveCafeDraft() {
      clearTimeout(cafeSaveTimer);
      cafeSaveTimer = setTimeout(saveCafeDraft, 400);
    }

    function loadCafeDraft() {
      try {
        const raw = localStorage.getItem('upibill_cafe_draft_v1');
        if (raw) {
          const d = JSON.parse(raw);
          if (d && (d.cafeName || d.items?.length || d.tableNo)) {
            if (d.cafeName) document.getElementById('cafe-name').value = d.cafeName;
            if (d.tableNo) document.getElementById('table-no').value = d.tableNo;
            if (d.custName && document.getElementById('cust-name')) document.getElementById('cust-name').value = d.custName;
            if (d.custAadhaar && document.getElementById('cust-aadhaar')) document.getElementById('cust-aadhaar').value = d.custAadhaar;
            if (d.cafeGstin) document.getElementById('cafe-gstin').value = d.cafeGstin;
            if (d.cafeAddress) document.getElementById('cafe-address').value = d.cafeAddress;
            if (d.cafeUpi) document.getElementById('cafe-upi').value = d.cafeUpi;
            if (d.bankName && document.getElementById('cafe-bank-name')) document.getElementById('cafe-bank-name').value = d.bankName;
            if (d.bankAcc && document.getElementById('cafe-bank-acc')) document.getElementById('cafe-bank-acc').value = d.bankAcc;
            if (d.bankIfsc && document.getElementById('cafe-bank-ifsc')) document.getElementById('cafe-bank-ifsc').value = d.bankIfsc;
            if (d.discount) document.getElementById('cafe-discount').value = d.discount;
            if (d.gst) document.getElementById('cafe-gst').value = d.gst;

            if (d.items && d.items.length > 0) {
              const c = document.getElementById('food-items-container');
              c.innerHTML = '';
              d.items.forEach(it => {
                const row = document.createElement('div');
                row.className = 'food-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-2 sm:items-center';
                row.innerHTML = `
                  <div class="sm:col-span-7 flex items-center gap-1.5">
                    <div class="flex-1 min-w-0">
                      <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Item Name / Description</label>
                      <input type="text" class="f-desc w-full px-2.5 py-1.5 bg-white rounded border border-slate-300 font-medium text-xs focus:ring-2 focus:ring-rose-500" value="${it.desc || ''}" placeholder="Item Description">
                    </div>
                    <button type="button" class="sm:hidden btn-del-food text-rose-500 hover:text-rose-700 p-1.5 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
                  </div>
                  <div class="grid grid-cols-2 gap-2 sm:contents">
                    <div class="sm:col-span-2 min-w-0">
                      <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Qty</label>
                      <input type="number" class="f-qty w-full text-center px-2 py-1.5 bg-white rounded border border-slate-300 text-xs" value="${it.qty || 1}">
                    </div>
                    <div class="sm:col-span-2 min-w-0">
                      <label class="block sm:hidden text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
                      <input type="number" step="0.5" class="f-price w-full text-right px-2 py-1.5 bg-white rounded border border-slate-300 font-mono text-xs" value="${it.price || 0}">
                    </div>
                  </div>
                  <div class="hidden sm:block sm:col-span-1 text-center">
                    <button type="button" class="btn-del-food text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded transition-colors" title="Delete item">✕</button>
                  </div>
                `;
                c.appendChild(row);
                attachFoodEvents(row);
              });
            }
            updateRestaurantBill();
            return true;
          }
        }
      } catch(e) {}

      // Try prefilling from global upibill_business_v3
      try {
        const rawBiz = localStorage.getItem('upibill_business_v3');
        if (rawBiz) {
          const biz = JSON.parse(rawBiz);
          let loadedAny = false;
          if (biz.name && document.getElementById('cafe-name')) { document.getElementById('cafe-name').value = biz.name; loadedAny = true; }
          if (biz.upi && document.getElementById('cafe-upi')) { document.getElementById('cafe-upi').value = biz.upi; loadedAny = true; }
          if (biz.address && document.getElementById('cafe-address')) { document.getElementById('cafe-address').value = biz.address; loadedAny = true; }
          if (biz.gstin && document.getElementById('cafe-gstin')) { document.getElementById('cafe-gstin').value = biz.gstin; loadedAny = true; }
          if (loadedAny) {
            updateRestaurantBill();
            return true;
          }
        }
      } catch(e) {}
      return false;
    }

    // Combined filename generator: [Shopkeeper]_[Customer]_[BillNo]_[UPIBillMaker].[ext]
    function getRestaurantCombinedFilename(ext = 'pdf') {
      const cleanPart = (str, fallback = '') => {
        if (!str) return fallback;
        const cleaned = str.trim()
          .replace(/[^\w\d\s-]/gi, '')
          .replace(/[\s-]+/g, '_')
          .replace(/^_+|_+$/g, '');
        return cleaned || fallback;
      };

      const shop = cleanPart(document.getElementById('cafe-name')?.value || document.getElementById('prev-c-name')?.innerText, 'Restaurant');
      const customer = cleanPart(document.getElementById('table-no')?.value || document.getElementById('prev-c-table')?.innerText || document.getElementById('prev-fd-table')?.innerText, 'DineIn');
      const bill = cleanPart(document.getElementById('prev-fd-check')?.innerText || document.getElementById('prev-c-kot')?.innerText, 'Bill');
      const base = `${shop}_${customer}_${bill}_UPIBillMaker`;
      return ext ? `${base}.${ext.replace(/^\./, '')}` : base;
    }

    async function renderRestaurantCanvas() {
      const card = document.getElementById('food-bill-preview');
      if (!card) throw new Error('Restaurant preview container not found');

      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }

      const colPreview = document.getElementById('col-preview');
      const wasHidden = colPreview && (colPreview.classList.contains('hidden') || window.getComputedStyle(colPreview).display === 'none');
      if (wasHidden) {
        colPreview.classList.remove('hidden');
        colPreview.style.display = 'flex';
        void colPreview.offsetHeight;
      }

      try {
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready; } catch(e) {}
        }

        const canvas = await html2canvas(card, {
          scale: 3.5,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          windowWidth: 1200,
          windowHeight: 1800,
          onclone: (clonedDoc) => {
            const clonedCol = clonedDoc.getElementById('col-preview');
            if (clonedCol) {
              clonedCol.style.width = '880px';
              clonedCol.style.minWidth = '880px';
              clonedCol.style.maxWidth = 'none';
              clonedCol.style.overflow = 'visible';
            }
            const clonedCard = clonedDoc.getElementById('food-bill-preview');
            if (clonedCard) {
              clonedCard.style.setProperty('box-shadow', 'none', 'important');
              clonedCard.style.setProperty('outline', 'none', 'important');
              clonedCard.style.transform = 'none';
              clonedCard.style.webkitTransform = 'none';
              clonedCard.style.setProperty('transform', 'none', 'important');
              clonedCard.style.setProperty('-webkit-transform', 'none', 'important');
              const targetW = currentRestaurantFormat === 'finedine' ? '560px' : (currentRestaurantFormat === 'fastfood' ? '460px' : '400px');
              clonedCard.style.width = targetW;
              clonedCard.style.minWidth = targetW;
              clonedCard.style.maxWidth = targetW;
              clonedCard.style.margin = '0 auto';
              clonedCard.style.borderRadius = '0';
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
            const origQr = document.getElementById('cafe-qr');
            const cloneQr = clonedDoc.getElementById('cafe-qr');
            if (origQr && cloneQr) {
              const origCanvas = origQr.querySelector('canvas');
              if (origCanvas) {
                cloneQr.innerHTML = '';
                const newCvs = clonedDoc.createElement('canvas');
                newCvs.width = origCanvas.width;
                newCvs.height = origCanvas.height;
                const ctx = newCvs.getContext('2d');
                ctx.drawImage(origCanvas, 0, 0);
                newCvs.style.display = 'block';
                cloneQr.appendChild(newCvs);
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

    async function getRestaurantPNGBlob() {
      const canvas = await renderRestaurantCanvas();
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

    async function getRestaurantPDFBlob() {
      const canvas = await renderRestaurantCanvas();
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
      
      const slipWidthMm = 90;
      const slipHeightMm = (canvas.height * slipWidthMm) / canvas.width;
      const xOffset = (pdfWidth - slipWidthMm) / 2;
      
      if (slipHeightMm <= pdfHeight - 20) {
        pdf.addImage(imgData, 'PNG', xOffset, 12, slipWidthMm, slipHeightMm, undefined, 'NONE');
      } else {
        const scaleFactor = (pdfHeight - 20) / slipHeightMm;
        pdf.addImage(imgData, 'PNG', (pdfWidth - (slipWidthMm * scaleFactor)) / 2, 10, slipWidthMm * scaleFactor, slipHeightMm * scaleFactor, undefined, 'NONE');
      }

      return pdf.output('blob');
    }

    async function downloadAsPDF() {
      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating PDF...</span>`;
      }

      try {
        const blob = await getRestaurantPDFBlob();
        const filename = getRestaurantCombinedFilename('pdf');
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

        showDownloadToast('Restaurant Slip PDF downloaded successfully!');
      } catch (err) {
        console.error('PDF error:', err);
        showDownloadToast('Notice: Opening Print view for PDF...');
        setTimeout(() => { window.print(); }, 400);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    async function downloadAsPNG() {
      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating...</span>`;
      }

      try {
        const blob = await getRestaurantPNGBlob();
        const filename = getRestaurantCombinedFilename('png');
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.download = filename;
        a.href = url;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 1500);

        showDownloadToast('Restaurant Food Slip PNG downloaded successfully!');
      } catch (err) {
        console.error('Download error:', err);
        showDownloadToast('Notice: Opening Print/PDF view...');
        setTimeout(() => { window.print(); }, 400);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalText;
          if (window.lucide) lucide.createIcons();
        }
      }
    }

    function openRestaurantShareModal() {
      const shop = document.getElementById('cafe-name')?.value || document.getElementById('prev-c-name')?.innerText || 'Restaurant';
      const table = document.getElementById('table-no')?.value || document.getElementById('prev-c-table')?.innerText || '';
      const cust = document.getElementById('cust-name')?.value || document.getElementById('prev-c-cust-name')?.innerText || '';
      const bill = document.getElementById('prev-c-kot')?.innerText || document.getElementById('prev-fd-check')?.innerText || 'Order';
      const total = document.getElementById('prev-f-total')?.innerText || '₹0.00';
      const upi = document.getElementById('cafe-upi')?.value || document.getElementById('prev-c-upi')?.innerText || '';
      const gstin = document.getElementById('cafe-gstin')?.value || '';
      const status = document.getElementById('cafe-status')?.value || 'pending';

      let message = `*RESTAURANT / CAFE BILL (SLIP)*\n` +
        `*Place:* ${shop}\n` +
        (gstin ? `*GSTIN:* ${gstin}\n` : '') +
        (table ? `*Table/Order:* ${table}\n` : '') +
        (cust ? `*Customer:* ${cust}\n` : '') +
        `*Bill Ref:* ${bill}\n` +
        `*Total Amount:* ${total}\n` +
        `*Status:* ${status === 'paid' ? 'PAID / SETTLED' : 'PAYMENT PENDING'}\n\n`;

      if (status !== 'paid' && upi) {
        const amtClean = total.replace(/[^0-9.]/g, '');
        const upiLink = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(shop)}&am=${encodeURIComponent(amtClean)}&cu=INR&tn=${encodeURIComponent('Bill ' + bill)}`;
        message += `*Pay Online via UPI (Pre-filled):*\n` +
          `${upiLink}\n\n` +
          `Or scan the QR code on your bill slip. Payee UPI ID: *${upi}*\n`;
      } else if (status === 'paid') {
        message += `Thank you for dining with us! Visit again soon.\n`;
      } else {
        message += `Thank you for your visit! Have a wonderful day.\n`;
      }

      message += `_Generated via upibillmaker.com_`;

      if (window.openBillShareModal) {
        window.openBillShareModal({
          title: `Restaurant Bill (${bill})`,
          filename: getRestaurantCombinedFilename('pdf').replace(/\.pdf$/i, ''),
          customerPhone: '',
          text: message,
          onGetPNGBlob: getRestaurantPNGBlob,
          onGetPDFBlob: getRestaurantPDFBlob,
          onDownloadPNG: downloadAsPNG,
          onDownloadPDF: downloadAsPDF,
          onPrint: printRestaurantBill
        });
      }
    }
    window.openRestaurantShareModal = openRestaurantShareModal;

    function fallbackDataURL(canvas, filename) {
      const a = document.createElement('a');
      a.download = filename;
      a.href = canvas.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); }, 1000);
    }

    function showDownloadToast(msg) {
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

    // Two-Way WYSIWYG Inline Sync
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('#food-bill-preview [contenteditable="true"]').forEach(el => {
        el.addEventListener('input', () => {
          const bindId = el.getAttribute('data-bind');
          if (bindId) {
            const formInput = document.getElementById(bindId);
            if (formInput) {
              formInput.value = el.innerText.trim();
              updateRestaurantBill();
            }
          }
        });
      });
    });

    // Responsive Mobile Fit to Screen for Restaurant Thermal Slip Preview
    let isRestFitToScreen = true;

    let isRestPrintingActive = false;

    // Clean Reset Preview Scale Before Printing
    function resetRestPreviewScaleForPrint() {
      const container = document.getElementById('food-bill-preview');
      const viewport = document.getElementById('restaurant-preview-viewport');
      if (container) {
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
      }
      if (viewport) {
        viewport.style.removeProperty('height');
        viewport.style.removeProperty('min-height');
        viewport.style.removeProperty('max-height');
        viewport.style.height = 'auto';
      }
    }

    function restoreRestScaleAfterPrint() {
      isRestPrintingActive = false;
      const container = document.getElementById('food-bill-preview');
      if (container) {
        container.style.removeProperty('transition');
        container.style.removeProperty('-webkit-transition');
      }
      fitRestPreviewToScreen();
    }

    window.addEventListener('beforeprint', () => {
      isRestPrintingActive = true;
      resetRestPreviewScaleForPrint();
    });
    window.addEventListener('afterprint', () => {
      setTimeout(() => {
        restoreRestScaleAfterPrint();
      }, 300);
    });

    // High Reliability Restaurant Bill Print Invocation
    function printRestaurantBill() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const colPreview = document.getElementById('col-preview');
      if (colPreview) colPreview.classList.remove('hidden');

      const origTitle = document.title;
      try {
        document.title = getRestaurantCombinedFilename('');
      } catch (e) {}

      isRestPrintingActive = true;
      window.scrollTo(0, 0);
      resetRestPreviewScaleForPrint();

      const restoreHandler = () => {
        window.removeEventListener('focus', restoreHandler);
        window.removeEventListener('touchstart', restoreHandler);
        window.removeEventListener('pointerdown', restoreHandler);
        setTimeout(() => {
          document.title = origTitle;
          restoreRestScaleAfterPrint();
        }, 800);
      };

      setTimeout(() => {
        window.addEventListener('focus', restoreHandler, { once: true });
        window.addEventListener('touchstart', restoreHandler, { once: true });
        window.addEventListener('pointerdown', restoreHandler, { once: true });
      }, 1500);

      setTimeout(() => {
        window.print();
      }, 80);
    }

    function fitRestPreviewToScreen() {
      if (isRestPrintingActive || (window.matchMedia && window.matchMedia('print').matches)) {
        return;
      }
      const container = document.getElementById('food-bill-preview');
      const viewport = document.getElementById('restaurant-preview-viewport');
      if (!container || !viewport) return;

      const cs = window.getComputedStyle(viewport);
      const padLeft = parseFloat(cs.paddingLeft) || 12;
      const padRight = parseFloat(cs.paddingRight) || 12;
      const padTop = parseFloat(cs.paddingTop) || 12;
      const padBottom = parseFloat(cs.paddingBottom) || 12;
      const padX = padLeft + padRight;
      const padY = padTop + padBottom;

      const baseWidth = (currentRestFormat === 'finedine') ? 680 : 380;
      const clientWidth = viewport.clientWidth || window.innerWidth;
      const availableWidth = Math.max(240, clientWidth - padX);

      if (availableWidth < baseWidth && isRestFitToScreen) {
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
        container.style.width = '';
        container.style.minWidth = '';
        container.style.transform = 'none';
        viewport.style.height = 'auto';
      }
    }

    // Dynamic Direction for Floating Button (View Bill vs Edit Form)
    function updateRestFloatingBtnState() {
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
        if (floatText) floatText.innerText = 'Edit Form ↓';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'edit-3');
          if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
        }
      } else {
        floatBtn.setAttribute('href', '#col-preview');
        if (floatText) floatText.innerText = 'Live Preview ↑';
        if (floatIcon) {
          floatIcon.setAttribute('data-lucide', 'eye');
          if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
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

    window.addEventListener('resize', fitRestPreviewToScreen);
    window.addEventListener('scroll', updateRestFloatingBtnState, { passive: true });

    // Format & Theme Switcher Logic for Restaurant Bill
    let currentRestaurantFormat = 'thermal';
    let currentRestaurantTheme = 'amber';

    function setRestaurantFormat(fmt) {
      currentRestaurantFormat = fmt;
      const el = document.getElementById('food-bill-preview');
      if (!el) return;
      ['format-thermal', 'format-finedine', 'format-fastfood'].forEach(c => el.classList.remove(c));
      el.classList.add(`format-${fmt}`);

      // Update Format Buttons
      ['thermal', 'finedine', 'fastfood'].forEach(f => {
        const btn = document.getElementById(`btn-fmt-${f}`);
        if (!btn) return;
        if (f === fmt) {
          btn.className = 'px-2 py-1 rounded-md text-[11px] font-bold bg-white text-orange-700 shadow-sm transition-all cursor-pointer';
        } else {
          btn.className = 'px-2 py-1 rounded-md text-[11px] font-semibold text-slate-600 hover:text-slate-900 transition-all cursor-pointer';
        }
      });

      try { localStorage.setItem('upibill_rest_format', fmt); } catch(e){}
      fitRestPreviewToScreen();
    }

    function setRestaurantTheme(thm) {
      currentRestaurantTheme = thm;
      const el = document.getElementById('food-bill-preview');
      if (!el) return;
      ['theme-amber', 'theme-mono', 'theme-maroon', 'theme-mint'].forEach(c => el.classList.remove(c));
      el.classList.add(`theme-${thm}`);

      // Update Theme Buttons
      const themes = [
        { id: 'amber', activeClass: 'border-amber-400 bg-amber-50 text-amber-900 font-bold' },
        { id: 'mono', activeClass: 'border-slate-800 bg-slate-100 text-slate-900 font-bold' },
        { id: 'maroon', activeClass: 'border-rose-400 bg-rose-50 text-rose-900 font-bold' },
        { id: 'mint', activeClass: 'border-emerald-400 bg-emerald-50 text-emerald-900 font-bold' }
      ];
      themes.forEach(t => {
        const btn = document.getElementById(`btn-thm-${t.id}`);
        if (!btn) return;
        if (t.id === thm) {
          btn.className = `px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] border shadow-sm transition-all cursor-pointer ${t.activeClass}`;
        } else {
          btn.className = 'px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all cursor-pointer';
        }
      });

      try { localStorage.setItem('upibill_rest_theme', thm); } catch(e){}
    }

    function initRestApp() {
      try {
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      } catch(e) {}
      try {
        const savedFmt = localStorage.getItem('upibill_rest_format') || 'thermal';
        const savedThm = localStorage.getItem('upibill_rest_theme') || 'amber';
        setRestaurantFormat(savedFmt);
        setRestaurantTheme(savedThm);
      } catch(e) {}
      try { renderQuickCafeChips(); } catch(e) {}
      try { initSectionVisibility(); } catch(e) {}
      try {
        const hasDraft = loadCafeDraft();
        if (!hasDraft) {
          loadCafeSampleData();
        }
      } catch(e) {
        try { loadCafeSampleData(); } catch(err) {}
      }
      try { fitRestPreviewToScreen(); } catch(e) {}
      try { updateRestFloatingBtnState(); } catch(e) {}

      window.addEventListener('beforeunload', () => {
        try { saveCafeDraft(); } catch(e) {}
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initRestApp);
    } else {
      initRestApp();
    }
