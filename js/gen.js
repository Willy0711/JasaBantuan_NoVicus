
        // Tahun copyright otomatis
        document.getElementById("currentYear").textContent =
            new Date().getFullYear();

        // Kirim saran melalui WhatsApp
        const feedbackForm = document.getElementById("feedbackForm");

        feedbackForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const saran = document.getElementById("isiSaran").value.trim();

            const nomorWA = "6289509613656";

            if (!saran) {
                alert("Silakan tuliskan saran terlebih dahulu.");
                return;
            }

            const pesan =
                "Halo NoVicus, saya ingin memberikan saran:\n\n" + saran;

            const url =
                "https://wa.me/" + nomorWA +
                "?text=" + encodeURIComponent(pesan);

            window.open(url, "_blank", "noopener,noreferrer");
        });