document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Konfigurasi Kontak Owner
    const OWNER_WA = '6289509613656';

    // Data Harga 5 Kategori Layanan & Sub-Layanan
    const SERVICE_CONFIG = {
        'bantuan-akademik': {
            nama: 'Bantuan Akademik',
            note: 'Note: Fokus pada konsultasi dan pendampingan kegiatan akademik.',
            opsi: [
                { id: 'konsultasi-akademik', label: 'Konsultasi Akademik (Rp15.000 / sesi)', unit: 'sesi', hargaPerUnit: 15000, biayaTetap: 0 },
                { id: 'pendampingan-tugas', label: 'Pendampingan Tugas dan Proyek (Rp25.000 / sesi)', unit: 'sesi', hargaPerUnit: 25000, biayaTetap: 0 }
            ]
        },
        'desain-grafis': {
            nama: 'Desain Grafis',
            note: 'Note: Termasuk revisi minor. Harga dapat menyesuaikan tingkat kesulitan desain.',
            opsi: [
                { id: 'desain-ppt-ada', label: 'Desain PowerPoint / Presentasi - Materi ada (Rp3.000 / slide)', unit: 'slide', hargaPerUnit: 3000, biayaTetap: 0 },
                { id: 'desain-ppt-belum', label: 'Desain PowerPoint / Presentasi - Materi belum ada (Rp4.500 / slide)', unit: 'slide', hargaPerUnit: 4500, biayaTetap: 0 },
                { id: 'flyer-brosur', label: 'Flyer dan Brosur (Rp25.000 / desain)', unit: 'desain', hargaPerUnit: 25000, biayaTetap: 0 },
                { id: 'infografis', label: 'Infografis (Rp35.000 / desain)', unit: 'desain', hargaPerUnit: 35000, biayaTetap: 0 },
                { id: 'poster', label: 'Poster (Rp25.000 / desain)', unit: 'desain', hargaPerUnit: 25000, biayaTetap: 0 },
                { id: 'banner-spanduk', label: 'Banner dan Spanduk (Rp30.000 / desain)', unit: 'desain', hargaPerUnit: 30000, biayaTetap: 0 },
                { id: 'desain-logo', label: 'Desain Logo (Rp50.000 / logo)', unit: 'logo', hargaPerUnit: 50000, biayaTetap: 0 },
                { id: 'konten-medsos', label: 'Desain Konten Media Sosial (Rp20.000 / konten)', unit: 'konten', hargaPerUnit: 20000, biayaTetap: 0 },
                { id: 'desain-sertifikat', label: 'Desain Sertifikat (Rp20.000 / desain)', unit: 'desain', hargaPerUnit: 20000, biayaTetap: 0 }
            ]
        },
        'penulisan-akademik': {
            nama: 'Penulisan Akademik',
            note: 'Note: Khusus penyusunan, perbaikan, dan pendampingan dokumen akademik.',
            opsi: [
                { id: 'editing-proofreading', label: 'Penyuntingan Dokumen, Proofreading & Editing (Rp1.500 / halaman)', unit: 'halaman', hargaPerUnit: 1500, biayaTetap: 0 },
                { id: 'makalah-ada', label: 'Makalah - Materi sudah ada (Rp2.000 / halaman)', unit: 'halaman', hargaPerUnit: 2000, biayaTetap: 0 },
                { id: 'makalah-belum', label: 'Makalah - Materi belum ada (Rp3.000 / halaman)', unit: 'halaman', hargaPerUnit: 3000, biayaTetap: 0 },
                { id: 'proposal-bisnis', label: 'Proposal Bisnis (Rp5.000 / halaman)', unit: 'halaman', hargaPerUnit: 5000, biayaTetap: 0 },
                { id: 'proposal-penelitian', label: 'Proposal Penelitian (Rp6.000 / halaman)', unit: 'halaman', hargaPerUnit: 6000, biayaTetap: 0 },
                { id: 'skripsi-pendampingan', label: 'Skripsi & Tugas Akhir - Konsultasi & Pendampingan (Rp50.000 / sesi)', unit: 'sesi', hargaPerUnit: 50000, biayaTetap: 0 },
                { id: 'daftar-pustaka', label: 'Daftar Pustaka dan Sitasi (Rp1.500 / sumber)', unit: 'sumber', hargaPerUnit: 1500, biayaTetap: 0 }
            ]
        },
        'teknologi-digital': {
            nama: 'Teknologi dan Digital',
            note: 'Note: Estimasi harga awal; proyek kompleks akan didiskusikan lebih lanjut.',
            opsi: [
                { id: 'pembuatan-website', label: 'Pembuatan Website (mulai Rp150.000 / proyek)', unit: 'proyek', hargaPerUnit: 150000, biayaTetap: 0 },
                { id: 'diagram-bpmn', label: 'Diagram Activity, Flowchart, BPMN (Rp20.000 / diagram)', unit: 'diagram', hargaPerUnit: 20000, biayaTetap: 0 },
                { id: 'pembuatan-database', label: 'Pembuatan Database (mulai Rp75.000 / proyek)', unit: 'proyek', hargaPerUnit: 75000, biayaTetap: 0 }
            ]
        },
        'administrasi-produktivitas': {
            nama: 'Administrasi dan Produktivitas',
            note: 'Note: Layanan cepat untuk kebutuhan dokumen administrasi sehari-hari.',
            opsi: [
                { id: 'cv', label: 'Pembuatan dan Penyuntingan CV (Rp20.000 / CV)', unit: 'CV', hargaPerUnit: 20000, biayaTetap: 0 },
                { id: 'surat-formal', label: 'Pembuatan Surat Formal (Rp10.000 / surat)', unit: 'surat', hargaPerUnit: 10000, biayaTetap: 0 },
                { id: 'konversi-pdf', label: 'Konversi dan Penggabungan PDF (Rp5.000 / file)', unit: 'file', hargaPerUnit: 5000, biayaTetap: 0 }
            ]
        }
    };

    // Elemen DOM
    const form = document.getElementById('orderForm');
    const phoneInput = document.getElementById('phone');

    // Filter input nomor WhatsApp agar hanya angka
    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '').replace(/^0+/, '');
        });
    }

    const layananSelect = document.getElementById('layanan');
    const opsiMateriContainer = document.getElementById('opsiMateriContainer');
    const opsiMateriSelect = document.getElementById('opsiMateri');
    const layananNote = document.getElementById('layananNote');
    const jumlahContainer = document.getElementById('jumlahContainer');
    const jumlahLabel = document.getElementById('jumlahLabel');
    const jumlahUnitInput = document.getElementById('jumlahUnit');
    const tambahanContainer = document.getElementById('tambahanContainer');
    const prioritasCheckbox = document.getElementById('prioritasCepat');

    const hargaContainer = document.getElementById('hargaContainer');
    const hargaText = document.getElementById('hargaText');
    const rincianHargaBox = document.getElementById('rincianHargaBox');

    const deadlineInput = document.getElementById('deadline');
    const pesanInput = document.getElementById('pesan');
    const charCount = document.getElementById('charCount');

    // Modal
    const orderModal = document.getElementById('orderModal');
    const modalSummary = document.getElementById('modalSummary');
    const targetPlatform = document.getElementById('targetPlatform');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');
    const confirmRedirectBtn = document.getElementById('confirmRedirectBtn');

    let finalRedirectUrl = '';

    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(angka);
    };

    // Hitung & tampilkan rincian harga
    const calculatePrice = () => {
        const key = layananSelect.value;
        if (!key || !SERVICE_CONFIG[key]) {
            hargaContainer.hidden = true;
            return null;
        }

        const config = SERVICE_CONFIG[key];
        const selectedOpsi = config.opsi.find(o => o.id === opsiMateriSelect.value) || config.opsi[0];
        const unitName = selectedOpsi.unit || 'unit';
        const jumlah = Math.max(1, parseInt(jumlahUnitInput.value, 10) || 1);
        const isKilat = prioritasCheckbox.checked;

        jumlahLabel.innerHTML = `Jumlah ${unitName} <span>*</span>`;

        const subtotalUnit = selectedOpsi.hargaPerUnit * jumlah;
        const biayaTetap = selectedOpsi.biayaTetap;
        const biayaKilat = isKilat ? 10000 : 0;
        const total = subtotalUnit + biayaTetap + biayaKilat;

        hargaText.textContent = formatRupiah(total);

        let rincianHtml = `
            <div><strong>Kategori:</strong> ${config.nama}</div>
            <div><strong>Sub-layanan:</strong> ${selectedOpsi.label}</div>
            <div><strong>Tarif:</strong> ${formatRupiah(selectedOpsi.hargaPerUnit)} × ${jumlah} ${unitName} = <strong>${formatRupiah(subtotalUnit)}</strong></div>
        `;
        if (biayaTetap > 0) {
            rincianHtml += `<div><strong>Biaya Tambahan:</strong> +${formatRupiah(biayaTetap)}</div>`;
        }
        if (biayaKilat > 0) {
            rincianHtml += `<div><strong>Biaya Prioritas / Kilat (&lt; 24 jam):</strong> +${formatRupiah(biayaKilat)}</div>`;
        }

        rincianHargaBox.innerHTML = rincianHtml;
        hargaContainer.hidden = false;

        return {
            namaLayanan: config.nama,
            opsiLabel: selectedOpsi.label,
            unit: unitName,
            jumlah,
            hargaPerUnit: selectedOpsi.hargaPerUnit,
            subtotalUnit,
            biayaTetap,
            biayaKilat,
            total
        };
    };

    // Saat layanan dipilih
    layananSelect.addEventListener('change', () => {
        const key = layananSelect.value;
        const config = SERVICE_CONFIG[key];
        if (!config) return;

        opsiMateriSelect.innerHTML = config.opsi
            .map(o => `<option value="${o.id}">${o.label}</option>`)
            .join('');

        opsiMateriSelect.disabled = false;
        opsiMateriContainer.hidden = false;
        layananNote.textContent = config.note;

        jumlahUnitInput.value = 1;
        jumlahUnitInput.disabled = false;
        jumlahContainer.hidden = false;
        tambahanContainer.hidden = false;

        calculatePrice();
    });

    opsiMateriSelect.addEventListener('change', calculatePrice);
    jumlahUnitInput.addEventListener('input', calculatePrice);

    // Format tanggal lokal ke format YYYY-MM-DDTHH:mm untuk input datetime-local
    const getLocalDateTimeNow = () => {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
    };

    prioritasCheckbox.addEventListener('change', () => {
        if (prioritasCheckbox.checked) {
            deadlineInput.value = getLocalDateTimeNow();
        }
        calculatePrice();
    });

    // Otomatis pilih kategori layanan dari URL (?layanan=...) jika ada
    const urlParams = new URLSearchParams(window.location.search);
    const layananDariUrl = urlParams.get('layanan');
    if (layananDariUrl && SERVICE_CONFIG[layananDariUrl]) {
        layananSelect.value = layananDariUrl;
        layananSelect.dispatchEvent(new Event('change'));
    }

    // Hitung karakter textarea
    pesanInput.addEventListener('input', () => {
        charCount.textContent = `${pesanInput.value.length}/3000`;
    });

    // Reset form
    form.addEventListener('reset', () => {
        setTimeout(() => {
            opsiMateriContainer.hidden = true;
            jumlahContainer.hidden = true;
            tambahanContainer.hidden = true;
            hargaContainer.hidden = true;
            charCount.textContent = '0/3000';
        }, 10);
    });

    // Submit form -> tampilkan modal ringkasan pesanan & harga
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nama = document.getElementById('nama').value.trim();
        const kontak = `+62${phoneInput.value.trim()}`;
        const deadlineRaw = deadlineInput.value;
        const deadlineFormatted = deadlineRaw ? new Date(deadlineRaw).toLocaleString('id-ID') : '-';
        const detailTugas = pesanInput.value.trim();

        const priceDetail = calculatePrice();
        if (!priceDetail) return;

        const rincianTeks = [
            `*PESANAN BARU - NOVICUS*`,
            `========================`,
            ``,
            `*1. INFORMASI PELANGGAN*`,
            `• Nama      : ${nama}`,
            `• WhatsApp  : ${kontak}`,
            ``,
            `*2. DETAIL LAYANAN & HARGA*`,
            `• Kategori  : ${priceDetail.namaLayanan}`,
            `• Paket     : ${priceDetail.opsiLabel}`,
            `• Jumlah    : ${priceDetail.jumlah} ${priceDetail.unit}`,
            `• Subtotal  : ${formatRupiah(priceDetail.subtotalUnit)}`,
            priceDetail.biayaTetap > 0 ? `• Tambahan Daftar Isi/Gambar : +${formatRupiah(priceDetail.biayaTetap)}` : null,
            priceDetail.biayaKilat > 0 ? `• Tambahan Kilat (<24 jam)   : +${formatRupiah(priceDetail.biayaKilat)}` : null,
            `• *TOTAL ESTIMASI : ${formatRupiah(priceDetail.total)}*`,
            ``,
            `*3. WAKTU & INSTRUKSI TUGAS*`,
            `• Deadline  : ${deadlineFormatted}`,
            `• Instruksi :`,
            detailTugas,
            ``,
            `========================`
        ].filter(item => item !== null).join('\n');

        // Tampilkan di modal
        modalSummary.innerHTML = `
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>WhatsApp:</strong> ${kontak}</p>
            <hr style="border-color: rgba(255,255,255,0.1); margin: 8px 0;">
            <p><strong>Layanan:</strong> ${priceDetail.namaLayanan}</p>
            <p><strong>Paket:</strong> ${priceDetail.opsiLabel}</p>
            <p><strong>Jumlah:</strong> ${priceDetail.jumlah} ${priceDetail.unit}</p>
            ${priceDetail.biayaTetap > 0 ? `<p><strong>Tambahan Daftar Isi/Gambar:</strong> +${formatRupiah(priceDetail.biayaTetap)}</p>` : ''}
            ${priceDetail.biayaKilat > 0 ? `<p><strong>Tambahan Kilat:</strong> +${formatRupiah(priceDetail.biayaKilat)}</p>` : ''}
            <p style="font-size: 1.05rem; margin-top: 6px;"><strong>Total Estimasi: ${formatRupiah(priceDetail.total)}</strong></p>
            <hr style="border-color: rgba(255,255,255,0.1); margin: 8px 0;">
            <p><strong>Deadline:</strong> ${deadlineFormatted}</p>
        `;

        targetPlatform.textContent = 'WhatsApp';
        finalRedirectUrl = `https://wa.me/${OWNER_WA}?text=${encodeURIComponent(rincianTeks)}`;

        orderModal.hidden = false;
    });

    // Tutup modal
    const closeModal = () => {
        orderModal.hidden = true;
    };
    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);
    confirmRedirectBtn.addEventListener('click', () => {
        if (finalRedirectUrl) {
            window.open(finalRedirectUrl, '_blank', 'noopener,noreferrer');
        }
        closeModal();
    });
});