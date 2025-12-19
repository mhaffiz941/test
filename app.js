let gerai = [];

function tambahGerai() {
  const no = document.getElementById("no").value;
  const lokasi = document.getElementById("lokasi").value;
  const status = document.getElementById("status").value;
  
  if (!no || !lokasi) {
    alert("Sila isi semua maklumat");
    return;
  }
  
  gerai.push({ no, lokasi, status });
  
  document.getElementById("no").value = "";
  document.getElementById("lokasi").value = "";
  
  paparSemua();
}

function paparSemua() {
  paparData(gerai);
}

function paparKosong() {
  const kosong = gerai.filter(g => g.status === "Kosong");
  paparData(kosong);
}

function paparData(senarai) {
  const output = document.getElementById("output");
  output.innerHTML = "";
  
  if (senarai.length === 0) {
    output.innerHTML = "<p>Tiada data.</p>";
    return;
  }
  
  senarai.forEach(g => {
    output.innerHTML += `
      <div class="gerai">
        <strong>No Gerai:</strong> ${g.no}<br>
        <strong>Lokasi:</strong> ${g.lokasi}<br>
        <strong>Status:</strong> ${g.status}
      </div>
    `;
  });
}