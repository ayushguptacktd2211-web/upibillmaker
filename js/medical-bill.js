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
      const dateInp = document.getElementById('med-date');
      if (dateInp) dateInp.value = `${yr}-${mo}-${da}`;
    } catch(e) {}

    let currentMedStatus = 'pending';

    function setMedStatus(status) {
      currentMedStatus = status;
      const hiddenInput = document.getElementById('med-status');
      if (hiddenInput) hiddenInput.value = status;
      const btnPending = document.getElementById('btn-med-status-pending');
      const btnCash = document.getElementById('btn-med-status-cash');
      const btnOnline = document.getElementById('btn-med-status-online');
      const stamp = document.getElementById('med-paid-stamp');
      const stampText = document.getElementById('med-paid-stamp-text');
      const badge = document.getElementById('prev-med-status-badge');

      [btnPending, btnCash, btnOnline].forEach(b => {
        if (b) b.className = 'px-2 py-0.5 text-xs font-medium rounded text-slate-700';
      });

      const qrBlock = document.getElementById('prev-med-qr-block');

      if (status === 'cash') {
        if (btnCash) btnCash.className = 'px-2 py-0.5 text-xs font-bold rounded bg-teal-600 text-white';
        if (stamp) {
          stamp.classList.remove('hidden');
          stamp.className = 'mt-1 border-2 border-emerald-600 text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded text-center font-heading font-black tracking-wider uppercase text-[10px] shadow-sm';
          if (stampText) stampText.innerText = 'PAID IN CASH';
        }
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          badge.innerText = 'PAID (CASH)';
        }
        if (qrBlock) qrBlock.classList.add('opacity-40');
      } else if (status === 'online') {
        if (btnOnline) btnOnline.className = 'px-2 py-0.5 text-xs font-bold rounded bg-teal-600 text-white';
        if (stamp) {
          stamp.classList.remove('hidden');
          stamp.className = 'mt-1 border-2 border-blue-600 text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded text-center font-heading font-black tracking-wider uppercase text-[10px] shadow-sm';
          if (stampText) stampText.innerText = 'PAID VIA UPI / ONLINE';
        }
        if (badge) {
          badge.className = 'font-mono font-bold text-xs uppercase tracking-wider text-emerald-700';
          badge.innerText = 'PAID (UPI / ONLINE)';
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

    function toggleMedStatus() {
      if (currentMedStatus === 'pending') setMedStatus('cash');
      else if (currentMedStatus === 'cash') setMedStatus('online');
      else setMedStatus('pending');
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

    function switchMobileTab(tab) {
      const colForm = document.getElementById('col-form');
      const colPreview = document.getElementById('col-preview');
      const btnEdit = document.getElementById('mob-tab-edit');
      const btnPreview = document.getElementById('mob-tab-preview');

      if (tab === 'edit') {
        colForm.classList.remove('hidden');
        colPreview.classList.add('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-teal-600 text-white flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
      } else {
        colForm.classList.add('hidden');
        colPreview.classList.remove('hidden');
        btnEdit.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1.5';
        btnPreview.className = 'flex-1 py-2 text-xs font-bold rounded-lg bg-teal-600 text-white flex items-center justify-center gap-1.5';
      }
    }

    function updateMedicalBill() {
      const activeEl = document.activeElement;

      const phName = document.getElementById('pharmacy-name').value.trim();
      const dlNo = document.getElementById('dl-number').value.trim();
      const gstin = document.getElementById('pharmacy-gstin').value.trim();
      const phone = document.getElementById('pharmacy-phone').value.trim();
      const address = document.getElementById('pharmacy-address').value.trim();
      const upi = document.getElementById('pharmacy-upi').value.trim();

      const ptName = document.getElementById('patient-name').value.trim();
      const ptAge = document.getElementById('patient-age').value.trim();
      const ptAadhaar = (document.getElementById('patient-aadhaar')?.value || '').trim();
      const drName = document.getElementById('doctor-name').value.trim();
      const drReg = document.getElementById('doctor-reg').value.trim();
      const invNo = document.getElementById('med-inv-no').value.trim();
      const date = document.getElementById('med-date').value;

      const elPhName = document.getElementById('prev-ph-name');
      const elPhAddress = document.getElementById('prev-ph-address');
      const elPhUpi = document.getElementById('prev-ph-upi');
      const elInvNo = document.getElementById('prev-inv-no');
      const elDate = document.getElementById('prev-date');

      if (elPhName && activeEl !== elPhName) elPhName.innerText = phName || 'Your Pharmacy Name';
      if (elPhAddress && activeEl !== elPhAddress) elPhAddress.innerText = address || 'Store Address / Location';
      if (elPhUpi && activeEl !== elPhUpi) elPhUpi.innerText = upi || 'yourpharmacy@upi';
      if (elInvNo && activeEl !== elInvNo) elInvNo.innerText = invNo || 'MED-101';
      if (elDate) elDate.innerText = date || new Date().toISOString().split('T')[0];

      // Optional Pharmacy Bank Details
      const medBName = (document.getElementById('pharmacy-bank-name')?.value || '').trim();
      const medBAcc = (document.getElementById('pharmacy-bank-acc')?.value || '').trim();
      const medBIfsc = (document.getElementById('pharmacy-bank-ifsc')?.value || '').trim();
      const medBankRow = document.getElementById('prev-med-bank-row');
      if (medBankRow) {
        if (medBName || medBAcc || medBIfsc) {
          medBankRow.classList.remove('hidden');
          const wrapN = document.getElementById('prev-med-b-name-wrap');
          const wrapA = document.getElementById('prev-med-b-acc-wrap');
          const wrapI = document.getElementById('prev-med-b-ifsc-wrap');
          if (wrapN) wrapN.style.display = medBName ? 'inline' : 'none';
          if (wrapA) wrapA.style.display = medBAcc ? 'inline' : 'none';
          if (wrapI) wrapI.style.display = medBIfsc ? 'inline' : 'none';
          const elN = document.getElementById('prev-med-b-name');
          const elA = document.getElementById('prev-med-b-acc');
          const elI = document.getElementById('prev-med-b-ifsc');
          if (elN && activeEl !== elN) elN.innerText = medBName;
          if (elA && activeEl !== elA) elA.innerText = medBAcc;
          if (elI && activeEl !== elI) elI.innerText = medBIfsc;
        } else {
          medBankRow.classList.add('hidden');
        }
      }

      // DL No row
      const dlRow = document.getElementById('prev-dl-row');
      const elDl = document.getElementById('prev-dl-number');
      if (dlNo) {
        dlRow.classList.remove('hidden');
        if (elDl && activeEl !== elDl) elDl.innerText = dlNo;
      } else {
        dlRow.classList.add('hidden');
      }

      // Phone & GST row
      const phoneWrap = document.getElementById('prev-ph-phone-wrap');
      const gstWrap = document.getElementById('prev-ph-gst-wrap');
      const phoneGstRow = document.getElementById('prev-ph-phone-gst-row');
      const elPhone = document.getElementById('prev-ph-phone');
      const elGstin = document.getElementById('prev-ph-gstin');

      if (phone) {
        phoneWrap.style.display = 'inline';
        if (elPhone && activeEl !== elPhone) elPhone.innerText = phone;
      } else {
        phoneWrap.style.display = 'none';
      }

      if (gstin) {
        gstWrap.style.display = 'inline';
        if (elGstin && activeEl !== elGstin) elGstin.innerText = gstin;
      } else {
        gstWrap.style.display = 'none';
      }

      if (!phone && !gstin) {
        phoneGstRow.style.display = 'none';
      } else {
        phoneGstRow.style.display = 'block';
      }

      // Patient & Doctor Box
      const ptBox = document.getElementById('prev-pt-box');
      const drBox = document.getElementById('prev-dr-box');
      const ptDrBar = document.getElementById('prev-pt-dr-bar');

      const hasPt = ptName || ptAge || ptAadhaar;
      const hasDr = drName || drReg;

      if (hasPt) {
        ptBox.style.display = 'block';
        document.getElementById('prev-pt-name').innerText = ptName || 'Patient Name';
        document.getElementById('prev-pt-age').innerText = ptAge ? `Age / Gender: ${ptAge}` : '';
        const ptAadhaarRow = document.getElementById('prev-pt-aadhaar-row');
        if (ptAadhaarRow) {
          if (ptAadhaar) {
            ptAadhaarRow.classList.remove('hidden');
            document.getElementById('prev-pt-aadhaar').innerText = ptAadhaar;
          } else {
            ptAadhaarRow.classList.add('hidden');
          }
        }
      } else {
        ptBox.style.display = 'none';
      }

      if (hasDr) {
        drBox.style.display = 'block';
        document.getElementById('prev-dr-name').innerText = drName || 'Consultant Doctor';
        document.getElementById('prev-dr-reg').innerText = drReg ? `Reg No: ${drReg}` : '';
      } else {
        drBox.style.display = 'none';
      }

      if (hasPt || hasDr) {
        ptDrBar.classList.remove('hidden');
        ptDrBar.classList.add('grid');
      } else {
        ptDrBar.classList.add('hidden');
        ptDrBar.classList.remove('grid');
      }

      // Rows
      const rows = document.querySelectorAll('.med-row');
      let subtotal = 0;
      const body = document.getElementById('prev-med-body');
      body.innerHTML = '';

      rows.forEach((r, idx) => {
        const name = r.querySelector('.med-name').value.trim() || `Medicine / Item ${idx + 1}`;
        const batch = r.querySelector('.med-batch').value.trim() || '-';
        const exp = r.querySelector('.med-exp').value.trim() || '-';
        const qty = parseFloat(r.querySelector('.med-qty').value) || 1;
        const rate = parseFloat(r.querySelector('.med-rate').value) || 0;
        const amt = qty * rate;
        subtotal += amt;

        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-200';
        tr.innerHTML = `
          <td class="td-sno py-2 px-2 text-center font-mono font-medium text-slate-500 border-r border-slate-300">${idx + 1}</td>
          <td class="td-desc py-2 px-3 font-medium text-slate-800 border-r border-slate-300">${escapeHTML(name)}</td>
          <td class="td-batch py-2 px-2 text-center font-mono text-slate-600 border-r border-slate-300">${escapeHTML(batch)}</td>
          <td class="td-exp py-2 px-2 text-center font-mono text-slate-600 border-r border-slate-300">${escapeHTML(exp)}</td>
          <td class="td-qty py-2 px-2 text-center font-mono text-slate-700 border-r border-slate-300">${qty}</td>
          <td class="td-rate py-2 px-3 text-right font-mono text-slate-700 border-r border-slate-300">₹${formatINR(rate)}</td>
          <td class="td-amount py-2 px-3 text-right font-mono font-bold text-slate-900">₹${formatINR(amt)}</td>
        `;
        body.appendChild(tr);
      });

      const disc = parseFloat(document.getElementById('med-discount').value) || 0;
      const discRow = document.getElementById('prev-discount-row');
      if (disc > 0) {
        discRow.classList.remove('hidden');
        const prevDisc = document.getElementById('prev-discount');
        if (prevDisc) {
          const val = '-₹' + disc.toLocaleString('en-IN', { minimumFractionDigits: 2 });
          prevDisc.textContent = val;
          prevDisc.innerText = val;
        }
      } else {
        discRow.classList.add('hidden');
      }

      const taxRate = parseFloat(document.getElementById('med-gst-rate').value) || 0;
      const taxable = Math.max(0, subtotal - disc);
      const taxAmt = (taxable * taxRate) / 100;
      const total = Math.round((taxable + taxAmt) * 100) / 100;

      const subtotalEl = document.getElementById('prev-subtotal');
      if (subtotalEl) {
        const val = '₹' + subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        subtotalEl.textContent = val;
        subtotalEl.innerText = val;
      }
      const taxLabelEl = document.getElementById('prev-tax-label');
      if (taxLabelEl) {
        taxLabelEl.textContent = `GST (${taxRate}%):`;
        taxLabelEl.innerText = `GST (${taxRate}%):`;
      }
      const taxEl = document.getElementById('prev-tax');
      if (taxEl) {
        const val = '₹' + taxAmt.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        taxEl.textContent = val;
        taxEl.innerText = val;
      }
      const totalEl = document.getElementById('prev-total');
      if (totalEl) {
        const val = '₹' + total.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        totalEl.textContent = val;
        totalEl.innerText = val;
      }
      const qrAmtEl = document.getElementById('prev-qr-amt');
      if (qrAmtEl) {
        const val = '₹' + total.toLocaleString('en-IN', { minimumFractionDigits: 2 });
        qrAmtEl.textContent = val;
        qrAmtEl.innerText = val;
      }

      // Statutory Amount in Words
      const amtWords = document.getElementById('prev-amount-in-words');
      if (amtWords) {
        const words = numberToWordsINR(total);
        amtWords.textContent = words;
        amtWords.innerText = words;
      }

      // QR Code
      const qrBox = document.getElementById('med-qr');
      qrBox.innerHTML = '';
      const enableQr = document.getElementById('enable-upi-qr').checked;
      const qrBlock = document.getElementById('prev-med-qr-block');
      if (!enableQr) {
        if (qrBlock) qrBlock.style.display = 'none';
      } else {
        if (qrBlock) qrBlock.style.display = 'block';
        const receiverUpi = upi || 'yourpharmacy@upi';
        const upiUrl = `upi://pay?pa=${encodeURIComponent(receiverUpi)}&pn=${encodeURIComponent(phName || 'Pharmacy')}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent('Med Bill ' + (invNo || '101'))}`;
        let rendered = false;
        if (typeof QRCode !== 'undefined') {
          try {
            new QRCode(qrBox, { text: upiUrl, width: 80, height: 80 });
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
      fitMedPreviewToScreen();
      try { debounceSaveMedDraft(); } catch(e) {}
    }

    // Add Row
    document.getElementById('btn-add-med').addEventListener('click', () => {
      const c = document.getElementById('med-items-container');
      const div = document.createElement('div');
      div.className = 'med-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1.5';
      div.innerHTML = `
        <div class="flex justify-between items-center">
          <input type="text" class="med-name w-3/4 px-2 py-1 bg-white rounded border border-slate-300 font-semibold" placeholder="Medicine Name & Dosage">
          <button type="button" class="btn-del-med text-rose-500 hover:text-rose-700 px-2">✕</button>
        </div>
        <div class="grid grid-cols-4 gap-1.5">
          <input type="text" class="med-batch px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" placeholder="Batch No">
          <input type="text" class="med-exp px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" placeholder="Exp (MM/YY)">
          <input type="number" class="med-qty px-1.5 py-1 bg-white rounded border border-slate-300 text-center" placeholder="Qty" value="1">
          <input type="number" class="med-rate px-1.5 py-1 bg-white rounded border border-slate-300 text-right font-mono" placeholder="Rate ₹" value="0">
        </div>
      `;
      c.appendChild(div);
      attachMedEvents(div);
      updateMedicalBill();
    });

    // Quick Add Popular Medicine Items (1-Tap) & Custom Quick Items Manager
    const defaultQuickMedItems = [
      { name: 'Paracetamol 650mg Fast Relief (15 Tabs)', rate: 42, batch: 'BT-709', exp: '12/28' },
      { name: 'Amoxicillin & Clavulanate 625mg (10 Tabs)', rate: 145, batch: 'AX-441', exp: '08/27' },
      { name: 'Cough & Throat Relief Syrup 100ml', rate: 120, batch: 'CS-102', exp: '03/27' },
      { name: 'Vitamin C 500mg Chewable (15 Tabs)', rate: 95, batch: 'VC-991', exp: '10/28' },
      { name: 'Fast-Acting Pain Relief Gel 30g', rate: 135, batch: 'PG-332', exp: '11/27' },
      { name: 'Surgical 3-Ply Protective Face Mask (Box of 50)', rate: 150, batch: 'MSK-88', exp: '06/29' }
    ];

    function getActiveQuickMedItems() {
      try {
        const saved = localStorage.getItem('upibill_custom_quick_med_items');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch(e) {}
      return defaultQuickMedItems;
    }

    function renderQuickMedChips() {
      const container = document.getElementById('quick-med-chips-container');
      if (!container) return;
      const items = getActiveQuickMedItems();
      container.innerHTML = '';
      items.forEach(it => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-[11px] font-semibold bg-white hover:bg-teal-100 text-slate-800 border border-teal-300/80 px-2.5 py-1 rounded-md transition-all shadow-sm hover:scale-[1.02] cursor-pointer flex items-center gap-1 active:scale-95';
        const label = it.name.length > 25 ? it.name.substring(0, 23) + '..' : it.name;
        btn.innerHTML = `<span class="text-teal-600 font-bold">+</span> <span>${escapeHTML(label)}</span> <span class="font-mono text-emerald-700 font-bold ml-0.5">₹${it.rate}</span>`;
        btn.onclick = () => quickAddMedItem(it.name, it.rate, it.batch, it.exp);
        container.appendChild(btn);
      });

      // Edit / Customize Action Button
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'text-[10px] font-bold text-teal-800 hover:text-teal-950 bg-teal-100 hover:bg-teal-200 border border-dashed border-teal-400 px-2.5 py-1 rounded-md transition-all flex items-center gap-1 cursor-pointer';
      editBtn.innerHTML = `<i data-lucide="edit-3" class="w-3 h-3 text-teal-700"></i> <span>Edit / Add Custom ⚙️</span>`;
      editBtn.onclick = () => openQuickMedModal();
      container.appendChild(editBtn);

      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function quickAddMedItem(desc, rate, batch, exp) {
      const c = document.getElementById('med-items-container');
      if (!c) return;

      // If only 1 row exists and it's empty, replace it
      const existingRows = c.querySelectorAll('.med-row');
      if (existingRows.length === 1) {
        const firstDesc = existingRows[0].querySelector('.med-name')?.value.trim();
        const firstPrice = parseFloat(existingRows[0].querySelector('.med-rate')?.value) || 0;
        if (!firstDesc && firstPrice === 0) {
          existingRows[0].remove();
        }
      }

      const div = document.createElement('div');
      div.className = 'med-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1.5';
      div.innerHTML = `
        <div class="flex justify-between items-center">
          <input type="text" class="med-name w-3/4 px-2 py-1 bg-white rounded border border-slate-300 font-semibold" placeholder="Medicine Name & Dosage" value="${desc.replace(/"/g, '&quot;')}">
          <button type="button" class="btn-del-med text-rose-500 hover:text-rose-700 px-2">✕</button>
        </div>
        <div class="grid grid-cols-4 gap-1.5">
          <input type="text" class="med-batch px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" placeholder="Batch No" value="${escapeHTML(batch || '-')}">
          <input type="text" class="med-exp px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" placeholder="Exp (MM/YY)" value="${escapeHTML(exp || '-')}">
          <input type="number" class="med-qty px-1.5 py-1 bg-white rounded border border-slate-300 text-center" placeholder="Qty" value="1">
          <input type="number" class="med-rate px-1.5 py-1 bg-white rounded border border-slate-300 text-right font-mono" placeholder="Rate ₹" value="${rate}">
        </div>
      `;
      c.appendChild(div);
      attachMedEvents(div);
      updateMedicalBill();
      showDownloadToast(`Added "${desc}" (₹${rate}) to bill`);
    }

    // Modal Operations for Custom Quick Medicine Items
    function openQuickMedModal() {
      const modal = document.getElementById('quick-med-modal');
      const list = document.getElementById('quick-med-editor-list');
      if (!modal || !list) return;

      const items = getActiveQuickMedItems();
      list.innerHTML = '';
      items.forEach(it => {
        renderQuickMedEditorRow(it.name, it.rate, it.batch, it.exp);
      });
      if (items.length === 0) {
        addEmptyQuickMedRow();
      }
      modal.classList.remove('hidden');
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function closeQuickMedModal() {
      const modal = document.getElementById('quick-med-modal');
      if (modal) modal.classList.add('hidden');
    }

    function renderQuickMedEditorRow(name = '', rate = '', batch = '', exp = '') {
      const list = document.getElementById('quick-med-editor-list');
      if (!list) return;
      const div = document.createElement('div');
      div.className = 'quick-med-row grid grid-cols-12 gap-1.5 items-center bg-slate-50 p-2 rounded-lg border border-slate-200';
      div.innerHTML = `
        <div class="col-span-5">
          <input type="text" class="qm-name w-full text-xs px-2 py-1.5 bg-white rounded border border-slate-300 focus:ring-2 focus:ring-teal-500 font-medium" placeholder="Medicine Name" value="${escapeHTML(name)}">
        </div>
        <div class="col-span-2">
          <input type="number" step="any" min="0" class="qm-rate w-full text-xs px-1.5 py-1.5 bg-white rounded border border-slate-300 font-mono font-bold text-slate-800 text-right focus:ring-2 focus:ring-teal-500" placeholder="₹ Rate" value="${rate !== '' ? rate : ''}">
        </div>
        <div class="col-span-2">
          <input type="text" class="qm-batch w-full text-xs px-1 py-1.5 bg-white rounded border border-slate-300 font-mono text-center text-slate-600 focus:ring-2 focus:ring-teal-500" placeholder="Batch" value="${escapeHTML(batch || '')}">
        </div>
        <div class="col-span-2">
          <input type="text" class="qm-exp w-full text-xs px-1 py-1.5 bg-white rounded border border-slate-300 font-mono text-center text-slate-600 focus:ring-2 focus:ring-teal-500" placeholder="MM/YY" value="${escapeHTML(exp || '')}">
        </div>
        <div class="col-span-1 text-center">
          <button type="button" onclick="this.closest('.quick-med-row').remove()" class="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors cursor-pointer" title="Delete">
            <i data-lucide="trash-2" class="w-3.5 h-3.5 text-rose-500"></i>
          </button>
        </div>
      `;
      list.appendChild(div);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    function addEmptyQuickMedRow() {
      renderQuickMedEditorRow('', '', '', '');
      const list = document.getElementById('quick-med-editor-list');
      if (list && list.lastElementChild) {
        const inp = list.lastElementChild.querySelector('.qm-name');
        if (inp) inp.focus();
      }
    }

    function saveCustomQuickMedItems() {
      const rows = document.querySelectorAll('.quick-med-row');
      const items = [];
      rows.forEach(r => {
        const name = r.querySelector('.qm-name')?.value.trim();
        const rate = parseFloat(r.querySelector('.qm-rate')?.value) || 0;
        const batch = r.querySelector('.qm-batch')?.value.trim() || '-';
        const exp = r.querySelector('.qm-exp')?.value.trim() || '-';
        if (name) {
          items.push({ name, rate, batch, exp });
        }
      });

      if (items.length === 0) {
        alert('Please add at least 1 medicine name, or click Reset Defaults.');
        return;
      }

      try {
        localStorage.setItem('upibill_custom_quick_med_items', JSON.stringify(items));
      } catch(e) {}

      renderQuickMedChips();
      closeQuickMedModal();
      showDownloadToast('Quick medicine items saved! 1-Tap buttons updated.');
    }

    function resetQuickMedToDefault() {
      if (confirm('Reset quick medicine items to standard pharmacy defaults?')) {
        try {
          localStorage.removeItem('upibill_custom_quick_med_items');
        } catch(e) {}
        renderQuickMedChips();
        openQuickMedModal();
        showDownloadToast('Reset to standard medicine list.');
      }
    }

    function importMedFromCurrentBill() {
      const rows = document.querySelectorAll('#med-items-container .med-row');
      let count = 0;
      rows.forEach(r => {
        const name = r.querySelector('.med-name')?.value.trim();
        const rate = parseFloat(r.querySelector('.med-rate')?.value) || 0;
        const batch = r.querySelector('.med-batch')?.value.trim() || '-';
        const exp = r.querySelector('.med-exp')?.value.trim() || '-';
        if (name) {
          renderQuickMedEditorRow(name, rate, batch, exp);
          count++;
        }
      });

      if (count === 0) {
        showDownloadToast('No medicines currently in your bill to import.');
      } else {
        showDownloadToast(`Imported ${count} medicine(s) from current bill! Click "Save My Medicines".`);
      }
    }

    // Section Customizer Logic for Medical Bill
    const medSectionsList = ['col-sno', 'col-batch', 'col-exp', 'col-qty', 'col-rate', 'pt-dr-bar', 'dl-number', 'tax-breakdown', 'amount-in-words', 'upi-qr', 'signatory-block'];
    let medSectionState = {};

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
      medSectionState[key] = isVisible;
      applyMedSectionVisibility(key, isVisible);
      try {
        localStorage.setItem('upibill_med_sections', JSON.stringify(medSectionState));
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

    function applyMedSectionVisibility(key, isVisible) {
      const preview = document.getElementById('medical-bill-preview');
      if (!preview) return;

      if (key === 'col-sno') {
        preview.classList.toggle('hide-col-sno', !isVisible);
      } else if (key === 'col-batch') {
        preview.classList.toggle('hide-col-batch', !isVisible);
      } else if (key === 'col-exp') {
        preview.classList.toggle('hide-col-exp', !isVisible);
      } else if (key === 'col-qty') {
        preview.classList.toggle('hide-col-qty', !isVisible);
      } else if (key === 'col-rate') {
        preview.classList.toggle('hide-col-rate', !isVisible);
      } else {
        const idMap = {
          'pt-dr-bar': 'prev-pt-dr-bar',
          'dl-number': 'prev-dl-row',
          'tax-breakdown': 'sec-tax-breakdown-box',
          'amount-in-words': 'sec-amount-in-words',
          'upi-qr': 'prev-med-qr-block',
          'signatory-block': 'sec-signatory-block'
        };
        const el = document.getElementById(idMap[key]);
        if (el) el.style.display = isVisible ? '' : 'none';
      }
    }

    function resetSectionVisibility() {
      medSectionsList.forEach(key => {
        medSectionState[key] = true;
        const chk = document.getElementById(`chk-sec-${key}`);
        if (chk) chk.checked = true;
        applyMedSectionVisibility(key, true);
      });
      try { localStorage.removeItem('upibill_med_sections'); } catch(e) {}
      showDownloadToast('All bill sections and table columns restored!');
    }

    function initSectionVisibility() {
      try {
        const saved = localStorage.getItem('upibill_med_sections');
        if (saved) medSectionState = JSON.parse(saved);
      } catch(e) {}

      medSectionsList.forEach(key => {
        const isVisible = medSectionState[key] !== false;
        const chk = document.getElementById(`chk-sec-${key}`);
        if (chk) chk.checked = isVisible;
        applyMedSectionVisibility(key, isVisible);
      });
    }

    function attachMedEvents(row) {
      row.querySelectorAll('input').forEach(i => i.addEventListener('input', updateMedicalBill));
      row.querySelector('.btn-del-med').addEventListener('click', () => {
        if (document.querySelectorAll('.med-row').length > 1) {
          row.remove();
          updateMedicalBill();
        }
      });
    }

    document.querySelectorAll('.med-row').forEach(r => attachMedEvents(r));
    document.querySelectorAll('input, select').forEach(i => i.addEventListener('input', updateMedicalBill));

    // UPI QR Toggle
    const upiQrCb = document.getElementById('enable-upi-qr');
    if (upiQrCb) {
      upiQrCb.addEventListener('change', function(e) {
        const qrBlock = document.getElementById('prev-med-qr-block');
        const badge = document.getElementById('med-qr-toggle-badge');
        const inputGroup = document.getElementById('med-upi-input-group');
        if (e.target.checked) {
          if (badge) { badge.innerText = 'Active'; badge.className = 'text-[10px] font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.remove('opacity-40');
        } else {
          if (badge) { badge.innerText = 'Disabled'; badge.className = 'text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded'; }
          if (inputGroup) inputGroup.classList.add('opacity-40');
        }
        updateMedicalBill();
      });
    }

    function loadMedSampleData() {
      document.getElementById('pharmacy-name').value = 'Sanjeevani Medicos & Healthcare';
      document.getElementById('dl-number').value = 'DL-20B/**** & 21B/****';
      document.getElementById('pharmacy-gstin').value = '07AABCS****P1ZM';
      document.getElementById('pharmacy-phone').value = '+91 98765 *****';
      document.getElementById('pharmacy-address').value = 'Opp. Civil Hospital Gate, Sector 12';
      document.getElementById('pharmacy-upi').value = 'sanjeevanimedicos@demobank';
      document.getElementById('patient-name').value = 'Suresh C.';
      document.getElementById('patient-age').value = '45 Yrs / Male';
      document.getElementById('doctor-name').value = 'Dr. Arvind M. (MD)';
      document.getElementById('doctor-reg').value = 'MCI-*****';
      document.getElementById('med-inv-no').value = 'MED-2026-401';
      document.getElementById('med-discount').value = '30';
      document.getElementById('med-gst-rate').value = '12';

      const c = document.getElementById('med-items-container');
      c.innerHTML = `
        <div class="med-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1.5">
          <div class="flex justify-between items-center">
            <input type="text" class="med-name w-3/4 px-2 py-1 bg-white rounded border border-slate-300 font-semibold" value="Augmentin 625 Duo Tablet (10s)">
            <button type="button" class="btn-del-med text-rose-500 hover:text-rose-700 px-2">✕</button>
          </div>
          <div class="grid grid-cols-4 gap-1.5">
            <input type="text" class="med-batch px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" value="AUG-8921">
            <input type="text" class="med-exp px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" value="08/27">
            <input type="number" class="med-qty px-1.5 py-1 bg-white rounded border border-slate-300 text-center" value="2">
            <input type="number" class="med-rate px-1.5 py-1 bg-white rounded border border-slate-300 text-right font-mono" value="204.50">
          </div>
        </div>
        <div class="med-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1.5">
          <div class="flex justify-between items-center">
            <input type="text" class="med-name w-3/4 px-2 py-1 bg-white rounded border border-slate-300 font-semibold" value="Pan-D Capsule (Strip of 15)">
            <button type="button" class="btn-del-med text-rose-500 hover:text-rose-700 px-2">✕</button>
          </div>
          <div class="grid grid-cols-4 gap-1.5">
            <input type="text" class="med-batch px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" value="PND-4412">
            <input type="text" class="med-exp px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" value="11/26">
            <input type="number" class="med-qty px-1.5 py-1 bg-white rounded border border-slate-300 text-center" value="1">
            <input type="number" class="med-rate px-1.5 py-1 bg-white rounded border border-slate-300 text-right font-mono" value="190.00">
          </div>
        </div>
      `;
      c.querySelectorAll('.med-row').forEach(r => attachMedEvents(r));
      updateMedicalBill();
    }

    function clearMedForm() {
      document.getElementById('pharmacy-name').value = '';
      document.getElementById('dl-number').value = '';
      document.getElementById('pharmacy-gstin').value = '';
      document.getElementById('pharmacy-phone').value = '';
      document.getElementById('pharmacy-address').value = '';
      document.getElementById('pharmacy-upi').value = '';
      if (document.getElementById('pharmacy-bank-name')) document.getElementById('pharmacy-bank-name').value = '';
      if (document.getElementById('pharmacy-bank-acc')) document.getElementById('pharmacy-bank-acc').value = '';
      if (document.getElementById('pharmacy-bank-ifsc')) document.getElementById('pharmacy-bank-ifsc').value = '';
      document.getElementById('patient-name').value = '';
      document.getElementById('patient-age').value = '';
      if (document.getElementById('patient-aadhaar')) document.getElementById('patient-aadhaar').value = '';
      document.getElementById('doctor-name').value = '';
      document.getElementById('doctor-reg').value = '';
      document.getElementById('med-inv-no').value = '';
      document.getElementById('med-discount').value = '';
      
      const c = document.getElementById('med-items-container');
      c.innerHTML = `
        <div class="med-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1.5">
          <div class="flex justify-between items-center">
            <input type="text" class="med-name w-3/4 px-2 py-1 bg-white rounded border border-slate-300 font-semibold" placeholder="Medicine Name & Dosage">
            <button type="button" class="btn-del-med text-rose-500 hover:text-rose-700 px-2">✕</button>
          </div>
          <div class="grid grid-cols-4 gap-1.5">
            <input type="text" class="med-batch px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" placeholder="Batch No">
            <input type="text" class="med-exp px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" placeholder="Exp (MM/YY)">
            <input type="number" class="med-qty px-1.5 py-1 bg-white rounded border border-slate-300 text-center" placeholder="Qty" value="1">
            <input type="number" class="med-rate px-1.5 py-1 bg-white rounded border border-slate-300 text-right font-mono" placeholder="Rate ₹">
          </div>
        </div>
      `;
      c.querySelectorAll('.med-row').forEach(r => attachMedEvents(r));
      try { localStorage.removeItem('upibill_med_draft_v1'); } catch(e){}
      updateMedicalBill();
    }

    // Auto-Save Draft & Cross-Page Business Sync
    function saveMedDraft() {
      try {
        const draft = {
          phName: document.getElementById('pharmacy-name')?.value || '',
          dlNo: document.getElementById('dl-number')?.value || '',
          gstin: document.getElementById('pharmacy-gstin')?.value || '',
          phone: document.getElementById('pharmacy-phone')?.value || '',
          address: document.getElementById('pharmacy-address')?.value || '',
          upi: document.getElementById('pharmacy-upi')?.value || '',
          bankName: document.getElementById('pharmacy-bank-name')?.value || '',
          bankAcc: document.getElementById('pharmacy-bank-acc')?.value || '',
          bankIfsc: document.getElementById('pharmacy-bank-ifsc')?.value || '',
          ptName: document.getElementById('patient-name')?.value || '',
          ptAge: document.getElementById('patient-age')?.value || '',
          ptAadhaar: document.getElementById('patient-aadhaar')?.value || '',
          drName: document.getElementById('doctor-name')?.value || '',
          drReg: document.getElementById('doctor-reg')?.value || '',
          invNo: document.getElementById('med-inv-no')?.value || '',
          date: document.getElementById('med-date')?.value || '',
          discount: document.getElementById('med-discount')?.value || '',
          taxRate: document.getElementById('med-gst-rate')?.value || '',
          items: []
        };
        document.querySelectorAll('.med-row').forEach(row => {
          draft.items.push({
            name: row.querySelector('.med-name')?.value || '',
            batch: row.querySelector('.med-batch')?.value || '',
            exp: row.querySelector('.med-exp')?.value || '',
            qty: row.querySelector('.med-qty')?.value || '',
            rate: row.querySelector('.med-rate')?.value || ''
          });
        });
        localStorage.setItem('upibill_med_draft_v1', JSON.stringify(draft));

        // Sync to global business profile (remembered across all pages)
        if (draft.phone || draft.upi || (draft.phName && draft.phName !== 'Sanjeevani Medicos & Healthcare')) {
          let biz = {};
          try { biz = JSON.parse(localStorage.getItem('upibill_business_v3')) || {}; } catch(e){}
          if (draft.phName && draft.phName !== 'Sanjeevani Medicos & Healthcare') biz.name = draft.phName;
          if (draft.phone && !draft.phone.includes('*****')) biz.phone = draft.phone;
          if (draft.upi && !draft.upi.includes('demobank')) biz.upi = draft.upi;
          if (draft.address && !draft.address.includes('Civil Hospital')) biz.address = draft.address;
          if (draft.gstin && !draft.gstin.includes('*****')) biz.gstin = draft.gstin;
          localStorage.setItem('upibill_business_v3', JSON.stringify(biz));
        }
      } catch(e) {}
    }

    let medSaveTimer;
    function debounceSaveMedDraft() {
      clearTimeout(medSaveTimer);
      medSaveTimer = setTimeout(saveMedDraft, 400);
    }

    function loadMedDraft() {
      try {
        const raw = localStorage.getItem('upibill_med_draft_v1');
        if (raw) {
          const d = JSON.parse(raw);
          if (d && (d.phName || d.items?.length || d.invNo)) {
            if (d.phName) document.getElementById('pharmacy-name').value = d.phName;
            if (d.dlNo) document.getElementById('dl-number').value = d.dlNo;
            if (d.gstin) document.getElementById('pharmacy-gstin').value = d.gstin;
            if (d.phone) document.getElementById('pharmacy-phone').value = d.phone;
            if (d.address) document.getElementById('pharmacy-address').value = d.address;
            if (d.upi) document.getElementById('pharmacy-upi').value = d.upi;
            if (d.bankName && document.getElementById('pharmacy-bank-name')) document.getElementById('pharmacy-bank-name').value = d.bankName;
            if (d.bankAcc && document.getElementById('pharmacy-bank-acc')) document.getElementById('pharmacy-bank-acc').value = d.bankAcc;
            if (d.bankIfsc && document.getElementById('pharmacy-bank-ifsc')) document.getElementById('pharmacy-bank-ifsc').value = d.bankIfsc;
            if (d.ptName) document.getElementById('patient-name').value = d.ptName;
            if (d.ptAge) document.getElementById('patient-age').value = d.ptAge;
            if (d.ptAadhaar && document.getElementById('patient-aadhaar')) document.getElementById('patient-aadhaar').value = d.ptAadhaar;
            if (d.drName) document.getElementById('doctor-name').value = d.drName;
            if (d.drReg) document.getElementById('doctor-reg').value = d.drReg;
            if (d.invNo) document.getElementById('med-inv-no').value = d.invNo;
            if (d.date) document.getElementById('med-date').value = d.date;
            if (d.discount) document.getElementById('med-discount').value = d.discount;
            if (d.taxRate) document.getElementById('med-gst-rate').value = d.taxRate;

            if (d.items && d.items.length > 0) {
              const c = document.getElementById('med-items-container');
              c.innerHTML = '';
              d.items.forEach(it => {
                const row = document.createElement('div');
                row.className = 'med-row bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-1.5';
                row.innerHTML = `
                  <div class="flex justify-between items-center">
                    <input type="text" class="med-name w-3/4 px-2 py-1 bg-white rounded border border-slate-300 font-semibold" value="${it.name || ''}" placeholder="Medicine Name & Dosage">
                    <button type="button" class="btn-del-med text-rose-500 hover:text-rose-700 px-2">✕</button>
                  </div>
                  <div class="grid grid-cols-4 gap-1.5">
                    <input type="text" class="med-batch px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" value="${it.batch || ''}" placeholder="Batch No">
                    <input type="text" class="med-exp px-1.5 py-1 bg-white rounded border border-slate-300 font-mono text-center" value="${it.exp || ''}" placeholder="Exp (MM/YY)">
                    <input type="number" class="med-qty px-1.5 py-1 bg-white rounded border border-slate-300 text-center" value="${it.qty || 1}">
                    <input type="number" class="med-rate px-1.5 py-1 bg-white rounded border border-slate-300 text-right font-mono" value="${it.rate || 0}">
                  </div>
                `;
                c.appendChild(row);
                attachMedEvents(row);
              });
            }
            updateMedicalBill();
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
          const isNonMed = biz.name && /cafe|kitchen|restaurant|hotel|dhaba|stay|coaching|tuition|resort/i.test(biz.name);
          if (biz.name && !isNonMed && document.getElementById('pharmacy-name')) { document.getElementById('pharmacy-name').value = biz.name; loadedAny = true; }
          if (biz.phone && document.getElementById('pharmacy-phone')) { document.getElementById('pharmacy-phone').value = biz.phone; loadedAny = true; }
          if (biz.upi && document.getElementById('pharmacy-upi')) { document.getElementById('pharmacy-upi').value = biz.upi; loadedAny = true; }
          if (biz.address && document.getElementById('pharmacy-address')) { document.getElementById('pharmacy-address').value = biz.address; loadedAny = true; }
          if (biz.gstin && document.getElementById('pharmacy-gstin')) { document.getElementById('pharmacy-gstin').value = biz.gstin; loadedAny = true; }
          if (loadedAny) {
            updateMedicalBill();
            return true;
          }
        }
      } catch(e) {}
      return false;
    }

    // Helper to generate combined filename: Shopkeeper_Customer_InvNo_UPIBillMaker
    function getMedicalCombinedFilename(ext = 'pdf') {
      const cleanPart = (str, fallback = '') => {
        if (!str) return fallback;
        const cleaned = str.trim()
          .replace(/[^\w\d\s-]/gi, '')
          .replace(/[\s-]+/g, '_')
          .replace(/^_+|_+$/g, '');
        return cleaned || fallback;
      };

      const shop = cleanPart(document.getElementById('pharmacy-name')?.value || document.getElementById('prev-ph-name')?.innerText, 'Pharmacy');
      const customer = cleanPart(document.getElementById('patient-name')?.value || document.getElementById('prev-pt-name')?.innerText, 'Patient');
      const invNo = cleanPart(document.getElementById('bill-no')?.value || document.getElementById('prev-bill-no')?.innerText, 'RxBill');

      const base = `${shop}_${customer}_${invNo}_UPIBillMaker`;
      return ext ? `${base}.${ext.replace(/^\./, '')}` : base;
    }

    async function renderMedicalCanvas() {
      const card = document.getElementById('medical-bill-preview');
      if (!card) throw new Error('Medical preview container not found');

      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }

      const colPreview = document.getElementById('col-preview');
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
            const clonedCard = clonedDoc.getElementById('medical-bill-preview');
            if (clonedCard) {
              clonedCard.style.setProperty('box-shadow', 'none', 'important');
              clonedCard.style.setProperty('outline', 'none', 'important');
              clonedCard.style.transform = 'none';
              clonedCard.style.webkitTransform = 'none';
              clonedCard.style.setProperty('transform', 'none', 'important');
              clonedCard.style.setProperty('-webkit-transform', 'none', 'important');
              clonedCard.style.width = '794px';
              clonedCard.style.minWidth = '794px';
              clonedCard.style.maxWidth = '794px';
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
            const origQr = document.getElementById('med-qr');
            const cloneQr = clonedDoc.getElementById('med-qr');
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

    async function getMedicalPNGBlob() {
      const canvas = await renderMedicalCanvas();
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

    async function getMedicalPDFBlob() {
      const canvas = await renderMedicalCanvas();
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

    async function downloadAsPDF() {
      const btn = (typeof event !== 'undefined' && event) ? (event.currentTarget || event.target) : null;
      const originalText = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="inline-flex items-center gap-1.5"><svg class="animate-spin h-3.5 w-3.5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Generating PDF...</span>`;
      }

      try {
        const blob = await getMedicalPDFBlob();
        const filename = getMedicalCombinedFilename('pdf');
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

        showDownloadToast('Medical Rx Bill PDF downloaded successfully!');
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
        const blob = await getMedicalPNGBlob();
        const filename = getMedicalCombinedFilename('png');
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

        showDownloadToast('Medical Rx Bill PNG downloaded successfully!');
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

    function openMedicalShareModal() {
      const shop = document.getElementById('pharmacy-name')?.value || document.getElementById('prev-ph-name')?.innerText || 'Pharmacy';
      const patient = document.getElementById('patient-name')?.value || document.getElementById('prev-pt-name')?.innerText || 'Patient';
      const phone = document.getElementById('patient-phone')?.value || '';
      const billNo = document.getElementById('med-inv-no')?.value || document.getElementById('prev-inv-no')?.innerText || 'RxBill';
      const total = document.getElementById('prev-total')?.innerText || '₹0.00';
      const upi = document.getElementById('pharmacy-upi')?.value || document.getElementById('prev-ph-upi')?.innerText || '';
      const status = document.getElementById('med-status')?.value || 'pending';
      const gstin = document.getElementById('pharmacy-gstin')?.value || '';
      const dl = document.getElementById('dl-number')?.value || '';

      let message = `*PHARMACY / MEDICAL BILL (Rx)*\n` +
        `*Pharmacy:* ${shop}\n` +
        (gstin ? `*GSTIN:* ${gstin}\n` : '') +
        (dl ? `*Drug Lic (DL):* ${dl}\n` : '') +
        `*Patient:* ${patient}\n` +
        `*Bill No:* ${billNo}\n` +
        `*Total Amount:* ${total}\n` +
        `*Status:* ${status === 'paid' ? 'PAID / SETTLED' : 'PAYMENT PENDING'}\n\n`;

      if (status !== 'paid' && upi) {
        const amtClean = total.replace(/[^0-9.]/g, '');
        const upiLink = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(shop)}&am=${encodeURIComponent(amtClean)}&cu=INR&tn=${encodeURIComponent('Medical Bill ' + billNo)}`;
        message += `*Pay Online via UPI (Pre-filled):*\n` +
          `${upiLink}\n\n` +
          `Or scan the QR code on your invoice. Payee UPI ID: *${upi}*\n`;
      } else if (status === 'paid') {
        message += `Thank you for your payment! Wishing you a speedy recovery.\n`;
      } else {
        message += `Thank you for choosing us. Wishing you good health!\n`;
      }

      message += `_Generated via upibillmaker.com_`;

      if (window.openBillShareModal) {
        window.openBillShareModal({
          title: `Medical Bill (${billNo})`,
          filename: getMedicalCombinedFilename('pdf').replace(/\.pdf$/i, ''),
          customerPhone: phone,
          text: message,
          onGetPNGBlob: getMedicalPNGBlob,
          onGetPDFBlob: getMedicalPDFBlob,
          onDownloadPNG: downloadAsPNG,
          onDownloadPDF: downloadAsPDF,
          onPrint: printMedicalBill
        });
      }
    }
    window.openMedicalShareModal = openMedicalShareModal;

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
      document.querySelectorAll('#medical-bill-preview [contenteditable="true"]').forEach(el => {
        el.addEventListener('input', () => {
          const bindId = el.getAttribute('data-bind');
          if (bindId) {
            const formInput = document.getElementById(bindId);
            if (formInput) {
              formInput.value = el.innerText.trim();
              updateMedicalBill();
            }
          }
        });
      });
    });

    // Responsive Mobile Fit to Screen for Medical Bill Preview
    let isMedFitToScreen = true;

    // Clean Reset Preview Scale Before Printing so Medical Bill A4 Page Spans 100% Full Width
    let isMedPrintingActive = false;

    // Clean Reset Preview Scale Before Printing so Medical Bill A4 Page Spans 100% Full Width
    function resetMedPreviewScaleForPrint() {
      const container = document.getElementById('medical-bill-preview');
      const viewport = document.getElementById('medical-preview-viewport');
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
        container.style.width = '100%';
        container.style.maxWidth = '100%';
      }
      if (viewport) {
        viewport.style.removeProperty('height');
        viewport.style.removeProperty('min-height');
        viewport.style.removeProperty('max-height');
        viewport.style.height = 'auto';
      }
    }

    function restoreMedScaleAfterPrint() {
      isMedPrintingActive = false;
      const container = document.getElementById('medical-bill-preview');
      if (container) {
        container.style.removeProperty('transition');
        container.style.removeProperty('-webkit-transition');
      }
      fitMedPreviewToScreen();
    }

    window.addEventListener('beforeprint', () => {
      isMedPrintingActive = true;
      resetMedPreviewScaleForPrint();
    });
    window.addEventListener('afterprint', () => {
      setTimeout(() => {
        restoreMedScaleAfterPrint();
      }, 300);
    });

    // High Reliability Medical Bill Print Invocation
    function printMedicalBill() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      const colPreview = document.getElementById('col-preview');
      if (colPreview) colPreview.classList.remove('hidden');

      isMedPrintingActive = true;
      window.scrollTo(0, 0);
      resetMedPreviewScaleForPrint();

      // Set document.title to combined filename so browser "Save as PDF" defaults to it
      const originalTitle = document.title;
      document.title = getMedicalCombinedFilename('');

      const restoreHandler = () => {
        window.removeEventListener('focus', restoreHandler);
        window.removeEventListener('touchstart', restoreHandler);
        window.removeEventListener('pointerdown', restoreHandler);
        document.title = originalTitle;
        setTimeout(() => {
          restoreMedScaleAfterPrint();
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

    function fitMedPreviewToScreen() {
      if (isMedPrintingActive || (window.matchMedia && window.matchMedia('print').matches)) {
        return;
      }
      const container = document.getElementById('medical-bill-preview');
      const viewport = document.getElementById('medical-preview-viewport');
      if (!container || !viewport) return;

      const cs = window.getComputedStyle(viewport);
      const padLeft = parseFloat(cs.paddingLeft) || 12;
      const padRight = parseFloat(cs.paddingRight) || 12;
      const padTop = parseFloat(cs.paddingTop) || 12;
      const padBottom = parseFloat(cs.paddingBottom) || 12;
      const padX = padLeft + padRight;
      const padY = padTop + padBottom;

      const baseWidth = 680;
      const clientWidth = viewport.clientWidth || window.innerWidth;
      const availableWidth = Math.max(260, clientWidth - padX);

      if (availableWidth < baseWidth && isMedFitToScreen) {
        viewport.classList.add('is-fit-screen');
        viewport.classList.remove('is-scrollable');
        const scale = Math.min(1, Math.max(0.35, availableWidth / baseWidth));

        container.style.width = baseWidth + 'px';
        container.style.minWidth = baseWidth + 'px';
        container.style.transformOrigin = 'top center';
        container.style.transform = `scale(${scale})`;
        // Add exact padY plus 36px buffer so bottom border, signature and watermark NEVER get cut off on tablet or mobile
        viewport.style.height = Math.ceil(container.offsetHeight * scale + padY + 36) + 'px';
      } else {
        viewport.classList.remove('is-fit-screen');
        container.style.width = '100%';
        container.style.minWidth = 'auto';
        container.style.transform = 'none';
        viewport.style.height = 'auto';
      }
    }

    // Dynamic Direction for Floating Button (View Bill vs Edit Form)
    function updateMedFloatingBtnState() {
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

    window.addEventListener('resize', fitMedPreviewToScreen);
    window.addEventListener('scroll', updateMedFloatingBtnState, { passive: true });

    // Format & Theme Switcher Logic for Medical Bill
    let currentMedFormat = 'chemist';
    let currentMedTheme = 'cyan';

    function setMedFormat(fmt) {
      currentMedFormat = fmt;
      const el = document.getElementById('medical-bill-preview');
      if (!el) return;
      ['format-chemist', 'format-hospital', 'format-diagnostic'].forEach(c => el.classList.remove(c));
      el.classList.add(`format-${fmt}`);

      // Dynamic title and statutory subtitle based on chosen medical bill format
      const titleEl = document.getElementById('prev-doc-title');
      const subtitleEl = document.getElementById('prev-doc-subtitle');
      if (fmt === 'chemist') {
        if (titleEl) titleEl.innerText = 'PHARMACY TAX INVOICE / RETAIL CASH MEMO';
        if (subtitleEl) subtitleEl.innerText = '(Drugs & Cosmetics Act, 1940 • Form 20/21 Retail Chemist & Druggist • Schedule H/H1)';
      } else if (fmt === 'hospital') {
        if (titleEl) titleEl.innerText = 'HOSPITAL OPD & CLINICAL INVOICE';
        if (subtitleEl) subtitleEl.innerText = '(Inpatient / Outpatient Clinical Healthcare Services & Medication)';
      } else if (fmt === 'diagnostic') {
        if (titleEl) titleEl.innerText = 'DIAGNOSTIC & PATHOLOGY LAB RECEIPT';
        if (subtitleEl) subtitleEl.innerText = '(Clinical Pathology, Diagnostic Investigations & Lab Report Voucher)';
      }

      // Update Format Buttons
      ['chemist', 'hospital', 'diagnostic'].forEach(f => {
        const btn = document.getElementById(`btn-med-fmt-${f}`);
        if (!btn) return;
        if (f === fmt) {
          btn.className = 'py-1.5 px-1 rounded-md text-[10px] sm:text-xs font-bold bg-white text-teal-700 shadow-sm transition-all cursor-pointer text-center truncate';
        } else {
          btn.className = 'py-1.5 px-1 rounded-md text-[10px] sm:text-xs font-semibold text-slate-600 hover:text-slate-900 transition-all cursor-pointer text-center truncate';
        }
      });

      try { localStorage.setItem('upibill_med_format', fmt); } catch(e){}
    }

    function setMedTheme(thm) {
      currentMedTheme = thm;
      const el = document.getElementById('medical-bill-preview');
      if (!el) return;
      ['theme-cyan', 'theme-emerald', 'theme-mono', 'theme-burgundy'].forEach(c => el.classList.remove(c));
      el.classList.add(`theme-${thm}`);

      // Update Theme Buttons
      const themes = [
        { id: 'cyan', activeClass: 'border-sky-400 bg-sky-50 text-sky-900 font-bold' },
        { id: 'emerald', activeClass: 'border-teal-400 bg-teal-50 text-teal-900 font-bold' },
        { id: 'mono', activeClass: 'border-slate-800 bg-slate-100 text-slate-900 font-bold' },
        { id: 'burgundy', activeClass: 'border-rose-400 bg-rose-50 text-rose-900 font-bold' }
      ];
      themes.forEach(t => {
        const btn = document.getElementById(`btn-med-thm-${t.id}`);
        if (!btn) return;
        if (t.id === thm) {
          btn.className = `px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] border shadow-sm transition-all cursor-pointer ${t.activeClass}`;
        } else {
          btn.className = 'px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all cursor-pointer';
        }
      });

      try { localStorage.setItem('upibill_med_theme', thm); } catch(e){}
    }

    function initMedApp() {
      try {
        if (window.lucide && typeof lucide.createIcons === 'function') {
          lucide.createIcons();
        }
      } catch(e) {}
      try {
        const savedFmt = localStorage.getItem('upibill_med_format') || 'chemist';
        const savedThm = localStorage.getItem('upibill_med_theme') || 'cyan';
        setMedFormat(savedFmt);
        setMedTheme(savedThm);
      } catch(e) {}
      try {
        const hasDraft = loadMedDraft();
        if (!hasDraft) {
          loadMedSampleData();
        }
      } catch(e) {
        try { loadMedSampleData(); } catch(err) {}
      }
      try { renderQuickMedChips(); } catch(e) {}
      try { initSectionVisibility(); } catch(e) {}
      try { fitMedPreviewToScreen(); } catch(e) {}
      try { updateMedFloatingBtnState(); } catch(e) {}

      window.addEventListener('beforeunload', () => {
        try { saveMedDraft(); } catch(e) {}
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initMedApp);
    } else {
      initMedApp();
    }
