const DISEASES = [
  {
    id: 'd1',
    name: 'البياض الدقيقي (Powdery Mildew)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Rose_Powdery_Mildew.jpg/500px-Rose_Powdery_Mildew.jpg?20140308192917',
    symptoms: ['بقع بيضاء على الأوراق', 'ضعف نمو النبات', 'تساقط الأوراق'],
    causes: ['رطوبة عالية', 'تهوية ضعيفة'],
    treatment: ['تقليم الأجزاء المصابة', 'استخدام مبيدات فطرية']
  },
  {
    id: 'd2',
    name: 'العفن الرمادي (Botrytis)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Botrytis_cinerea_179936706.jpg/500px-Botrytis_cinerea_179936706.jpg?20220331060626',
    symptoms: ['بقع بنية رمادية', 'تعفن الأجزاء المصابة'],
    causes: ['رطوبة عالية', 'تهوية ضعيفة'],
    treatment: ['إزالة الأجزاء المصابة', 'مبيدات فطرية']
  },
  {
    id: 'd3',
    name: 'ذبول الجذور (Root Rot)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Phytophthora_infestans_potato.jpg/960px-Phytophthora_infestans_potato.jpg?20160811173642',
    symptoms: ['ذبول الأوراق', 'اصفرار النبات', 'جذور طرية'],
    causes: ['ري زائد', 'تربة سيئة الصرف'],
    treatment: ['تقليل الري', 'زراعة في تربة جيدة التصريف']
  },
  {
    id: 'd4',
    name: 'السوس الأبيض (Whitefly)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Weisse-Fliege.jpg/250px-Weisse-Fliege.jpg',
    symptoms: ['اصفرار الأوراق', 'حشرات صغيرة بيضاء على النبات'],
    causes: ['نقل من نباتات مصابة', 'بيئة حارة ورطبة'],
    treatment: ['مبيدات حشرية', 'مكافحة يدوية']
  },
  {
    id: 'd5',
    name: 'الصدأ (Rust)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Puccinia_sessilis_0521.jpg/250px-Puccinia_sessilis_0521.jpg',
    symptoms: ['بقع برتقالية على الأوراق', 'ضعف نمو النبات'],
    causes: ['رطوبة عالية', 'نقل العدوى من نباتات مصابة'],
    treatment: ['إزالة الأجزاء المصابة', 'مبيدات فطرية']
  },
  {
    id: 'd6',
    name: 'فيوزاريوم ويلت (Fusarium Wilt)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Fusarium_wilt_symptom_tobacco.jpg/250px-Fusarium_wilt_symptom_tobacco.jpg',
    symptoms: ['اصفرار الأوراق', 'ذبول تدريجي للنبات', 'جفاف حواف الأوراق'],
    causes: ['فطر Fusarium في التربة', 'أدوات زراعة ملوثة'],
    treatment: ['استخدام تربة نظيفة', 'تقليم الأجزاء المصابة', 'تصريف جيد للري']
  },
  {
    id: 'd7',
    name: 'ذبول الفيتوفتورا (Phytophthora Wiltt)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Phytophthora_kernoviae_Rhododendron.jpg/250px-Phytophthora_kernoviae_Rhododendron.jpg',
    symptoms: ['ذبول مفاجئ', 'تعفن الجذور', 'توقف النمو'],
    causes: ['ري زائد', 'تربة سيئة الصرف', 'رطوبة عالية'],
    treatment: ['تقليل الري', 'استبدال التربة', 'مبيدات فطرية']
  },
  {
    id: 'd8',
    name: 'النيماتودا (Nematode Infestation)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Entomopathogenic_nematode_%28Heterorhabditis_bacteriophora_%29_Poinar%2C_1975.jpg/500px-Entomopathogenic_nematode_%28Heterorhabditis_bacteriophora_%29_Poinar%2C_1975.jpg',
    symptoms: ['عقد أو انتفاخ بالجذور', 'تباطؤ نمو النبات', 'اصفرار الأوراق'],
    causes: ['ديدان مجهرية في التربة'],
    treatment: ['تعقيم التربة', 'مبيدات نيماتودا', 'تغيير التربة المصابة']
  },
  {
    id: 'd9',
    name: 'البق الدقيقي (Mealybug)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Mealybugs_on_flower_stem%2C_Yogyakarta%2C_2014-10-31.jpg/500px-Mealybugs_on_flower_stem%2C_Yogyakarta%2C_2014-10-31.jpg',
    symptoms: ['طبقة بيضاء شمعية على الأوراق والسيقان', 'ضعف نمو النبات'],
    causes: ['انتقال الحشرات من نباتات مصابة'],
    treatment: ['إزالة يدوية', 'مبيدات حشرية عضوية', 'تنظيف الأوراق']
  },
  {
    id: 'd10',
    name: 'العناكب الحمراء (Spider Mites)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Tetranychus_urticae_with_silk_threads.jpg/250px-Tetranychus_urticae_with_silk_threads.jpg',
    symptoms: ['نقاط صفراء على الأوراق', 'شبكة عنكبوتية صغيرة', 'تساقط الأوراق'],
    causes: ['جفاف الجو', 'نقل الحشرات من نباتات أخرى'],
    treatment: ['رش النبات بالماء', 'مبيدات حشرية طبيعية', 'تحسين التهوية']
  }
];
