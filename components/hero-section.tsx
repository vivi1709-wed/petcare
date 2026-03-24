import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Shield, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-pets.jpg"
          alt="Thú cưng tại PetCare"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100vh-4rem)] items-center">
          <div className="max-w-2xl py-16">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Chăm Sóc Thú Cưng{" "}
              <span className="text-primary">Tận Tâm & Chuyên Nghiệp</span>
            </h1>
            
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              PetCare là trung tâm thú y hàng đầu với đội ngũ bác sĩ giàu kinh nghiệm. 
              Chúng tôi cung cấp dịch vụ khám chữa bệnh, cắt tỉa lông và tư vấn chăm sóc 
              cho tất cả các loại thú cưng yêu quý của bạn.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="#contact">Đặt Lịch Ngay</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#services">Xem Dịch Vụ</Link>
              </Button>
            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">Yêu Thương Thú Cưng</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">An Toàn Tuyệt Đối</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">Phục Vụ 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
