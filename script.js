const QUESTIONS = [
  // ====== Q1–Q67 ======
  {n:1,type:"MCQ",q:"The pulmonary veins open in:-",options:["Right atrium.","Right ventricle.","Left atrium.","Left ventricle"],a:2},
  {n:2,type:"MCQ",q:"The small intestine consist of the following structure except:-",options:["Duodenum.","Jejunum","Caecum","Ilium"],a:2},
  {n:3,type:"MCQ",q:"In the Portal circulation which is correct?:",options:[
    "Venous blood from gastrointestinal tract collects into a large vein called portal vein",
    "Portal vein passes to the heart",
    "The digested food is metabolized in the intestine",
    "the venous blood from the liver pass to superior vena cava through hepatic veins"
  ],a:0},
  {n:4,type:"MCQ",q:"The functional unit of the kidney that filters blood and produces urine is called:",options:["medulla","glomerulus","neuron","nephron"],a:3},
  {n:5,type:"MCQ",q:"Which of the following vessels carry oxygenated blood?",options:["Inferior vena cava","Pulmonary artery","Pulmonary vein","Superior vena cava"],a:2},
  {n:6,type:"MCQ",q:"the hollow muscular organ which store urine:",options:["kidney","ureter","urinary bladder","urethra"],a:2},
  {n:7,type:"MCQ",q:"Chamber of the heart that forms the apex and most of the left border is",options:["Right ventricle","Right atrium","Left ventricle","Left atrium"],a:2},
  {n:8,type:"MCQ",q:"One of the following arteries supplies the head and neck:",options:["Arch of aorta","Brachial artery","Common carotid artery","Popliteal artery"],a:2},
  {n:9,type:"MCQ",q:"One of the following arteries supplies the upper limb:",options:["Arch of aorta","Brachial artery","Common carotid artery","Popliteal artery"],a:1},
  {n:10,type:"MCQ",q:"One of the following arteries supplies the lower limb:",options:["Arch of aorta","Brachial artery","Common carotid artery","Femoral artery"],a:3},
  {n:11,type:"MCQ",q:"Which list of structures is presented in the correct order in which urine passes through them on the way to the bladder?",options:[
    "Ureter, minor calyx, major calyx, renal pelvis, papilla",
    "Renal pelvis, major calyx, minor calyx, papilla, ureter",
    "Papilla, minor calyx, major calyx, renal pelvis, ureter",
    "Minor calyx, major calyx, papilla, renal pelvis, ureter"
  ],a:2},
  {n:12,type:"MCQ",q:"What is the name of the tube that connects the bladder to the kidney?",options:["renal tubule","ureter","urethra","collecting duct"],a:1},
  {n:13,type:"MCQ",q:"The anatomical position of the human body include the following except:",options:[
    "The person stands in erect position","The palm faces anterior","The arms are abducted","The lower limbs are close together"
  ],a:2},
  {n:14,type:"MCQ",q:"which of the following terms means adduction of the fingers?",options:[
    "Move the finger away from the median plane",
    "Moving the finger away from the index finger",
    "Moving the finger away from the middle finger",
    "Moving the finger towards the middle finger"
  ],a:3},
  {n:15,type:"MCQ",q:"the following is a fibrous joint in which the margins are serrated",options:["Syndesmosis","Secondary cartilaginous joint","Sutures","Gomphosis"],a:2},
  {n:16,type:"MCQ",q:"the intervertebral disc is",options:["Primary cartilaginous","Secondary cartilaginous","Fibrous joint","Synovial joint"],a:1},
  {n:17,type:"MCQ",q:"the followings are synovial joint except",options:["Inferior tibiofibular joint","Wrist joint","Elbow joint","Shoulder joint"],a:0},
  {n:18,type:"MCQ",q:"all of the following about the muscles are true except",options:[
    "The smooth muscles are present in the wall of blood vessels",
    "The skeletal muscles are attached to the skeleton",
    "The cardiac muscle is present only in the heart",
    "The cardiac muscle is supplied by somatic nerves"
  ],a:3},
  {n:19,type:"MCQ",q:"All The followings are long bones except:-",options:["Scapula","humerus","radius","phalanges"],a:0},
  {n:20,type:"MCQ",q:"Which of the following bones is short bone",options:["phalanx","metatarsal","Fibula","carpal"],a:3},
  {n:21,type:"MCQ",q:"Which of the following bones is irregular bone:-",options:["Ulna","Radius","Vertebra","Tibia"],a:2},
  {n:22,type:"MCQ",q:"The following are corrects about heart except :-",options:[
    "Superior vena cava carries blood to right atrium",
    "Aorta carries blood from right ventricle",
    "Inferior vena cava carry blood to right atrium",
    "Pulmonary trunk carries blood from right ventricle"
  ],a:1},
  {n:23,type:"MCQ",q:"The following are parts of Urinary system except:-",options:["Urinary bladder","Ureter","Kidney","Testis"],a:3},
  {n:24,type:"MCQ",q:"The following are part of the conducting part of respiratory system except:-",options:["Larynx","Trachea","Alveoli","Bronchi"],a:2},
  {n:25,type:"MCQ",q:"What does the renal system consists of?",options:[
    "2 kidneys, 2 urethra, bladder, 1 ureter",
    "2 adrenal glands, 2 kidneys, 1 ureter, 2 urethra, bladder",
    "2 adrenal glands, 2 kidneys, 2 ureters, 2 urethra, bladder",
    "2 kidneys, 1 urethra, bladder, 2 ureters"
  ],a:3},
  {n:26,type:"MCQ",q:"which of the following is the length of the ureter?",options:["15 cm","10 cm","20 cm","25 cm"],a:3},
  {n:27,type:"MCQ",q:"which of the following is the length of the male urethra?",options:["15 cm","10 cm","20 cm","30 cm"],a:2},
  {n:28,type:"MCQ",q:"what is the normal length of the kidney?",options:["12 cm","6 cm","18 cm","3 cm"],a:0},
  {n:29,type:"MCQ",q:"Regarding arteries, which of the following is true?",options:[
    "Blood vessels carrying oxygenated blood from heart to tissues",
    "Pulmonary artery carry oxygenated blood from lungs to the heart",
    "aorta carry non oxygenated blood",
    "inferior vena cava is the largest artery in the body"
  ],a:0},
  {n:30,type:"MCQ",q:"Through which valve does blood flow when it moves from the right atrium into the right ventricle?",options:[
    "the tricuspid valve","the mitral valve","the pulmonary valve","aortic valve"
  ],a:0},
  {n:31,type:"MCQ",q:"Choose the structure known as the pacemaker of the heart from the following.",options:[
    "atrio-ventricular node","sino-atrial node","atrio-ventricular bundle","the bundle of His"
  ],a:1},
  {n:32,type:"MCQ",q:"The heart receives its own oxygenated blood supply via the",options:[
    "coronary arteries","the pulmonary veins","the coronary sinus","pulmonary artery"
  ],a:0},
  {n:33,type:"MCQ",q:"Where does the actual gas exchange between inspired air and the blood occur?",options:[
    "bronchi","bronchioles","alveoli","trachea"
  ],a:2},
  {n:34,type:"MCQ",q:"the pharynx ends at the level of",options:["C6","C5","C4","C1"],a:0},
  {n:35,type:"MCQ",q:"the Larynx ends at the level of",options:["C6","C5","C4","C1"],a:0},
  {n:36,type:"MCQ",q:"The length of the small intestine is",options:["6 meters","10 meters","1.5 meters","7 meters"],a:0},
  {n:37,type:"MCQ",q:"The length of the large intestine is",options:["6 meters","10 meters","1.5 meters","7 meters"],a:2},

  {n:38,type:"MCQ",q:"Pulmonary valve lies between:",options:[
    "Right atrium and right ventricle","right ventricle and pulmonary trunk","Left ventricle and pulmonary trunk","right atrium and pulmonary trunk"
  ],a:1},
  {n:39,type:"MCQ",q:"Mitral valve lies between:",options:[
    "Right atrium and right ventricle","right ventricle and pulmonary trunk","Left atrium and left ventricle","None of the above"
  ],a:2},
  {n:40,type:"MCQ",q:"The pulmonary veins empty at:",options:["left atrium","left ventricle","right atrium","right ventricle"],a:0},
  {n:41,type:"MCQ",q:"The pancreatic duct opens at the:",options:["Jejunum","2nd part of duodenum","ileum","colon"],a:1},
  {n:42,type:"MCQ",q:"The largest gland in the gastrointestinal tract is:",options:["liver","spleen","pancreas","parotid gland"],a:0},
  {n:43,type:"MCQ",q:"The common bile duct opens at the:",options:["Jejunum","2nd part of duodenum","ileum","colon"],a:1},
  {n:44,type:"MCQ",q:"The superior vena cava empties at:",options:["right atrium","left atrium","right ventricle","left ventricle"],a:0},
  {n:45,type:"MCQ",q:"The aorta arises from:",options:["right atrium","left atrium","right ventricle","left ventricle"],a:3},
  {n:46,type:"MCQ",q:"As a general rule, arteries carry:",options:["Urine","Lymph fluid","Oxygenated blood","Deoxygenated blood"],a:2},
  {n:47,type:"MCQ",q:"The left side of the heart is responsible for pumping:",options:[
    "Oxygenated blood to the body","Oxygenated blood from the lung","Deoxygenated blood to the body","Deoxygenated blood to the lungs"
  ],a:0},
  {n:48,type:"MCQ",q:"The urinary system includes all of the following except:",options:["kidney","ureter","liver","urinary bladder"],a:2},
  {n:49,type:"MCQ",q:"the length of duodenum is:",options:["10 cm","15 cm","20 cm","25 cm"],a:3},
  {n:50,type:"MCQ",q:"which of the following is a part of large intestine?",options:["jejunum","ileum","transverse colon","duodenum"],a:2},
  {n:51,type:"MCQ",q:"submandibular salivary gland lies:",options:["infront of auricle","below the mandible","in the floor of mouth","infront of the trachea"],a:1},
  {n:52,type:"MCQ",q:"parotid gland lies:",options:["infront of auricle","below the mandible","in the floor of mouth","infront of the trachea"],a:0},
  {n:53,type:"MCQ",q:"Which of the following means moving the apart toward the mid line?",options:["flexion","extension","abduction","adduction"],a:3},

  // (كما ظاهر في الورقة عندك)
  {n:54,type:"MCQ",q:"Which of the following characterize the cartilage?",options:[
    "It form the permanent skeleton of the fetus",
    "It is very rigid in consistency",
    "It is replaced by bone through out the life as in air passage",
    "It is a vascularized"
  ],a:3},

  {n:55,type:"MCQ",q:"Which of the following supplies the deep portion of compact bone, bone marrow is:",options:[
    "Periosteal artery","Epiphyseal artery","Metaphyseal artery","Nutrient artery"
  ],a:3},
  {n:56,type:"MCQ",q:"Which of the following is from the appendicular skeleton?",options:["The skull","sternum","The hip bone","ribs"],a:2},
  {n:57,type:"MCQ",q:"Which of the following is an example of sesamoid bone?",options:["carpal bone","patella","scapula","femur"],a:1},
  {n:58,type:"MCQ",q:"Which one of the following is a long bone?",options:["vertebra","humerus","carpal bones","scapula"],a:1},
  {n:59,type:"MCQ",q:"What is the type of vertebra bone?",options:["Short","long","Pneumatic","irregular"],a:3},
  {n:60,type:"MCQ",q:"Which one of the following has voluntary action?",options:["Skeletal muscle","Cardiac muscle","Smooth muscle","muscles of gut"],a:0},
  {n:61,type:"MCQ",q:"Which of the following means that the entire fibers slope into two side of the tendon?",options:["Unipennate","Bipennate","Multi pennate","Circumpennate"],a:1},
  {n:62,type:"MCQ",q:"what is the type of the joint between the tooth and its socket?",options:["synovial","fibrous","cartilagenous","syndesmosis"],a:1},
  {n:63,type:"MCQ",q:"What is the type of symphysis pubis?",options:["fibrous","synovial","primary cartilaginous","secondary cartilaginous"],a:3},
  {n:64,type:"MCQ",q:"Which of the following is an example of the poly-axial joint?",options:["Knee","shoulder joint","elbow","inferior radio-ulnar joint"],a:1},
  {n:65,type:"MCQ",q:"What is the name of the joint between the opposed bony with interosseous ligament?",options:["Sutural joint","Ball and socket","Syndesmosis","Gomphosis"],a:2},
  {n:66,type:"MCQ",q:"sublingual salivary gland lies:",options:["infront of auricle","below the mandible","in the floor of mouth","infront of the trachea"],a:2},
  {n:67,type:"MCQ",q:"the pancreas is:",options:["mixed gland","endocrine gland","exocrine gland","lymphoid organ"],a:0},

  // ====== Q68–Q134 ======
  {n:68,type:"MCQ",q:"the liver lies in:",options:["the abdomen below the stomach","in the right hypochondrium region","in the left hypochondrium","in the abdomen below the spleen"],a:1},
  {n:69,type:"MCQ",q:"what is the normal site of the urinary bladder?",options:["infront of the pubis in male","infront of the rectum in male","on the posterior abdominal wall","behind the uterus in female"],a:1},
  {n:70,type:"MCQ",q:"pace maker of the heart is:",options:["atrioventricular node","sinoatrial node","purkinji fibers","bundle of Hiss"],a:1},
  {n:71,type:"MCQ",q:"what is the normal length of female urethra?",options:["8 cm","4 cm","16 cm","20 cm"],a:1},
  {n:72,type:"MCQ",q:"The kidney has",options:["two poles","two surfaces","two borders","all are true"],a:3},
  {n:73,type:"MCQ",q:"The aorta arises from:",options:["right atrium","left atrium","right ventricle","left ventricle"],a:3},
  {n:74,type:"MCQ",q:"The deoxygenated blood reaches the right atrium through:",options:["pulmonary veins","pulmonary artery","superior vena cava","portal vein"],a:2},
  {n:75,type:"MCQ",q:"The urinary system includes all of the following except:",options:["kidney","ureter","liver","urinary bladder"],a:2},
  {n:76,type:"MCQ",q:"Which of the following refers to the Anatomical position?",options:["Body is Supine","Face is directed backwards","Palms of the hands are facing backwards","Arms are adducted"],a:3},
  {n:77,type:"MCQ",q:"Which of the following is the meaning of Palmar surface?",options:["The sole of the foot","The palm of the hand","The superior surface of the foot","The posterior surface of the hand"],a:1},
  {n:78,type:"MCQ",q:"Which of the following means nearer to the lower end of body?",options:["inferior","superficial","cranial","superior"],a:0},
  {n:79,type:"MCQ",q:"Which is true about the sagittal plane? It divides the body into",options:["upper and lower halves","unequal anterior and posterior parts","right and left halves","equal anterior and posterior parts"],a:2},

  {n:80,type:"MCQ",q:"common pathway for food and air is:",options:["nose","pharynx","larynx","trachea"],a:1},
  {n:81,type:"MCQ",q:"Which of the following is flat bone?:",options:["The humerus","The hip bone","The sternum","The vertebra"],a:2},
  {n:82,type:"MCQ",q:"Which of the following vessels carry oxygenated blood from the lungs?:",options:["pulmonary artery","pulmonary vein","inferior vena cava","superior vena cava"],a:1},
  {n:83,type:"MCQ",q:"Which of the following is the length of the esophagus?",options:["15 cm","10 cm","20 cm","25 cm"],a:3},
  {n:84,type:"MCQ",q:"Mitral valve lies between:",options:["Right atrium and right ventricle","right ventricle and pulmonary trunk","Left atrium and left ventricle","left ventricle and the aorta"],a:2},
  {n:85,type:"MCQ",q:"the liver lies in:",options:["the abdomen below the stomach","in the right upper part of the abdomen","in the left upper part of the abdomen","in the right lower part of the abdomen"],a:1},
  {n:86,type:"MCQ",q:"which of the following muscles is striated and has voluntary control?",options:["skeletal muscle","smooth muscle","cardiac muscle","none of the above"],a:0},
  {n:87,type:"MCQ",q:"which of the followings is a part of the stomach?",options:["jejunum","ileum","cecum","pylorus"],a:3},
  {n:88,type:"MCQ",q:"which of the following is the length of the ureter?",options:["15 cm","10 cm","20 cm","25 cm"],a:3},
  {n:89,type:"MCQ",q:"what is the normal length of female urethra?",options:["8 cm","4 cm","16 cm","20 cm"],a:1},
  {n:90,type:"MCQ",q:"which of the followings carries the venous blood from the digestive system?:",options:["superior vena cava","inferior vena cava","portal vein","pulmonary vein"],a:2},
  {n:91,type:"MCQ",q:"which of the followings is the main artery of head and neck?",options:["axillary artery","common carotid artery","brachial artery","femoral artery"],a:1},
  {n:92,type:"MCQ",q:"All the followings are parts of biliary system except:",options:["Cystic duct","Common bile duct","Parotid gland","Gall bladder"],a:2},

  {n:93,type:"MCQ",q:"the last two ribs are:",options:["floating ribs","true ribs","false ribs"],a:0},
  {n:94,type:"MCQ",q:"which of the following bones are appendicular skeleton ?",options:["ribs","vertebrae","clavicle","sternum"],a:2},
  {n:95,type:"MCQ",q:"which of the following muscles has striated long fibers with voluntary control?",options:["muscles of the heart","muscles of the upper limbs","muscles of blood vessels","muscles of the intestine"],a:1},
  {n:96,type:"MCQ",q:"The type of joint between the bodies of the vertebrae is:",options:["Synovial joint","Fibrous joint","Primary cartilaginous joint","Secondary cartilaginous joint"],a:3},
  {n:97,type:"MCQ",q:"The joints that move freely are:",options:["Fibrous joints","Primary cartilaginous joints","Secondary cartilaginous joints","Synovial joints"],a:3},
  {n:98,type:"MCQ",q:"The joint between the tooth and its socket is:",options:["Sutural joint","Ball and socket","Gomphosis"],a:2},
  {n:99,type:"MCQ",q:"Straightening of the joint is called:",options:["flexion","extension","adduction","abduction"],a:1},
  {n:100,type:"MCQ",q:"part of muscle attached with some movable bone is called",options:["Origin","Insertion","Muscle belly","unipennate"],a:1},
  {n:101,type:"MCQ",q:"The number of the cervical vertebrae is:",options:["8 vertebrae","7 vertebrae","6 vertebrae","5 vertebrae"],a:1},
  {n:102,type:"MCQ",q:"which of the following is a common pathway for air and food?",options:[
    "oropharynx and nasopharynx","nasopharynx","Oropharynx and laryngopharynx","nasopharynx and laryngopharynx"
  ],a:2},
  {n:103,type:"MCQ",q:"which of the following is the voice box?",options:["Pharynx","larynx","Lung","Alveoli"],a:1},
  {n:104,type:"MCQ",q:"The trachea begins at which level?",options:["6 cervical vertebra","7 cervical vertebra","4 cervical vertebra","5 cervical vertebra"],a:0},
  {n:105,type:"MCQ",q:"which of the following characterize the right bronchus?",options:["Short","long","narrow","Is 4.5cm"],a:0},
  {n:106,type:"MCQ",q:"The right lung has",options:["One fissure","Two fissures","one lobe","two lobes"],a:1},
  {n:107,type:"MCQ",q:"The right lung has",options:["One fissure","three fissures","one lobe","three lobes"],a:3},

  {n:108,type:"MCQ",q:"Pneumatic bones are present in the:",options:["Upper limb","Skull","Lower limb"],a:1},
  {n:109,type:"MCQ",q:"The axial skeleton includes all of the following, EXCEPT:",options:["The skull","The clavicle","The sternum"],a:1},
  {n:110,type:"MCQ",q:"patella is:",options:["sesamoid bone","short bone","pneumatic bone"],a:0},
  {n:111,type:"MCQ",q:"The anatomical position of the human body include the following except:",options:[
    "The person stands in erect position","The palm faces anterior","The arms are adjacent to the body","The lower limbs are abducted"
  ],a:3},
  {n:112,type:"MCQ",q:"All the following bones are appendicular skeleton except:",options:["Scapula","Tibia","Radius","skull"],a:3},
  {n:113,type:"MCQ",q:"The phalanges are:",options:["Small long bones","Irregular bones","Short bones","Sesamoid bones"],a:0},
  {n:114,type:"MCQ",q:"Which is true about the parasagittal plane?",options:[
    "It divides the body into equal upper and lower halves",
    "It divides the body into un equal anterior and posterior halve",
    "It divides the body into equal right and left halves",
    "It divides the body into un equal right and left halves"
  ],a:3},
  {n:115,type:"MCQ",q:"The term lateral means:",options:["Toward the surface","Near the attachment point","On the same side","Away from the midline"],a:3},
  {n:116,type:"MCQ",q:"Which one of the following bones is long bone?",options:["Tibia","Sternum","Scapula","vault of skull"],a:0},
  {n:117,type:"MCQ",q:"All the following cartilage remain in the adult except:",options:["articular surfaces","Costal cartilage","growing plate","nasal cartilage"],a:2},
  {n:118,type:"MCQ",q:"according to the vertebral column one statement is true:",options:[
    "it consists of 30 vertebrae","it has 8 cervical vertebrae","it has 12 thoracic vertebrae","it has 7 lumbar vertebrae"
  ],a:2},

  {n:119,type:"MCQ",q:"which lung has the cardiac notch?",options:["Right lung","Left lung","Trachea","Larynx"],a:1},
  {n:120,type:"MCQ",q:"The left lung has",options:["One fissure","three fissures","one lobe","three lobes"],a:0},
  {n:121,type:"MCQ",q:"which of the following organs is responsible for filtration of the blood?",options:["liver","ovary","kidney","urinary bladder"],a:2},
  {n:122,type:"MCQ",q:"The right side of the heart is responsible for pumping:",options:[
    "Oxygenated blood to the body","Oxygenated blood to the lungs","Deoxygenated blood to the body","Deoxygenated blood to the lungs"
  ],a:3},
  {n:123,type:"MCQ",q:"The valve between the right atrium and the right ventricle is called the:",options:["bicuspid valve","tricuspid valve","mitral valve"],a:1},
  {n:124,type:"MCQ",q:"The valve between the left atrium and the left ventricle is called the:",options:["Aortic valve","tricuspid valve","mitral valve"],a:2},
  {n:125,type:"MCQ",q:"The most muscular, powerful heart chamber is the:",options:["left atrium","right atrium","left ventricle","right ventricle"],a:2},
  {n:126,type:"MCQ",q:"The blood leaves the heart to the body through the:",options:["aorta","pulmonary veins","pulmonary arteries","vena cavas"],a:0},
  {n:127,type:"MCQ",q:"The only veins in the body that carry oxygenated blood are the:",options:["subclavian veins","pulmonary veins","coronary veins"],a:1},
  {n:128,type:"MCQ",q:"Which of the following is responsible for absorption of food?",options:["stomach","small intestine","liver","oesophagus"],a:1},
  {n:129,type:"MCQ",q:"Which of the followings site of storage of urine?",options:["kidney","urinary bladder","uterus"],a:1},
  {n:130,type:"MCQ",q:"Which of the followings is part of large intestine?",options:["jejunum","ileum","duodenum","cecum"],a:3},
  {n:131,type:"MCQ",q:"The length of ureter is",options:["10cm","5cm","25 cm","30 cm"],a:2},
  {n:132,type:"MCQ",q:"The type of joint between the bodies of the vertebrae is:",options:["Synovial joint","Fibrous joint","Primary cartilaginous joint","Secondary cartilaginous joint"],a:3},
  {n:133,type:"MCQ",q:"The joints that move freely are:",options:["Fibrous joints","Primary cartilaginous joints","Synovial joints","Secondary cartilaginous joints"],a:2},
  {n:134,type:"MCQ",q:"all of the following is correct about the stomach except",options:[
    "it is J shaped","Has greater and lesser curvatures","Lies above the diaphragm","has 2 ends"
  ],a:2},

  // ====== Q135–Q202 ======
  {n:135,type:"MCQ",q:"Which of the following refers to the Anatomical position?",options:["Body is Supine","Arms are abducted","Palms of the hands are facing backwards","Face is directed forwards"],a:3},
  {n:136,type:"MCQ",q:"Which of the following is the meaning of Palmar surface?",options:["The sole of the foot","The palm of the hand","The superior surface of the foot","The posterior surface of the hand"],a:1},
  {n:137,type:"MCQ",q:"Which of the following means nearer to the upper end of body?",options:["inferior","superficial","caudal","superior"],a:3},
  {n:138,type:"MCQ",q:"Which of the following means nearer to the lower end of body?",options:["inferior","superficial","cranial","superior"],a:0},
  {n:139,type:"MCQ",q:"The term lateral means:",options:["Toward the surface","Near the attachment point","On the same side","Away from the midline"],a:3},
  {n:140,type:"MCQ",q:"The term medial means:",options:["Toward the surface","Near the attachment point","On the same side","Near the midline"],a:3},
  {n:141,type:"MCQ",q:"The term superficial means:",options:["Toward the surface","Near the attachment point","On the same side","Away from the midline"],a:0},
  {n:142,type:"MCQ",q:"The term deep means:",options:["deep to the surface","Near the attachment point","On the same side","Away from the midline"],a:0},
  {n:143,type:"MCQ",q:"Which of the following is from the appendicular skeleton?",options:["The skull","sternum","The hip bone","ribs"],a:2},
  {n:144,type:"MCQ",q:"Which of the following is from the axial skeleton?",options:["The skull","femur","The hip bone","humerus"],a:0},
  {n:145,type:"MCQ",q:"Which is true about the coronal plane?",options:[
    "It divides the body into equal upper and lower halves",
    "It divides the body into anterior and posterior parts",
    "It divides the body into equal right and left halves",
    "It divides the body into un equal right and left halves"
  ],a:1},
  {n:146,type:"MCQ",q:"Which of the following means moving toward the mid line?",options:["flexion","extension","abduction","adduction"],a:3},
  {n:147,type:"MCQ",q:"Which is true about the sagittal plane?",options:[
    "It divides the body into equal upper and lower halves",
    "It divides the body into anterior and posterior parts",
    "It divides the body into equal right and left halves",
    "It divides the body into un equal upper and lower halves"
  ],a:2},
  {n:148,type:"MCQ",q:"Which is true about the transverse plane?",options:[
    "It divides the body into upper and lower halves",
    "It divides the body into anterior and posterior parts",
    "It divides the body into equal right and left halves",
    "It divides the body into un equal right and left halves"
  ],a:0},
  {n:149,type:"MCQ",q:"Which of the following forms the outer surface of bone ?",options:["compact bone","cancellous bone","bone marrow","Nutrient artery"],a:0},
  {n:150,type:"MCQ",q:"Which of the following is from the long bones?",options:["The skull","The clavicle","The hip bone","The carpal bones"],a:2},
  {n:151,type:"MCQ",q:"Which of the following is an example of sesamoid bone?",options:["carpal bone","patella","scapula","femur"],a:1},
  {n:152,type:"MCQ",q:"Which one of the following is a short bone?",options:["vertebra","humerus","carpal bones","clavicle"],a:2},
  {n:153,type:"MCQ",q:"Which one of the following is a pneumatic bone?",options:["vertebra","humerus","bones of face","clavicle"],a:2},
  {n:154,type:"MCQ",q:"Which one of the following is irregular bone?",options:["vertebra","humerus","carpal bones","clavicle"],a:0},
  {n:155,type:"MCQ",q:"Which one of the following has voluntary action?",options:["Skeletal muscle","Cardiac muscle","Smooth muscle","muscles of the gut"],a:0},
  {n:156,type:"MCQ",q:"Which of the following means that the entire fibers slope into two side of the tendon?",options:["Unipennate","Bipennate","Multi pennate","Circumpennate"],a:1},
  {n:157,type:"MCQ",q:"Which muscle makes the 1st action?",options:["antagonist","prime mover","fixator","paradox"],a:1},
  {n:158,type:"MCQ",q:"which type of joint are sutures?",options:["synovial","fibrous","cartilagenous","syndesmosis"],a:1},
  {n:159,type:"MCQ",q:"which type of joint is intervertebral disc?",options:["fibrous","synovial","primary cartilaginous","secondary cartilaginous"],a:3},
  {n:160,type:"MCQ",q:"syndesmosis is a ……joint?",options:["synovial","fibrous","cartilagenous","hinge"],a:1},
  {n:161,type:"MCQ",q:"gomphosis is a ……joint??",options:["synovial","fibrous","cartilagenous","pivot"],a:1},
  {n:162,type:"MCQ",q:"which type of joint are symphysis pubis?",options:["synovial","fibrous","cartilagenous","syndesmosis"],a:2},
  {n:163,type:"MCQ",q:"Which muscle oppose the action of prime mover?",options:["antagonist","synergist","fixator","paradox"],a:0},
  {n:164,type:"MCQ",q:"Which of the following means that the entire fibers slope into one side of the tendon?",options:["Unipennate","Bipennate","Multi pennate","Circumpennate"],a:0},
  {n:165,type:"MCQ",q:"part of muscle attached with some movable bone is called",options:["Origin","Insertion","Muscle belly","unipennate"],a:1},
  {n:166,type:"MCQ",q:"The number of the cervical vertebrae is:",options:["8 vertebrae","7 vertebrae","6 vertebrae","5 vertebrae"],a:1},
  {n:167,type:"MCQ",q:"The heart receives un-oxygenated blood via the",options:["coronary arteries","the pulmonary veins","the inferior vena cave","pulmonary artery"],a:2},

  // True/False
  {n:168,type:"TF",q:"Right atrium receives the 4 pulmonary veins",options:["True","False"],a:1},
  {n:169,type:"TF",q:"The pulmonary artery carries oxygenated blood",options:["True","False"],a:1},
  {n:170,type:"TF",q:"The small intestine is nearly 6 meters in length",options:["True","False"],a:0},
  {n:171,type:"TF",q:"The origin is the movable part of the muscle",options:["True","False"],a:1},
  {n:172,type:"TF",q:"Horizontal plane is dividing the body into upper and lower parts",options:["True","False"],a:0},
  {n:173,type:"TF",q:"Coronal plane is dividing the body into upper and lower parts",options:["True","False"],a:1},
  {n:174,type:"TF",q:"Trachea is one of conducting zone",options:["True","False"],a:0},
  {n:175,type:"TF",q:"The length of the pharynx is 6 cm",options:["True","False"],a:1},
  {n:176,type:"TF",q:"Resonance of voice is made by the larynx",options:["True","False"],a:0},
  {n:177,type:"TF",q:"Suture is fibrous joint with no movement",options:["True","False"],a:0},
  {n:178,type:"TF",q:"The skeletal muscle attaches to the bone",options:["True","False"],a:0},
  {n:179,type:"TF",q:"the belly is the fleshy part between the origin and insertion",options:["True","False"],a:0},
  {n:180,type:"TF",q:"The tendon connect the bones with each other",options:["True","False"],a:1},
  {n:181,type:"TF",q:"The cardiac notch and lingual are present in the right lung",options:["True","False"],a:1},
  {n:182,type:"TF",q:"The hollow muscular organ which store urine is the kidney",options:["True","False"],a:1},
  {n:183,type:"TF",q:"the pancreas is exocrine gland only",options:["True","False"],a:1},
  {n:184,type:"TF",q:"the common bile duct opens at the jejunum",options:["True","False"],a:1},
  {n:185,type:"TF",q:"The small intestine is nearly 6 meters in length",options:["True","False"],a:0},
  {n:186,type:"TF",q:"The caecum belongs to the small intestine",options:["True","False"],a:1},
  {n:187,type:"TF",q:"The transverse colon belongs to the small intestine",options:["True","False"],a:1},
  {n:188,type:"TF",q:"The kidney lies in the pelvis",options:["True","False"],a:1},
  {n:189,type:"TF",q:"The male urethra is formed of two parts",options:["True","False"],a:1},
  {n:190,type:"TF",q:"The length of male urethra is 20 cm",options:["True","False"],a:0},
  {n:191,type:"TF",q:"Left ventricle is the apex of the heart",options:["True","False"],a:0},
  {n:192,type:"TF",q:"The heart is made of smooth muscle which pumps blood",options:["True","False"],a:1},
  {n:193,type:"TF",q:"The ureters extends from the kidneys to the urinary bladder",options:["True","False"],a:0},
  {n:194,type:"TF",q:"The female urethra is shorter than the male one",options:["True","False"],a:0},
  {n:195,type:"TF",q:"A foreign body tends to enter the right bronchus more than the left one",options:["True","False"],a:0},
  {n:196,type:"TF",q:"The right lung has two fissure",options:["True","False"],a:0},
  {n:197,type:"TF",q:"The valve between right atrium and right ventricle is called mitral valve",options:["True","False"],a:1},
  {n:198,type:"TF",q:"The right lung is longer than left one",options:["True","False"],a:1},
  {n:199,type:"TF",q:"lingual and cardiac notch are present in the left lung",options:["True","False"],a:0},
  {n:200,type:"TF",q:"left atrium receives the 4 pulmonary veins",options:["True","False"],a:0},
  {n:201,type:"TF",q:"The aorta carries oxygenated blood",options:["True","False"],a:0},
  {n:202,type:"TF",q:"The male urethra is formed of two parts",options:["True","False"],a:1},
];

// ===== Render Logic =====
const quizEl = document.getElementById("quiz");
const searchEl = document.getElementById("search");
const countPill = document.getElementById("countPill");

function esc(s){
  return String(s).replace(/[&<>"']/g, m => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

function render(list){
  quizEl.innerHTML = "";
  countPill.textContent = `${list.length} questions shown`;

  for(const item of list){
    const card = document.createElement("section");
    card.className = "qcard";

    card.innerHTML = `
      <div class="qtop">
        <div class="qnum">Q${item.n}</div>
        <div class="qtype">${esc(item.type || "MCQ")}</div>
      </div>
      <div class="qtext">${esc(item.q)}</div>
      <ul class="opts"></ul>
      <div class="hint">Choose one option to lock and reveal correct answer.</div>
    `;

    const ul = card.querySelector(".opts");
    const name = `q_${item.n}`;

    item.options.forEach((opt, idx) => {
      const li = document.createElement("li");
      li.className = "opt";
      li.innerHTML = `<input type="radio" name="${name}" /><span>${esc(opt)}</span>`;
      li.addEventListener("click", () => handleAnswer(card, ul, idx, item.a));
      ul.appendChild(li);
    });

    quizEl.appendChild(card);
  }
}

function handleAnswer(card, ul, chosen, correct){
  if(card.classList.contains("locked")) return;
  card.classList.add("locked");

  const opts = [...ul.querySelectorAll(".opt")];
  opts.forEach((el, idx) => {
    el.style.pointerEvents = "none";
    if(idx === correct) el.classList.add("correct");
  });

  if(chosen !== correct){
    opts[chosen].classList.add("wrong");
  }

  const radios = [...ul.querySelectorAll("input[type=radio]")];
  if(radios[chosen]) radios[chosen].checked = true;
}

searchEl.addEventListener("input", () => {
  const q = searchEl.value.trim().toLowerCase();
  if(!q) return render(QUESTIONS);

  const filtered = QUESTIONS.filter(x =>
    (`${x.n} ${x.q} ${(x.options||[]).join(" ")}`).toLowerCase().includes(q)
  );
  render(filtered);
});

render(QUESTIONS);