"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Địa Chỉ",
    content: "123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh",
  },
  {
    icon: Phone,
    title: "Điện Thoại",
    content: "0901 234 567",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@petcare.vn",
  },
  {
    icon: Clock,
    title: "Giờ Làm Việc",
    content: "Thứ 2 - Chủ Nhật: 8:00 - 20:00",
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    petType: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.")
    setFormData({ name: "", phone: "", email: "", petType: "", message: "" })
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Liên Hệ Với Chúng Tôi
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Hãy để lại thông tin, chúng tôi sẽ liên hệ và tư vấn cho bạn trong thời gian sớm nhất.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Đặt Lịch Hẹn</CardTitle>
              <CardDescription>
                Điền thông tin bên dưới để đặt lịch khám hoặc sử dụng dịch vụ
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="name">Họ và Tên</FieldLabel>
                    <Input
                      id="name"
                      placeholder="Nhập họ và tên"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </Field>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel htmlFor="phone">Số Điện Thoại</FieldLabel>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="0901 234 567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        id="email"
                        type="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel htmlFor="petType">Loại Thú Cưng</FieldLabel>
                    <Input
                      id="petType"
                      placeholder="Ví dụ: Chó Poodle, Mèo Ba Tư..."
                      value={formData.petType}
                      onChange={(e) => setFormData({ ...formData, petType: e.target.value })}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="message">Nội Dung</FieldLabel>
                    <Textarea
                      id="message"
                      placeholder="Mô tả tình trạng thú cưng hoặc dịch vụ bạn cần..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </Field>
                  <Button type="submit" className="w-full" size="lg">
                    Gửi Yêu Cầu
                  </Button>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-xl bg-secondary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                  <info.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{info.title}</h3>
                  <p className="mt-1 text-muted-foreground">{info.content}</p>
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="flex-1 min-h-[200px] rounded-xl overflow-hidden bg-muted flex items-center justify-center">
              <div className="text-center p-6">
                <MapPin className="h-12 w-12 text-primary mx-auto" />
                <p className="mt-4 text-muted-foreground">
                  123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
