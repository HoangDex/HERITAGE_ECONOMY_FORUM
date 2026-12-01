import { MapPin, Phone, Mail, Clock, HelpCircle } from "lucide-react";
import type { ContactInfo, ContactFaq } from "../types/contact.types";
import { UiText, TranslatedText } from "@/features/i18n/client";

interface ContactInfoSectionProps {
  info: ContactInfo;
  faqTitle?: string;
  faqs: ContactFaq[];
}

export function ContactInfoSection({ info, faqTitle, faqs }: ContactInfoSectionProps) {
  return (
    <div className="space-y-8">
      {/* Thông tin thường trực (từ props.info) */}
      <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#dfd7c8] shadow-xs space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D4838] block">
            <UiText>Thông tin liên hệ</UiText>
          </span>
          <h3 className="text-xl font-bold text-[#292929] leading-snug">
            <TranslatedText>{info.title}</TranslatedText>
          </h3>
        </div>

        <div className="space-y-3.5 text-xs sm:text-sm text-[#292929]">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#C29B57] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs text-[#5c554b] block">
                <UiText>Trụ sở tiếp nhận:</UiText>
              </span>
              <span className="font-medium">
                <TranslatedText>{info.address}</TranslatedText>
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#C29B57] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs text-[#5c554b] block">
                <UiText>Đường dây nóng (Hotline):</UiText>
              </span>
              <span className="font-semibold text-[#0D4838]">{info.hotline}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#C29B57] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs text-[#5c554b] block">
                <UiText>Hòm thư điện tử công vụ:</UiText>
              </span>
              <span className="font-medium text-[#292929]">{info.email}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#C29B57] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs text-[#5c554b] block">
                <UiText>Thời gian làm việc:</UiText>
              </span>
              <span className="font-medium text-[#5c554b]">
                <TranslatedText>{info.workingHours}</TranslatedText>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Câu hỏi thường gặp FAQ (từ props.faq) */}
      <div className="p-6 sm:p-8 bg-[#F5EFE5] rounded-3xl border border-[#dfd7c8] space-y-4">
        <div className="flex items-center gap-2 text-[#0D4838] font-bold text-sm uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>
            <TranslatedText>{faqTitle || "Giải Đáp Thường Gặp (FAQ)"}</TranslatedText>
          </span>
        </div>

        <div className="space-y-3 divide-y divide-[#dfd7c8]/60">
          {faqs.map((faq, idx) => (
            <div key={idx} className="pt-3 first:pt-0 space-y-1">
              <h4 className="text-xs sm:text-sm font-bold text-[#292929] leading-snug">
                <TranslatedText>{faq.question}</TranslatedText>
              </h4>
              <p className="text-xs text-[#5c554b] leading-relaxed">
                <TranslatedText>{faq.answer}</TranslatedText>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
