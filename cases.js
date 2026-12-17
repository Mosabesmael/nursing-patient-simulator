const nursingContent = (() => {
  const text = (ar, en) => ({ ar, en });
  const choice = (label, feedback, correct = false, change = {}) => ({ label, feedback, correct, change });

  const sources = {
    abcde: [text("تقييم المريض المتدهور بمنهج ABCDE", "The ABCDE approach"), "Resuscitation Council UK", "https://www.resus.org.uk/library/abcde-approach"],
    glucose: [text("التعامل مع هبوط سكر الدم", "Treatment of low blood sugar"), "CDC", "https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"],
    sepsis: [text("تقييم خطورة الاشتباه في الإنتان", "Evaluating risk in suspected sepsis"), "NICE", "https://www.nice.org.uk/guidance/ng253/chapter/Evaluating-risk"],
    bleeding: [text("التعرف على النزف بعد الجراحة", "Postoperative hemorrhage and hematoma"), "AHRQ", "https://www.ahrq.gov/sites/default/files/wysiwyg/professionals/systems/hospital/qitoolkit/d4g-postophemorrhage-bestpractices.pdf"],
    falls: [text("فحص الإصابات بعد السقوط في المستشفى", "Checks for injury after an inpatient fall"), "NICE", "https://www.nice.org.uk/guidance/QS86/chapter/Quality-statement-4-Checks-for-injury-after-an-inpatient-fall"],
    identity: [text("التحقق من هوية المريض بمعرّفين", "Two patient identifiers"), "Joint Commission", "https://www.jointcommission.org/en/knowledge-library/support-center/standards-interpretation/standards-faqs/000001463"],
    hygiene: [text("الممارسات الأساسية لمكافحة العدوى", "Core infection prevention practices"), "CDC", "https://www.cdc.gov/infection-control/hcp/core-practices/index.html"],
    pressure: [text("الوقاية من إصابات الضغط", "Pressure ulcers: prevention and management"), "NICE", "https://www.nice.org.uk/guidance/cg179/chapter/Recommendations"],
    sbar: [text("أداة التواصل السريري SBAR", "SBAR communication tool"), "AHRQ", "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html"],
    teach: [text("التحقق من الفهم بطريقة إعادة الشرح", "Use the teach-back method"), "AHRQ", "https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html"],
  };

  const cases = [
    {
      id: "breathing", category: "urgent", mark: "wave", references: ["abcde", "sbar"],
      title: text("ضيق تنفّس حاد", "Acute breathlessness"),
      intro: text("مريض يواجه صعوبة متزايدة في التنفّس. راقب التشبع وحدّد أولوية التصرّف.", "A patient is increasingly short of breath. Check their saturation and decide what comes first."),
      patient: text("كريم · ٥٦ سنة · قسم الباطنة", "Karim · 56 years · Medical ward"),
      profile: text("كريم مستيقظ ويُجيب بكلمات قصيرة. بدأ ضيق التنفس فجأة وقراءة تشبع الأكسجين أقل من قياسه السابق البالغ ٩٧٪.", "Karim is awake and can only answer in short phrases. His breathing difficulty began suddenly, and oxygen saturation is lower than his earlier reading of 97%."),
      vitals: { hr: 112, spo2: 88, rr: 30, sys: 128, dia: 78, temp: 37.2 },
      drift: { hr: 2, spo2: -1, rr: 1 },
      steps: [
        {
          prompt: text("ما أول تصرّف مع انخفاض التشبع وصعوبة الكلام؟", "What is your first action when saturation is low and the patient struggles to speak?"),
          choices: [
            choice(text("أستدعي الفريق فورًا وأبدأ تقييم ABCDE مع المشرف.", "Call the team immediately and start an ABCDE assessment with my supervisor."),
              text("طلب المساعدة المبكر والتقييم المرتب يبدأان الاستجابة. في المحاكاة وصل الفريق وبدأ دعم التنفّس وفق البروتوكول.", "Early escalation and structured assessment start the response. In this simulation, the team arrived and began respiratory support under its protocol."), true, { spo2: 6, rr: -5, hr: -5 }),
            choice(text("أنتظر بضع دقائق لأرى هل يهدأ التنفّس.", "Wait a few minutes to see if breathing settles."),
              text("انخفاض التشبع وصعوبة الكلام معًا يستدعيان تصعيدًا مبكرًا. في هذه المحاولة انخفض التشبع أثناء الانتظار.", "Low saturation and difficulty speaking warrant early escalation. Saturation fell while you waited in this attempt."), false, { spo2: -3, rr: 2 }),
            choice(text("أطلب منه المشي قليلًا ثم أقيس التشبع.", "Ask the patient to walk a little, then check saturation."),
              text("المجهود يزيد العبء على مريض يواجه صعوبة في التنفّس. الأولوية لطلب الدعم والتقييم في مكانه.", "Exertion increases the workload for a breathless patient. Prioritize help and assessment at the bedside."), false, { spo2: -2, hr: 5 }),
          ],
        },
        {
          prompt: text("ما المتابعة المناسبة بعد بدء استجابة الفريق أو أثناء تصعيد الحالة؟", "How should you follow up as the team responds or while you escalate?"),
          choices: [
            choice(text("أكتفي بأول قراءة للتشبع وأغادر.", "Take the first saturation reading as sufficient and leave."),
              text("قراءة واحدة لا توضح الاتجاه. أعد التقييم وأبلغ الفريق بالتغيرات بدل الاعتماد على القياس الأول.", "A single reading cannot show a trend. Reassess and report changes to the team."), false, { spo2: -2 }),
            choice(text("أعيد تقييم التنفّس والتشبع وأبلغ الفريق بالقراءات واتجاهها.", "Reassess breathing and saturation, and report the values and their trend."),
              text("إعادة القياس توضح استجابة المريض وتساعد الفريق على تحديد الخطوة التالية. القراءات الجديدة تمثل متابعة الفريق في هذا السيناريو.", "Reassessment shows the patient's response and informs the team's next step. The updated values represent follow-up by the team in this scenario."), true, { spo2: 2, rr: -2 }),
            choice(text("أسجل أن التنفّس مستقر بناءً على التشبع وحده.", "Document stable breathing based only on saturation."),
              text("جهد التنفّس ومعدّله والقدرة على الكلام معلومات مهمة بجانب التشبع.", "Work of breathing, respiratory rate and ability to speak matter alongside saturation.")),
          ],
        },
      ],
    },
    {
      id: "glucose", category: "urgent", mark: "drop", references: ["glucose", "abcde"],
      title: text("هبوط سكر الدم", "Low blood sugar"),
      intro: text("مريضة متعرّقة وتشكو من رجفة قبل الإفطار. اربط الأعراض بالقياس واختر التصرّف.", "A patient is sweaty and shaky before breakfast. Connect her symptoms to the reading and choose your response."),
      patient: text("منى · ٤٧ سنة · قسم الباطنة", "Mona · 47 years · Medical ward"),
      profile: text("منى مصابة بالسكري، والوجبة تأخرت. هي يقظة وقادرة على البلع، وقراءة سكر الدم الحالية ٥٨ ملغم/دل.", "Mona has diabetes and her meal was delayed. She is alert, can swallow and has a measured blood glucose of 58 mg/dL."),
      vitals: { hr: 104, spo2: 98, rr: 18, sys: 118, dia: 72, temp: 36.7, glucose: 58 },
      drift: { glucose: -2 },
      steps: [
        {
          prompt: text("ما التصرّف المناسب مع هذه القراءة وقدرتها على البلع؟", "What should you do given this reading and her ability to swallow?"),
          choices: [
            choice(text("أنتظر وصول وجبة الإفطار فقط.", "Wait for breakfast to arrive."),
              text("هبوط السكر يحتاج إجراء سريعًا. في المحاكاة انخفضت القراءة أكثر خلال الانتظار.", "Low blood sugar needs a prompt response. The reading fell further while waiting in the simulation."), false, { glucose: -7 }),
            choice(text("أبلغ المشرف وأتبع بروتوكول هبوط السكر للكربوهيدرات سريعة المفعول.", "Notify my supervisor and follow the low-glucose protocol for fast-acting carbohydrates."),
              text("الكربوهيدرات سريعة المفعول مناسبة إذا ظلت يقظة وقادرة على البلع. شهدت المحاكاة تحسنًا بعد العلاج بإشراف الفريق.", "Fast-acting carbohydrates are appropriate while she remains alert and can swallow. The simulation shows improvement after supervised treatment."), true, { glucose: 24, hr: -10 }),
            choice(text("أوثّق القراءة وأعيدها في موعد الجولة الروتينية.", "Document the reading and repeat it on the routine round."),
              text("التوثيق مهم، لكن يؤخّر هذا الخيار الاستجابة لهبوط مؤكد مع أعراض.", "Documentation matters, but this would delay a response to confirmed low glucose with symptoms."), false, { glucose: -4 }),
          ],
        },
        {
          prompt: text("بعد تصحيح الهبوط وفق البروتوكول، كيف تتحقق من الاستجابة؟", "Once protocol-based treatment has been given, how do you verify the response?"),
          choices: [
            choice(text("أعتمد على توقف الرعشة وحده.", "Rely on the tremor going away."),
              text("تغير الأعراض وحده لا يثبت أن القراءة تعافت. راقب الأعراض وأعد القياس.", "A change in symptoms alone does not confirm recovery. Monitor symptoms and repeat the measurement.")),
            choice(text("أؤجل القياس حتى الوجبة القادمة.", "Wait until the next meal to recheck."),
              text("الانتظار قد يُخفي استمرار الهبوط. إعادة القياس بعد فترة قصيرة جزء من البروتوكول.", "Waiting may miss continuing hypoglycemia. Rechecking promptly is part of protocol."), false, { glucose: -3 }),
            choice(text("أعيد قياس السكر بعد ١٥ دقيقة من العلاج الفموي وأبلغ بالنتيجة.", "Recheck glucose 15 minutes after oral treatment and report the result."),
              text("إعادة القياس بعد العلاج تحدد هل زال الهبوط أو يحتاج الفريق إلى استكمال البروتوكول. عند تدهور الوعي تُطلب المساعدة فورًا ويُتجنب إعطاء أي شيء بالفم.", "A repeat check tells the team whether hypoglycemia resolved or further protocol steps are needed. With deteriorating consciousness, seek immediate help and avoid giving anything by mouth."), true),
          ],
        },
      ],
    },
    {
      id: "sepsis", category: "urgent", mark: "pulse", references: ["sepsis", "abcde", "sbar"],
      title: text("اشتباه إنتان مع تدهور الدورة الدموية", "Suspected sepsis with circulatory deterioration"),
      intro: text("حرارة وارتباك جديد مع انخفاض الضغط. تدرّب على التعرّف والتصعيد.", "Fever and new confusion accompany low blood pressure. Practice recognizing and escalating deterioration."),
      patient: text("نادر · ٦٧ سنة · قسم الباطنة", "Nader · 67 years · Medical ward"),
      profile: text("نادر تحت العلاج بسبب عدوى محتملة. ظهر عليه ارتباك جديد، وانخفض ضغطه مقارنة بالجولة السابقة.", "Nader is being treated for a possible infection. He is newly confused and his blood pressure has fallen since the previous round."),
      vitals: { hr: 124, spo2: 94, rr: 28, sys: 86, dia: 52, temp: 39.1 },
      drift: { hr: 2, sys: -2, rr: 1 },
      steps: [
        {
          prompt: text("ما الأولوية التمريضية أمام هذه العلامات مجتمعة؟", "Which nursing action takes priority with these signs together?"),
          choices: [
            choice(text("أركّز على الحرارة وأنتظر الجولة.", "Focus on the fever and wait for rounds."),
              text("الارتباك الجديد وانخفاض الضغط مع احتمال العدوى علامات تدهور تحتاج مراجعة عاجلة.", "New confusion and low blood pressure with possible infection warrant urgent review."), false, { sys: -5, hr: 4 }),
            choice(text("أعيد تسجيل الضغط وأترك المريض للمراقبة الروتينية.", "Record another blood pressure and leave the patient for routine observation."),
              text("إعادة القياس تساعد في التقييم، لكن التصعيد العاجل يجب أن يحدث دون انتظار الجولة.", "A repeat reading informs assessment, but escalation should happen without waiting for rounds."), false, { sys: -3 }),
            choice(text("أستدعي الفريق فورًا وأبدأ تقييم ABCDE مع المشرف.", "Call the team immediately and begin ABCDE assessment with my supervisor."),
              text("هذا النمط يثير الاشتباه في إنتان مع تدهور الدورة الدموية. بعد وصول الفريق بدأت إجراءات البروتوكول في المحاكاة.", "This pattern raises concern for sepsis with circulatory deterioration. The team arrived and began protocol-based care in the simulation."), true, { sys: 6, dia: 3, hr: -5 }),
          ],
        },
        {
          prompt: text("ما البلاغ الأكثر فائدة للفريق أثناء التصعيد وإعادة التقييم؟", "What is the most useful update while escalating and reassessing?"),
          choices: [
            choice(text("أوضح احتمال العدوى والارتباك الجديد واتجاه الضغط، وأطلب تقييمًا عاجلًا.", "Report the possible infection, new confusion and blood-pressure trend, and request urgent review."),
              text("البلاغ يربط الخلفية بالتغيرات والطلب العاجل. استمر في المتابعة وتوثيق وقت البلاغ وإعادة القياس.", "This report links the background, changes and urgent request. Keep monitoring and document the escalation and reassessment times."), true),
            choice(text("أذكر درجة الحرارة فقط.", "Report only the temperature."),
              text("الضغط والوعي واتجاه القراءات أهم لفهم درجة التدهور في هذه الحالة.", "Blood pressure, mental status and trends are important for judging deterioration here.")),
            choice(text("أعلن تشخيصًا نهائيًا وأترك متابعة القراءات.", "Announce a definitive diagnosis and stop monitoring."),
              text("بلّغ عن الاشتباه والقياسات الموضوعية واستمر في المتابعة. التأكيد والتدبير من الفريق المعالج.", "Share the concern and objective observations, and keep monitoring. The treating team confirms the diagnosis and management.")),
          ],
        },
      ],
    },
    {
      id: "bleeding", category: "urgent", mark: "drop", references: ["bleeding", "abcde"],
      title: text("اشتباه نزف بعد الجراحة", "Suspected postoperative bleeding"),
      intro: text("شحوب ودوخة بعد العملية مع تغير النبض والضغط. انتبه للاتجاه قبل أن تتدهور الحالة.", "Pallor and dizziness after surgery accompany a changing pulse and blood pressure. Recognize the trend and respond."),
      patient: text("ياسر · ٥١ سنة · قسم الجراحة", "Yasser · 51 years · Surgical ward"),
      profile: text("عاد ياسر من الجراحة قبل ساعتين. يبدو شاحبًا، واتسعت بقعة دم على الضمادة. كان ضغطه ١٢٤/٧٨ في القياس السابق.", "Yasser returned from surgery two hours ago. He looks pale and the blood stain on his dressing has grown. His previous blood pressure was 124/78."),
      vitals: { hr: 118, spo2: 97, rr: 24, sys: 94, dia: 60, temp: 36.6 },
      drift: { hr: 2, sys: -2 },
      steps: [
        {
          prompt: text("كيف تتصرف مع هبوط الضغط وتسرّع النبض؟", "How should you respond to the drop in pressure and rising pulse?"),
          choices: [
            choice(text("أتعامل مع البقعة كمشكلة في الضمادة فقط.", "Treat the stain as a dressing problem only."),
              text("اتساع البقعة مع تدهور العلامات الحيوية يثير الاشتباه في نزف. التركيز على الضمادة وحدها يؤخّر الاستجابة.", "An expanding stain with deteriorating vitals raises concern for bleeding. Focusing only on the dressing delays the response."), false, { sys: -5 }),
            choice(text("أبقى مع المريض وأُصعّد الحالة فورًا وأبدأ التقييم مع المشرف.", "Stay with the patient, escalate immediately and start assessment with my supervisor."),
              text("التصعيد المبكر يسمح للفريق الجراحي بتقييم النزف. التحسن الجزئي على الشاشة يمثل بدء استجابة الفريق.", "Early escalation lets the surgical team assess for bleeding. The partial improvement on screen reflects the team beginning to respond."), true, { sys: 5, dia: 2, hr: -5 }),
            choice(text("أطلب من المريض المشي لملاحظة الدوخة.", "Ask the patient to walk so I can observe the dizziness."),
              text("الدوخة مع هبوط الضغط تزيد خطر السقوط. أبقِ المريض تحت الملاحظة واطلب الدعم.", "Dizziness with low pressure increases fall risk. Stay with the patient and call for support."), false, { sys: -4, hr: 4 }),
          ],
        },
        {
          prompt: text("ما المعلومات التي تحتاج إلى متابعتها ونقلها للفريق؟", "What information should you monitor and hand over to the team?"),
          choices: [
            choice(text("اتجاه الضغط والنبض، تغير الوعي، ووقت تغيّر الضمادة أو المصرف.", "Blood-pressure and pulse trends, changes in awareness and when the dressing or drain changed."),
              text("العلامات المتسلسلة ووقت الملاحظة يساعدان الفريق على تقدير التدهور والاستجابة.", "Serial observations and timing help the team assess deterioration and response."), true),
            choice(text("نتيجة التشبع وحدها ما دامت جيدة.", "Oxygen saturation alone while it remains good."),
              text("تشبع الأكسجين الجيد لا يكفي لتقييم الدورة الدموية أو استبعاد النزف.", "Good oxygen saturation alone cannot assess circulation or rule out bleeding.")),
            choice(text("اسم العملية فقط وتأجيل توثيق العلامات.", "Only the operation name, with vital signs documented later."),
              text("نوع العملية جزء من الخلفية. القراءات الحالية واتجاهها والوقت ضرورية لتسليم الحالة.", "The operation is part of the background. Current values, trends and timing are essential to the handover.")),
          ],
        },
      ],
    },
    {
      id: "fall", category: "safety", mark: "shield", references: ["falls"],
      title: text("سقوط داخل القسم", "Inpatient fall"),
      intro: text("مريضة على أرضية الغرفة بعد سقوط غير مشهود. تدرّب على التقييم الآمن قبل الحركة.", "A patient is found on the floor after an unwitnessed fall. Practice safe assessment before moving her."),
      patient: text("سعاد · ٧٤ سنة · قسم الباطنة", "Souad · 74 years · Medical ward"),
      profile: text("سعاد يقظة وتقول إن وركها يؤلمها. لا تتذكر إذا ارتطم رأسها بالأرض.", "Souad is awake and reports hip pain. She does not remember whether her head struck the floor."),
      vitals: { hr: 96, spo2: 97, rr: 20, sys: 132, dia: 81, temp: 36.6 },
      steps: [
        {
          prompt: text("ما الخطوة الأولى قبل محاولة إعادتها إلى السرير؟", "What is the first step before attempting to get her back into bed?"),
          choices: [
            choice(text("أساعدها على الوقوف لاختبار إصابة الورك.", "Help her stand to test for a hip injury."),
              text("تحميل الوزن قبل تقييم إصابة محتملة قد يسبب ضررًا. اطلب المساعدة وابدأ التقييم في مكانها." , "Weight-bearing before assessment could cause harm. Call for help and begin assessment where she is.")),
            choice(text("أطلب المساعدة وأبقى معها للتقييم دون تحريكها قبل فحص الإصابة.", "Call for help and remain with her for assessment before moving her."),
              text("التقييم قبل التحريك يقلل خطر تفاقم إصابة محتملة. ألم الورك يستدعي أن يفحصها الفريق.", "Assessment before movement reduces the chance of worsening a possible injury. Hip pain warrants evaluation by the team."), true),
            choice(text("أرفعها سريعًا ثم أسألها أين يؤلمها.", "Lift her quickly, then ask where it hurts."),
              text("لا تُقدَّم سرعة النقل على فحص كسر محتمل أو إصابة في العمود الفقري.", "Moving quickly should not take priority over checking for possible fracture or spinal injury.")),
          ],
        },
        {
          prompt: text("ما الذي ينبغي أن تذكره في التسليم بعد السقوط؟", "What should be in the post-fall handover?"),
          choices: [
            choice(text("هي واعية، إذن لا حاجة لذكر احتمال إصابة الرأس.", "She is awake, so there is no need to mention a possible head injury."),
              text("بقاء المريضة يقظة لا يستبعد إصابة الرأس. الفريق يقرر المتابعة حسب الفحص والبروتوكول.", "Alertness does not exclude head injury. The team determines monitoring based on assessment and protocol.")),
            choice(text("أذكر موقع السقوط فقط وأغلق البلاغ.", "Report only where she fell and close the report."),
              text("الموقع وحده لا ينقل خطر الإصابة أو المعلومات التي يحتاجها الفريق.", "Location alone does not convey injury risk or what the team needs to know.")),
            choice(text("أذكر أن السقوط غير مشهود، وأبلّغ بألم الورك واحتمال إصابة الرأس.", "Report the unwitnessed fall, hip pain and possible head injury."),
              text("أضف وقت العثور عليها والقراءات وما تم عمله. تعذّر استبعاد إصابة الرأس يستدعي مراجعة بروتوكول المتابعة العصبية.", "Include when she was found, observations and actions taken. Uncertain head injury warrants following the neurological monitoring protocol."), true),
          ],
        },
      ],
    },
    {
      id: "identity", category: "safety", mark: "id", references: ["identity"],
      title: text("هوية المريض قبل الدواء", "Patient identity before medication"),
      intro: text("مريضان يحملان اسمًا أول متشابهًا. اكتشف التعارض قبل إعطاء الدواء.", "Two patients share a first name. Detect a mismatch before medication is given."),
      patient: text("عمر · ٣٨ سنة · قسم الجراحة", "Omar · 38 years · Surgical ward"),
      profile: text("تستعد لجولة الأدوية. المريض يستطيع التحدث ويضع سوار تعريف. في القسم مريض آخر اسمه الأول عمر أيضًا.", "You are preparing the medication round. The patient can speak and is wearing an identification wristband. Another patient on the ward is also called Omar."),
      vitals: { hr: 78, spo2: 98, rr: 16, sys: 121, dia: 75, temp: 36.7 },
      steps: [
        {
          prompt: text("كيف تتحقق من الهوية قبل متابعة إجراء الدواء؟", "How do you confirm identity before continuing with the medication procedure?"),
          choices: [
            choice(text("أطلب من المريض ذكر اسمه الكامل وتاريخ ميلاده وأطابقهما مع السوار والسجل وفق سياسة القسم.", "Ask the patient to state his full name and date of birth, and match both to the wristband and record under ward policy."),
              text("معرّفان مستقلان ومطابقتهما بأمر الدواء يقللان خطأ المريض الخطأ.", "Two distinct identifiers matched to the medication order reduce wrong-patient errors."), true),
            choice(text("أعتمد على رقم السرير والاسم الأول.", "Use the bed number and first name."),
              text("مكان السرير قابل للتغيير والاسم الأول مكرر. استخدم معرّفين خاصين بالمريض وفق السياسة.", "Beds can change and first names can be shared. Use two patient-specific identifiers under local policy.")),
            choice(text("أسأل زميلًا إن كان يتعرف على وجه المريض.", "Ask a colleague if they recognize the patient's face."),
              text("التعرف على الوجه وحده لا يحل مشكلة تشابه الأسماء أو تطابق أمر الدواء.", "Recognizing a face does not resolve a name or medication-order mismatch.")),
          ],
        },
        {
          prompt: text("ظهر اختلاف في تاريخ الميلاد بين السوار والسجل. ما التصرّف؟", "The wristband and record show different dates of birth. What do you do?"),
          choices: [
            choice(text("أفترض أن السجل الأصلي صحيح وأكمل.", "Assume the record is right and proceed."),
              text("قد يشير التعارض إلى سجل أو سوار خاطئ. يجب حل الاختلاف قبل إعطاء الدواء.", "The mismatch may indicate an incorrect record or wristband. Resolve it before giving medication.")),
            choice(text("أوقف الإجراء وأصعّد التعارض حتى يتم التحقق من الهوية.", "Stop and escalate the discrepancy until identity is verified."),
              text("التوقف يمنع إعطاء دواء قبل تأكيد الهوية، ويتيح تصحيح السجل أو السوار وفق سياسة المنشأة.", "Stopping prevents administration before identity is confirmed and allows the record or band to be corrected under policy."), true),
            choice(text("أعدّل بيانات السوار بنفسي من الذاكرة.", "Change the wristband details from memory."),
              text("التصحيح يتطلب التحقق وفق إجراءات المنشأة. التخمين قد يضيف خطأً جديدًا.", "Corrections require verification under facility procedures. Guessing can add another error.")),
          ],
        },
      ],
    },
    {
      id: "hygiene", category: "safety", mark: "hand", references: ["hygiene"],
      title: text("نظافة اليدين ومكافحة العدوى", "Hand hygiene and infection prevention"),
      intro: text("بين مريضين ومهام مختلفة، حدّد متى تنظّف يديك ومتى تغيّر القفازات.", "Between patients and tasks, decide when to clean your hands and when to change gloves."),
      patient: text("ليلى · ٤٢ سنة · قسم الجراحة", "Leila · 42 years · Surgical ward"),
      profile: text("انتهيت للتو من مهمة عند مريض آخر. ستفحص ليلى ثم تساعد المشرف في تجهيز غيار نظيف.", "You have just finished a task with another patient. You will assess Leila and help your supervisor prepare a clean dressing."),
      vitals: { hr: 82, spo2: 99, rr: 17, sys: 116, dia: 71, temp: 36.8 },
      steps: [
        {
          prompt: text("ما الإجراء قبل لمس المريضة الجديدة؟", "What do you do before touching the new patient?"),
          choices: [
            choice(text("أبقي قفازات المريض السابق ما دامت تبدو نظيفة.", "Keep the previous patient's gloves if they look clean."),
              text("القفازات المستخدمة قد تنقل الملوثات حتى دون اتساخ واضح. غيّرها بين المرضى ونظّف اليدين.", "Used gloves can carry contaminants without looking dirty. Remove them between patients and perform hand hygiene.")),
            choice(text("ألمس المريضة أولًا ثم أنظف يدي بعد انتهاء الجولة.", "Touch the patient first and clean my hands after the round."),
              text("نظافة اليدين قبل لمس المريض تحميه من انتقال الملوثات من الرعاية السابقة.", "Hand hygiene before contact protects the new patient from contamination carried from earlier care.")),
            choice(text("أخلع القفازات المستخدمة وأنظف يدي قبل لمسها.", "Remove used gloves and clean my hands before touching her."),
              text("نظافة اليدين بعد خلع القفازات وقبل ملامسة مريض آخر من الاحتياطات القياسية.", "Hand hygiene after glove removal and before touching another patient is part of standard precautions."), true),
          ],
        },
        {
          prompt: text("بعد ملامسة الضمادة المستعملة، كيف تنتقل لتجهيز الغيار النظيف؟", "After handling the used dressing, how do you move on to preparing the clean dressing?"),
          choices: [
            choice(text("أنزع القفازات الملوثة وأنظف يدي وأستخدم معدات الوقاية الملائمة للمهمة الجديدة.", "Remove contaminated gloves, clean my hands and use the protection appropriate for the next task."),
              text("الانتقال من مهمة ملوثة إلى إجراء نظيف يتطلب نظافة اليدين وتغيير القفازات عند استخدامها.", "Moving from a contaminated task to a clean procedure requires hand hygiene and a glove change when gloves are used."), true),
            choice(text("أفرك القفازات وأستخدمها مرة أخرى.", "Rub the gloves and reuse them."),
              text("القفازات أحادية الاستخدام تُستبدل. نظافة اليدين تتم على اليد نفسها بعد خلعها.", "Single-use gloves are replaced. Hand hygiene applies to the hands after removal.")),
            choice(text("أفتح أدوات الغيار بالقفازات الملوثة قبل خلعها.", "Open the clean supplies with the contaminated gloves before removing them."),
              text("فتح الأدوات بقفازات مستخدمة قد يلوث سطح العمل أو الأدوات النظيفة.", "Opening supplies with used gloves may contaminate the work surface or clean equipment.")),
          ],
        },
      ],
    },
    {
      id: "pressure", category: "safety", mark: "shield", references: ["pressure"],
      title: text("الوقاية من إصابات الضغط", "Pressure injury prevention"),
      intro: text("مريض محدود الحركة ظهر لديه تغيّر في جلد الكعب. حدّد خطوات الحماية والمتابعة.", "A patient with limited mobility has a skin change at the heel. Decide how to protect the area and follow up."),
      patient: text("فؤاد · ٧٢ سنة · قسم الباطنة", "Fouad · 72 years · Medical ward"),
      profile: text("فؤاد يحتاج مساعدة لتغيير وضعيته. لاحظت عند الفحص احمرارًا مستمرًا على الكعب لا يبهت عند الضغط الخفيف، والجلد سليم.", "Fouad needs help repositioning. His heel has persistent redness that does not fade with light pressure. The skin is intact."),
      vitals: { hr: 84, spo2: 97, rr: 16, sys: 126, dia: 74, temp: 36.8 },
      steps: [
        {
          prompt: text("ما الإجراء الآمن عند اكتشاف هذه العلامة؟", "What is the safe response to this finding?"),
          choices: [
            choice(text("أدلّك الاحمرار لتنشط الدورة الدموية.", "Massage the red area to improve circulation."),
              text("التدليك أو الفرك قد يؤذي النسيج المعرض للضغط. المطلوب تخفيف الضغط وإبلاغ المسؤول.", "Massage or rubbing can damage pressure-exposed tissue. Relieve pressure and report the finding.")),
            choice(text("أخفف الضغط عن الكعب مع المشرف وأبلّغ عن تغيّر الجلد.", "Relieve heel pressure with my supervisor and report the skin change."),
              text("استمرار تغير اللون رغم الفحص يستدعي بدء الوقاية والتقييم. إشراك المشرف يساعد في اختيار وسيلة تخفيف ملائمة.", "A persistent color change warrants preventive action and assessment. The supervisor can help select a suitable offloading method."), true),
            choice(text("أنتظر ظهور جرح مفتوح أولًا.", "Wait until an open wound appears."),
              text("التغير في الجلد السليم قد يكون علامة ضغط مبكرة ويحتاج متابعة قبل حدوث جرح.", "A change in intact skin can be an early pressure warning and needs follow-up before the skin breaks.")),
          ],
        },
        {
          prompt: text("كيف تحافظ على الوقاية خلال باقي النوبة؟", "How do you maintain prevention for the rest of the shift?"),
          choices: [
            choice(text("أوثّق العلامة وأتابع الجلد وخطة تغيير الوضعية وفق تقييم الخطر.", "Document the finding and follow the skin assessment and repositioning plan for the patient's risk."),
              text("خطة مناسبة للفرد وتوثيق المتابعة يحافظان على استمرارية الوقاية بين أعضاء الفريق.", "An individualized plan and documented follow-up support consistent prevention across the team."), true),
            choice(text("أغير وضعيته مرة واحدة وأتوقف عن الفحص.", "Reposition the patient once and stop checking the skin."),
              text("تخفيف الضغط والمتابعة يحتاجان خطة مستمرة، خاصة مع محدودية الحركة.", "Pressure relief and monitoring require an ongoing plan, especially when mobility is limited.")),
            choice(text("أعتمد على قراءة الحرارة لاكتشاف تدهور الجلد.", "Rely on body temperature to detect skin deterioration."),
              text("حرارة الجسم لا تستبدل الملاحظة المباشرة للجلد ومناطق الضغط.", "Body temperature does not replace direct checks of skin and pressure areas.")),
          ],
        },
      ],
    },
    {
      id: "handover", category: "communication", mark: "message", references: ["sbar"],
      title: text("اتصال بالفريق باستخدام SBAR", "Clinical escalation with SBAR"),
      intro: text("حوّل الملاحظات والقراءات إلى بلاغ مختصر فيه طلب واضح وتوقيت محدد.", "Turn observations and readings into a brief report with a clear request and timeframe."),
      patient: text("سلمى · ٦٢ سنة · قسم الجراحة", "Salma · 62 years · Surgical ward"),
      profile: text("سلمى بعد الجراحة. أصبحت أكثر نعاسًا، ومعدل التنفس الحالي ١٠ بعد أن كان ١٦ في الجولة السابقة. المشرف بجوارك أثناء الاتصال.", "Salma is postoperative and has become sleepier. Her respiratory rate is now 10, down from 16 on the previous round. Your supervisor is present during the call."),
      vitals: { hr: 88, spo2: 94, rr: 10, sys: 113, dia: 68, temp: 36.6 },
      steps: [
        {
          prompt: text("أي بلاغ يبدأ بالموقف ويضم الخلفية والتقييم وطلبًا واضحًا؟", "Which handover covers the situation, background, assessment and a clear request?"),
          choices: [
            choice(text("«سلمى نعسانة شوية، لو فاضي تعالى».", "“Salma seems a bit sleepy. Can you come if you're free?”"),
              text("البلاغ يفتقر إلى التغير المقاس والخلفية ودرجة الاستعجال.", "This update omits the measured change, background and urgency.")),
            choice(text("«سلمى بعد الجراحة، زاد النعاس والتنفس انخفض من ١٦ إلى ١٠. أطلب تقييمها الآن».", "“Salma is postoperative, increasingly drowsy, and her breathing rate fell from 16 to 10. Please assess her now.”"),
              text("البلاغ يحدد التغير والخلفية والأرقام والطلب. ابدأ بتعريف نفسك وهوية المريضة وفق سياسة القسم.", "This gives the change, background, values and request. Identify yourself and confirm the patient's identity under local policy."), true),
            choice(text("«المريضة كانت في الجراحة» ثم إنهاء الاتصال.", "“The patient went to surgery,” then end the call."),
              text("الخلفية وحدها لا توضح المشكلة الحالية أو ما المطلوب من الفريق.", "Background alone does not explain the current problem or what the team needs to do.")),
          ],
        },
        {
          prompt: text("كيف تغلق دائرة التواصل بعد الاتفاق على التقييم؟", "How do you close the communication loop once a review is agreed?"),
          choices: [
            choice(text("أعيد ذكر الخطة ومن سيأتي ومتى، وأؤكدها ثم أوثّقها.", "Repeat the agreed plan, who will come and when, get confirmation, then document it."),
              text("إعادة التأكيد توضح المسؤولية والتوقيت. استمر في المراقبة وصعّد أي تغير جديد حسب البروتوكول.", "Confirming the plan clarifies responsibility and timing. Keep observing and escalate new changes under protocol."), true),
            choice(text("أفترض أن الطرف الآخر استوعب درجة الاستعجال.", "Assume the other person understood the urgency."),
              text("التأكيد المتبادل يكشف اختلاف فهم التوقيت أو المسؤولية قبل إنهاء الاتصال.", "Checking back reveals mismatched expectations about timing or responsibility.")),
            choice(text("أنهي الاتصال وأؤجل تسجيله لنهاية النوبة.", "End the call and delay recording it until the end of the shift."),
              text("التوثيق القريب من وقت الحدث يحفظ تفاصيل الخطة والبلاغ والمتابعة.", "Prompt documentation preserves the escalation, plan and follow-up details.")),
          ],
        },
      ],
    },
    {
      id: "discharge", category: "communication", mark: "message", references: ["teach"],
      title: text("التأكد من فهم تعليمات الخروج", "Checking understanding at discharge"),
      intro: text("مريض يهز رأسه أثناء شرح الخروج. اختبر وضوح الشرح بطريقة إعادة الشرح.", "A patient nods through discharge instructions. Use teach-back to check that your explanation was clear."),
      patient: text("عادل · ٥٨ سنة · عيادة المتابعة", "Adel · 58 years · Follow-up clinic"),
      profile: text("عادل على وشك المغادرة. شرحت له موعد المتابعة ومن يتواصل معه إذا ظهرت العلامات المذكورة في ورقة الخروج.", "Adel is about to leave. You explained his follow-up date and whom to contact if the warning signs listed in his discharge instructions appear."),
      vitals: { hr: 74, spo2: 98, rr: 16, sys: 123, dia: 76, temp: 36.5 },
      steps: [
        {
          prompt: text("كيف تعرف إن كان شرحك واضحًا؟", "How do you check whether your explanation was clear?"),
          choices: [
            choice(text("أسأله «فهمت؟» وأكتفي بإجابة نعم.", "Ask “Do you understand?” and accept a yes."),
              text("الإجابة بنعم لا توضح ما فهمه. اطلب منه أن يصف الإجراء بكلماته.", "A yes does not show what was understood. Invite him to describe the plan in his own words.")),
            choice(text("أطلب منه قراءة الورقة حرفيًا.", "Ask him to read the leaflet word for word."),
              text("قراءة الورقة قد تساعد، لكن المطلوب التأكد من قدرته على شرح الخطوات التي سيتبعها.", "Reading the leaflet can help, but the goal is to hear how he would follow the plan.")),
            choice(text("أطلب منه أن يشرح بكلماته موعد المتابعة ومن سيتصل به عند ظهور علامة تحذير.", "Ask him to explain in his own words when follow-up is and whom to call if a warning sign appears."),
              text("إعادة الشرح تختبر وضوح المعلومات وتسمح بتصحيح أي التباس قبل الخروج.", "Teach-back checks the clarity of the information and lets you resolve misunderstandings before discharge."), true),
          ],
        },
        {
          prompt: text("ذكر موعد المتابعة بطريقة غير صحيحة. ما الخطوة التالية؟", "He gives the wrong follow-up date. What is the next step?"),
          choices: [
            choice(text("أكرر نفس الجملة بنبرة أعلى وأنهي الكلام.", "Repeat the same sentence more loudly and finish."),
              text("المشكلة قد تكون في صياغة المعلومة. بسّطها واطلب إعادة الشرح للتحقق من وصولها.", "The wording may be the issue. Simplify it and use teach-back again to check.")),
            choice(text("أعيد شرح الموعد بوضوح وأشير إليه في الورقة، ثم أطلب أن يذكره بكلماته مرة أخرى.", "Explain the date clearly, point it out on the sheet, then ask him to say it again in his own words."),
              text("إعادة الشرح والتأكد ثانيةً تصحح الالتباس وتحمّلك مسؤولية توصيل المعلومة بوضوح.", "Clarifying and checking again resolves the misunderstanding and keeps responsibility for clarity with the clinician."), true),
            choice(text("أسجل أنه فهم لأنني سلّمته ورقة مكتوبة.", "Record that he understood because I gave him a written sheet."),
              text("تسليم الورقة يدعم التعليم. الخطأ في الموعد يشير إلى ضرورة مراجعة الشرح والتحقق من الفهم.", "The sheet supports teaching. The incorrect date shows that the instructions need clarifying and checking.")),
          ],
        },
      ],
    },
  ];
  return { cases, sources };
})();
