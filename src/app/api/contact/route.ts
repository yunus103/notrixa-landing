import { createFormHandler } from "@/lib/forms/server";
import { contactSchema } from "@/lib/forms/validation";

export const POST = createFormHandler({
  form: "contact",
  schema: contactSchema,
  subject: "Yeni iletişim formu mesajı",
  rows: (data) => [
    ["Ad soyad", data.name],
    ["E-posta", data.email],
    ["Telefon", data.phone],
    ["Konu", data.subject],
    ["Mesaj", data.message],
    ["Aydınlatma metni", "Okundu olarak işaretlendi"],
  ],
});
