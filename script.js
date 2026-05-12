// ==========================================
// 1. ข้อมูลพื้นฐานและตัวแปรควบคุม
// ==========================================
const scriptURL = 'https://script.google.com/macros/s/AKfycbw_8Xu5ksv9GD4Qknjzpacd_W50PBrbcAyFBHXRIfg-XpS8BZWtoVW9yEPDgJd7QdJL/exec';

let currentQ = 0;
let scoresHistory = []; 
let selectedScore = null; 
let activeQuestions = [];

const traitDetails = {
    R: { name: "สายปฏิบัติ (Realistic)", title: "THE PRACTICAL", color: "#475569" },
    I: { name: "สายช่างคิด (Investigative)", title: "THE ANALYST", color: "#2563eb" },
    A: { name: "สายสร้างสรรค์ (Artistic)", title: "THE CREATOR", color: "#db2777" },
    S: { name: "สายสนับสนุน (Social)", title: "THE SUPPORTER", color: "#059669" },
    E: { name: "สายบริหาร (Enterprising)", title: "THE STRATEGIST", color: "#d97706" }
};

const jobDatabase = {
    R: ["นักกีฬาอาชีพ", "วิศวกรเครื่องกล", "นักบิน", "เชฟ", "ช่างซ่อมบำรุง", "E-Sports Player (Gamer)", "เกษตรกรยุคใหม่"],
    I: ["Data Scientist", "หมอ/ทันตะ", "Software Developer", "นักวิจัย", "นักเศรษฐศาสตร์", "นักแปลเอกสารวิชาการ", "นักพิสูจน์อักษร"],
    A: ["Graphic Designer", "Content Creator", "สถาปนิก", "ช่างภาพ", "ศิลปิน", "YouTuber/TikToker", "ล่ามสายบันเทิง/แฟชั่น"],
    S: ["โค้ชกีฬา/เทรนเนอร์", "ครู/อาจารย์", "นักจิตวิทยา", "พยาบาล", "นักสื่อสารมวลชน", "ล่ามอาสาสมัคร/ล่ามในโรงพยาบาล", "นักสังคมสงเคราะห์"],
    E: ["ผู้จัดการทีม/เอเย่นต์", "นักธุรกิจ", "นักการตลาด", "ทนายความ", "Producer", "แม่ค้าออนไลน์/Live Seller", "ล่ามธุรกิจ/ล่ามในโรงงาน"]
};

const roadmapData = {
    middle: {
        R: "แนะนำเลือกสาย <b>กีฬา</b> หรือ <b>สายอาชีพ</b> หากต่อ ม.ปลายทั่วไป แนะนำสายวิทย์-คณิต เพื่อปูพื้นฐานวิศวะ",
        I: "แนะนำเลือกสาย <b>วิทย์-คณิต</b> เป็นหลัก เพื่อเปิดโอกาสในการสอบเข้าสายการแพทย์หรือวิทยาศาสตร์",
        A: "แนะนำเลือกสาย <b>ศิลป์-ภาษา</b> หรือ <b>ศิลป์-คำนวณ</b> และเริ่มสะสม Portfolio ผลงานดีไซน์",
        S: "แนะนำเลือกสาย <b>ศิลป์-ภาษา</b> หรือ <b>ทั่วไป</b> เน้นกิจกรรมสื่อสารและจิตอาสา",
        E: "แนะนำเลือกสาย <b>ศิลป์-คำนวณ</b> เพื่อเน้นทักษะการคำนวณและภาษาสำหรับธุรกิจ"
    },
    high: {
        R: "<b>คณะที่แนะนำ:</b> วิทยาศาสตร์การกีฬา, วิศวกรรมศาสตร์, เกษตรศาสตร์, เทคโนโลยีอุตสาหกรรม หรือสถาปัตยกรรมหลัก <br><br><b>Next Step:</b> เน้นฝึกทักษะเฉพาะทาง เตรียมสอบ TPAT3 และเก็บผลงานด้านการลงมือทำ",
        I: "<b>คณะที่แนะนำ:</b> แพทยศาสตร์, ทันตแพทยศาสตร์, เภสัชศาสตร์, วิทยาศาสตร์, เทคโนโลยีสารสนเทศ (IT) หรือเศรษฐศาสตร์ <br><br><b>Next Step:</b> เน้นทำคะแนน A-Level วิทยาศาสตร์และคณิตศาสตร์ และฝึกการคิดเชิงตรรกะ",
        A: "<b>คณะที่แนะนำ:</b> อักษรศาสตร์/มนุษยศาสตร์ (เอกภาษา), นิเทศศาสตร์, สถาปัตยกรรมศาสตร์, ศิลปกรรมศาสตร์ หรือมัณฑนศิลป์ <br><br><b>Next Step:</b> เร่งเก็บ Portfolio ผลงานการออกแบบ งานเขียน หรือทักษะทางภาษา และเตรียมสอบ TPAT2",
        S: "<b>คณะที่แนะนำ:</b> ครุศาสตร์/ศึกษาศาสตร์, จิตวิทยา, พยาบาลศาสตร์, มนุษยศาสตร์/สังคมศาสตร์ หรือรัฐศาสตร์ <br><br><b>Next Step:</b> เน้นกิจกรรมจิตอาสา ฝึกทักษะการสื่อสาร เตรียมสอบ TPAT5 หรือคะแนนภาษา",
        E: "<b>คณะที่แนะนำ:</b> บริหารธุรกิจ, บัญชี, นิเทศศาสตร์ (โฆษณา/ประชาสัมพันธ์), นิติศาสตร์ หรือการจัดการโลจิสติกส์/การค้าออนไลน์ <br><br><b>Next Step:</b> ฝึกทักษะภาษาอังกฤษและการนำเสนอ และเตรียมสอบคะแนนด้านการคำนวณ"
    }
};

// ==========================================
// 2. คลังคำถาม (25 ข้อ)
// ==========================================
const fullQuestions = [
    { q: "1. วันหยุดสุดสัปดาห์ กิจกรรมไหนที่คุณชอบทำที่สุด?", o: [{t:"เล่นกีฬาหรือเล่นเกมคอมพิวเตอร์", s:"R"}, {t:"อ่านหนังสือหรือศึกษาเรื่องที่สนใจ", s:"I"}, {t:"วาดรูป แต่งรูป หรือถ่ายคลิปลง TikTok", s:"A"}, {t:"ไปคาเฟ่คุยกับเพื่อนหรือช่วยงานสังคม", s:"S"}, {t:"วางแผนขายของหรือหาช่องทางสร้างรายได้", s:"E"}] },
    { q: "2. ถ้าต้องทำงานกลุ่มในโรงเรียน คุณมักจะอาสาทำอะไร?", o: [{t:"ฝ่ายอุปกรณ์และสถานที่", s:"R"}, {t:"ฝ่ายหาข้อมูลและรวบรวมเนื้อหา", s:"I"}, {t:"ฝ่ายออกแบบหน้าปกและตัดต่อวิดีโอ", s:"A"}, {t:"ฝ่ายประสานงานและคอยช่วยเหลือเพื่อน", s:"S"}, {t:"ฝ่ายนำเสนองานและเป็นผู้นำกลุ่ม", s:"E"}] },
    { q: "3. อาชีพในฝันตอนเด็กๆ ของคุณคือ?", o: [{t:"นักกีฬาหรือตำรวจ/ทหาร", s:"R"}, {t:"หมอหรือนักวิทยาศาสตร์", s:"I"}, {t:"นักแสดงหรือศิลปิน/YouTuber", s:"A"}, {t:"ครูหรือพยาบาล/ล่าม", s:"S"}, {t:"นักธุรกิจหรือเจ้าของร้าน", s:"E"}] },
    { q: "4. ปัญหาประเภทไหนที่คุณแก้ได้ดีที่สุด?", o: [{t:"ของใช้พังหรือปัญหาทางเทคนิคในเกม", s:"R"}, {t:"โจทย์เลขหรือปัญหาที่ต้องใช้ตรรกะ", s:"I"}, {t:"การหาวิธีสื่อสารให้คนสนใจ", s:"A"}, {t:"ความขัดแย้งระหว่างเพื่อน", s:"S"}, {t:"การจัดการเวลาหรือการต่อรองราคา", s:"E"}] },
    { q: "5. คุณชอบดูคลิปวิดีโอประเภทไหนบนโซเชียล?", o: [{t:"ไฮไลท์กีฬาหรือ Gamer Stream", s:"R"}, {t:"สรุปความรู้หรือเรื่องลึกลับ", s:"I"}, {t:"Vlog ไลฟ์สไตล์หรือศิลปะ", s:"A"}, {t:"การให้กำลังใจหรือรีวิวอาหาร", s:"S"}, {t:"การ Live ขายของหรือเทคนิคการขาย", s:"E"}] },
    { q: "6. ถ้าโรงเรียนมีชมรมให้เลือก คุณจะเข้าชมรมไหน?", o: [{t:"ชมรมฟุตบอล/E-Sports", s:"R"}, {t:"ชมรมคอมพิวเตอร์/ภาษาต่างประเทศ", s:"I"}, {t:"ชมรมดนตรี/การแสดง", s:"A"}, {t:"ชมรมอาสาสมัคร", s:"S"}, {t:"ชมรมผู้ประกอบการรุ่นเยาว์", s:"E"}] },
    { q: "7. คุณให้ความสำคัญกับอะไรมากที่สุดในการทำงาน?", o: [{t:"การได้ใช้ความแข็งแรงหรือทักษะร่างกาย", s:"R"}, {t:"ความถูกต้องแม่นยำของข้อมูล", s:"I"}, {t:"ความอิสระและไอเดียใหม่ๆ", s:"A"}, {t:"ความสุขของคนรอบข้าง", s:"S"}, {t:"กำไรและการเติบโตของงาน", s:"E"}] },
    { q: "8. คุณอยากมีทักษะอะไรติดตัวมากที่สุด?", o: [{t:"ทักษะการใช้อุปกรณ์หรือเล่นเกมขั้นเทพ", s:"R"}, {t:"ทักษะการวิเคราะห์ข้อมูลหรือการแปล", s:"I"}, {t:"ทักษะการตัดต่อสื่อดิจิทัล", s:"A"}, {t:"ทักษะการเจรจาและการพูดต่อหน้าคน", s:"S"}, {t:"ทักษะการขายและการบริหารเงิน", s:"E"}] },
    { q: "9. เมื่อเข้าห้องสมุด คุณจะเดินไปที่หมวดไหน?", o: [{t:"คู่มือช่าง/เทคนิคกีฬา", s:"R"}, {t:"วิทยาศาสตร์/ภาษาศาสตร์", s:"I"}, {t:"นวนิยาย/ศิลปะ", s:"A"}, {t:"จิตวิทยา/สุขภาพ", s:"S"}, {t:"บริหารธุรกิจ/การขาย", s:"E"}] },
    { q: "10. คุณรู้สึกภูมิใจในตัวเองที่สุดเมื่อไหร่?", o: [{t:"เมื่อชนะการแข่งขันหรือทำตามเป้าหมายได้", s:"R"}, {t:"เมื่อเข้าใจเรื่องยากๆ ที่คนอื่นงง", s:"I"}, {t:"เมื่อมีคนติดตามผลงานหรือคลิปของเรา", s:"A"}, {t:"เมื่อได้ช่วยให้ชีวิตคนอื่นดีขึ้น", s:"S"}, {t:"เมื่อขายของได้หรือคุมทีมได้สำเร็จ", s:"E"}] },
    { q: "11. ถ้าต้องไปทัศนศึกษา คุณอยากไปที่ไหน?", o: [{t:"สนามกีฬาหรือแคมป์ฝึกทักษะ", s:"R"}, {t:"ห้องแล็บหรือศูนย์แปลภาษาระดับโลก", s:"I"}, {t:"สตูดิโอถ่ายทำรายการหรือหอศิลป์", s:"A"}, {t:"โรงเรียนในชนบทหรือมูลนิธิ", s:"S"}, {t:"ย่านธุรกิจหรือโกดังสินค้าออนไลน์", s:"E"}] },
    { q: "12. เครื่องมือไหนที่คุณขาดไม่ได้?", o: [{t:"คอมพิวเตอร์เล่นเกมหรือเครื่องมือ", s:"R"}, {t:"แล็ปท็อปเพื่อค้นหาคำตอบ", s:"I"}, {t:"กล้องถ่ายรูปหรือมือถือที่แต่งภาพสวย", s:"A"}, {t:"ช่องทางสื่อสารเพื่อพูดคุยกับคน", s:"S"}, {t:"สมุดจดออเดอร์หรือตารางนัดหมาย", s:"E"}] },
    { q: "13. เพื่อนมักจะมาหาคุณเพื่อเรื่องอะไร?", o: [{t:"ให้ช่วยยกของหรือซ่อมของ", s:"R"}, {t:"ให้ช่วยติววิชาที่ยากหรือแปลคำศัพท์", s:"I"}, {t:"ให้ช่วยถ่ายรูปหรือตัดคลิปลงโซเชียล", s:"A"}, {t:"ให้ช่วยปลอบใจหรือปรึกษาปัญหา", s:"S"}, {t:"ให้ช่วยแนะนำวิธีทำเงินหรือเจรจาให้", s:"E"}] },
    { q: "14. บรรยากาศการทำงานที่คุณชอบคือ?", o: [{t:"ได้เคลื่อนไหวหรืออยู่ในพื้นที่ส่วนตัว", s:"R"}, {t:"เงียบสงบ มีสมาธิวิเคราะห์งาน", s:"I"}, {t:"มีความท้าทายทางความคิดและไอเดีย", s:"A"}, {t:"มีความอบอุ่นและได้พบปะผู้คน", s:"S"}, {t:"มีความรวดเร็วและมีการแข่งขัน", s:"E"}] },
    { q: "15. ถ้าต้องลงทุนทำธุรกิจ คุณจะทำอะไร?", o: [{t:"เปิดร้านอุปกรณ์กีฬาหรือค่ายเกม", s:"R"}, {t:"บริษัทรับแปลภาษาหรือเขียนโปรแกรม", s:"I"}, {t:"แบรนด์แฟชั่นหรือรับผลิตคอนเทนต์", s:"A"}, {t:"ธุรกิจการศึกษาหรือดูแลสุขภาพ", s:"S"}, {t:"ร้านค้าออนไลน์หรือนำเข้าสินค้า", s:"E"}] },
    { q: "16. ทักษะการสื่อสารของคุณเป็นแบบไหน?", o: [{t:"พูดน้อยแต่ทำจริง เน้นผลลัพธ์", s:"R"}, {t:"พูดด้วยหลักการและเหตุผลชัดเจน", s:"I"}, {t:"พูดให้น่าตื่นเต้นและเห็นภาพตาม", s:"A"}, {t:"พูดเพื่อเชื่อมความสัมพันธ์และความเข้าใจ", s:"S"}, {t:"พูดเพื่อกระตุ้นให้คนตัดสินใจหรือซื้อ", s:"E"}] },
    { q: "17. คุณจัดการกับความเครียดอย่างไร?", o: [{t:"ออกไปวิ่งหรือเข้าสู่โลกของเกม", s:"R"}, {t:"เงียบๆ คนเดียวเพื่อหาทางแก้", s:"I"}, {t:"หาที่ถ่ายรูปหรือสร้างสรรค์งานใหม่ๆ", s:"A"}, {t:"คุยกับคนรอบข้างเพื่อระบายความในใจ", s:"S"}, {t:"เปลี่ยนความเครียดให้เป็นพลังในการหาเงิน", s:"E"}] },
    { q: "18. ในสถานการณ์วิกฤต คุณคือใคร?", o: [{t:"คนที่ลงมือแก้ไขที่ตัวต้นเหตุทันที", s:"R"}, {t:"คนที่รวบรวมข้อมูลว่าเกิดอะไรขึ้น", s:"I"}, {t:"คนที่เปลี่ยนวิกฤตให้เป็นคอนเทนต์", s:"A"}, {t:"คนที่คอยดูแลใจคนในทีมไม่ให้ท้อ", s:"S"}, {t:"คนที่หาโอกาสทำกำไรจากเหตุการณ์นี้", s:"E"}] },
    { q: "19. งานอดิเรกที่คนอื่นมองว่าคุณเก่งคือ?", o: [{t:"การเล่นกีฬาหรือการใช้เทคนิคเฉพาะทาง", s:"R"}, {t:"การอ่านภาษาต่างประเทศหรือความรู้รอบตัว", s:"I"}, {t:"การแต่งหน้า ถ่ายภาพ หรือตัดต่อ", s:"A"}, {t:"การจัดกิจกรรมหรือการสอนผู้อื่น", s:"S"}, {t:"การขายของหรือการต่อรอง", s:"E"}] },
    { q: "20. คุณคิดว่า 'ความสำเร็จ' คืออะไร?", o: [{t:"การเชี่ยวชาญในทักษะที่ตัวเองรัก", s:"R"}, {t:"การได้รู้ในสิ่งที่คนอื่นไม่รู้", s:"I"}, {t:"การมีชื่อเสียงและผลงานที่คนยอมรับ", s:"A"}, {t:"การได้สร้างประโยชน์ให้กับเพื่อนมนุษย์", s:"S"}, {t:"การมีฐานะการเงินและธุรกิจที่มั่นคง", s:"E"}] },
    { q: "21. ถ้าต้องแต่งนิยาย ตัวเอกของคุณจะเป็นใคร?", o: [{t:"นักรบผู้กล้าหรือเกมเมอร์ระดับโลก", s:"R"}, {t:"นักปราชญ์หรือผู้เชี่ยวชาญภาษาลึกลับ", s:"I"}, {t:"ศิลปินที่สร้างสรรค์โลกใหม่", s:"A"}, {t:"ทูตสมานฉันท์หรือคุณครูใจดี", s:"S"}, {t:"พ่อค้าผู้ร่ำรวยหรือผู้นำที่เก่งกาจ", s:"E"}] },
    { q: "22. ถ้าต้องรีวิวของ คุณจะรีวิวอะไร?", o: [{t:"อุปกรณ์ IT หรือแกดเจ็ตการเล่นเกม", s:"R"}, {t:"หนังสือแปลหรือแอปเรียนภาษา", s:"I"}, {t:"เครื่องสำอางหรือเสื้อผ้าแฟชั่น", s:"A"}, {t:"อาหารคลีนหรือโรงเรียนที่น่าสนใจ", s:"S"}, {t:"สินค้าที่กำลังฮิตติดกระแส", s:"E"}] },
    { q: "23. สไตล์การแต่งตัวของคุณเป็นแบบไหน?", o: [{t:"เน้นสตรีทหรือสปอร์ต ใส่คล่องตัว", s:"R"}, {t:"เรียบง่าย เน้นความน่าเชื่อถือ", s:"I"}, {t:"มีสีสันหรือเอกลักษณ์ที่ไม่ซ้ำใคร", s:"A"}, {t:"ดูอบอุ่น เข้าถึงง่ายและสุภาพ", s:"S"}, {t:"ดูดี มีระดับ เสริมความมั่นใจ เทสดี", s:"E"}] },
    { q: "24. สิ่งที่คุณเกลียดที่สุดในการทำงาน?", o: [{t:"การต้องนั่งอยู่เฉยๆ โดยไม่ได้ลงมือทำ", s:"R"}, {t:"การต้องทำตามคำสั่งที่ไม่มีเหตุผล", s:"I"}, {t:"การถูกตีกรอบความสร้างสรรค์", s:"A"}, {t:"ความแตกแยกและความเห็นแก่ตัวในที่ทำงาน", s:"S"}, {t:"การทำงานที่ให้ผลตอบแทนไม่คุ้มค่า", s:"E"}] },
    { q: "25. เป้าหมายสูงสุดในชีวิตของคุณคือ?", o: [{t:"การเป็นมืออาชีพในสิ่งที่ลงมือทำ", s:"R"}, {t:"การส่งต่อความรู้และความเข้าใจให้โลก", s:"I"}, {t:"การได้ใช้ความคิดสร้างสรรค์อย่างอิสระ", s:"A"}, {t:"การทำให้สังคมมีความสุขและยั่งยืน", s:"S"}, {t:"การมีความมั่งคั่งและอิสรภาพทางการเงิน", s:"E"}] }
];

// ==========================================
// 3. ฟังก์ชันควบคุมหน้าจอและตรรกะ
// ==========================================

function checkLevelAndRoom() {
    const level = document.getElementById('user-level').value;
    const room = document.getElementById('user-room').value;
    const trackBox = document.getElementById('track-box');
    const isHighSchool = ['ม.4', 'ม.5', 'ม.6'].includes(level);
    const isNotSportRoom = room !== "12";
    if (isHighSchool && isNotSportRoom) { trackBox.style.display = "block"; } 
    else { trackBox.style.display = "none"; }
}

function startQuiz() {
    if(!document.getElementById('user-name').value) return alert("ระบุชื่อก่อนนะจ๊ะ!");
    activeQuestions = fullQuestions;
    document.getElementById('setup-view').classList.add('hidden');
    document.getElementById('quiz-view').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    if(currentQ >= activeQuestions.length) return showResult();
    const q = activeQuestions[currentQ];
    document.getElementById('question-text').innerText = q.q;
    document.getElementById('progress-text').innerText = `ข้อที่ ${currentQ + 1}/25`;
    const progress = ((currentQ + 1) / 25) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
    document.getElementById('percent-text').innerText = `${Math.round(progress)}%`;
    document.getElementById('back-btn').style.visibility = currentQ > 0 ? "visible" : "hidden";
    selectedScore = null;
    document.getElementById('confirm-btn').disabled = true;
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    q.o.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = "w-full text-left p-4 border-2 border-slate-100 rounded-2xl hover:bg-slate-50 transition-all mb-2 font-medium text-slate-600";
        btn.innerHTML = opt.t;
        btn.onclick = () => {
            document.querySelectorAll('#options-container button').forEach(b => b.classList.remove('option-btn-active'));
            btn.classList.add('option-btn-active');
            selectedScore = opt.s;
            document.getElementById('confirm-btn').disabled = false;
        };
        container.appendChild(btn);
    });
}

function confirmAnswer() {
    scoresHistory.push(selectedScore);
    currentQ++;
    showQuestion();
}

function goBack() {
    if(currentQ > 0) { currentQ--; scoresHistory.pop(); showQuestion(); }
}

// ฟังก์ชันส่งข้อมูลไป Google Sheets
function sendDataToSheet(data) {
    const formData = new FormData();
    formData.append('Name', data.name);
    formData.append('Level', data.level);
    formData.append('Room', data.room);
    formData.append('Result_Type', data.resultType);
    formData.append('Top_Careers', data.topCareers);

    fetch(scriptURL, { method: 'POST', body: formData, mode: 'no-cors' })
        .then(() => console.log('Data sent successfully!'))
        .catch(error => console.error('Error!', error.message));
}

function showResult() {
    document.getElementById('quiz-view').classList.add('hidden');
    document.getElementById('result-view').classList.remove('hidden');
    
    let counts = { R:0, I:0, A:0, S:0, E:0 };
    scoresHistory.forEach(s => counts[s]++);
    
    let sorted = Object.keys(counts).map(k => ({ k, s: counts[k], p: Math.round((counts[k]/25)*100) })).sort((a,b) => b.s - a.s);
    
    const statsContainer = document.getElementById('stats-container');
    statsContainer.innerHTML = '';
    sorted.forEach(item => {
        const trait = traitDetails[item.k];
        statsContainer.innerHTML += `<div class="space-y-1"><div class="flex justify-between text-xs font-bold"><span>${trait.name}</span><span class="text-blue-600">${item.p}%</span></div><div class="stat-bar-bg"><div class="stat-bar-fill" style="width: ${item.p}%; background: ${trait.color}"></div></div></div>`;
    });

    const pri = traitDetails[sorted[0].k];
    const sec = traitDetails[sorted[1].k];
    const level = document.getElementById('user-level').value;
    const room = document.getElementById('user-room').value;
    const userName = document.getElementById('user-name').value;

    document.getElementById('result-title').innerText = pri.title;
    document.getElementById('result-tag').innerText = `${pri.name} + ${sec.name}`;
    document.getElementById('result-desc').innerText = `คุณโดดเด่นในด้าน ${pri.name} (${sorted[0].p}%) และมีความสนใจในด้าน ${sec.name} ร่วมด้วย`;

    let displayInfo = `${userName} | ${level}/${room}`;
    if (room === "12") displayInfo += ` (สายกีฬา)`;
    else if (['ม.4', 'ม.5', 'ม.6'].includes(level)) displayInfo += ` (${document.getElementById('user-track').value})`;
    document.getElementById('career-path-info').innerText = displayInfo;

    const roadmapBox = document.getElementById('roadmap-content');
    const roadmapTitle = document.getElementById('roadmap-title');
    if (['ม.1', 'ม.2', 'ม.3'].includes(level)) {
        roadmapTitle.innerText = "ROADMAP สู่ ม.4 ที่ใช่";
        roadmapBox.innerHTML = roadmapData.middle[sorted[0].k];
    } else {
        roadmapTitle.innerText = "ROADMAP สู่มหาวิทยาลัย & คณะที่แนะนำ";
        roadmapBox.innerHTML = roadmapData.high[sorted[0].k];
    }

    const list = document.getElementById('career-list');
    list.innerHTML = '';
    const finalJobs = [...new Set([...jobDatabase[sorted[0].k], ...jobDatabase[sorted[1].k].slice(0, 3)])];
    finalJobs.forEach(j => {
        list.innerHTML += `<li class="bg-white p-4 rounded-xl border-l-4 border-blue-500 shadow-sm font-bold text-slate-700 animate-fade-in">★ ${j}</li>`;
    });

    // เรียกใช้ฟังก์ชันส่งข้อมูล
    sendDataToSheet({
        name: userName,
        level: level,
        room: room,
        resultType: `${pri.name} + ${sec.name}`,
        topCareers: finalJobs.slice(0, 3).join(', ')
    });
}