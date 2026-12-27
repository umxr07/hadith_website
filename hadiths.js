
// Verified first batch: selected narrations.
// Website display IDs are sequential; source references retain their original numbering.
const hadiths = [
  {
    "id": 1,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلَا يُؤْذِ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    "english": "The Messenger of Allah ﷺ said: Whoever believes in Allah and the Last Day should not harm his neighbour. Whoever believes in Allah and the Last Day should honour his guest. And whoever believes in Allah and the Last Day should speak good or remain silent.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Jo shakhs Allah aur Aakhirat ke din par iman rakhta ho, woh apne padosi ko takleef na de. Jo Allah aur Aakhirat ke din par iman rakhta ho, woh apne mehmaan ki izzat kare. Aur jo Allah aur Aakhirat ke din par iman rakhta ho, woh achhi baat kahe ya khamosh rahe.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: جو شخص اللہ اور آخرت کے دن پر ایمان رکھتا ہو، وہ اپنے پڑوسی کو تکلیف نہ دے۔ جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو، وہ اپنے مہمان کی عزت کرے۔ اور جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو، وہ اچھی بات کہے یا خاموش رہے۔",
    "source": "Sahih al-Bukhari 6018",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6018"
  },
  {
    "id": 2,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "أَنَّ رَجُلًا قَالَ لِلنَّبِيِّ ﷺ أَوْصِنِي، قَالَ: لَا تَغْضَبْ. فَرَدَّدَ مِرَارًا، قَالَ: لَا تَغْضَبْ",
    "english": "A man said to the Prophet ﷺ, 'Advise me.' The Prophet ﷺ said, 'Do not become angry.' The man repeated his request several times, and the Prophet ﷺ kept saying, 'Do not become angry.'",
    "romanUrdu": "Ek shakhs ne Rasulullah ﷺ se naseehat ki darkhwast ki. Aap ﷺ ne farmaya: Ghussa mat karo. Us shakhs ne baar baar naseehat ki darkhwast ki, lekin Aap ﷺ har baar farmate rahe: Ghussa mat karo.",
    "urdu": "ایک شخص نے رسول اللہ ﷺ سے نصیحت کی درخواست کی۔ آپ ﷺ نے فرمایا: غصہ نہ کرو۔ اس شخص نے بار بار نصیحت کی درخواست کی، لیکن آپ ﷺ ہر بار فرماتے رہے: غصہ نہ کرو۔",
    "source": "Sahih al-Bukhari 6116",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari/78/143"
  },
  {
    "id": 3,
    "narrator": "Hazrat Anas bin Malik رضي الله عنه se riwayat hai:",
    "arabic": "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    "english": "The Prophet ﷺ said: None of you truly believes until he loves for his Muslim brother what he loves for himself.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Tum mein se koi shakhs us waqt tak kamil iman wala nahi ho sakta jab tak woh apne Muslim bhai ke liye bhi wahi pasand na kare jo apne liye pasand karta hai.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: تم میں سے کوئی شخص اس وقت تک کامل ایمان والا نہیں ہو سکتا جب تک وہ اپنے مسلمان بھائی کے لیے بھی وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔",
    "source": "Sahih al-Bukhari 13",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari/2/6"
  },
  {
    "id": 4,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
    "english": "The Messenger of Allah ﷺ said: Indeed, Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Beshak Allah tumhari sooraton aur tumhare maal ko nahi dekhta, balke woh tumhare dilon aur tumhare aamaal ko dekhta hai.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: بے شک اللہ تمہاری صورتوں اور تمہارے مال کو نہیں دیکھتا، بلکہ وہ تمہارے دلوں اور تمہارے اعمال کو دیکھتا ہے۔",
    "source": "Sahih Muslim 2564c",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2564c"
  },

  {
    "id": 5,
    "narrator": "Hazrat Anas bin Malik رضي الله عنه se riwayat hai:",
    "arabic": "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا",
    "english": "The Prophet ﷺ said: Make things easy and do not make them difficult. Give people glad tidings and do not drive them away.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Aasani paida karo aur mushkil na banao. Khushkhabri do aur logon ko nafrat mein na daalo.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: آسانی پیدا کرو اور مشکل نہ بناؤ۔ خوشخبری دو اور لوگوں کو نفرت میں نہ ڈالو۔",
    "source": "Sahih al-Bukhari 69",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:69"
  },
  {
    "id": 6,
    "narrator": "Abu Hurairah رضي الله عنه se riwayat hai",
    "arabic": "يَقُولُ اللَّهُ تَعَالَى أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي، فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلَإٍ ذَكَرْتُهُ فِي مَلَإٍ خَيْرٍ مِنْهُمْ، وَإِنْ تَقَرَّبَ إِلَيَّ بِشِبْرٍ تَقَرَّبْتُ إِلَيْهِ ذِرَاعًا، وَإِنْ تَقَرَّبَ إِلَيَّ ذِرَاعًا تَقَرَّبْتُ إِلَيْهِ بَاعًا، وَإِنْ أَتَانِي يَمْشِي أَتَيْتُهُ هَرْوَلَةً",
    "english": "Allah says: I am as My servant thinks of Me, and I am with him when he remembers Me. If he remembers Me within himself, I remember him within Myself; and if he remembers Me in a gathering, I remember him in a better gathering. If he comes closer to Me by a handspan, I come closer to him by a cubit; and if he comes to Me walking, I come to him running.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya ke Allah Ta'ala farmata hai: Main apne bande ke gumaan ke mutabiq hota hoon aur jab woh Mujhe yaad karta hai to Main uske saath hota hoon. Agar woh Mujhe apne dil mein yaad kare to Main use apne paas yaad karta hoon. Agar woh kisi majlis mein Mujhe yaad kare to Main use usse behtar majlis mein yaad karta hoon. Agar woh Meri taraf ek baalisht qareeb aaye to Main uski taraf ek haath qareeb hota hoon aur agar woh chalta hua Meri taraf aaye to Main uski taraf daudta hua aata hoon.",
    "urdu": "رسول اللہ ﷺ نے فرمایا کہ اللہ تعالیٰ فرماتا ہے: میں اپنے بندے کے گمان کے مطابق ہوتا ہوں اور جب وہ مجھے یاد کرتا ہے تو میں اس کے ساتھ ہوتا ہوں۔ اگر وہ مجھے اپنے دل میں یاد کرے تو میں اسے اپنے پاس یاد کرتا ہوں۔ اگر وہ کسی مجلس میں مجھے یاد کرے تو میں اسے اس سے بہتر مجلس میں یاد کرتا ہوں۔ اگر وہ میری طرف ایک بالشت قریب آئے تو میں اس کی طرف ایک ہاتھ قریب ہوتا ہوں اور اگر وہ چلتا ہوا میری طرف آئے تو میں اس کی طرف دوڑتا ہوا آتا ہوں۔",
    "source": "Sahih al-Bukhari 7405",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:7405"
  },
  {
    "id": 7,
    "narrator": "Hazrat Aishah رضي الله عنها se riwayat hai:",
    "arabic": "وعن عائشة رضي الله عنها قالت‏:‏ كن أزواج النبى صلى الله عليه وسلم عنده، فأقبلت فاطمة رضي الله عنها تمشى، ما تخطئ من مشية رسول الله صلى الله عليه وسلم شيئاً، فلما رآها رحب بها وقال‏:‏ “مرحباً بابنتى” ثم أجلسها عن يمينه أو عن شماله، ثم سارها فبكت بكاء شديداً، فلما رأى جزعها سارها الثانية فضحكت، فقلت لها‏:‏ خصك رسول الله صلى الله عليه وسلم من بين نسائه بالسرار، ثم أنت تبكين ‏!‏ فلما قام رسول الله صلى الله عليه وسلم سألتها‏:‏ ما قال لك رسول الله صلى الله عليه وسلم ‏؟‏ قالت‏:‏ ما كنت لأفشي على رسول الله صلى الله عليه وسلم سره‏.‏ فلما توفي رسول الله صلى الله عليه وسلم قلت‏:‏ عزمت عليك بما لي عليك من الحق، لما حدثتني ما قال لك رسول الله صلى الله عليه وسلم‏؟‏ فقالت‏:‏ أما الآن فنعم، أما حين سارني في المرة الأولى فأخبرني “أن جبريل كان يعارضه القرآن في كل سنة مرة أو مرتين، وأنه عارضه الآن مرتين، وإني لا أرى الأجل إلا قد اقترب، فاتقى الله واصبرى، فغنه نعم السلف أنا لك” فبكيت بكائى الذى رأيت‏.‏ فلما رأى جزعى سارنى الثانية، فقال‏:‏ “يا فاطمة أما ترضين أن تكونى سيدة نساء المؤمنين، أو سيدة نساء هذه الأمة” فضحكت ضحكى الذى رأيت‏.‏",
    "english": "Aishah reported that Fatimah came to the Prophet ﷺ while his wives were with him. He welcomed her warmly, seated her beside him and whispered something to her, upon which she wept intensely. He then whispered to her again, and she smiled. After the Prophet ﷺ had left, Aishah asked what he had said, but Fatimah would not reveal his secret. After the Prophet ﷺ passed away, Fatimah explained that he had first told her that Jibril used to review the Qur’an with him once or twice every year, but that year he had reviewed it twice. The Prophet ﷺ said that he felt his time was near, and advised her to fear Allah and remain patient, telling her that he would be an excellent predecessor for her. Seeing her distress, he then told her that she would be the chief of the believing women, or the chief of the women of this Ummah.",
    "romanUrdu": "Hazrat Aishah رضي الله عنها bayan karti hain ke ek martaba Rasulullah ﷺ ki azwaj Aap ﷺ ke paas maujood thin. Hazrat Fatimah رضي الله عنها tashreef laayin. Rasulullah ﷺ ne unka istiqbal kiya, unhein apne paas bithaya aur unse ahista se kuch farmaya, jis par woh zor se rone lagin. Phir Aap ﷺ ne dobara unse ahista baat ki to woh muskura dein. Hazrat Aishah رضي الله عنها ne poocha ke Rasulullah ﷺ ne kya farmaya tha, lekin Hazrat Fatimah رضي الله عنها ne Aap ﷺ ka raaz zahir nahi kiya. Rasulullah ﷺ ke wisal ke baad unhone bataya ke pehli martaba Aap ﷺ ne farmaya tha ke Jibril عليه السلام har saal ek ya do martaba Aap ﷺ ke saath Qur’an ka daur karte the, lekin is saal do martaba daur kiya hai. Aap ﷺ ne farmaya ke mujhe lagta hai mera waqt qareeb aa gaya hai, isliye Allah se darte rehna aur sabr karna. Main tumhare liye behtareen pehle jaane wala hoon. Jab Aap ﷺ ne unki pareshani dekhi to farmaya ke kya tum is baat par khush nahi ke tum momin auraton ki, ya is ummat ki auraton ki sardar hogi? Is par Hazrat Fatimah رضي الله عنها muskura dein.",
    "urdu": "حضرت عائشہ رضی اللہ عنہا بیان کرتی ہیں کہ ایک مرتبہ رسول اللہ ﷺ کی ازواج آپ ﷺ کے پاس موجود تھیں۔ حضرت فاطمہ رضی اللہ عنہا تشریف لائیں۔ رسول اللہ ﷺ نے ان کا استقبال کیا، انہیں اپنے پاس بٹھایا اور آہستہ سے کچھ فرمایا جس پر وہ شدت سے رونے لگیں۔ پھر آپ ﷺ نے دوبارہ ان سے آہستہ بات کی تو وہ مسکرا دیں۔ حضرت عائشہ رضی اللہ عنہا نے پوچھا کہ رسول اللہ ﷺ نے کیا فرمایا تھا، لیکن حضرت فاطمہ رضی اللہ عنہا نے آپ ﷺ کا راز ظاہر نہیں کیا۔ رسول اللہ ﷺ کے وصال کے بعد انہوں نے بتایا کہ پہلی مرتبہ آپ ﷺ نے فرمایا تھا کہ جبریل علیہ السلام ہر سال ایک یا دو مرتبہ آپ ﷺ کے ساتھ قرآن کا دور کرتے تھے، لیکن اس سال دو مرتبہ دور کیا ہے۔ آپ ﷺ نے فرمایا کہ مجھے محسوس ہوتا ہے کہ میرا وقت قریب آ گیا ہے، لہٰذا اللہ سے ڈرتی رہنا اور صبر کرنا۔ میں تمہارے لیے بہترین پیش رو ہوں گا۔ جب آپ ﷺ نے ان کی پریشانی دیکھی تو فرمایا کہ کیا تم اس بات پر خوش نہیں کہ تم مومن عورتوں یا اس امت کی عورتوں کی سردار ہوگی؟ اس پر حضرت فاطمہ رضی اللہ عنہا مسکرا دیں۔",
    "source": "Riyad as-Salihin 686",
    "grade": "Sahih — Muttafaqun alayh (Bukhari and Muslim)",
    "url": "https://sunnah.com/riyadussalihin:686"
  },
  {
    "id": 8,
    "narrator": "Hazrat Thabit رضي الله عنه se riwayat hai; woh Hazrat Anas رضي الله عنه ka waqia bayan karte hain:",
    "arabic": "وعن ثابت عن أنس، رضي الله عنه قال‏:‏ أتى على رسول الله صلى الله عليه وسلم وأنا ألعب مع الغلمان، فسلم علينا، فبعثنى في حاجةٍ، فأبطأت على أمي‏.‏ فلما جئت قالت‏:‏ ما حبسك‏؟‏ فقلت‏:‏ بعثنى رسول الله صلى الله عليه وسلم لحاجة، قالت‏:‏ ما حاجته‏؟‏ قلت‏:‏ إنها سر‏.‏قالت‏:‏ لا تخبرن بسر رسول الله صلى الله عليه وسلم أحداً‏.‏ قال أنس‏:‏ والله لو حدثت به أحداً لحدثتك به يا ثابت‏.‏",
    "english": "Thabit reported that Anas said: The Messenger of Allah ﷺ came to me while I was playing with some boys. He greeted us and sent me on an errand. I returned late to my mother, who asked what had detained me. I told her that the Messenger of Allah ﷺ had sent me on an errand. When she asked what it was, I replied that it was a secret. She told me never to disclose the Messenger of Allah’s ﷺ secret to anyone. Anas later said to Thabit: By Allah, if I were to tell that secret to anyone, I would have told it to you.",
    "romanUrdu": "Hazrat Thabit رضي الله عنه bayan karte hain ke Hazrat Anas رضي الله عنه ne farmaya: Rasulullah ﷺ mere paas us waqt tashreef laaye jab main kuch ladkon ke saath khel raha tha. Aap ﷺ ne humein salam kiya aur mujhe ek kaam se bheja. Is wajah se main apni walida ke paas der se pahuncha. Unhone poocha ke tumhein kis cheez ne rok liya? Maine kaha ke Rasulullah ﷺ ne mujhe ek kaam se bheja tha. Unhone poocha ke kya kaam tha? Maine jawab diya ke woh ek raaz hai. Meri walida ne kaha ke Rasulullah ﷺ ka raaz kisi ko mat batana. Hazrat Anas رضي الله عنه ne baad mein Hazrat Thabit رضي الله عنه se farmaya: Allah ki qasam, agar main yeh raaz kisi ko batata to tumhein zaroor bata deta.",
    "urdu": "حضرت ثابت رضی اللہ عنہ بیان کرتے ہیں کہ حضرت انس رضی اللہ عنہ نے فرمایا: رسول اللہ ﷺ میرے پاس اس وقت تشریف لائے جب میں کچھ لڑکوں کے ساتھ کھیل رہا تھا۔ آپ ﷺ نے ہمیں سلام کیا اور مجھے ایک کام سے بھیجا۔ اس وجہ سے میں اپنی والدہ کے پاس دیر سے پہنچا۔ انہوں نے پوچھا کہ تمہیں کس چیز نے روک لیا؟ میں نے کہا کہ رسول اللہ ﷺ نے مجھے ایک کام سے بھیجا تھا۔ انہوں نے پوچھا کہ کیا کام تھا؟ میں نے جواب دیا کہ وہ ایک راز ہے۔ میری والدہ نے کہا کہ رسول اللہ ﷺ کا راز کسی کو نہ بتانا۔ حضرت انس رضی اللہ عنہ نے بعد میں حضرت ثابت رضی اللہ عنہ سے فرمایا: اللہ کی قسم، اگر میں یہ راز کسی کو بتاتا تو تمہیں ضرور بتا دیتا۔",
    "source": "Riyad as-Salihin 687",
    "grade": "Sahih — Muslim (Bukhari narrates part of it in abbreviated form)",
    "url": "https://sunnah.com/riyadussalihin:687"
  },
  {
    "id": 9,
    "narrator": "Abu Hurairah رضي الله عنه se riwayat hai",
    "arabic": "لَا تَحَاسَدُوا، وَلَا تَنَاجَشُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَلَا يَبِعْ بَعْضُكُمْ عَلَى بَيْعِ بَعْضٍ، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا، الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ، وَلَا يَخْذُلُهُ، وَلَا يَكْذِبُهُ، وَلَا يَحْقِرُهُ، التَّقْوَى هَاهُنَا، وَيُشِيرُ إِلَى صَدْرِهِ ثَلَاثَ مَرَّاتٍ، بِحَسْبِ امْرِئٍ مِنَ الشَّرِّ أَنْ يَحْقِرَ أَخَاهُ الْمُسْلِمَ، كُلُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ حَرَامٌ دَمُهُ وَمَالُهُ وَعِرْضُهُ",
    "english": "The Messenger of Allah ﷺ said: Do not envy one another, hate one another or turn away from one another. Be brothers, servants of Allah. A Muslim is the brother of another Muslim; he does not wrong him, abandon him, lie to him or look down upon him. Piety is here, and he pointed to his chest three times. It is enough evil for a person to look down upon his Muslim brother. The blood, wealth and honour of a Muslim are sacred to another Muslim.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Ek doosre se hasad na karo, nafrat na karo aur ek doosre se munh na phero. Allah ke bande aur aapas mein bhai ban kar raho. Musalman doosre Musalman ka bhai hai; na us par zulm karta hai, na use be-sahara chhodta hai, na usse jhoot bolta hai aur na use haqeer samajhta hai. Taqwa yahan hai, aur Aap ﷺ ne apne seene ki taraf teen martaba ishara farmaya. Kisi Musalman ko haqeer samajhna hi insaan ke liye burai ke taur par kaafi hai. Har Musalman ka khoon, maal aur izzat doosre Musalman par hurmat rakhte hain.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: ایک دوسرے سے حسد نہ کرو، نفرت نہ کرو اور ایک دوسرے سے منہ نہ پھیرو۔ اللہ کے بندے اور آپس میں بھائی بن کر رہو۔ مسلمان دوسرے مسلمان کا بھائی ہے؛ نہ اس پر ظلم کرتا ہے، نہ اسے بے سہارا چھوڑتا ہے، نہ اس سے جھوٹ بولتا ہے اور نہ اسے حقیر سمجھتا ہے۔ تقویٰ یہاں ہے، اور آپ ﷺ نے اپنے سینے کی طرف تین مرتبہ اشارہ فرمایا۔ کسی مسلمان کو حقیر سمجھنا ہی انسان کے لیے برائی کے طور پر کافی ہے۔ ہر مسلمان کا خون، مال اور عزت دوسرے مسلمان پر حرام ہیں۔",
    "source": "Sahih Muslim 2564",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2564"
  },



  {
    "id": 10,
    "narrator": "Hazrat Muawiyah bin al-Hakam as-Sulami رضي الله عنه se riwayat hai:",
    "arabic": "عن معاوية بن الحكم السلمي رضي الله عنه قال‏:‏ ‏\"‏بينا أنا أصلي مع رسول الله صلى الله عليه وسلم ، إذا عطس رجل من القوم فقلت‏:‏ يرحمك الله، فرماني القوم بأبصارهم ‏!‏ فقلت‏:‏ واثكل أمياه ‏!‏ ما شأنكم تنظرون إلى‏؟‏ فجعلوا يضربون بأيديهم على أفخاذهم ‏!‏ فلما رأيتهم يصمتونني لكنى سكت‏.‏ فلما صلى رسول الله صلى الله عليه وسلم، فبأبي هو وأمي، ما رأيت معلما قبله ولا بعده أحسن تعليماً منه، فوالله ما كهرني ولا ضربني ولا شتمني، قال‏:‏ ‏\"‏إن هذه الصلاة لا يصلح فيها شئ من كلام الناس، إنما هى التسبيح والتكبير، وقراءة القرآن‏\"‏ أو كما قال رسول الله صلى الله عليه وسلم قلت‏:‏ يا رسول الله، إنى حديث عهد بجاهلية، وقد جاء الله بالإسلام، وإن منا رجالً يأتون الكهان‏؟‏ قال‏:‏ ‏\"‏فلا تأتهم، قلت‏:‏ ومنا رجال يتطيرون‏؟‏ قال‏:‏ ذاك شئ يجدونه في صدورهم، فلا يصدهم‏\"‏",
    "english": "Muawiyah bin Al-Hakam As-Sulami reported: While I was praying with the Messenger of Allah ﷺ, a man in the congregation sneezed, so I said, “May Allah have mercy on you.” The people stared at me. I exclaimed, “What is the matter with you all, that you are looking at me?” They began striking their thighs with their hands, signalling me to be quiet, so I fell silent. When the Messenger of Allah ﷺ finished the prayer, he taught me gently. By Allah, I had never seen a better teacher before or after him. He neither scolded me, struck me nor insulted me. He explained that ordinary human speech is not appropriate in prayer; it consists of glorifying Allah, declaring His greatness and reciting the Qur’an. I then told him that I had only recently left the days of ignorance and asked about people who visit fortune-tellers. He told me not to visit them. I asked about people who take omens, and he explained that such thoughts may occur within a person, but they should not turn him away from what he intends to do.",
    "romanUrdu": "Hazrat Muawiyah bin al-Hakam as-Sulami رضي الله عنه bayan karte hain ke main Rasulullah ﷺ ke saath namaz padh raha tha. Jamaat mein ek shakhs ko chheenk aayi to maine kaha: Yarhamukallah. Log mujhe dekhne lage. Maine kaha: Tum sab mujhe kyun dekh rahe ho? Log apne haathon se ranon par maar kar mujhe khamosh karne lage, to main chup ho gaya. Jab Rasulullah ﷺ ne namaz mukammal ki to Aap ﷺ ne mujhe samjhaya. Allah ki qasam, maine Aap ﷺ se behtar muallim na pehle dekha tha na baad mein. Aap ﷺ ne na mujhe daanta, na maara aur na bura kaha. Aap ﷺ ne farmaya ke namaz mein aam logon ki baat-cheet durust nahi; namaz mein Allah ki tasbeeh, takbeer aur Qur’an ki tilawat hoti hai. Phir maine arz kiya ke main abhi haal hi mein jahiliyyat se Islam mein aaya hoon aur hamare kuch log kahinon ke paas jaate hain. Aap ﷺ ne farmaya ke unke paas na jao. Maine poocha ke kuch log bad-shaguni bhi lete hain? Aap ﷺ ne samjhaya ke aise khayalat dil mein aa sakte hain, lekin unhein apne kaam se rokna nahi chahiye.",
    "urdu": "حضرت معاویہ بن حکم سلمی رضی اللہ عنہ بیان کرتے ہیں کہ میں رسول اللہ ﷺ کے ساتھ نماز پڑھ رہا تھا۔ جماعت میں ایک شخص کو چھینک آئی تو میں نے کہا: یرحمک اللہ۔ لوگ مجھے دیکھنے لگے۔ میں نے کہا: تم سب مجھے کیوں دیکھ رہے ہو؟ لوگ اپنے ہاتھوں سے رانوں پر مار کر مجھے خاموش کرنے لگے تو میں خاموش ہو گیا۔ جب رسول اللہ ﷺ نے نماز مکمل کی تو آپ ﷺ نے مجھے نرمی سے سمجھایا۔ اللہ کی قسم، میں نے آپ ﷺ سے بہتر معلم نہ پہلے دیکھا تھا نہ بعد میں۔ آپ ﷺ نے نہ مجھے ڈانٹا، نہ مارا اور نہ برا کہا۔ آپ ﷺ نے فرمایا کہ نماز میں عام لوگوں کی گفتگو درست نہیں؛ نماز میں اللہ کی تسبیح، تکبیر اور قرآن کی تلاوت ہوتی ہے۔ پھر میں نے عرض کیا کہ میں ابھی حال ہی میں جاہلیت سے اسلام میں آیا ہوں اور ہمارے کچھ لوگ کاہنوں کے پاس جاتے ہیں۔ آپ ﷺ نے فرمایا کہ ان کے پاس نہ جاؤ۔ میں نے پوچھا کہ کچھ لوگ بدشگونی بھی لیتے ہیں؟ آپ ﷺ نے سمجھایا کہ ایسے خیالات دل میں آ سکتے ہیں لیکن انہیں اپنے کام سے روکنا نہیں چاہیے۔",
    "source": "Riyad as-Salihin 700",
    "grade": "Sahih — Muslim",
    "url": "https://sunnah.com/riyadussalihin:700"
  },
  {
    "id": 11,
    "narrator": "Hazrat Irbad bin Sariyah رضي الله عنه se riwayat hai:",
    "arabic": "وعن العرباض بن سارية رضي الله عنه قال‏:‏ وعظنا رسول الله موعظة وجلت منها القلوب، وذرفت منها العيون وذكر الحديث وقد سبق بكماله في باب الأمر بالمحافظة على السنة، وذكرنا أن الترمذي قال‏:‏ ‏(‏‏(‏إنه حديث حسن صحيح‏)‏‏)‏‏.‏",
    "english": "Irbad bin Sariyah reported: The Messenger of Allah ﷺ once delivered such an effective admonition that our hearts trembled and our eyes shed tears. A man said, “O Messenger of Allah, it seems like a farewell admonition, so advise us.” He ﷺ said: “I advise you to fear Allah, and to listen and obey, even if a slave is appointed as your leader. Those of you who live after me will see much disagreement. So hold firmly to my Sunnah and the Sunnah of the rightly guided Caliphs. Hold fast to it. Beware of newly introduced matters in religion, for every religious innovation is misguidance.”",
    "romanUrdu": "Hazrat Irbad bin Sariyah رضي الله عنه bayan karte hain ke ek din Rasulullah ﷺ ne humein aisi pur-asar naseehat farmayi ke hamare dil laraz gaye aur aankhon se aansu behne lage. Ek shakhs ne arz kiya: Ya Rasulullah ﷺ! Yeh to rukhsati ki naseehat maloom hoti hai, humein kuch wasiyyat farma dijiye. Aap ﷺ ne farmaya: Main tumhein Allah se darte rehne aur apne ameer ki baat sunne aur uski ita’at karne ki wasiyyat karta hoon, chahe tum par koi ghulam hi ameer muqarrar kar diya jaye. Tum mein se jo mere baad zinda rahega woh bahut ikhtilaf dekhega. Isliye meri Sunnat aur hidayat yafta Khulafa-e-Rashideen ki Sunnat ko mazbooti se pakadna. Use mazbooti se thaam lena. Deen mein nayi nikali hui baton se bachna, kyunki har bid’at gumrahi hai.",
    "urdu": "حضرت عرباض بن ساریہ رضی اللہ عنہ بیان کرتے ہیں کہ ایک دن رسول اللہ ﷺ نے ہمیں ایسی مؤثر نصیحت فرمائی کہ ہمارے دل کانپ اٹھے اور آنکھوں سے آنسو بہنے لگے۔ ایک شخص نے عرض کیا: یا رسول اللہ ﷺ! یہ تو رخصتی کی نصیحت معلوم ہوتی ہے، ہمیں کچھ وصیت فرما دیجیے۔ آپ ﷺ نے فرمایا: میں تمہیں اللہ سے ڈرتے رہنے اور اپنے امیر کی بات سننے اور اس کی اطاعت کرنے کی وصیت کرتا ہوں، چاہے تم پر کوئی غلام ہی امیر مقرر کر دیا جائے۔ تم میں سے جو میرے بعد زندہ رہے گا وہ بہت اختلاف دیکھے گا۔ لہٰذا میری سنت اور ہدایت یافتہ خلفائے راشدین کی سنت کو مضبوطی سے پکڑنا۔ اسے مضبوطی سے تھامے رکھنا۔ دین میں نئی نکالی ہوئی باتوں سے بچنا، کیونکہ ہر بدعت گمراہی ہے۔",
    "source": "Riyad as-Salihin 701",
    "grade": "Hasan Sahih — Jami at-Tirmidhi (as noted by Imam an-Nawawi)",
    "url": "https://sunnah.com/riyadussalihin:701"
  },
  {
    "id": 12,
    "narrator": "Abu Malik al-Ash'ari رضي الله عنه se riwayat hai",
    "arabic": "قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم ‏الطُّهُورُ شَطْرُ الإِيمَانِ",
    "english": "The Messenger of Allah ﷺ said: Purification is half of faith.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Taharat aadhe iman ke barabar hai.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: طہارت آدھے ایمان کے برابر ہے۔",
    "source": "Sahih Muslim 223",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:223"
  },
  {
    "id": 13,
    "narrator": "Abu Dharr رضي الله عنه se riwayat hai",
    "arabic": "لَا تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ",
    "english": "The Prophet ﷺ said: Do not consider any good deed insignificant, even if it is just meeting your brother with a cheerful face.",
    "romanUrdu": "Nabi ﷺ ne farmaya: Kisi bhi neki ko chhota na samjho, chahe apne bhai se khush-akhlaqi ke saath milna hi kyun na ho.",
    "urdu": "نبی ﷺ نے فرمایا: کسی بھی نیکی کو چھوٹا نہ سمجھو، چاہے اپنے بھائی سے خوش اخلاقی کے ساتھ ملنا ہی کیوں نہ ہو۔",
    "source": "Riyad as-Salihin 121 (Sahih Muslim)",
    "grade": "Sahih",
    "url": "https://sunnah.com/riyadussalihin:121"
  },
  {
    "id": 14,
    "narrator": "Aishah رضي الله عنها se riwayat hai",
    "arabic": "سَدِّدُوا وَقَارِبُوا، وَاعْلَمُوا أَنْ لَنْ يُدْخِلَ أَحَدَكُمْ عَمَلُهُ الْجَنَّةَ، وَأَنَّ أَحَبَّ الْأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ",
    "english": "The Messenger of Allah ﷺ said: Do good deeds properly and moderately. The most beloved deeds to Allah are those done regularly, even if they are few.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Nek aamaal durust tareeqe se aur darmiyani taur par karo. Allah ko sabse zyada pasand woh amal hain jo hamesha kiye jaate hain, chahe woh thode hi kyun na hon.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: نیک اعمال درست طریقے سے اور درمیانی طور پر کرو۔ اللہ کو سب سے زیادہ پسند وہ اعمال ہیں جو ہمیشہ کیے جاتے ہیں، چاہے وہ تھوڑے ہی کیوں نہ ہوں۔",
    "source": "Sahih al-Bukhari 6464",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6464"
  },
  {
    "id": 15,
    "narrator": "Abdullah bin Amr رضي الله عنهما se riwayat hai",
    "arabic": "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ",
    "english": "The Messenger of Allah ﷺ said: The merciful are shown mercy by the Most Merciful. Show mercy to those on earth, and the One above the heavens will show mercy to you.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Reham karne walon par Rahman reham farmata hai. Zameen walon par reham karo, Aasmaan wala tum par reham farmayega.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: رحم کرنے والوں پر رحمن رحم فرماتا ہے۔ زمین والوں پر رحم کرو، آسمان والا تم پر رحم فرمائے گا۔",
    "source": "Jami at-Tirmidhi 1924",
    "grade": "Hasan Sahih",
    "url": "https://sunnah.com/tirmidhi:1924"
  },
  {
    "id": 16,
    "narrator": "Jarir bin Abdullah رضي الله عنه se riwayat hai",
    "arabic": "مَنْ لَا يَرْحَمُ النَّاسَ لَا يَرْحَمْهُ اللَّهُ",
    "english": "The Messenger of Allah ﷺ said: Whoever does not show mercy to people will not be shown mercy by Allah.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Jo logon par reham nahi karta, Allah us par reham nahi farmata.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: جو لوگوں پر رحم نہیں کرتا، اللہ اس پر رحم نہیں فرماتا۔",
    "source": "Sahih al-Bukhari 6013",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6013"
  },
  {
    "id": 17,
    "narrator": "Hazrat Abdullah ibn Umar رضي الله عنهما se riwayat hai:",
    "arabic": "وعن عبد الله بن عمر رضي الله عنهما أن عمر رضي الله عنه حين تأيمت بنته حفصة قال‏:‏ لقيت عثمان بن عفان رضي الله عنه ، فعرضت عليه حفصة فقلت‏:‏ إن شئت أنكحتك حفصة بنت عمر‏؟‏ قال‏:‏ سأنظر في أمري‏.‏ فلبثت ليالي، ثم لقيني فقال ‎‏:‏ قد بدا لي أن لا أتزوج يومي هذا‏.‏ فلقيت أبا بكر الصديق رضي الله عنه، فلم يرجع إلى شيئاً‏!‏ فكنت عليه أوجد مني على عثمان، فلبثت ليالي، ثم خطبها النبي صلى الله عليه وسلم، فأنكحتها إياه‏.‏ فلقيني أبو بكر فقال‏:‏ لعلك وجدت حين عرضت على حفصة فلم أرجع إليك شيئاً‏؟‏ فقلت‏:‏ نعم‏.‏ قال‏:‏ فإنه لم يمنعني أن أرجع إليك فيما عرضت على إلا أني كنت علمت أن النبي صلى الله عليه وسلم ذكرها، فلم أكن لأفشي سر رسول الله صلى الله عليه وسلم، ولوتركها النبى صلى الله عليه وسلم لقبلتها ‏.‏",
    "english": "Abdullah bin Umar reported that when Hafsah became a widow, Umar offered her in marriage to Uthman. Uthman said he would consider it, but after a few days declined. Umar then offered her to Abu Bakr, who remained silent and gave no answer. Umar felt more upset with Abu Bakr than he had with Uthman. A few days later, the Prophet ﷺ asked for Hafsah’s hand, and Umar married her to him. Later Abu Bakr explained that he had known the Prophet ﷺ had mentioned Hafsah, and he did not want to disclose the Prophet’s secret. He added that had the Prophet ﷺ not married her, he would have gladly accepted her.",
    "romanUrdu": "Hazrat Abdullah ibn Umar رضي الله عنهما bayan karte hain ke jab Hazrat Hafsah رضي الله عنها bewa ho gayin, to unke walid Hazrat Umar رضي الله عنه ne Hazrat Uthman رضي الله عنه ko unse nikah ki peshkash ki. Hazrat Uthman رضي الله عنه ne kuch waqt sochne ke baad filhaal nikah se inkar kar diya. Phir Hazrat Umar رضي الله عنه ne Hazrat Abu Bakr رضي الله عنه ko peshkash ki, lekin unhone koi jawab nahi diya. Is baat par Hazrat Umar رضي الله عنه ko ranj hua. Kuch din baad Rasulullah ﷺ ne Hazrat Hafsah رضي الله عنها ke liye paigham bheja aur Hazrat Umar رضي الله عنه ne unka nikah Aap ﷺ se kar diya. Baad mein Hazrat Abu Bakr رضي الله عنه ne bataya ke unhein maloom tha Rasulullah ﷺ ne Hazrat Hafsah رضي الله عنها ka zikr farmaya hai, isliye woh Aap ﷺ ka raaz zahir nahi karna chahte the. Unhone kaha ke agar Rasulullah ﷺ unse nikah na karte to woh zaroor is peshkash ko qabool kar lete.",
    "urdu": "حضرت عبداللہ بن عمر رضی اللہ عنہما بیان کرتے ہیں کہ جب حضرت حفصہ رضی اللہ عنہا بیوہ ہوئیں تو ان کے والد حضرت عمر رضی اللہ عنہ نے حضرت عثمان رضی اللہ عنہ کو ان سے نکاح کی پیشکش کی۔ حضرت عثمان رضی اللہ عنہ نے کچھ دن سوچنے کے بعد فی الحال نکاح سے انکار کر دیا۔ پھر حضرت عمر رضی اللہ عنہ نے حضرت ابوبکر رضی اللہ عنہ کو پیشکش کی لیکن انہوں نے کوئی جواب نہ دیا۔ اس بات پر حضرت عمر رضی اللہ عنہ کو رنج ہوا۔ چند دن بعد رسول اللہ ﷺ نے حضرت حفصہ رضی اللہ عنہا کے لیے پیغام بھیجا اور حضرت عمر رضی اللہ عنہ نے ان کا نکاح آپ ﷺ سے کر دیا۔ بعد میں حضرت ابوبکر رضی اللہ عنہ نے بتایا کہ انہیں معلوم تھا رسول اللہ ﷺ نے حضرت حفصہ رضی اللہ عنہا کا ذکر فرمایا ہے، اس لیے وہ آپ ﷺ کا راز ظاہر نہیں کرنا چاہتے تھے۔ انہوں نے کہا کہ اگر رسول اللہ ﷺ ان سے نکاح نہ کرتے تو وہ اس پیشکش کو ضرور قبول کر لیتے۔",
    "source": "Riyad as-Salihin 685",
    "grade": "Sahih — Al-Bukhari",
    "url": "https://sunnah.com/riyadussalihin:685"
  },

  {
    "id": 18,
    "narrator": "Abu Hurairah رضي الله عنه se riwayat hai",
    "arabic": "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ، احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ، وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ",
    "english": "The strong believer is better and more beloved to Allah than the weak believer, although there is good in both. Strive for what benefits you, seek Allah's help, and do not give up. If something happens to you, do not say, 'If only I had done this, it would have happened differently.' Rather say, 'Allah has decreed it, and whatever He willed, He did.'",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Taqatwar Momin Allah ke nazdeek kamzor Momin se behtar aur zyada mehboob hai, aur dono mein bhalai hai. Jo cheez tumhein faida de uski koshish karo, Allah se madad maango aur himmat mat haaro. Agar tumhein koi pareshani pahunche to yeh na kaho ke agar main aisa karta to aisa ho jata, balki kaho: Allah ki taqdeer thi aur Usne jo chaha woh kiya.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: طاقتور مومن اللہ کے نزدیک کمزور مومن سے بہتر اور زیادہ محبوب ہے، اور دونوں میں بھلائی ہے۔ جو چیز تمہیں فائدہ دے اس کی کوشش کرو، اللہ سے مدد مانگو اور ہمت نہ ہارو۔ اگر تمہیں کوئی پریشانی پہنچے تو یہ نہ کہو کہ اگر میں ایسا کرتا تو ایسا ہو جاتا، بلکہ کہو: اللہ کی تقدیر تھی اور اس نے جو چاہا وہ کیا۔",
    "source": "Sahih Muslim 2664",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2664"
  },
  {
    "id": 19,
    "narrator": "Nu'man bin Bashir رضي الله عنه se riwayat hai",
    "arabic": "مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ، إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى",
    "english": "The example of the believers in their mutual love, mercy and compassion is like that of one body. When one part of the body suffers, the whole body responds with sleeplessness and fever.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Mominon ki aapas ki mohabbat, rehamdili aur hamdardi ki misaal ek jism ki tarah hai. Jab jism ka koi ek hissa takleef mein hota hai to poora jism bechaini aur bukhar ke zariye us takleef mein shareek hota hai.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: مومنوں کی آپس کی محبت، رحم دلی اور ہمدردی کی مثال ایک جسم کی طرح ہے۔ جب جسم کا کوئی ایک حصہ تکلیف میں ہوتا ہے تو پورا جسم بے چینی اور بخار کے ذریعے اس تکلیف میں شریک ہوتا ہے۔",
    "source": "Sahih Muslim 2586a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2586a"
  },
  {
    "id": 20,
    "narrator": "Abu Saeed al-Khudri رضي الله عنه and Abu Hurairah رضي الله عنه se riwayat hai",
    "arabic": "مَا يُصِيبُ الْمُؤْمِنَ مِنْ وَصَبٍ وَلَا نَصَبٍ وَلَا سَقَمٍ وَلَا حَزَنٍ حَتَّى الْهَمِّ يُهِمُّهُ إِلَّا كُفِّرَ بِهِ مِنْ سَيِّئَاتِهِ",
    "english": "The Messenger of Allah ﷺ said: No fatigue, illness, sorrow, sadness or worry afflicts a believer, not even the prick of a thorn, except that Allah expiates some of his sins because of it.",
    "romanUrdu": "Abu Saeed aur Abu Hurairah رضي الله عنهما se riwayat hai ke Rasulullah ﷺ ne farmaya: Momin ko jo bhi thakan, takleef, bimari, gham ya pareshani pahunchti hai, hatta ke kaanta chubhne tak ki takleef, Allah uske zariye uske kuch gunah maaf farma deta hai.",
    "urdu": "ابو سعید اور ابو ہریرہ رضي الله عنهما سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: مومن کو جو بھی تھکن، تکلیف، بیماری، غم یا پریشانی پہنچتی ہے، یہاں تک کہ کانٹا چبھنے کی تکلیف، اللہ اس کے ذریعے اس کے کچھ گناہ معاف فرما دیتا ہے۔",
    "source": "Sahih Muslim 2573",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2573"
  },
  {
    "id": 21,
    "narrator": "Abdullah bin Amr رضي الله عنهما se riwayat hai",
    "arabic": "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالْمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللَّهُ عَنْهُ",
    "english": "The Messenger of Allah ﷺ said: A Muslim is the one from whose tongue and hand other Muslims are safe, and a Muhajir is the one who abandons what Allah has forbidden.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Musalman woh hai jiski zubaan aur haath se doosre Musalman mehfooz rahen. Aur Muhajir woh hai jo un cheezon ko chhod de jinse Allah ne mana farmaya hai.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں۔ اور مہاجر وہ ہے جو ان چیزوں کو چھوڑ دے جن سے اللہ نے منع فرمایا ہے۔",
    "source": "Sahih al-Bukhari 10",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:10"
  },
  {
    "id": 22,
    "narrator": "Hazrat Shaqiq bin Salamah رضي الله عنه se riwayat hai:",
    "arabic": "عن أبى وائل شقيق بن سلمة قال‏:‏ كان ابن مسعود رضي الله عنه يذكرنا في كل خميس، فقال له رجل‏:‏ يا أبا عبد الرحمن، لوددت أنك ذكرتنا كل يوم، فقال‏:‏ أما إنه يمنعني من ذلك أني أكره أن أملكم وإني أتخولكم بالموعظة، كما كان رسول الله صلى الله عليه وسلم يتخولنا بها مخافة السآمة علينا‏.‏",
    "english": "Shaqiq bin Salamah reported: Ibn Masud used to preach to us every Thursday. A man said to him, “O Abu Abdur-Rahman, I wish you would remind us every day.” Ibn Masud replied that what prevented him was his dislike of tiring them. He chose suitable times to advise them, just as the Messenger of Allah ﷺ used to choose suitable times for preaching to them, fearing that they might become bored.",
    "romanUrdu": "Hazrat Shaqiq bin Salamah رضي الله عنه bayan karte hain ke Hazrat Abdullah ibn Masud رضي الله عنه har Jumerat ko humein naseehat farmaya karte the. Ek shakhs ne kaha: Ae Abu Abdur-Rahman! Meri khwahish hai ke aap humein har roz naseehat kiya karein. Hazrat Ibn Masud رضي الله عنه ne jawab diya ke mujhe is baat se rokti hai ke main tumhein uktaana nahi chahta. Main tumhare liye naseehat ka munasib waqt chunta hoon, bilkul usi tarah jaise Rasulullah ﷺ hamare liye munasib waqt chuna karte the, taake hum bore na hon.",
    "urdu": "حضرت شقیق بن سلمہ رضی اللہ عنہ بیان کرتے ہیں کہ حضرت عبداللہ بن مسعود رضی اللہ عنہ ہر جمعرات کو ہمیں نصیحت فرمایا کرتے تھے۔ ایک شخص نے کہا: اے ابو عبدالرحمن! میری خواہش ہے کہ آپ ہمیں ہر روز نصیحت کیا کریں۔ حضرت ابن مسعود رضی اللہ عنہ نے جواب دیا کہ مجھے اس بات سے روکتی ہے کہ میں تمہیں اکتا نا نہیں چاہتا۔ میں تمہارے لیے نصیحت کا مناسب وقت چنتا ہوں، بالکل اسی طرح جیسے رسول اللہ ﷺ ہمارے لیے مناسب وقت چنا کرتے تھے، تاکہ ہم اکتا نہ جائیں۔",
    "source": "Riyad as-Salihin 698",
    "grade": "Sahih — Muttafaqun alayh (Bukhari and Muslim)",
    "url": "https://sunnah.com/riyadussalihin:698"
  },

  {
    "id": 23,
    "narrator": "Abu Hurairah رضي الله عنه se riwayat hai",
    "arabic": "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالْآخِرَةِ، وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ فِي الدُّنْيَا وَالْآخِرَةِ، وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ",
    "english": "The Messenger of Allah ﷺ said: Whoever relieves a believer of a hardship in this world, Allah will relieve him of a hardship on the Day of Resurrection. Whoever makes things easy for someone in difficulty, Allah will make things easy for him in this world and the Hereafter. Whoever conceals the faults of a Muslim, Allah will conceal his faults. Allah continues to help His servant as long as the servant helps his brother.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Jo shakhs kisi Momin ki duniya ki pareshaniyon mein se koi pareshani door karega, Allah Qiyamat ke din uski pareshaniyon mein se ek pareshani door farmayega. Jo kisi tangdast ke liye aasani paida karega, Allah uske liye duniya aur Aakhirat mein aasani paida farmayega. Jo kisi Musalman ke aib chhupayega, Allah duniya aur Aakhirat mein uske aib chhupayega. Allah bande ki madad mein rehta hai jab tak banda apne bhai ki madad mein rehta hai.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: جو شخص کسی مومن کی دنیا کی پریشانیوں میں سے کوئی پریشانی دور کرے گا، اللہ قیامت کے دن اس کی پریشانیوں میں سے ایک پریشانی دور فرمائے گا۔ جو کسی تنگ دست کے لیے آسانی پیدا کرے گا، اللہ اس کے لیے دنیا اور آخرت میں آسانی پیدا فرمائے گا۔ جو کسی مسلمان کے عیب چھپائے گا، اللہ دنیا اور آخرت میں اس کے عیب چھپائے گا۔ اللہ بندے کی مدد میں رہتا ہے جب تک بندہ اپنے بھائی کی مدد میں رہتا ہے۔",
    "source": "Sahih Muslim 2699",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2699"
  },
  {
    "id": 24,
    "narrator": "Anas bin Malik رضي الله عنه se riwayat hai",
    "arabic": "يَسِّرُوا وَلَا تُعَسِّرُوا، وَسَكِّنُوا وَلَا تُنَفِّرُوا",
    "english": "The Prophet ﷺ said: Make things easy and do not make them difficult. Bring people calm and do not drive them away.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Aasani paida karo aur mushkil na banao. Logon ko sukoon do aur unhein nafrat dilakar door na karo.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: آسانی پیدا کرو اور مشکل نہ بناؤ۔ لوگوں کو سکون دو اور انہیں نفرت دلا کر دور نہ کرو۔",
    "source": "Al-Adab Al-Mufrad 473",
    "grade": "Sahih (Al-Albani)",
    "url": "https://sunnah.com/adab:473"
  },
  {
    "id": 25,
    "narrator": "Aishah رضي الله عنها se riwayat hai",
    "arabic": "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي",
    "english": "The Messenger of Allah ﷺ said: The best of you are those who are best to their families, and I am the best of you to my family.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Tum mein sabse behtar woh hai jo apne ghar walon ke liye sabse behtar ho. Aur main apne ghar walon ke liye tum sabse zyada behtar hoon.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: تم میں سب سے بہتر وہ ہے جو اپنے گھر والوں کے لیے سب سے بہتر ہو۔ اور میں اپنے گھر والوں کے لیے تم سب سے زیادہ بہتر ہوں۔",
    "source": "Jami at-Tirmidhi 3895",
    "grade": "Hasan Sahih",
    "url": "https://sunnah.com/tirmidhi:3895"
  },
  {
    "id": 26,
    "narrator": "Abu Dharr رضي الله عنه and Mu'adh bin Jabal رضي الله عنه se riwayat hai",
    "arabic": "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ",
    "english": "The Messenger of Allah ﷺ said: Fear Allah wherever you are. Follow a bad deed with a good deed, and it will erase it. And treat people with good manners.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Tum jahan bhi ho Allah se darte raho. Agar tumse koi burai ho jaye to uske baad neki karo, woh neki us burai ko mita degi. Aur logon ke saath achhe akhlaq se pesh aao.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: تم جہاں بھی ہو اللہ سے ڈرتے رہو۔ اگر تم سے کوئی برائی ہو جائے تو اس کے بعد نیکی کرو، وہ نیکی اس برائی کو مٹا دے گی۔ اور لوگوں کے ساتھ اچھے اخلاق سے پیش آؤ۔",
    "source": "Jami at-Tirmidhi 1987",
    "grade": "Hasan",
    "url": "https://sunnah.com/tirmidhi:1987"
  },
  {
    "id": 27,
    "narrator": "Abu Hurairah رضي الله عنه se riwayat hai",
    "arabic": "مَنْ سَلَكَ طَرِيقًا يَطْلُبُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ، وَمَنْ أَبْطَأَ بِهِ عَمَلُهُ لَمْ يُسْرِعْ بِهِ نَسَبُهُ",
    "english": "The Messenger of Allah ﷺ said: Whoever follows a path seeking knowledge, Allah will make a path to Paradise easy for him. And whoever is held back by his deeds, his lineage will not make him advance.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Jo shakhs ilm hasil karne ke liye kisi raaste par chalta hai, Allah uske liye Jannat ka raasta aasaan farma deta hai. Aur jiske aamaal use peeche kar dein, uska khandaan use aage nahi badha sakta.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: جو شخص علم حاصل کرنے کے لیے کسی راستے پر چلتا ہے، اللہ اس کے لیے جنت کا راستہ آسان فرما دیتا ہے۔ اور جس کے اعمال اسے پیچھے کر دیں، اس کا خاندان اسے آگے نہیں بڑھا سکتا۔",
    "source": "Sunan Abi Dawud 3643",
    "grade": "Sahih (Al-Albani)",
    "url": "https://sunnah.com/abudawud:3643"
  },
  {
    "id": 28,
    "narrator": "Uthman bin Affan رضي الله عنه se riwayat hai",
    "arabic": "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    "english": "The Messenger of Allah ﷺ said: The best among you are those who learn the Quran and teach it.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Tum mein sabse behtar woh log hain jo Quran seekhte hain aur doosron ko sikhate hain.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: تم میں سب سے بہتر وہ لوگ ہیں جو قرآن سیکھتے ہیں اور دوسروں کو سکھاتے ہیں۔",
    "source": "Sahih al-Bukhari 5027",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:5027"
  },
  {
    "id": 29,
    "narrator": "Abdullah bin Amr رضي الله عنهما se riwayat hai:",
    "arabic": "إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا",
    "english": "The Messenger of Allah ﷺ said: The best among you are those who have the best manners and character.",
    "romanUrdu": "Abdullah bin Amr رضي الله عنهما se riwayat hai ke Rasulullah ﷺ farmaya karte the: Tum mein behtareen woh log hain jinke akhlaq sabse achhe hain.",
    "urdu": "عبداللہ بن عمرو رضي الله عنهما سے روایت ہے کہ رسول اللہ ﷺ فرمایا کرتے تھے: تم میں بہترین وہ لوگ ہیں جن کے اخلاق سب سے اچھے ہیں۔",
    "source": "Sahih al-Bukhari 6035",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6035"
  },
  {
    "id": 30,
    "narrator": "Abu Saeed al-Khudri رضي الله عنه se riwayat hai:",
    "arabic": "وَمَنْ يَتَصَبَّرْ يُصَبِّرْهُ اللَّهُ، وَمَا أُعْطِيَ أَحَدٌ عَطَاءً خَيْرًا وَأَوْسَعَ مِنَ الصَّبْرِ",
    "english": "The Messenger of Allah ﷺ said: Whoever strives to be patient, Allah will grant him patience. No one has been given a gift better and more abundant than patience.",
    "romanUrdu": "Abu Saeed al-Khudri رضي الله عنه se riwayat hai ke Rasulullah ﷺ ne farmaya: Jo shakhs sabr karne ki koshish karta hai, Allah use sabr ata farmata hai. Kisi insaan ko sabr se behtar aur zyada wasee koi nemat nahi di gayi.",
    "urdu": "ابو سعید خدری رضي الله عنه سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: جو شخص صبر کرنے کی کوشش کرتا ہے، اللہ اسے صبر عطا فرماتا ہے۔ کسی انسان کو صبر سے بہتر اور زیادہ وسیع کوئی نعمت نہیں دی گئی۔",
    "source": "Sahih al-Bukhari 1469",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:1469"
  },
  {
    "id": 31,
    "narrator": "Abu Musa al-Ashari رضي الله عنه se riwayat hai:",
    "arabic": "لَيْسَ أَحَدٌ أَوْ لَيْسَ شَيْءٌ أَصْبَرَ عَلَى أَذًى سَمِعَهُ مِنَ اللَّهِ، إِنَّهُمْ لَيَدْعُونَ لَهُ وَلَدًا، ثُمَّ يُعَافِيهِمْ وَيَرْزُقُهُمْ",
    "english": "The Prophet ﷺ said: No one is more patient than Allah against the harmful things He hears. People attribute a child to Him, yet He continues to grant them well-being and provide for them.",
    "romanUrdu": "Abu Musa al-Ashari رضي الله عنه se riwayat hai ke Nabi ﷺ ne farmaya: Allah se zyada sabr karne wala koi nahi, jabke Woh logon ki takleef-deh baatein sunta hai. Log Uske liye aulaad ka daawa karte hain, phir bhi Woh unhein sehat aur rizq ata farmata hai.",
    "urdu": "ابو موسیٰ اشعری رضي الله عنه سے روایت ہے کہ نبی ﷺ نے فرمایا: اللہ سے زیادہ صبر کرنے والا کوئی نہیں، حالانکہ وہ لوگوں کی تکلیف دہ باتیں سنتا ہے۔ لوگ اس کے لیے اولاد کا دعویٰ کرتے ہیں، پھر بھی وہ انہیں صحت اور رزق عطا فرماتا ہے۔",
    "source": "Sahih al-Bukhari 6099",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6099"
  },
  {
    "id": 32,
    "narrator": "Ibn Abbas رضي الله عنهما se riwayat hai:",
    "arabic": "كَانَ النَّبِيُّ صلى الله عليه وسلم أَجْوَدَ النَّاسِ، وَأَجْوَدُ مَا يَكُونُ فِي رَمَضَانَ حِينَ يَلْقَاهُ جِبْرِيلُ، وَكَانَ جِبْرِيلُ يَلْقَاهُ فِي كُلِّ لَيْلَةٍ مِنْ رَمَضَانَ فَيُدَارِسُهُ الْقُرْآنَ، فَلَرَسُولُ اللَّهِ صلى الله عليه وسلم أَجْوَدُ بِالْخَيْرِ مِنَ الرِّيحِ الْمُرْسَلَةِ",
    "english": "Ibn Abbas reported: The Prophet ﷺ was the most generous of all people, and he was even more generous during Ramadan when Jibril met him. Jibril would meet him every night of Ramadan and review the Quran with him. The Messenger of Allah ﷺ was more generous in doing good than the fast blowing wind.",
    "romanUrdu": "Ibn Abbas رضي الله عنهما se riwayat hai: Nabi ﷺ sab logon se zyada sakhi the. Ramadan mein jab Jibril عليه السلام Aap ﷺ se milte to Aap ﷺ aur bhi zyada sakhi ho jaate. Jibril عليه السلام Ramadan ki har raat Aap ﷺ se milte aur Quran ka daur karte. Aap ﷺ neki karne mein tez chalne wali hawa se bhi zyada sakhi the.",
    "urdu": "ابن عباس رضي الله عنهما سے روایت ہے: نبی ﷺ تمام لوگوں سے زیادہ سخی تھے۔ رمضان میں جب جبریل عليه السلام آپ ﷺ سے ملتے تو آپ ﷺ اور بھی زیادہ سخی ہو جاتے۔ جبریل عليه السلام رمضان کی ہر رات آپ ﷺ سے ملتے اور قرآن کا دور کرتے۔ آپ ﷺ نیکی کرنے میں تیز چلنے والی ہوا سے بھی زیادہ سخی تھے۔",
    "source": "Sahih al-Bukhari 3554",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:3554"
  },

  {
    "id": 33,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ أَوْ عِلْمٍ يُنْتَفَعُ بِهِ أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    "english": "When a person dies, his deeds come to an end except for three: ongoing charity, knowledge that benefits others, or a righteous child who prays for him.",
    "romanUrdu": "Jab insaan wafat pa jata hai to uske aamaal ka silsila khatam ho jata hai siwaye teen cheezon ke: sadaqah jariyah, aisa ilm jisse log faida uthayein, ya nek aulaad jo uske liye dua kare.",
    "urdu": "جب انسان وفات پا جاتا ہے تو اس کے اعمال کا سلسلہ ختم ہو جاتا ہے سوائے تین چیزوں کے: صدقہ جاریہ، ایسا علم جس سے لوگ فائدہ اٹھائیں، یا نیک اولاد جو اس کے لیے دعا کرے۔",
    "source": "Sahih Muslim 1631",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:1631"
  },
  {
    "id": 34,
    "narrator": "Hazrat Abu Masud Al-Ansari رضي الله عنه se riwayat hai:",
    "arabic": "مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",
    "english": "Whoever guides someone towards a good deed will receive a reward similar to the reward of the person who performs it.",
    "romanUrdu": "Jo shakhs kisi ko neki ka rasta bataye, uske liye bhi utna hi ajr hai jitna us neki ko karne wale ke liye hai.",
    "urdu": "جو شخص کسی کو نیکی کا راستہ بتائے، اس کے لیے بھی اتنا ہی اجر ہے جتنا اس نیکی کو کرنے والے کے لیے ہے۔",
    "source": "Sahih Muslim 1893a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:1893a"
  },
  {
    "id": 35,
    "narrator": "Hazrat Abdullah ibn Masud رضي الله عنه se riwayat hai:",
    "arabic": "إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ وَإِنَّ الرَّجُلَ لَيَصْدُقُ حَتَّى يَكُونَ صِدِّيقًا وَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ",
    "english": "Truthfulness leads to righteousness, and righteousness leads to Paradise. A person continues to speak the truth until he is recorded as a truthful person. Lying leads to wickedness, and wickedness leads to the Fire.",
    "romanUrdu": "Sachai neki ki taraf le jati hai aur neki Jannat ki taraf le jati hai. Aadmi lagataar sach bolta rehta hai yahan tak ke Allah ke yahan sachcha likh diya jata hai. Aur jhoot burai ki taraf le jata hai aur burai Jahannam ki taraf le jati hai.",
    "urdu": "سچائی نیکی کی طرف لے جاتی ہے اور نیکی جنت کی طرف لے جاتی ہے۔ آدمی مسلسل سچ بولتا رہتا ہے یہاں تک کہ اللہ کے ہاں سچا لکھ دیا جاتا ہے۔ اور جھوٹ برائی کی طرف لے جاتا ہے اور برائی جہنم کی طرف لے جاتی ہے۔",
    "source": "Sahih al-Bukhari 6094",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6094"
  },
  {
    "id": 36,
    "narrator": "Hazrat Tamim Ad-Dari رضي الله عنه se riwayat hai:",
    "arabic": "الدِّينُ النَّصِيحَةُ قُلْنَا لِمَنْ قَالَ لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ",
    "english": "The religion is sincere advice. We asked: To whom? He replied: To Allah, His Book, His Messenger, the leaders of the Muslims, and their common people.",
    "romanUrdu": "Deen khair-khwahi ka naam hai. Humne arz kiya: Kis ke liye? Aap ﷺ ne farmaya: Allah ke liye, Uski Kitab ke liye, Uske Rasool ke liye, Musalmanon ke rehnumaon ke liye aur tamam Musalmanon ke liye.",
    "urdu": "دین خیر خواہی کا نام ہے۔ ہم نے عرض کیا: کس کے لیے؟ آپ ﷺ نے فرمایا: اللہ کے لیے، اس کی کتاب کے لیے، اس کے رسول کے لیے، مسلمانوں کے رہنماؤں کے لیے اور تمام مسلمانوں کے لیے۔",
    "source": "Sahih Muslim 55a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:55"
  },

  {
    "id": 37,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "كُلُّ سُلاَمَى مِنَ النَّاسِ عَلَيْهِ صَدَقَةٌ كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ، يَعْدِلُ بَيْنَ الاِثْنَيْنِ صَدَقَةٌ، وَيُعِينُ الرَّجُلَ عَلَى دَابَّتِهِ، فَيَحْمِلُ عَلَيْهَا، أَوْ يَرْفَعُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَكُلُّ خَطْوَةٍ يَخْطُوهَا إِلَى الصَّلاَةِ صَدَقَةٌ، وَيُمِيطُ الأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ",
    "english": "Every joint of a person must give charity each day the sun rises. Judging fairly between two people is charity. Helping someone with his riding animal is charity. A good word is charity, every step taken towards prayer is charity, and removing something harmful from the road is charity.",
    "romanUrdu": "Insaan ke jism ke har jod par har din sadqah wajib hota hai. Do logon ke darmiyan insaaf karna sadqah hai. Kisi shakhs ko uski sawari par madad dena sadqah hai. Achhi baat kehna sadqah hai, namaz ke liye uthaya gaya har qadam sadqah hai aur raste se takleef dene wali cheez hata dena bhi sadqah hai.",
    "urdu": "انسان کے جسم کے ہر جوڑ پر ہر دن صدقہ لازم ہوتا ہے۔ دو لوگوں کے درمیان انصاف کرنا صدقہ ہے۔ کسی شخص کو اس کی سواری پر مدد دینا صدقہ ہے۔ اچھی بات کہنا صدقہ ہے، نماز کے لیے اٹھایا گیا ہر قدم صدقہ ہے اور راستے سے تکلیف دینے والی چیز ہٹا دینا بھی صدقہ ہے۔",
    "source": "Sahih al-Bukhari 2989",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:2989"
  },
  {
    "id": 38,
    "narrator": "Hazrat Abdullah ibn Umar رضي الله عنهما se riwayat hai:",
    "arabic": "الْحَيَاءُ مِنَ الإِيمَانِ",
    "english": "Modesty is part of faith.",
    "romanUrdu": "Haya iman ka hissa hai.",
    "urdu": "حیا ایمان کا حصہ ہے۔",
    "source": "Sahih Muslim 36a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:36a"
  },
  {
    "id": 39,
    "narrator": "Hazrat Abdullah ibn Masud رضي الله عنه se riwayat hai:",
    "arabic": "لاَ يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ. قَالَ رَجُلٌ إِنَّ الرَّجُلَ يُحِبُّ أَنْ يَكُونَ ثَوْبُهُ حَسَنًا وَنَعْلُهُ حَسَنَةً. قَالَ إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ الْكِبْرُ بَطَرُ الْحَقِّ وَغَمْطُ النَّاسِ",
    "english": "No one who has even a mustard seed's weight of arrogance in his heart will enter Paradise. A man said: A person likes his clothes and shoes to be beautiful. The Prophet ﷺ replied: Allah is Beautiful and loves beauty. Arrogance means rejecting the truth and looking down on people.",
    "romanUrdu": "Jis shakhs ke dil mein rai ke dane ke barabar bhi takabbur hoga woh Jannat mein dakhil nahi hoga. Ek shakhs ne arz kiya: Insaan pasand karta hai ke uske kapde aur jootey achhe hon. Aap ﷺ ne farmaya: Beshak Allah khoobsurat hai aur khoobsurti ko pasand farmata hai. Takabbur haq ko thukrana aur logon ko haqeer samajhna hai.",
    "urdu": "جس شخص کے دل میں رائی کے دانے کے برابر بھی تکبر ہوگا وہ جنت میں داخل نہیں ہوگا۔ ایک شخص نے عرض کیا: انسان پسند کرتا ہے کہ اس کے کپڑے اور جوتے اچھے ہوں۔ آپ ﷺ نے فرمایا: بے شک اللہ خوبصورت ہے اور خوبصورتی کو پسند فرماتا ہے۔ تکبر حق کو ٹھکرانا اور لوگوں کو حقیر سمجھنا ہے۔",
    "source": "Sahih Muslim 91a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:91a"
  },
  {
    "id": 40,
    "narrator": "Hazrat Abu Barzah Al-Aslami رضي الله عنه se riwayat hai:",
    "arabic": "قُلْتُ يَا نَبِيَّ اللَّهِ عَلِّمْنِي شَيْئًا أَنْتَفِعُ بِهِ قَالَ اعْزِلِ الأَذَى عَنْ طَرِيقِ الْمُسْلِمِينَ",
    "english": "I said: O Prophet of Allah, teach me something from which I may benefit. He ﷺ said: Remove harmful things from the paths of the Muslims.",
    "romanUrdu": "Maine arz kiya: Aye Allah ke Nabi ﷺ! Mujhe koi aisi baat sikhaiye jisse main faida utha sakun. Aap ﷺ ne farmaya: Musalmanon ke raston se takleef dene wali cheez hata do.",
    "urdu": "میں نے عرض کیا: اے اللہ کے نبی ﷺ! مجھے کوئی ایسی بات سکھائیے جس سے میں فائدہ اٹھا سکوں۔ آپ ﷺ نے فرمایا: مسلمانوں کے راستوں سے تکلیف دینے والی چیز ہٹا دو۔",
    "source": "Sahih Muslim 2618a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2618a"
  }, {
    "id": 41,
    "narrator": "Hazrat Aishah رضي الله عنها se riwayat hai:",
    "arabic": "إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ وَيُعْطِي عَلَى الرِّفْقِ مَا لَا يُعْطِي عَلَى الْعُنْفِ وَمَا لَا يُعْطِي عَلَى مَا سِوَاهُ",
    "english": "Allah is Gentle and loves gentleness. He grants through gentleness what He does not grant through harshness, nor through anything else.",
    "romanUrdu": "Beshak Allah narmi farmane wala hai aur narmi ko pasand farmata hai. Woh narmi par woh ata farmata hai jo sakhti par aur kisi doosri cheez par ata nahi farmata.",
    "urdu": "بے شک اللہ نرمی فرمانے والا ہے اور نرمی کو پسند فرماتا ہے۔ وہ نرمی پر وہ عطا فرماتا ہے جو سختی پر اور کسی دوسری چیز پر عطا نہیں فرماتا۔",
    "source": "Sahih Muslim 2593",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2593"
  },

  {
    "id": 42,
    "narrator": "Hazrat Abu Musa Ashari رضي الله عنه se riwayat hai:",
    "arabic": "الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",
    "english": "A believer to another believer is like a building whose different parts strengthen one another.",
    "romanUrdu": "Ek momin doosre momin ke liye imarat ki tarah hai, jiska ek hissa doosre hisse ko mazboot karta hai.",
    "urdu": "ایک مومن دوسرے مومن کے لیے عمارت کی طرح ہے جس کا ایک حصہ دوسرے حصے کو مضبوط کرتا ہے۔",
    "source": "Sahih al-Bukhari 6026",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6026"
  },

  {
    "id": 43,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ",
    "english": "Charity does not decrease wealth. Whoever forgives another, Allah increases him in honor. And whoever humbles himself for Allah, Allah raises him in status.",
    "romanUrdu": "Sadqah dene se maal kam nahi hota. Jo shakhs maaf karta hai Allah uski izzat badhata hai. Aur jo Allah ke liye aajizi ikhtiyar karta hai Allah uska martaba buland farmata hai.",
    "urdu": "صدقہ دینے سے مال کم نہیں ہوتا۔ جو شخص معاف کرتا ہے اللہ اس کی عزت بڑھاتا ہے۔ اور جو اللہ کے لیے عاجزی اختیار کرتا ہے اللہ اس کا مرتبہ بلند فرماتا ہے۔",
    "source": "Sahih Muslim 2588",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2588"
  },

  {
    "id": 44,
    "narrator": "Hazrat Abu Darda رضي الله عنه se riwayat hai:",
    "arabic": "مَا شَيْءٌ أَثْقَلُ فِي مِيزَانِ الْمُؤْمِنِ يَوْمَ الْقِيَامَةِ مِنْ خُلُقٍ حَسَنٍ وَإِنَّ اللَّهَ لَيُبْغِضُ الْفَاحِشَ الْبَذِيءَ",
    "english": "Nothing is heavier on the believer's scale on the Day of Judgment than good character. And Allah dislikes the shameless and foul-mouthed person.",
    "romanUrdu": "Qayamat ke din momin ke mizaan mein achhe akhlaaq se zyada bhaari koi cheez nahi hogi. Aur beshak Allah behaya aur bad-zabaan shakhs ko napasand farmata hai.",
    "urdu": "قیامت کے دن مومن کے میزان میں اچھے اخلاق سے زیادہ بھاری کوئی چیز نہیں ہوگی۔ اور بے شک اللہ بےحیا اور بدزبان شخص کو ناپسند فرماتا ہے۔",
    "source": "Jami at-Tirmidhi 2002",
    "grade": "Hasan Sahih",
    "url": "https://sunnah.com/tirmidhi:2002"
  },
  {
    "id": 45,
    "narrator": "Hazrat Abu Ayyub Al-Ansari رضي الله عنه se riwayat hai:",
    "arabic": "تَعْبُدُ اللَّهَ وَلَا تُشْرِكُ بِهِ شَيْئًا وَتُقِيمُ الصَّلَاةَ وَتُؤْتِي الزَّكَاةَ وَتَصِلُ الرَّحِمَ",
    "english": "Worship Allah and do not associate anything with Him, establish prayer, give Zakat, and maintain the ties of kinship.",
    "romanUrdu": "Allah ki ibadat karo aur Uske saath kisi ko shareek na karo, namaz qayam karo, zakat do aur rishtedari ke taalluqaat joro.",
    "urdu": "اللہ کی عبادت کرو اور اس کے ساتھ کسی کو شریک نہ کرو، نماز قائم کرو، زکوٰۃ ادا کرو اور رشتہ داروں کے ساتھ تعلقات جوڑو۔",
    "source": "Sahih Muslim 14a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:14a"
  },
  {
    "id": 46,
    "narrator": "Hazrat Abu Shuraih Al-Ka'bi رضي الله عنه se riwayat hai:",
    "arabic": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ جَائِزَتُهُ يَوْمٌ وَلَيْلَةٌ وَالضِّيَافَةُ ثَلَاثَةُ أَيَّامٍ",
    "english": "Whoever believes in Allah and the Last Day should honor his guest. His special hospitality is for a day and a night, and hospitality in general is for three days.",
    "romanUrdu": "Jo Allah aur Aakhirat ke din par iman rakhta hai, use chahiye ke apne mehmaan ki izzat kare. Khaas mehmaan-nawazi ek din aur ek raat hai aur aam mehmaan-nawazi teen din hai.",
    "urdu": "جو اللہ اور آخرت کے دن پر ایمان رکھتا ہے اسے چاہیے کہ اپنے مہمان کی عزت کرے۔ خاص مہمان نوازی ایک دن اور ایک رات ہے اور عام مہمان نوازی تین دن ہے۔",
    "source": "Sahih al-Bukhari 6135",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6135"
  },
  {
    "id": 47,
    "narrator": "Hazrat Abdullah bin Amr رضي الله عنه se riwayat hai:",
    "arabic": "لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ وَلَكِنِ الْوَاصِلُ الَّذِي إِذَا قُطِعَتْ رَحِمُهُ وَصَلَهَا",
    "english": "The one who truly maintains family ties is not the one who merely returns kindness, but the one who continues to maintain ties even when his relatives cut them off.",
    "romanUrdu": "Asal rishtedari jorne wala woh nahi jo sirf badle mein rishta nibhaye, balki woh hai jo rishtedaaron ke rishta todne ke bawajood unse rishta jore rakhe.",
    "urdu": "اصل صلہ رحمی کرنے والا وہ نہیں جو صرف بدلے میں رشتہ نبھائے، بلکہ وہ ہے جو رشتہ داروں کے تعلق توڑنے کے باوجود ان سے تعلق جوڑے رکھے۔",
    "source": "Sahih al-Bukhari 5991",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:5991"
  },
  {
    "id": 48,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ ثَقِيلَتَانِ فِي الْمِيزَانِ حَبِيبَتَانِ إِلَى الرَّحْمَنِ سُبْحَانَ اللَّهِ الْعَظِيمِ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    "english": "There are two words that are light on the tongue, heavy on the scales, and beloved to the Most Merciful: SubhanAllahi Al-Azeem and SubhanAllahi wa bihamdihi.",
    "romanUrdu": "Do kalime aise hain jo zubaan par halke, Meezan mein bhaari aur Rahman ko bahut pasand hain: SubhanAllahi Al-Azeem aur SubhanAllahi wa bihamdihi.",
    "urdu": "دو کلمے ایسے ہیں جو زبان پر ہلکے، میزان میں بھاری اور رحمان کو بہت محبوب ہیں: سبحان اللہ العظیم اور سبحان اللہ وبحمدہ۔",
    "source": "Sahih al-Bukhari 6406",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6406"
  },
  {
    "id": 49,
    "narrator": "Hazrat Abu Musa Al-Ash'ari رضي الله عنه se riwayat hai:",
    "arabic": "الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا وَشَبَّكَ بَيْنَ أَصَابِعِهِ",
    "english": "A believer is like a building for another believer; each part strengthens the other. Then the Prophet ﷺ interlaced his fingers.",
    "romanUrdu": "Ek momin doosre momin ke liye imarat ki tarah hai, jiska ek hissa doosre hisse ko mazboot karta hai. Phir Nabi ﷺ ne apni ungliyon ko ek doosre mein daala.",
    "urdu": "ایک مومن دوسرے مومن کے لیے عمارت کی طرح ہے جس کا ایک حصہ دوسرے حصے کو مضبوط کرتا ہے۔ پھر نبی ﷺ نے اپنی انگلیوں کو ایک دوسرے میں داخل کیا۔",
    "source": "Sahih al-Bukhari 481",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:481"
  },
  {
    "id": 50,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ",
    "english": "Charity does not decrease wealth. Whoever forgives others, Allah increases his honor. And whoever humbles himself for Allah, Allah raises his status.",
    "romanUrdu": "Sadqa dene se maal kam nahi hota. Jo shakhs maaf karta hai, Allah uski izzat badha deta hai. Aur jo Allah ke liye aajizi ikhtiyar karta hai, Allah uska martaba buland kar deta hai.",
    "urdu": "صدقہ دینے سے مال کم نہیں ہوتا۔ جو شخص معاف کرتا ہے اللہ اس کی عزت بڑھا دیتا ہے۔ اور جو اللہ کے لیے عاجزی اختیار کرتا ہے اللہ اس کا مرتبہ بلند کر دیتا ہے۔",
    "source": "Sahih Muslim 2588",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2588"
  },
  {
    "id": 51,
    "narrator": "Hazrat Abu Darda رضي الله عنه se riwayat hai:",
    "arabic": "مَا مِنْ شَيْءٍ يُوضَعُ فِي الْمِيزَانِ أَثْقَلَ مِنْ حُسْنِ الْخُلُقِ وَإِنَّ صَاحِبَ حُسْنِ الْخُلُقِ لَيَبْلُغُ بِهِ دَرَجَةَ صَاحِبِ الصَّوْمِ وَالصَّلَاةِ",
    "english": "Nothing is heavier on the Scale than good character. A person with good character can reach the rank of one who regularly fasts and prays.",
    "romanUrdu": "Qayamat ke Meezan mein achhe akhlaaq se zyada bhaari koi cheez nahi hogi. Achhe akhlaaq wala shakhs apne akhlaaq ki wajah se rozay aur namaz mein mashghool rehne wale ka darja paa sakta hai.",
    "urdu": "قیامت کے میزان میں اچھے اخلاق سے زیادہ بھاری کوئی چیز نہیں ہوگی۔ اچھے اخلاق والا شخص اپنے اخلاق کی وجہ سے روزے اور نماز میں مشغول رہنے والے کا درجہ پا سکتا ہے۔",
    "source": "Jami at-Tirmidhi 2003",
    "grade": "Hasan (Darussalam)",
    "url": "https://sunnah.com/tirmidhi:2003"
  },
  {
    "id": 52,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "وَمَا تَقَرَّبَ إِلَيَّ عَبْدِي بِشَيْءٍ أَحَبَّ إِلَيَّ مِمَّا افْتَرَضْتُ عَلَيْهِ وَلَا يَزَالُ عَبْدِي يَتَقَرَّبُ إِلَيَّ بِالنَّوَافِلِ حَتَّى أُحِبَّهُ",
    "english": "Allah says: My servant does not draw near to Me with anything more beloved to Me than what I have made obligatory upon him. My servant continues to draw near to Me through voluntary deeds until I love him.",
    "romanUrdu": "Allah Ta'ala farmata hai: Mera banda jin cheezon ke zariye Mera qurb hasil karta hai unmein mujhe sabse zyada pasand woh hain jo Maine us par farz ki hain. Aur Mera banda nawafil ke zariye bhi Mera qurb hasil karta rehta hai yahan tak ke Main usse muhabbat karne lagta hoon.",
    "urdu": "اللہ تعالیٰ فرماتا ہے: میرا بندہ جن اعمال کے ذریعے میرا قرب حاصل کرتا ہے ان میں مجھے سب سے زیادہ محبوب وہ اعمال ہیں جو میں نے اس پر فرض کیے ہیں۔ اور میرا بندہ نوافل کے ذریعے بھی میرا قرب حاصل کرتا رہتا ہے یہاں تک کہ میں اس سے محبت کرنے لگتا ہوں۔",
    "source": "Sahih al-Bukhari 6502",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6502"
  },
  {
    "id": 53,
    "narrator": "Hazrat Abdullah bin Umar رضي الله عنهما se riwayat hai:",
    "arabic": "كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ",
    "english": "The Messenger of Allah ﷺ said: Be in this world as if you were a stranger or a traveller.",
    "romanUrdu": "Duniya mein is tarah raho jaise tum ek ajnabi ho ya raaste se guzarne wale musafir ho.",
    "urdu": "دنیا میں اس طرح رہو جیسے تم ایک اجنبی ہو یا راستے سے گزرنے والے مسافر ہو۔",
    "source": "Sahih al-Bukhari 6416",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6416"
  },
  {
    "id": 54,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "لَنْ يُدْخِلَ أَحَدًا عَمَلُهُ الْجَنَّةَ",
    "english": "The Messenger of Allah ﷺ said: No one's deeds alone will make him enter Paradise. The Companions asked, 'Not even you, O Messenger of Allah?' He replied, 'Not even me, unless Allah covers me with His grace and mercy.' He then advised them to remain moderate and do what they are able to do.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Kisi ko bhi uske aamaal akele Jannat mein dakhil nahi karenge. Sahaba رضي الله عنهم ne arz kiya: Kya aap bhi nahi? Aap ﷺ ne farmaya: Main bhi nahi, jab tak Allah mujhe apne fazl aur rahmat se na dhaanp le. Phir Aap ﷺ ne aamaal mein aitidaal ikhtiyar karne ki naseehat farmayi.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: کسی کو بھی اس کے اعمال اکیلے جنت میں داخل نہیں کریں گے۔ صحابہ رضي الله عنهم نے عرض کیا: کیا آپ بھی نہیں؟ آپ ﷺ نے فرمایا: میں بھی نہیں، جب تک اللہ مجھے اپنے فضل اور رحمت سے نہ ڈھانپ لے۔ پھر آپ ﷺ نے اعمال میں اعتدال اختیار کرنے کی نصیحت فرمائی۔",
    "source": "Sahih al-Bukhari 5673",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:5673"
  },
  {
    "id": 55,
    "narrator": "Hazrat Abu Hurairah رضي الله عنه se riwayat hai:",
    "arabic": "لَا يُلْدَغُ الْمُؤْمِنُ مِنْ جُحْرٍ وَاحِدٍ مَرَّتَيْنِ",
    "english": "The Prophet ﷺ said: A believer is not stung twice from the same hole.",
    "romanUrdu": "Momin ek hi suraakh se do baar nahi dasa jata.",
    "urdu": "مومن ایک ہی سوراخ سے دو بار نہیں ڈسا جاتا۔",
    "source": "Sahih al-Bukhari 6133",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:6133"
  },
  {
    "id": 56,
    "narrator": "Hazrat Abu Musa Al-Ash'ari رضي الله عنه se riwayat hai:",
    "arabic": "مَثَلُ الْمُؤْمِنِ الَّذِي يَقْرَأُ الْقُرْآنَ كَالْأُتْرُجَّةِ طَعْمُهَا طَيِّبٌ وَرِيحُهَا طَيِّبٌ وَالَّذِي لَا يَقْرَأُ كَالتَّمْرَةِ طَعْمُهَا طَيِّبٌ وَلَا رِيحَ لَهَا",
    "english": "The example of a believer who recites the Quran is like a citron: its taste is good and its smell is good. The believer who does not recite the Quran is like a date: its taste is good but it has no fragrance.",
    "romanUrdu": "Quran padhne wale momin ki misaal us naranji jaise phal ki hai jiska zaiqa bhi achha hai aur khushboo bhi. Aur Quran na padhne wale momin ki misaal khajoor jaisi hai jiska zaiqa achha hai lekin khushboo nahi.",
    "urdu": "قرآن پڑھنے والے مومن کی مثال اس ترنج کے پھل جیسی ہے جس کا ذائقہ بھی اچھا ہے اور خوشبو بھی۔ اور قرآن نہ پڑھنے والے مومن کی مثال کھجور جیسی ہے جس کا ذائقہ اچھا ہے لیکن خوشبو نہیں۔",
    "source": "Sahih al-Bukhari 7560",
    "grade": "Sahih",
    "url": "https://sunnah.com/bukhari:7560"
  },
  {
    "id": 57,
    "narrator": "Hazrat Juwayriyah bint al-Harith رضي الله عنها se riwayat hai:",
    "arabic": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
    "english": "The Messenger of Allah ﷺ said: I have recited four phrases three times after leaving you. If they were weighed against everything you have recited since morning, they would outweigh it: Glory be to Allah and praise be to Him, as many times as the number of His creation, in accordance with His pleasure, equal to the weight of His Throne, and equal to the ink of His words.",
    "romanUrdu": "Rasulullah ﷺ ne farmaya: Maine tumhare paas se jaane ke baad ye chaar kalimaat teen martaba kahe hain. Agar inhein tumhare subah se ab tak ke azkar ke saath wazan kiya jaye, toh ye un par bhaari honge: SubhanAllahi wa bihamdihi, adada khalqihi, wa rida nafsihi, wa zinata arshihi, wa midada kalimatihi.",
    "urdu": "رسول اللہ ﷺ نے فرمایا: میں نے تمہارے پاس سے جانے کے بعد یہ چار کلمات تین مرتبہ کہے ہیں۔ اگر ان کا وزن تمہارے صبح سے اب تک کے اذکار کے ساتھ کیا جائے تو یہ ان پر بھاری ہوں گے۔",
    "source": "Sahih Muslim 2726a",
    "grade": "Sahih",
    "url": "https://sunnah.com/muslim:2726a"
  }
];
