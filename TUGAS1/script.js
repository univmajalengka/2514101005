document.addEventListener('DOMContentLoaded', () => {
  // 1. MENU MOBILE TOGGLE
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // 2. FILTER GALERI DOKUMENTASI
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  // 3. LIGHTBOX GALERI
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.querySelector('img').getAttribute('src');
      lightboxImg.src = imgSrc;
      lightbox.classList.add('open');
    });
  });

  lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

  // 4. PILIH PAKET DARI DAFTAR HARGA
  const jenisPaketSelect = document.getElementById('jenisPaket');
  document.querySelectorAll('.select-package').forEach(btn => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-pkg');
      jenisPaketSelect.value = pkg;
      updateFormVisibility();
      calculateTotal();
    });
  });

  // 5. KALKULATOR HARGA & FORM PEMESANAN
  const tanggalInput = document.getElementById('tanggal');
  const jumlahOrangInput = document.getElementById('jumlahOrang');
  const durasiMalamInput = document.getElementById('durasiMalam');
  const jumlahTendaInput = document.getElementById('jumlahTenda');
  const kendaraanSelect = document.getElementById('kendaraan');
  const jumlahKendaraanInput = document.getElementById('jumlahKendaraan');

  const durasiGroup = document.getElementById('durasiGroup');
  const tendaGroup = document.getElementById('tendaGroup');
  const summaryDetails = document.getElementById('summaryDetails');
  const totalHargaEl = document.getElementById('totalHarga');

  const today = new Date().toISOString().split('T')[0];
  tanggalInput.value = today;
  tanggalInput.min = today;

  function formatRupiah(angka) {
    return 'Rp' + angka.toLocaleString('id-ID');
  }

  function updateFormVisibility() {
    const paket = jenisPaketSelect.value;
    if (paket === 'kunjungan') {
      durasiGroup.style.display = 'none';
      tendaGroup.style.display = 'none';
    } else if (paket === 'camp_mandiri') {
      durasiGroup.style.display = 'block';
      tendaGroup.style.display = 'none';
    } else if (paket === 'paket_tenda') {
      durasiGroup.style.display = 'block';
      tendaGroup.style.display = 'block';
    }
  }

  function calculateTotal() {
    const paket = jenisPaketSelect.value;
    const orang = Math.max(1, parseInt(jumlahOrangInput.value) || 1);
    const malam = Math.max(1, parseInt(durasiMalamInput.value) || 1);
    const tenda = Math.max(1, parseInt(jumlahTendaInput.value) || 1);
    const jenisKendaraan = kendaraanSelect.value;
    const jmlKendaraan = Math.max(0, parseInt(jumlahKendaraanInput.value) || 0);

    const tarifTiketMasuk = paket === 'kunjungan' ? 5000 : 10000;
    const biayaTiketMasuk = tarifTiketMasuk * orang;
    const labelTiketMasuk = `Tiket Masuk (${orang} org × ${formatRupiah(tarifTiketMasuk)})`;

    let biayaPaket = 0;
    let labelPaket = '';

    if (paket === 'kunjungan') {
      biayaPaket = 0;
      labelPaket = 'Paket Kunjungan Harian';
    } else if (paket === 'camp_mandiri') {
      biayaPaket = 15000 * orang * malam;
      labelPaket = `Lahan Camping (${orang} org × ${malam} malam)`;
    } else if (paket === 'paket_tenda') {
      biayaPaket = 85000 * tenda * malam;
      labelPaket = `Paket Sewa Tenda (${tenda} unit × ${malam} malam)`;
    }

    let tarifParkir = 0;
    let namaKendaraan = 'Tanpa Kendaraan';
    if (jenisKendaraan === 'motor') {
      tarifParkir = 5000;
      namaKendaraan = 'Parkir Motor';
    } else if (jenisKendaraan === 'mobil') {
      tarifParkir = 10000;
      namaKendaraan = 'Parkir Mobil';
    }

    const biayaParkir = tarifParkir * jmlKendaraan;
    const total = biayaTiketMasuk + biayaPaket + biayaParkir;

    let htmlLines = `
      <div class="summary-line">
        <span>${labelTiketMasuk}</span>
        <strong>${formatRupiah(biayaTiketMasuk)}</strong>
      </div>
    `;

    if (biayaPaket > 0) {
      htmlLines += `
        <div class="summary-line">
          <span>${labelPaket}</span>
          <strong>${formatRupiah(biayaPaket)}</strong>
        </div>
      `;
    }

    htmlLines += `
      <div class="summary-line">
        <span>${namaKendaraan} (${jmlKendaraan} unit)</span>
        <strong>${formatRupiah(biayaParkir)}</strong>
      </div>
    `;

    summaryDetails.innerHTML = htmlLines;
    totalHargaEl.textContent = formatRupiah(total);

    return {
      total,
      labelTiketMasuk,
      biayaTiketMasuk,
      labelPaket,
      biayaPaket,
      namaKendaraan,
      jmlKendaraan,
      biayaParkir
    };
  }

  [jenisPaketSelect, jumlahOrangInput, durasiMalamInput, jumlahTendaInput, kendaraanSelect, jumlahKendaraanInput].forEach(el => {
    el.addEventListener('change', () => {
      updateFormVisibility();
      calculateTotal();
    });
    el.addEventListener('input', calculateTotal);
  });

  updateFormVisibility();
  calculateTotal();

  // 6. SUBMIT FORM & TERBITKAN E-TICKET
  const bookingForm = document.getElementById('bookingForm');
  const summaryCard = document.getElementById('summaryCard');
  const eticketCard = document.getElementById('eticketCard');
  const ticketCodeEl = document.getElementById('ticketCode');
  const eticketInfoEl = document.getElementById('eticketInfo');
  const resetBookingBtn = document.getElementById('resetBookingBtn');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const tanggal = tanggalInput.value;
    const catatan = document.getElementById('catatan').value.trim();
    const calc = calculateTotal();

    const randomCode = 'PP-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    ticketCodeEl.textContent = randomCode;

    eticketInfoEl.innerHTML = `
      <div class="eticket-row"><span>Nama Pemesan:</span><strong>${nama}</strong></div>
      <div class="eticket-row"><span>No. WhatsApp:</span><strong>${whatsapp}</strong></div>
      <div class="eticket-row"><span>Tanggal Kunjungan:</span><strong>${tanggal}</strong></div>
      <div class="eticket-row"><span>${calc.labelTiketMasuk}:</span><strong>${formatRupiah(calc.biayaTiketMasuk)}</strong></div>
      ${calc.biayaPaket > 0 ? `<div class="eticket-row"><span>${calc.labelPaket}:</span><strong>${formatRupiah(calc.biayaPaket)}</strong></div>` : ''}
      <div class="eticket-row"><span>${calc.namaKendaraan} (${calc.jmlKendaraan}):</span><strong>${formatRupiah(calc.biayaParkir)}</strong></div>
      ${catatan ? `<div class="eticket-row"><span>Catatan:</span><strong>${catatan}</strong></div>` : ''}
      <div class="eticket-row" style="margin-top:8px; padding-top:8px; border-top:1px solid #e5e7eb;">
        <span>Total Bayar di Lokasi:</span><strong style="color:#1b4332; font-size:1rem;">${formatRupiah(calc.total)}</strong>
      </div>
    `;

    summaryCard.classList.add('hidden');
    eticketCard.classList.remove('hidden');
    eticketCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  resetBookingBtn.addEventListener('click', () => {
    eticketCard.classList.add('hidden');
    summaryCard.classList.remove('hidden');
    bookingForm.reset();
    tanggalInput.value = today;
    updateFormVisibility();
    calculateTotal();
  });
});