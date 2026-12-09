
document.addEventListener("DOMContentLoaded", async function () {

    const tabel = document.getElementById("tabelData");

    try {

        // Mengambil data JSON
        const response = await fetch("data/data_wilayah.json");

        if (!response.ok) {
            throw new Error("Gagal membaca file JSON");
        }

        const data = await response.json();

        // Mengosongkan tabel
        tabel.innerHTML = "";

        // Memasukkan setiap wilayah ke tabel
        data.forEach((wilayah, index) => {

            const baris = document.createElement("tr");

            const nilai = [
                index + 1,
                wilayah["KABUPATEN/KOTA"],
                wilayah["Risiko Penduduk Terjadi Tindak Pidana per 100.000 Penduduk"],
                wilayah["Kepadatan"],
                wilayah["TPT"]
            ];

            nilai.forEach(item => {

                const kolom = document.createElement("td");

                kolom.textContent = item ?? "-";

                baris.appendChild(kolom);

            });

            tabel.appendChild(baris);

        });

        // Aktifkan fitur pencarian dan pagination
        new simpleDatatables.DataTable("#datatablesSimple", {
            searchable: true,
            perPage: 10,
            perPageSelect: [10, 15, 25, 35]
        });

        console.log("Data berhasil ditampilkan:", data.length);

    } catch (error) {

        console.error("Terjadi kesalahan:", error);

        tabel.innerHTML = `
            <tr>
                <td colspan="5">
                    Gagal memuat data. Periksa file JSON dan koneksi website.
                </td>
            </tr>
        `;

    }

});
