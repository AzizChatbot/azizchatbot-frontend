import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export default function Faq() {
  const faqs = [
    {
      question: "ما هو عزيز؟",
      answer:
        "عزيز هو المساعد الذكي لجامعة الملك عبد العزيز، مصمم لتقديم معلومات سريعة ودقيقة للطلاب والموظفين والمهتمين بجامعة الملك عبدالعزيز.",
    },
    {
      question: "كيف يمكنني استخدام عزيز؟",
      answer:
        "يمكنك استخدام عزيز عن طريق الانتقال إلى صفحة المحادثة وبدء طرح أسئلتك. سيقوم عزيز بالرد على استفساراتك بشكل فوري.",
    },
    {
      question: "ما هي الخدمات التي يقدمها عزيز؟",
      answer:
        "يقدم عزيز إجابات على الأسئلة الأكاديمية، معلومات حول القبول والتسجيل، المساعدة في تقديم المعاملات، وغيرها من الخدمات التي تساعدك خلال تجربتك الجامعية.",
    },
    {
      question: "هل يمكنني الوصول إلى عزيز من أي مكان؟",
      answer: "نعم، يمكنك الوصول إلى عزيز عبر الإنترنت من أي جهاز وفي أي وقت.",
    },
    {
      question: "هل بياناتي محمية؟",
      answer:
        "نعم، نحن نحرص على حماية خصوصيتك وأمان بياناتك. يتم التعامل مع جميع معلوماتك بسرية تامة ووفقًا لسياسة الخصوصية الخاصة بنا.",
    },
    {
      question: "هل أحتاج إلى إنشاء حساب لاستخدام عزيز؟",
      answer:
        "نعم، تحتاج إلى إنشاء حساب أو تسجيل الدخول باستخدام بياناتك الجامعية لاستخدام عزيز والاستفادة من جميع الخدمات المتاحة.",
    },
  ];

  return (
    <section className="w-full py-12" dir="rtl">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <HelpCircle className="w-12 h-12 mx-auto text-primary" />
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              الأسئلة الشائعة
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              هنا يمكنك العثور على إجابات على الأسئلة الشائعة حول عزيز.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl mt-8 md:mt-12 relative">
          <div className="absolute rounded-2xl blur-3xl -z-10" />
          <Accordion
            type="single"
            collapsible
            className="w-full rounded-lg shadow-lg"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="px-4 py-2 border-b last:border-b-0"
              >
                <AccordionTrigger className="text-left hover:no-underline">
                  <div className="flex items-center">
                    <span className="text-lg font-medium">{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
