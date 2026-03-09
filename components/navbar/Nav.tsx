import NavHome from "./NavHome"
import NavMenu from "./NavMenu"

/**
 * Komponen Navbar yang menggabungkan NavHome dan NavMenu.
 * Komponen Navigasi Utama
 * Menggunakan "pointer-events-none" untuk memastikan bahwa elemen ini tidak mengganggu interaksi pengguna dengan elemen lain di halaman.
 * NavHome: Komponen untuk menampilkan logo atau nama situs yang biasanya berada di sebelah kiri navbar.
 * NavMenu: Komponen untuk menampilkan menu navigasi yang biasanya berada di sebelah kanan navbar.
 * Dengan menggabungkan kedua komponen ini, Navbar menyediakan struktur navigasi yang lengkap untuk situs portofolio.
 */

export default function Nav() {
  return (
    <nav className="pointer-events-none fixed z-[999] h-full w-full">
      <NavHome />
      <NavMenu />
    </nav>
  )
}