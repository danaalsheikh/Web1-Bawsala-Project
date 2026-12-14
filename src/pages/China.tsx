function Card(props: { id: string; children: React.ReactNode }) {
  return (
    <div id={props.id} className="scroll-mt-24 p-6 rounded-xl shadow bg-white">
      {props.children}
    </div>
  );
}
function InfoCard() {
  return (
    <Card  id="infoCard">
      <h2 className="text-navy text-2xl font-bold">معلومات سريعة:</h2>
      <div className="text-slate-600">
        <p>العاصمة:بكين</p>
        <p>العملة: اليوان</p>
        <p>اللغة: الصينية (الماندرين)</p>
        <p>فرق التوقيت عن فلسطين: الصين أسبق بـ 6 ساعات شتاءً و5 ساعات صيفًا</p>
        <p>الكهرباء: 220V</p>
      </div>
    </Card>
  );
}

function RequiredDocuments() {
  return (
    <Card id="requiredDocuments">
      <h2 className="text-navy text-2xl font-bold">الأوراق المطلوبة</h2>
      <div className="text-slate-600">
        <p>جواز السفر</p>
        <p>تأشيرة الدخول</p>
        <p>دعوة أو حجز فندق أو تذكرة طيران، حسب نوع الزيارة</p>
        <a
          href="https://ps.china-office.gov.cn/eng/"
          className="text-ocean underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          
          مكتب جمهورية الصين الشعبية لدى دولة فلسطين
        </a>
        <br />
        <a
          href="https://www.facebook.com/OfficeofChinatoPalestine"
          className="text-ocean underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          
          مكتب الصين لدى فلسطين على فيسبوك
        </a>
      </div>
    </Card>
  );
}

function ToGetThere() {
  return (
    <Card id="toGetThere">
      <h2 className="text-navy text-2xl font-bold">طريقة الوصول</h2>
      <p className="text-slate-600">
  من الضفة الغربية، يبدأ الطريق بعبور جسر الملك حسين إلى الأردن، ثم السفر جواً
  من مطار الملكة علياء الدولي في عمّان إلى الصين. أغلب الرحلات تمر بمحطة توقف
  مثل الدوحة أو إسطنبول، ومن أبرز الوجهات بكين وقوانغتشو.
</p>
<p className="text-slate-600">
  نصيحة: تأكد من ساعات عمل الجسر وشروط العبور قبل السفر، واترك وقتاً كافياً بين
  وصولك إلى عمّان وموعد الطائرة.
</p>
    </Card>
  );
}

function Advices() {
  return (
    <Card id="advices">
      <h2 className="text-navy text-2xl font-bold">نصائح عملية</h2>
      <div className="text-slate-600">
        <p>
          معظم التطبيقات وتطبيقات التواصل الاجتماعي (مثل واتساب، وفيسبوك، وخرائط
          جوجل، وغيرها) لا تعمل في الصين ويمكنك الاستعاضة عنها ببدائل مثل
          (ويشات، Gaode Map)، أو استعمال VPN بحذر.
        </p>
        <p>
          الدفع الإلكتروني منتشر جدًا لذا يفضل أخذ بطاقات بديلة أو استخدام
          تطبيقات مثل Alipay
        </p>
        <p>
          للعثور على الطعام الحلال فعليك البحث عن كلمة (清真) وتنطق (تشنغ تشن)
          في الخرائط أو تطبيقات التوصيل، أو سؤال العاملين مباشرة.
        </p>
      </div>
    </Card>
  );
}

function WordsCard(props: { title: string; words: string[] }) {
  return (
    <section>
      <h2 className="text-navy text-xl font-bold">{props.title}</h2>
      <div className="text-slate-600">
        {props.words.map((word) => (
          <p key={word}>{word}</p>
        ))}
      </div>
    </section>
  );
}

function Words() {
  return (
    <div
      id="words"
      className="scroll-mt-24 p-6 rounded-xl shadow grid grid-cols-1 gap-4 bg-white md:grid-cols-2"
    >
      <h2 className="text-navy text-2xl font-bold  md:col-span-2">
        كلمات صينية مفيدة
      </h2>
      <WordsCard
        title="التحيات والمجاملات"
        words={[
          "你好 (Nǐ hǎo) — ني هاو: مرحباً.",
          "谢谢 (Xièxie) — شيه شيه: شكراً.",
          "不客气 (Bú kèqi) — بو كِه تشي: على الرحب والسعة.",
          "不好意思 (Bù hǎoyìsi) — بو هاو يي سي: عذراً / لو سمحت (عند لفت الانتباه أو طرح سؤال).",
          "对不起 (Duìbùqǐ) — دوي بو تشي: آسف.",
          "没关系 (Méi guānxi) — ميه غوان شي: لا بأس / لا مشكلة.",
          "再见 (Zài jiàn) — تساي جيان: وداعاً.",
        ]}
      />

      <WordsCard
        title="التواصل والمساعدة"
        words={[
          "请问 (Qǐng wèn) — تشينغ ون: من فضلك، أود أن أسأل.",
          "我听不懂 (Wǒ tīng bù dǒng) — وو تينغ بو دونغ: أنا لا أفهم (ما يُقال).",
          "你会说英语吗？(Nǐ huì shuō Yīngyǔ ma?) — ني هوي شوو ينغ يو ما؟: هل تتحدث الإنجليزية؟",
          "多少钱 (Duōshao qián) — دوه شاو تشيان: كم السعر؟",
          "厕所 (Cèsuǒ) — تسه سوه: دورة المياه.",
        ]}
      />

      <WordsCard
        title="المطار والتنقل"
        words={[
          "机场 (Jīchǎng) — جي تشانغ: المطار.",
          "登机口 (Dēngjīkǒu) — دنغ جي كو: بوابة الصعود للطائرة.",
          "护照 (Hùzhào) — هو جاو: جواز السفر.",
          "行李 (Xínglǐ) — شينغ لي: الأمتعة / الحقائب.",
          "航班 (Hángbān) — هانغ بان: الرحلة الجوية.",
        ]}
      />

      <WordsCard
        title="الطعام والمطاعم"
        words={[
          "清真 (Qīngzhēn) — تشنغ تشن: حلال.",
          "米饭 (Mǐfàn) — مي فان: أرز.",
          "面条 (Miàntiáo) — ميان تياو: نودلز.",
          "牛肉 (Niúròu) — نيو رو: لحم بقري.",
          "鸡肉 (Jīròu) — جي رو: لحم دجاج.",
          "猪肉 (Zhūròu) — جو رو: لحم خنزير (للتجنب).",
          "没有猪肉 (Méiyǒu zhūròu) — ميه يو جو رو: بدون لحم خنزير.",
        ]}
      />
    </div>
  );
}

function PlaceCard(props: {
  name: string;
  description: string;
  image: string;
}) {
  return (
    <div>
      <h3 className="text-navy text-xl font-bold mb-2">{props.name}</h3>
      <p className="mb-2">{props.description}</p>
      <img
        src={props.image}
        alt={props.name}
        className="w-full max-w-2xl h-80 object-cover rounded-lg"
      />
    </div>
  );
}

function SugPlaces() {
  return (
    <div
      id="sugPlaces"
      className="scroll-mt-24 p-6 rounded-xl shadow grid justify-items-center gap-6 bg-white"
    >
      <h2 className="text-navy text-2xl font-bold">أماكن مقترحة</h2>
      <div className="text-slate-600 flex flex-col gap-8 text-center">
        <PlaceCard
          name="بكين"
          description="عاصمة تجمع بين التاريخ (سور الصين العظيم) والحداثة."
          image="/images/Beijing.jpg"
        />
        <PlaceCard
          name="شنغهاي"
          description="مدينة الأبراج الشاهقة مثل برج لؤلؤة الشرق ومنطقة البوند التاريخية."
          image="/images/Shanghai.jpg"
        />
        <PlaceCard
          name="تشانغجياجيه"
          description="تشتهر بجبالها العمودية الخلابة ومناطقها التي تشبه أفلام الخيال."
          image="/images/Zhangjiajie.jpg"
        />
        <PlaceCard
          name="قويلين"
          description="وجهة طبيعية هادئة تتميز بنهر لي وتشكيلات صخرية وكهوف ساحرة."
          image="/images/Guilin.jpg"
        />
        <PlaceCard
          name="قوانغتشو"
          description="مدينة الحدائق والجمال الطبيعي على ضفاف نهر اللؤلؤ."
          image="/images/Guangzhou.jpg"
        />
        <PlaceCard
          name="تشونغتشينغ"
          description="تقع عند ملتقى الأنهار وتتميز بجسورها وإطلالاتها الجبلية."
          image="/images/Chongqing.jpg"
        />
      </div>
    </div>
  );
}

function ImportantInfo() {
  return (
    <div
      id="importantInfo"
      className="scroll-mt-24 p-6 rounded-xl shadow flex flex-col justify-start bg-white "
    >
      <h2 className="text-navy text-2xl font-bold">معلومات هامة لرحلتك:</h2>
      <div className="text-slate-600">
        <p>أفضل وقت للزيارة: فصلا الربيع والخريف.</p>
        <p>
          الإقامة: تتوفر خيارات متنوعة بأسعار تبدأ من 30 دولاراً وتصل إلى 500
          دولار للرفاهية (لليلة الواحدة)
        </p>
        <p>
          المواصلات: يوصى باستخدام المترو والقطارات فائقة السرعة للتنقل بين
          المدن.
        </p>
        <p>
          نصائح إضافية: يُنصح بشرب المياه المعبأة، وتتراوح مدة الرحلة المثالية
          بين 10 إلى 14 يوماً.
        </p>
      </div>
    </div>
  );
}
export default function China() {
  return (
    <article className="flex flex-col gap-6 pb-8">
      <img
        src="/images/chinaHeader.jpg"
        alt="سور الصين العظيم"
        className="w-full h-72 object-cover"
      />
      <div className="bg-navy text-white text-center p-8">
        <h1 className="text-4xl font-bold">الصين</h1>
        <p className="text-sky mt-2">
          الصين دولة تجمع بين التقنية والحداثة والتاريخ العريق وهي دولة كبيرة
          جدًا يسافر إليها الزوار غالبًا للدراسة والتجارة.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 py-4 px-6 bg-slate-100">
        <a
          href="#infoCard"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
          
          معلومات سريعة
        </a>

        <a
          href="#requiredDocuments"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
         
          الأوراق المطلوبة
        </a>

        <a
          href="#toGetThere"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
          
          طريقة الوصول
        </a>

        <a
          href="#advices"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
          
          نصائح عملية
        </a>
        <a
          href="#words"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
         
          كلمات صينية مفيدة
        </a>

        <a
          href="#sugPlaces"
          className="text-navy font-semibold hover:text-ocean transition-colors"
        >
         
          أماكن مقترحة
        </a>
      </div>
      <div className="px-6 md:px-16 flex flex-col gap-6">
        <div className="p-6 flex flex-col md:flex-row gap-4 justify-evenly">
          <InfoCard />
          <RequiredDocuments />
        </div>
        <ToGetThere />
        <Advices />
        <Words />
        <SugPlaces />
        <ImportantInfo />
      </div>
    </article>
  );
}
