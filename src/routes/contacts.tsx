import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageTitle } from "@/components/Layout";

export const Route = createFileRoute("/contacts")({
  head: () => ({ meta: [{ title: "Контакты — RIVEX" }, { name: "description", content: "Адрес, телефон и часы работы RIVEX." }, { property: "og:title", content: "Контакты — RIVEX" }, { property: "og:description", content: "Свяжитесь с RIVEX." }] }),
  component: () => (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <PageTitle title="Контакты" sub="Мы всегда на связи и с радостью ответим на ваши вопросы." />
      <div className="grid gap-5 sm:grid-cols-2">
        {[[Phone, "Телефон", "+998 71 200-00-00"], [Mail, "Почта", "info@rivex.uz"], [MapPin, "Адрес", "Ташкент, ул. Амира Темура, 15"], [Clock, "Часы работы", "Ежедневно с 9:00 до 21:00"]].map(([I, t, v]) => {
          const Icon = I as typeof Phone;
          return <div key={t as string} className="flex gap-4 rounded-3xl border border-border bg-card p-6"><Icon className="size-6 text-primary" /><div><p className="text-sm text-muted-foreground">{t as string}</p><p className="mt-1 font-semibold">{v as string}</p></div></div>;
        })}
      </div>
    </div>
  ),
});
