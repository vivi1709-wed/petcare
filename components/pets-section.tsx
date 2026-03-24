import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const pets = [
  {
    name: "Chó",
    description: "Khám sức khỏe, tiêm phòng, điều trị bệnh và cắt tỉa lông cho các giống chó.",
    image: "/images/dog.jpg",
  },
  {
    name: "Mèo",
    description: "Chăm sóc toàn diện cho mèo: khám bệnh, vệ sinh, tẩy giun và tư vấn dinh dưỡng.",
    image: "/images/cat.jpg",
  },
  {
    name: "Chim",
    description: "Điều trị và chăm sóc các loại chim cảnh, vẹt, chào mào và các loài chim khác.",
    image: "/images/bird.jpg",
  },
  {
    name: "Cá",
    description: "Tư vấn môi trường sống, dinh dưỡng và điều trị bệnh cho cá cảnh.",
    image: "/images/fish.jpg",
  },
]

export function PetsSection() {
  return (
    <section id="pets" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Thú Cưng Chúng Tôi Chăm Sóc
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Chúng tôi yêu thương và chăm sóc tất cả các loại thú cưng, từ chó mèo đến chim cá.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pets.map((pet, index) => (
            <Card 
              key={index} 
              className="group overflow-hidden border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={pet.image}
                  alt={pet.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-5">
                <h3 className="text-lg font-semibold text-foreground">{pet.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {pet.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
