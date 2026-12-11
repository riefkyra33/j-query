$(document).ready(function () {

    // ===== SOAL 1: Cek Kelulusan (if, else if, else) =====
    $("#cekNilai").click(function () {
        let input = $("#nilai").val().trim();   // ambil isi input
        let nilai = Number(input);              // ubah menjadi angka

        // input === "" dicek karena Number("") menghasilkan 0
        if (input === "" || isNaN(nilai) || nilai < 0 || nilai > 100) {
            $("#hasilNilai")
                .text("Masukkan nilai yang valid (0 - 100)!")
                .css("color", "red");
        } else if (nilai >= 60) {
            $("#hasilNilai")
                .text("Selamat, Anda LULUS!")
                .css("color", "green");
        } else {
            $("#hasilNilai")
                .text("Maaf, Anda TIDAK LULUS!")
                .css("color", "red");
        }
    });

    // ===== SOAL 2: Ubah Warna Semua Kotak (.each) =====
    $("#ubahWarna").click(function () {
        $(".kotak").each(function () {
            // $(this) = kotak yang sedang diproses
            $(this).css("background-color", "yellow");
        });
    });

    // ===== SOAL 3: Cek Stok Barang (.each + if else) =====
    $("#cekStok").click(function () {
        $(".barang").each(function () {
            let stok = Number($(this).data("stok"));  // baca data-stok
            let status;
            let warna;

            if (stok === 0) {
                status = "Habis";
                warna = "pink";
            } else if (stok < 5) {
                status = "Stok Menipis";
                warna = "yellow";
            } else {
                status = "Tersedia";
                warna = "lightgreen";
            }

            // hapus status lama agar tidak menumpuk
            $(this).find(".status").remove();

            // tambahkan status baru dan ubah warna latar
            $(this).append('<p class="status">' + status + '</p>');
            $(this).css("background-color", warna);
        });

        // di luar .each(), jadi tampil setelah semua barang diperiksa
        $("#pesanStok").text("Pemeriksaan stok selesai!");
    });

});