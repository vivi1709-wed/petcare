import Link from "next/link"
import { PawPrint, Facebook, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <PawPrint className="h-8 w-8" />
              <span className="text-xl font-bold">
                Pet<span className="text-accent">Care</span>
              </span>
            </div>
            <p className="mt-4 text-background/80 leading-relaxed max-w-md">
              PetCare - Trung tâm chăm sóc thú y uy tín hàng đầu. Chúng tôi cam kết mang đến 
              dịch vụ tốt nhất cho thú cưng của bạn.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Liên Kết</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#home" className="text-background/80 hover:text-background transition-colors">
                  Trang Chủ
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-background/80 hover:text-background transition-colors">
                  Dịch Vụ
                </Link>
              </li>
              <li>
                <Link href="#pets" className="text-background/80 hover:text-background transition-colors">
                  Thú Cưng
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-background/80 hover:text-background transition-colors">
                  Về Chúng Tôi
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-background/80 hover:text-background transition-colors">
                  Liên Hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Liên Hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-background/80">0901 234 567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-background/80">info@petcare.vn</span>
              </li>
              <li className="flex items-center gap-2">
                <Facebook className="h-4 w-4" />
                <span className="text-background/80">facebook.com/petcare.vn</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-background/20 text-center">
          <p className="text-background/60 text-sm">
            © 2026 PetCare. Tất cả quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>
  )
}
