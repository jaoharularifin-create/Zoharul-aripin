const resepData = {
  "kerak-telor": {
    judul: "Resep Kerak Telor",
    isi: `
      <h3>Bahan:</h3>
      <ul>
        <li>100 gram beras ketan putih</li>
        <li>2 butir telur bebek</li>
        <li>50 gram kelapa parut sangrai</li>
        <li>Bawang goreng secukupnya</li>
        <li>Garam dan merica secukupnya</li>
      </ul>
      <h3>Cara Membuat:</h3>
      <ol>
        <li>Rendam beras ketan selama 1 jam, lalu kukus hingga matang.</li>
        <li>Panaskan wajan kecil, taruh ketan, siram dengan telur dan bumbu.</li>
        <li>Taburi kelapa sangrai dan bawang goreng.</li>
        <li>Masak hingga bagian bawah kecokelatan dan kering.</li>
      </ol>
    `
  },
  "soto-betawi": {
    judul: "Resep Soto Betawi",
    isi: `
      <h3>Bahan:</h3>
      <ul>
        <li>500 gram daging sapi</li>
        <li>500 ml santan</li>
        <li>2 batang serai, memarkan</li>
        <li>Bumbu halus: bawang merah, bawang putih, ketumbar, jahe</li>
      </ul>
      <h3>Cara Membuat:</h3>
      <ol>
        <li>Rebus daging hingga empuk, tiriskan.</li>
        <li>Tumis bumbu halus hingga harum, masukkan daging dan santan.</li>
        <li>Masak hingga mendidih dan kuah agak mengental.</li>
      </ol>
    `
  },
  "nasi-uduk": {
    judul: "Resep Nasi Uduk",
    isi: `
      <h3>Bahan:</h3>
      <ul>
        <li>2 gelas beras</li>
        <li>400 ml santan</li>
        <li>1 batang serai, daun salam, daun pandan</li>
        <li>Garam secukupnya</li>
      </ul>
      <h3>Cara Membuat:</h3>
      <ol>
        <li>Cuci beras hingga bersih.</li>
        <li>Masak santan dengan bumbu hingga mendidih.</li>
        <li>Masukkan beras, aduk hingga santan terserap.</li>
        <li>Kukus hingga matang dan sajikan dengan lauk.</li>
      </ol>
    `
  }
};

const buttons = document.querySelectorAll(".btn-resep");
const resepSection = document.getElementById("resep");
const judulResep = document.getElementById("judul-resep");
const isiResep = document.getElementById("isi-resep");
const tutupResep = document.getElementById("tutup-resep");

buttons.forEach(btn => {
  btn.addEventListener("click", e => {
    const foodKey = e.target.closest(".food-card").dataset.food;
    const data = resepData[foodKey];
    judulResep.innerHTML = data.judul;
    isiResep.innerHTML = data.isi;
    resepSection.classList.remove("hidden");
    window.scrollTo({ top: resepSection.offsetTop, behavior: "smooth" });
  });
});

tutupResep.addEventListener("click", () => {
  resepSection.classList.add("hidden");
});