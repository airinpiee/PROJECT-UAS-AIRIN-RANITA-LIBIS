function prosesPesanan() {

    let nama = document.getElementById("nama").value;
    let produk = document.getElementById("produk").value;
    let jumlah = parseInt(document.getElementById("jumlah").value);

    let harga = 0;

    // Percabangan
    if (produk == "E-Book") {
        harga = 50000;
    }
    else if (produk == "Kursus Online") {
        harga = 200000;
    }
    else if (produk == "Software") {
        harga = 500000;
    }

    // Perhitungan
    let subtotal = harga * jumlah;

    // Menampilkan hasil
    document.getElementById("hasil").innerHTML = `

    <div class="card">

        <div class="card-header bg-success text-white">
            Struk Pemesanan
        </div>

        <div class="card-body">

            <p><b>Nama :</b> ${nama}</p>

            <p><b>Produk :</b> ${produk}</p>

            <p><b>Jumlah :</b> ${jumlah}</p>

            <p><b>Harga :</b> Rp ${harga.toLocaleString()}</p>

            <h5>Total Bayar : Rp ${subtotal.toLocaleString()}</h5>

        </div>

    </div>

    `;
}