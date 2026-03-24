import Image from "next/image"
import { CheckCircle } from "lucide-react"

const features = [
  "Đội ngũ bác sĩ thú y giàu kinh nghiệm",
  "Trang thiết bị y tế hiện đại, nhập khẩu",
  "Phòng khám sạch sẽ, thoáng mát",
  "Hỗ trợ tư vấn 24/7 qua hotline",
  "Giá cả minh bạch, hợp lý",
  "Cam kết chất lượng dịch vụ",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/vet-care.jpg"
                alt="Đội ngũ PetCare"
                fill
                className="object-cover"
              />
            </div>
            {/* Stats Card */}
            <div className="absolute -bottom-6 -right-6 bg-card rounded-xl shadow-lg p-6 hidden sm:block">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground mt-1">Năm Kinh Nghiệm</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Về PetCare
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              PetCare được thành lập với sứ mệnh mang đến dịch vụ chăm sóc thú y tốt nhất cho 
              thú cưng của bạn. Với hơn 10 năm kinh nghiệm, chúng tôi đã chăm sóc hàng nghìn 
              thú cưng và nhận được sự tin tưởng từ cộng đồng yêu thú cưng.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Tại PetCare, mỗi thú cưng đều được đối xử như một thành viên trong gia đình. 
              Chúng tôi cam kết mang đến sự chăm sóc tận tâm và chuyên nghiệp nhất.
            </p>

            {/* Features List */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
