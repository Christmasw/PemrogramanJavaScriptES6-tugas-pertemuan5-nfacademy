let produkList = JSON.parse(localStorage.getItem("produk")) || [
    {id:1, nama:"Laptop", harga:12000000},
    {id:2, nama:"Smartphone", harga:5000000},
    {id:3, nama:"Tablet", harga:7000000},
    {id:4, nama:"Headphone", harga:1500000},
    {id:5, nama:"Keyboard", harga:500000}
];

function tampilkanProduk(){
    const container = document.getElementById("listProduk");
    container.innerHTML = "";

    produkList.forEach(({id, nama, harga}) => {

        container.innerHTML += `
        <div class="card">
            <div>
                <b>${nama}</b> <br>
                Rp ${harga.toLocaleString()}
            </div>
            <button class="hapus" onclick="hapusProduk(${id})">Hapus</button>
        </div>
        `;
    });
}

function tambahProduk(id, nama, harga) {
    let produkBaru = { id, nama, harga };

    produkList = [...produkList, produkBaru];

    storageData()
    
    tampilkanProduk();
}

function hapusProduk(id) {
    produkList = produkList.filter(p => p.id !== id);
    
    storageData();

    tampilkanProduk();
}

function storageData() {
    localStorage.setItem("produk", JSON.stringify(produkList));
}

document.getElementById("formProduk").addEventListener("submit", function (e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let harga = Number(document.getElementById("harga").value);

    let idBaru = produkList.length + 1;

    tambahProduk(idBaru, nama, harga);

    this.reset();
});

tampilkanProduk();