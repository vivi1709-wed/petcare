import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Stethoscope, Scissors, Pill } from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "Khám Chữa Bệnh",
    description: "Đội ngũ bác sĩ thú y giàu kinh nghiệm, trang thiết bị hiện đại. Chẩn đoán và điều trị các bệnh cho chó, mèo, chim, cá và các loài thú cưng khác.",
    image: "/images/vet-care.jpg",
  },
  {
    icon: Scissors,
    title: "Cắt Tỉa Lông",
    description: "Dịch vụ cắt tỉa lông chuyên nghiệp, tạo kiểu đẹp mắt. Sử dụng sản phẩm cao cấp, an toàn cho da và lông thú cưng của bạn.",
    image: "/images/grooming.jpg",
  },
  {
    icon: Pill,
    title: "Tư Vấn Thuốc & Chăm Sóc",
    description: "Tư vấn dinh dưỡng, vắc-xin và phương pháp chăm sóc thú cưng tại nhà. Hỗ trợ 24/7 qua hotline và chatbot.",
    image: "/images/hero-pets.jpg",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Dịch Vụ Của Chúng Tôi
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            PetCare cung cấp đầy đủ các dịch vụ chăm sóc thú cưng từ y tế đến làm đẹp, 
            đảm bảo thú cưng của bạn luôn khỏe mạnh và xinh đẹp.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative h-48 w-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 -mt-10 relative z-10 bg-card border-4 border-card">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
