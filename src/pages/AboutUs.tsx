function Card(props: { id: string; children: React.ReactNode }) {
  return (
    <div id={props.id} className="scroll-mt-24 p-6 rounded-xl shadow bg-white">
      {props.children}
    </div>
  );
}
function Introduction() {
  return (
    <Card id="introduction">
      <h2 className="text-navy text-2xl font-bold">مقدمة</h2>
      <p className="text-slate-600">
        بدأت فكرة بوصلة من سؤال بسيط: كيف يمكن للمسافر أن يجد كل ما يحتاجه من
        معلومات موثوقة، وأدوات تخطيط عملية، وتفاصيل الوجهات السياحية في مكان
        واحد دون تشتت؟ صممت المنصة لتكون دليلك المتكامل من لحظة التفكير بالسفر
        وحتى عودتك بذكريات لا تنسى.
      </p>
    </Card>
  );
}

function Vision() {
  return (
    <Card id="vision">
      <h2 className="text-navy text-2xl font-bold">رؤيتنا ورسالتنا</h2>
      <br />
      <p className="text-slate-600">
        
        توفير محتوى سياحي دقيق، وأدوات تفاعلية ذكية(مثل حاسبة الميزانية وقوائم
        التجهيز) تساعد المسافر على اتخاذ قرارات واثقة تناسب ميزانيته واهتماماته.
      </p>
    </Card>
  );
}

function Why() {
  return (
    <Card id="why">
      <h2 className="text-navy text-2xl font-bold"> لماذا تختار بوصلة</h2>
      <p className="text-slate-600"> معلومات شاملة وموثوقة</p>
      <p className="text-slate-600"> أدوات تخطيط ذكية</p>
      <p className="text-slate-600"> تجربة استخدام سلسة</p>
    </Card>
  );
}

function StudentCard(props: { name: string; completed: string }) {
  return (
    <div className="p-6 rounded-xl shadow flex flex-col items-center text-center border-t-4 border-ocean bg-white">
      <h2 className="text-navy text-2xl font-bold">{props.name}</h2>
      <p className="text-slate-600">{props.completed}</p>
    </div>
  );
}
export default function AboutUs() {
  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="bg-navy text-white text-center p-8">
        <h1 className="text-4xl font-bold">من نحن</h1>
        <p className="text-sky mt-2">دليلك للسفر من فلسطين</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 py-4 px-6 bg-slate-100">
        <a
          href="#introduction"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
          
          مقدمة
        </a>

        <a
          href="#vision"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
          
          رؤيتنا ورسالتنا
        </a>

        <a
          href="#why"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
          
          لماذا تختار بوصلة
        </a>

        <a
          href="#team"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
          
          فريق العمل
        </a>
      </div>
      <div className="px-6 md:px-16 flex flex-col gap-6">
        <Introduction />
        <Vision />
        <Why />
        <h2
          id="team"
          className="scroll-mt-24 text-navy text-2xl font-bold text-center"
        >
          فريق العمل
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
          <StudentCard
            name=" دانا"
            completed=" أسست هيكل الموقع، وأعدت دليل تركيا، وصفحة قبل السفر، وقائمة التجهيز."
          />
          <StudentCard
            name="ساره"
            completed="أعدت دليل الصين، وصفحة من نحن، ومحول العملات."
          />
          <StudentCard
            name=" أبرار"
            completed=" أعدت دليلي المعابر والوثائق، وصفحة كندا."
          />
          <StudentCard
            name="أحمد"
            completed=" صمم الصفحة الرئيسية، وأعد دليل هولندا، وحاسبة الميزانية."
          />
          <StudentCard
            name=" محمد"
            completed=" أعد دليل السعودية، ونصائح السفر، والأسئلة الشائعة."
          />
        </div>
      </div>
    </div>
  );
}
