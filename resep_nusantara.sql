-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 23 Apr 2026 pada 12.13
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `resep_nusantara`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `bahan`
--

CREATE TABLE `bahan` (
  `id` int(11) NOT NULL,
  `resep_id` int(11) NOT NULL,
  `nama_bahan` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `bahan`
--

INSERT INTO `bahan` (`id`, `resep_id`, `nama_bahan`) VALUES
(1, 1, '1 kg daging sapi'),
(2, 1, '500 ml santan kental'),
(3, 1, '5 lembar daun jeruk'),
(4, 1, '3 batang serai'),
(5, 2, '1 ekor ayam'),
(6, 2, '2 liter air'),
(7, 2, '3 siung bawang putih'),
(8, 2, '2 cm kunyit'),
(9, 3, '3 piring nasi dingin'),
(10, 3, '3 butir telur'),
(11, 3, '3 siung bawang putih'),
(12, 3, '2 sdm kecap manis'),
(13, 4, '200g tauge'),
(14, 4, '200g kangkung'),
(15, 4, '2 butir telur rebus'),
(16, 4, '200g saus kacang'),
(17, 5, '1 ekor ayam potong'),
(18, 5, '400 ml santan'),
(19, 5, '3 lembar daun salam'),
(20, 5, '2 batang serai'),
(21, 6, '200g mie telur'),
(22, 6, '2 butir telur'),
(23, 6, '3 siung bawang putih'),
(24, 6, '2 sdm kecap manis');

-- --------------------------------------------------------

--
-- Struktur dari tabel `langkah`
--

CREATE TABLE `langkah` (
  `id` int(11) NOT NULL,
  `resep_id` int(11) NOT NULL,
  `urutan` int(11) NOT NULL,
  `deskripsi` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `langkah`
--

INSERT INTO `langkah` (`id`, `resep_id`, `urutan`, `deskripsi`) VALUES
(1, 1, 1, 'Haluskan semua bumbu: bawang merah, bawang putih, cabai, jahe, lengkuas, kunyit.'),
(2, 1, 2, 'Tumis bumbu halus hingga harum dan matang.'),
(3, 1, 3, 'Masukkan daging sapi, aduk rata dengan bumbu.'),
(4, 1, 4, 'Tuang santan, masak dengan api sedang sambil terus diaduk.'),
(5, 1, 5, 'Kecilkan api, masak hingga santan mengering dan daging berwarna cokelat kehitaman.'),
(6, 2, 1, 'Rebus ayam hingga matang, angkat dan suwir dagingnya.'),
(7, 2, 2, 'Tumis bumbu halus hingga harum.'),
(8, 2, 3, 'Masukkan tumisan bumbu ke dalam kaldu ayam.'),
(9, 2, 4, 'Tambahkan daun jeruk, serai, dan garam. Didihkan.'),
(10, 2, 5, 'Sajikan dengan nasi, suwiran ayam, dan pelengkap.'),
(11, 3, 1, 'Panaskan minyak, tumis bawang putih hingga harum.'),
(12, 3, 2, 'Masukkan telur, orak-arik hingga setengah matang.'),
(13, 3, 3, 'Masukkan nasi, aduk rata.'),
(14, 3, 4, 'Tambahkan kecap manis, garam, dan merica. Aduk rata.'),
(15, 3, 5, 'Sajikan dengan kerupuk dan acar.'),
(16, 4, 1, 'Rebus semua sayuran hingga matang, tiriskan.'),
(17, 4, 2, 'Goreng tahu dan tempe hingga kecokelatan.'),
(18, 4, 3, 'Buat saus kacang: haluskan kacang goreng, cabai, bawang putih, gula merah.'),
(19, 4, 4, 'Encerkan saus dengan air secukupnya, tambahkan kecap dan jeruk limau.'),
(20, 4, 5, 'Tata sayuran dan siram dengan saus kacang.'),
(21, 5, 1, 'Haluskan bumbu: bawang merah, bawang putih, kemiri, ketumbar.'),
(22, 5, 2, 'Tumis bumbu halus dengan daun salam dan serai hingga harum.'),
(23, 5, 3, 'Masukkan ayam, aduk rata dengan bumbu.'),
(24, 5, 4, 'Tuang santan, masak dengan api kecil.'),
(25, 5, 5, 'Masak hingga kuah mengental dan ayam matang sempurna.'),
(26, 6, 1, 'Rebus mie hingga matang, tiriskan.'),
(27, 6, 2, 'Tumis bawang putih dan bawang merah hingga harum.'),
(28, 6, 3, 'Masukkan telur, orak-arik sebentar.'),
(29, 6, 4, 'Masukkan mie, tambahkan kecap manis dan bumbu lainnya.'),
(30, 6, 5, 'Aduk rata dan sajikan dengan taburan bawang goreng.');

-- --------------------------------------------------------

--
-- Struktur dari tabel `resep`
--

CREATE TABLE `resep` (
  `id` int(11) NOT NULL,
  `nama` varchar(255) NOT NULL,
  `kategori` varchar(100) NOT NULL,
  `kesulitan` enum('Mudah','Sedang','Sulit') NOT NULL,
  `deskripsi` text DEFAULT NULL,
  `gambar` varchar(500) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `resep`
--

INSERT INTO `resep` (`id`, `nama`, `kategori`, `kesulitan`, `deskripsi`, `gambar`, `created_at`) VALUES
(1, 'Rendang Sapi', 'Masakan Utama', 'Sulit', 'Rendang adalah masakan khas Minangkabau yang kaya rempah.', '/images/rendang.jpg', '2026-04-23 07:48:55'),
(2, 'Soto Ayam', 'Sup', 'Mudah', 'Soto ayam adalah sup ayam khas Indonesia dengan kuah kuning.', '/images/soto-ayam.jpg', '2026-04-23 07:48:55'),
(3, 'Nasi Goreng', 'Nasi', 'Mudah', 'Nasi goreng adalah hidangan nasi yang digoreng dengan bumbu khas.', '/images/nasi-goreng.jpg', '2026-04-23 07:48:55'),
(4, 'Gado-Gado', 'Salad', 'Sedang', 'Gado-gado adalah salad Indonesia dengan saus kacang.', '/images/gado-gado.jpg', '2026-04-23 07:48:55'),
(5, 'Opor Ayam', 'Masakan Utama', 'Sedang', 'Opor ayam adalah masakan ayam berkuah santan khas Jawa.', '/images/opor-ayam.jpg', '2026-04-23 07:48:55'),
(6, 'Mie Goreng', 'Mie', 'Mudah', 'Mie goreng adalah hidangan mie goreng dengan bumbu khas Indonesia.', '/images/mie-goreng.jpg', '2026-04-23 07:48:55');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `bahan`
--
ALTER TABLE `bahan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `resep_id` (`resep_id`);

--
-- Indeks untuk tabel `langkah`
--
ALTER TABLE `langkah`
  ADD PRIMARY KEY (`id`),
  ADD KEY `resep_id` (`resep_id`);

--
-- Indeks untuk tabel `resep`
--
ALTER TABLE `resep`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `bahan`
--
ALTER TABLE `bahan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT untuk tabel `langkah`
--
ALTER TABLE `langkah`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT untuk tabel `resep`
--
ALTER TABLE `resep`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `bahan`
--
ALTER TABLE `bahan`
  ADD CONSTRAINT `bahan_ibfk_1` FOREIGN KEY (`resep_id`) REFERENCES `resep` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `langkah`
--
ALTER TABLE `langkah`
  ADD CONSTRAINT `langkah_ibfk_1` FOREIGN KEY (`resep_id`) REFERENCES `resep` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
