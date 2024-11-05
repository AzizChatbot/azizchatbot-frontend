import { PersonStanding, SearchCheck, Zap, Timer } from "lucide-react";

export default function Features() {
  return (
    <>
      {/* Icon Blocks */}
      <div className="container mx-auto py-24 lg:py-32" dir="rtl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 items-center gap-12">
          {/* Icon Block */}
          <div className="text-center">
            <div className="flex justify-center items-center w-12 h-12 bg-primary border rounded-full mx-auto">
              <PersonStanding className="flex-shrink-0 w-5 h-5 text-primary-foreground" />
            </div>
            <div className="mt-3">
              <h3 className="text-lg font-semibold ">الوصول</h3>
              <p className="mt-1 text-muted-foreground">
                أقدر أساعدك وين ما كنت، وبكل اللي تحتاجه لتسهيل مسيرتك
                الأكاديمية.
              </p>
            </div>
          </div>
          {/* End Icon Block */}
          {/* Icon Block */}
          <div className="text-center">
            <div className="flex justify-center items-center w-12 h-12 bg-primary border rounded-full mx-auto">
              <SearchCheck className="flex-shrink-0 w-5 h-5 text-primary-foreground" />
            </div>
            <div className="mt-3">
              <h3 className="text-lg font-semibold ">الجودة</h3>
              <p className="mt-1 text-muted-foreground">
                أنا مصمم بجودة عالية، أضمن لك دقة المعلومات وأدوات بحث متطورة
                لمساعدتك.
              </p>
            </div>
          </div>
          {/* End Icon Block */}
          {/* Icon Block */}
          <div className="text-center">
            <div className="flex justify-center items-center w-12 h-12 bg-primary border rounded-full mx-auto">
              <Zap className="flex-shrink-0 w-5 h-5 text-primary-foreground" />
            </div>
            <div className="mt-3">
              <h3 className="text-lg font-semibold ">الابتكار</h3>
              <p className="mt-1 text-muted-foreground">
                بدعمي للذكاء الاصطناعي، أقدم لك حلولاً مبتكرة تلبي احتياجاتك
                الأكاديمية وتساعدك في الوصول للمعلومات بدقة وسهولة.
              </p>
            </div>
          </div>
          {/* End Icon Block */}
          {/* Icon Block */}
          <div className="text-center">
            <div className="flex justify-center items-center w-12 h-12 bg-primary border rounded-full mx-auto">
              <Timer className="flex-shrink-0 w-5 h-5 text-primary-foreground" />
            </div>
            <div className="mt-3">
              <h3 className="text-lg font-semibold ">الأداء</h3>
              <p className="mt-1 text-muted-foreground">
                بأضمن لك مساعدة سريعة وفعّالة، عشان تكون تجربتك سلسة ومثمرة.
              </p>
            </div>
          </div>
          {/* End Icon Block */}
        </div>
      </div>
      {/* End Icon Blocks */}
    </>
  );
}
