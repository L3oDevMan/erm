/* ==========================================================================
   SATLAB Foundation: the landing tour (3 slides) and the 10-question trial.
   Edit freely. Strings are plain text or { en, vi }.
   Question text stays in English (like the real test); everything Labi says
   is bilingual. Labi's lines are spoken aloud, so keep them short.

   Trial question fields
     id, sec ('verbal'|'math'), diff ('Easy'|'Medium'|'Hard'), skill, day (Foundation day that teaches it)
     seg      verbal only: the passage as an array of pieces; decode steps highlight them by index (hl)
     stem     the question line (math may use \( LaTeX \))
     choices  4 options (omit for a typed answer and give accept: [...])
     answer   index of the right choice
     right    what Labi says when the answer is right
     traps    { choiceIndex: why that choice is tempting but wrong }   (math typed answers: trapValues { '15': ... })
     decode   step-by-step fix shown after a wrong answer: [{ hl?, say }]
     fact     key into facts (shown after a right answer)
   ========================================================================== */
window.FOUNDATION_TOUR = {

  labels: {
    next: { en: 'Next', vi: 'Tiếp' },
    back: { en: 'Back', vi: 'Quay lại' },
    tryNow: { en: 'Try it now', vi: 'Làm thử luôn' },
    slideOf: { en: 'Slide {n} of {m}', vi: 'Slide {n}/{m}' },
    start: { en: 'Start the 10-question trial', vi: 'Bắt đầu làm thử 10 câu' },
    trialMeta: { en: '5 Verbal + 5 Math · easy to hard · about 12 minutes', vi: '5 Verbal + 5 Math · từ dễ đến khó · khoảng 12 phút' },
    trialNote: { en: 'Get one wrong and Labi will walk you through it.', vi: 'Sai câu nào, Labi chữa câu đó cho bạn.' },
    question: { en: 'Question {n} of {m}', vi: 'Câu {n}/{m}' },
    check: { en: 'Check', vi: 'Kiểm tra' },
    yourAnswer: { en: 'Your answer', vi: 'Đáp án của bạn' },
    nextQ: { en: 'Next question', vi: 'Câu tiếp theo' },
    decode: { en: "Let's decode it", vi: 'Cùng decode nhé' },
    nextStep: { en: 'Next step', vi: 'Bước tiếp' },
    seeResults: { en: 'See my results', vi: 'Xem kết quả' },
    letsGo: { en: "Let's go", vi: 'Bắt đầu thôi' },
    results: { en: 'Your trial results', vi: 'Kết quả làm thử' },
    verbal: 'Verbal', math: 'Math',
    startDay1: { en: 'Start Day 1', vi: 'Bắt đầu Ngày 1' },
    retry: { en: 'Try again', vi: 'Làm lại' },
    studyOn: { en: 'Missed this one? It is taught on Day {d}.', vi: 'Câu này được dạy ở Ngày {d}.' },
    notPrediction: { en: 'A 10-question trial is a warm-up, not a score prediction.', vi: 'Bài thử 10 câu chỉ để làm quen, không dùng để dự đoán điểm.' },
    source: { en: 'Source', vi: 'Nguồn' },
    replay: { en: 'Replay', vi: 'Nghe lại' },
    voiceOn: { en: 'Turn voice on', vi: 'Bật giọng đọc' },
    voiceOff: { en: 'Turn voice off', vi: 'Tắt giọng đọc' },
    noVoice: { en: 'No voice for this language on this device', vi: 'Máy này chưa có giọng đọc cho ngôn ngữ này' },
    noVoiceLong: {
      en: 'Your device has no English text-to-speech voice yet, so Labi will just talk in text.',
      vi: 'Máy bạn chưa có giọng đọc tiếng Việt, nên Labi sẽ chỉ nói bằng chữ. Bạn có thể cài giọng tiếng Việt trong phần Ngôn ngữ / Giọng nói của máy.'
    },
    heroSub: { en: 'Ten short days from zero. Start with 3 quick slides and a 10-question trial with Labi, your coach.', vi: '10 ngày ngắn gọn, bắt đầu từ con số 0. Mở đầu bằng 3 slide nhanh và 10 câu làm thử cùng Labi, người hướng dẫn của bạn.' },
    startHere: { en: 'Start here', vi: 'Bắt đầu từ đây' },
    skipToDay1: { en: 'Skip to Day 1', vi: 'Vào thẳng Ngày 1' },
    tourKicker: { en: 'Start here · 3 slides', vi: 'Bắt đầu từ đây · 3 slide' },
    trialKicker: { en: 'Trial run', vi: 'Làm thử' },
    trialTitle: { en: '10 questions with Labi', vi: '10 câu cùng Labi' },
    library: { en: 'Read more: the two philosophies and all the fun facts', vi: 'Đọc thêm: hai triết lý và toàn bộ fun fact' },
    step: { en: 'Step {n}/{m}', vi: 'Bước {n}/{m}' },
    skip: { en: 'Skip', vi: 'Bỏ qua' },
    lastTime: { en: 'Last trial: {v}/5 Verbal, {m}/5 Math', vi: 'Lần thử trước: Verbal {v}/5, Math {m}/5' },
    diff: { Easy: { en: 'Easy', vi: 'Dễ' }, Medium: { en: 'Medium', vi: 'Trung bình' }, Hard: { en: 'Hard', vi: 'Khó' } }
  },

  // ---------------- slides ----------------
  slides: [
    {
      key: 'what',
      title: { en: 'What is the SAT, really?', vi: 'SAT thực sự là gì?' },
      labi: { en: "Hi, I'm Labi! Good news: the SAT doesn't measure how fancy your English is. It measures how logically you think.",
              vi: 'Chào bạn, mình là Labi! Tin vui nè: SAT không đo bạn giỏi tiếng Anh cỡ nào, mà đo bạn suy nghĩ logic ra sao.' },
      html: {
        en: '<p class="tr-big">The SAT is a <mark>logic test</mark> that happens to be written in English.</p>' +
            '<div class="tr-cards">' +
            '<div><b>Reading = reasoning</b><span>Each Verbal question is a small logic puzzle: which evidence, which main idea, which word fits.</span></div>' +
            '<div><b>Math = thinking</b><span>The content is mostly algebra, percentages, functions and basic geometry. The hard part is reading the question and choosing a path.</span></div>' +
            '<div><b>Good at math or physics?</b><span>You already have an edge. Solving a physics problem is exactly how the SAT wants you to read.</span></div></div>',
        vi: '<p class="tr-big">SAT là bài thi <mark>tư duy logic</mark>, chỉ là được viết bằng tiếng Anh.</p>' +
            '<div class="tr-cards">' +
            '<div><b>Đọc = suy luận</b><span>Mỗi câu Verbal là một câu đố logic nhỏ: bằng chứng nào, ý chính nào, từ nào hợp lý nhất.</span></div>' +
            '<div><b>Toán = tư duy</b><span>Kiến thức chủ yếu là đại số, phần trăm, hàm số, hình học cơ bản. Cái khó là đọc đề và chọn đường giải.</span></div>' +
            '<div><b>Giỏi toán, lý?</b><span>Bạn đang có lợi thế. Cách bạn giải một bài vật lý chính là cách SAT muốn bạn đọc đề.</span></div></div>'
      }
    },
    {
      key: 'overview',
      title: { en: 'The Digital SAT in one minute', vi: 'Digital SAT trong 1 phút' },
      labi: { en: 'Two sections, two modules each. Two hours and fourteen minutes in total, with a ten-minute break in the middle.',
              vi: 'Hai phần, mỗi phần hai module. Tổng cộng 2 tiếng 14 phút, có 10 phút nghỉ ở giữa.' },
      html: {
        en: '<div class="tr-flow">' +
            '<div class="tr-mod tr-rw" style="flex:32"><b>R&amp;W · Module 1</b><span>27 questions · 32 min</span></div>' +
            '<div class="tr-mod tr-rw" style="flex:32"><b>R&amp;W · Module 2</b><span>27 questions · 32 min</span></div>' +
            '<div class="tr-mod tr-break" style="flex:10"><b>Break</b><span>10 min</span></div>' +
            '<div class="tr-mod tr-math" style="flex:35"><b>Math · Module 1</b><span>22 questions · 35 min</span></div>' +
            '<div class="tr-mod tr-math" style="flex:35"><b>Math · Module 2</b><span>22 questions · 35 min</span></div></div>' +
            '<div class="tr-stats"><div><b>98</b><span>questions</span></div><div><b>2h 14m</b><span>testing time</span></div><div><b>400–1600</b><span>score (200–800 per section)</span></div><div><b>Bluebook</b><span>taken on a laptop or tablet</span></div></div>',
        vi: '<div class="tr-flow">' +
            '<div class="tr-mod tr-rw" style="flex:32"><b>R&amp;W · Module 1</b><span>27 câu · 32 phút</span></div>' +
            '<div class="tr-mod tr-rw" style="flex:32"><b>R&amp;W · Module 2</b><span>27 câu · 32 phút</span></div>' +
            '<div class="tr-mod tr-break" style="flex:10"><b>Nghỉ</b><span>10 phút</span></div>' +
            '<div class="tr-mod tr-math" style="flex:35"><b>Math · Module 1</b><span>22 câu · 35 phút</span></div>' +
            '<div class="tr-mod tr-math" style="flex:35"><b>Math · Module 2</b><span>22 câu · 35 phút</span></div></div>' +
            '<div class="tr-stats"><div><b>98</b><span>câu hỏi</span></div><div><b>2h 14’</b><span>thời gian làm bài</span></div><div><b>400–1600</b><span>điểm (mỗi phần 200–800)</span></div><div><b>Bluebook</b><span>thi trên laptop hoặc máy tính bảng</span></div></div>'
      }
    },
    {
      key: 'five',
      title: { en: '5 things to know', vi: '5 điều cần biết' },
      labi: { en: "Tap each tab for the five things that matter most. Then we'll try some real-style questions!",
              vi: 'Bấm từng tab để xem 5 điều quan trọng nhất. Xong là mình làm thử luôn nhé!' },
      tabs: [
        { label: { en: 'Tiny passages', vi: 'Đoạn văn siêu ngắn' },
          html: { en: '<p>Every Verbal question has its own passage of just <b>25–150 words</b>. One passage, one question. No long multi-page readings.</p><div class="tr-mini fd-en" lang="en">An octopus has no bones; the only hard part of its body is its small beak. As a result, an octopus can squeeze through almost any gap larger than that beak.</div><p class="tr-cap">That is a full passage.</p>',
                  vi: '<p>Mỗi câu Verbal có một đoạn văn riêng chỉ <b>25–150 từ</b>. Một đoạn, một câu hỏi. Không có bài đọc dài nhiều trang.</p><div class="tr-mini fd-en" lang="en">An octopus has no bones; the only hard part of its body is its small beak. As a result, an octopus can squeeze through almost any gap larger than that beak.</div><p class="tr-cap">Cả một đoạn văn chỉ dài thế này thôi.</p>' } },
        { label: { en: 'Grammar has rules', vi: 'Ngữ pháp có luật' },
          html: { en: '<p>Grammar questions test a <b>fixed set of rules</b>: verb agreement, punctuation, pronouns, verb tense. Learn each rule once, use it forever.</p><div class="tr-chips fd-en" lang="en"><span>uses</span><span>is using</span><span>has used</span><span class="is-odd">use</span></div><p class="tr-cap">Three choices go with a singular subject. One is different. Day 4 shows you how to use that.</p>',
                  vi: '<p>Câu ngữ pháp chỉ kiểm tra <b>một nhóm luật cố định</b>: chia động từ, dấu câu, đại từ, thì. Học mỗi luật một lần, dùng mãi.</p><div class="tr-chips fd-en" lang="en"><span>uses</span><span>is using</span><span>has used</span><span class="is-odd">use</span></div><p class="tr-cap">Ba đáp án đi với chủ ngữ số ít, một đáp án khác hẳn. Ngày 4 sẽ dạy bạn tận dụng điều này.</p>' } },
        { label: { en: 'Desmos is built in', vi: 'Toán có Desmos' },
          html: { en: '<p>A <b>Desmos graphing calculator</b> is built into the test for the whole Math section. Type an equation, see the graph, read the answer.</p><div class="tr-graph" aria-hidden="true"><svg viewBox="0 0 220 120"><path class="g-ax" d="M10 100 H210 M110 10 V112"/><path class="g-l" d="M40 110 Q110 -40 180 110"/><circle class="g-pt" cx="110" cy="35" r="5"/></svg></div><p class="tr-cap">Knowing Desmos well is a real weapon. Days 1, 2 and 8 train it.</p>',
                  vi: '<p>Máy tính đồ thị <b>Desmos</b> có sẵn trong bài thi cho toàn bộ phần Math. Gõ phương trình, nhìn đồ thị, đọc đáp án.</p><div class="tr-graph" aria-hidden="true"><svg viewBox="0 0 220 120"><path class="g-ax" d="M10 100 H210 M110 10 V112"/><path class="g-l" d="M40 110 Q110 -40 180 110"/><circle class="g-pt" cx="110" cy="35" r="5"/></svg></div><p class="tr-cap">Dùng giỏi Desmos là có thêm một “vũ khí”. Ngày 1, 2 và 8 sẽ luyện kỹ.</p>' } },
        { label: { en: 'It adapts to you', vi: 'Đề thích ứng' },
          html: { en: '<p>The test is <b>adaptive</b>. Do well on Module 1 and Module 2 gets harder, which is the route to a high score. So Module 1 matters a lot.</p><div class="tr-adapt"><span class="a1">Module 1</span><span class="arr">→</span><span class="a2 up">Harder Module 2 · higher ceiling</span><span class="a2 dn">Easier Module 2 · lower ceiling</span></div>',
                  vi: '<p>Bài thi <b>thích ứng</b> theo bạn. Làm tốt Module 1 thì Module 2 sẽ khó hơn, và đó là con đường lên điểm cao. Vì vậy Module 1 cực kỳ quan trọng.</p><div class="tr-adapt"><span class="a1">Module 1</span><span class="arr">→</span><span class="a2 up">Module 2 khó hơn · trần điểm cao</span><span class="a2 dn">Module 2 dễ hơn · trần điểm thấp</span></div>' } },
        { label: { en: 'No penalty', vi: 'Không trừ điểm' },
          html: { en: '<p><b>Wrong answers cost nothing.</b> Since 2016 there is no penalty for guessing, so never leave a question blank.</p><div class="tr-zero"><b>0</b><span>points lost for a wrong answer</span></div>',
                  vi: '<p><b>Sai không bị trừ điểm.</b> Từ năm 2016, đoán sai không mất gì, nên đừng bao giờ để trống câu nào.</p><div class="tr-zero"><b>0</b><span>điểm bị trừ khi trả lời sai</span></div>' } }
      ]
    }
  ],

  // ---------------- trial ----------------
  trialIntro: [
    { en: "Okay! No more talking, let's just try it!", vi: 'Okay! Không dài dòng nữa, hãy thử luôn nhé!' },
    { en: "Remember: there's nothing to worry about. At the start, everyone scores only around 800–1000 out of 1600.",
      vi: 'Nhớ này, không có gì là lo ngại cả, lúc đầu ai cũng sẽ chỉ được khoảng 800–1000/1600 thôi.' }
  ],
  sectionIntro: {
    verbal: { en: "Part 1: Verbal. My secret is 'roughly speaking…': read one sentence at a time, ask yourself what it roughly says, then put the pieces together. Don't translate word by word!",
              vi: 'Phần 1: Verbal. Bí kíp của mình là “Đại khái là…”: đọc từng câu, tự hỏi “đại khái câu này nói gì?”, rồi gom lại thành ý chính. Đừng dịch từng chữ nhé!' },
    math: { en: 'Part 2: Math. My secret: Ask, Given, Bridge. Read the last line first to see what is asked, list what you are given, then find the shortest bridge between them.',
            vi: 'Phần 2: Math. Bí kíp: Hỏi gì, Cho gì, Nối gì. Đọc dòng cuối trước để biết đề hỏi gì, liệt kê những gì đề cho, rồi tìm đường nối ngắn nhất.' }
  },
  praise: [
    { en: 'Correct!', vi: 'Chuẩn luôn!' }, { en: 'Nice one!', vi: 'Đúng rồi!' },
    { en: 'Exactly!', vi: 'Quá đỉnh!' }, { en: 'Spot on!', vi: 'Xuất sắc!' }
  ],
  oops: [
    { en: 'Ooh, so close.', vi: 'Ui, suýt nữa thôi.' }, { en: "Not quite, but that's a classic trap.", vi: 'Chưa đúng, nhưng đây là bẫy kinh điển đấy.' },
    { en: 'Hmm, that one fooled you.', vi: 'Hmm, câu này lừa bạn rồi.' }
  ],

  facts: {
    age: { en: 'Fun fact: the SAT is 100 years old! The first one was given on June 23, 1926.', vi: 'Fun fact: SAT tròn 100 tuổi! Bài thi đầu tiên diễn ra ngày 23/6/1926.',
           src: 'https://www.smithsonianmag.com/innovation/100-years-ago-students-across-the-us-took-the-first-sat-today-relatively-few-colleges-require-the-test-where-is-it-headed-180988997/' },
    army: { en: 'Fun fact: the SAT grew out of the Army Alpha, an IQ-style test given to World War I recruits.', vi: 'Fun fact: SAT ra đời từ Army Alpha, bài test kiểu IQ dành cho tân binh Thế chiến I.',
            src: 'https://www.pbs.org/wgbh/pages/frontline/shows/sats/where/history.html' },
    iq: { en: 'Fun fact: a 2004 study of 917 people found SAT scores correlate 0.82 with general intelligence. Thinking skills matter more than vocabulary!', vi: 'Fun fact: một nghiên cứu năm 2004 trên 917 người thấy điểm SAT tương quan 0,82 với trí tuệ tổng quát. Tư duy quan trọng hơn vốn từ!',
          src: 'https://pubmed.ncbi.nlm.nih.gov/15147489/' },
    s2400: { en: 'Fun fact: from 2005 to 2016 the top score was 2400, not 1600.', vi: 'Fun fact: từ 2005 đến 2016, điểm tối đa là 2400 chứ không phải 1600.',
             src: 'https://blog.prepscholar.com/whats-the-highest-new-sat-score-possible' },
    calc: { en: 'Fun fact: calculators were first allowed in 1994. Today a full graphing calculator, Desmos, is built right in.', vi: 'Fun fact: máy tính bỏ túi chỉ được mang vào từ năm 1994. Giờ thì Desmos có sẵn ngay trong bài thi.',
            src: 'https://www.manhattanreview.com/sat-history/' },
    digital: { en: 'Fun fact: the SAT went digital in March 2023 internationally and March 2024 in the US, and became about an hour shorter.', vi: 'Fun fact: SAT chuyển sang thi trên máy từ 3/2023 (quốc tế) và 3/2024 (Mỹ), ngắn hơn bản giấy khoảng một tiếng.',
               src: 'https://newsroom.collegeboard.org/digital-sat-launches-across-country-completing-transition-digital-and-providing-simpler-testing' },
    penalty: { en: 'Remember: wrong answers cost nothing, so never leave a blank on test day.', vi: 'Nhớ nhé: sai không bị trừ điểm, nên ngày thi đừng bỏ trống câu nào.',
               src: 'https://blog.prepscholar.com/whats-the-highest-new-sat-score-possible' }
  },

  results: [
    { max: 3, en: "That's a perfectly normal start. Everyone begins somewhere, and over the next 10 days I'll go with you step by step.",
      vi: 'Khởi đầu như vậy là hoàn toàn bình thường. Ai cũng bắt đầu từ đâu đó, và 10 ngày tới mình sẽ đi cùng bạn từng bước.' },
    { max: 6, en: 'A solid base! The 10-day course will turn your "almost right" answers into "definitely right".',
      vi: 'Nền khá đấy! Khóa 10 ngày sẽ biến những câu “gần đúng” của bạn thành “chắc chắn đúng”.' },
    { max: 9, en: "Impressive! You already have a good base. Move quickly through the early days and focus on what you missed.",
      vi: 'Ấn tượng! Bạn có nền tốt rồi. Hãy đi nhanh qua các ngày đầu và tập trung vào phần còn sai.' },
    { max: 10, en: 'A perfect 10! Use Foundation as a quick review, then head to Topical Drills.',
      vi: 'Hoàn hảo 10/10! Hãy dùng Foundation để ôn nhanh, rồi chuyển sang Topical Drills nhé.' }
  ],

  questions: [
    // ---------- VERBAL ----------
    {
      id: 'v1', sec: 'verbal', diff: 'Easy', skill: 'Words in Context', day: 1,
      seg: ['Engineers designed the new pedestrian bridge to be ______:', ' in strong winds, it can bend slightly without cracking.'],
      stem: 'Which choice completes the text with the most logical and precise word or phrase?',
      choices: ['fragile', 'flexible', 'ancient', 'expensive'], answer: 1, fact: 'age',
      right: { en: 'You used the part after the colon as your clue. That is exactly the move.', vi: 'Bạn đã dùng phần sau dấu hai chấm làm manh mối. Chuẩn bài!' },
      traps: {
        0: { en: '"Fragile" means easy to break, but the text says the bridge bends WITHOUT cracking. That is the opposite!', vi: '“Fragile” nghĩa là dễ vỡ, nhưng đoạn văn nói cây cầu uốn cong mà KHÔNG nứt. Ngược hẳn luôn!' },
        2: { en: '"Ancient" means very old, but the text says the bridge is new.', vi: '“Ancient” nghĩa là cổ xưa, mâu thuẫn với chữ “new” trong bài.' },
        3: { en: '"Expensive" might be true in real life, but the text says nothing about cost.', vi: '“Expensive” (đắt) có thể đúng ngoài đời, nhưng đoạn văn không nói gì về giá tiền.' }
      },
      decode: [
        { hl: 0, say: { en: 'First half, roughly speaking: the bridge was designed to be blank. The blank describes the bridge.', vi: 'Nửa đầu, đại khái là: cây cầu được thiết kế để “___”. Chỗ trống mô tả cây cầu.' } },
        { hl: 1, say: { en: 'After the colon, roughly: in strong wind it bends a little and does not crack. A colon means the second part explains the first.', vi: 'Sau dấu hai chấm, đại khái là: gió mạnh thì nó cong nhẹ mà không nứt. Dấu hai chấm nghĩa là phần sau giải thích phần trước.' } },
        { say: { en: 'So the blank means "able to bend without breaking": flexible. Tip: fill the blank with your own word first, then look at the choices.', vi: 'Vậy chỗ trống phải mang nghĩa “uốn được mà không gãy”: flexible. Mẹo: tự điền từ của mình trước, rồi mới nhìn đáp án.' } }
      ]
    },
    {
      id: 'v2', sec: 'verbal', diff: 'Easy', skill: 'Form, Structure, and Sense', day: 4,
      seg: ['The musicians in the city orchestra ______ together every morning before a concert.'],
      stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
      choices: ['practices', 'practice', 'has practiced', 'is practicing'], answer: 1, fact: 'army',
      right: { en: 'You found the real subject, "musicians", and ignored the distraction.', vi: 'Bạn đã tìm ra chủ ngữ thật là “musicians” và bỏ qua phần gây nhiễu.' },
      traps: {
        0: { en: 'Classic trap: the word right before the blank is "orchestra" (singular), but the real subject is "musicians" (plural).', vi: 'Bẫy kinh điển: từ đứng sát chỗ trống là “orchestra” (số ít), nhưng chủ ngữ thật là “musicians” (số nhiều).' },
        2: { en: '"Has" goes with a singular subject. The subject here is "musicians", which is plural.', vi: '“Has” đi với chủ ngữ số ít, mà chủ ngữ ở đây là “musicians”, số nhiều.' },
        3: { en: '"Is" goes with a singular subject. The subject here is "musicians", which is plural.', vi: '“Is” đi với chủ ngữ số ít, mà chủ ngữ ở đây là “musicians”, số nhiều.' }
      },
      decode: [
        { hl: 0, say: { en: 'Find the real subject: "The musicians", plural. "In the city orchestra" is just extra information. Cross it out.', vi: 'Tìm chủ ngữ thật: “The musicians”, số nhiều. “in the city orchestra” chỉ là phần bổ sung, gạch nó đi.' } },
        { say: { en: 'Odd one out: "practices", "has practiced" and "is practicing" all go with a singular subject. Only "practice" is different from the group.', vi: 'Mẹo Odd One Out: practices, has practiced, is practicing đều đi với chủ ngữ số ít. Chỉ có “practice” khác hẳn cả nhóm.' } },
        { say: { en: 'And the odd one out matches the plural subject. The musicians practice. Answer: practice.', vi: 'Và chính đáp án khác biệt đó lại hợp với chủ ngữ số nhiều: the musicians practice. Đáp án: practice.' } }
      ]
    },
    {
      id: 'v3', sec: 'verbal', diff: 'Medium', skill: 'Transitions', day: 2,
      seg: ['An octopus has no bones; the only hard part of its body is its small beak. ', '______, an octopus can squeeze through almost any gap larger than that beak.'],
      stem: 'Which choice completes the text with the most logical transition?',
      choices: ['However', 'As a result', 'For instance', 'In contrast'], answer: 1, fact: 'iq',
      right: { en: 'Cause and effect, named before you even looked at the choices. Perfect.', vi: 'Bạn đã gọi tên quan hệ nguyên nhân – kết quả. Tuyệt!' },
      traps: {
        0: { en: '"However" is for a contrast. Here the second sentence does not go against the first.', vi: '“However” dùng khi câu sau đi ngược câu trước. Ở đây hai câu không hề ngược nhau.' },
        2: { en: '"For instance" introduces an example. Squeezing through gaps is not an example of having no bones; it is a result of it.', vi: '“For instance” dẫn ra ví dụ. Chui qua khe không phải là ví dụ của “không có xương”, mà là hệ quả của nó.' },
        3: { en: '"In contrast" compares two different things. The text talks about one octopus the whole time.', vi: '“In contrast” so sánh hai thứ khác nhau. Đoạn văn chỉ nói về một con bạch tuộc.' }
      },
      decode: [
        { hl: 0, say: { en: 'Sentence 1, roughly: an octopus has no bones, only a hard beak.', vi: 'Câu 1, đại khái là: bạch tuộc không có xương, chỉ có cái mỏ cứng.' } },
        { hl: 1, say: { en: 'Sentence 2, roughly: it fits through any gap bigger than the beak.', vi: 'Câu 2, đại khái là: nó chui lọt mọi khe lớn hơn cái mỏ.' } },
        { say: { en: 'Connect them: no bones, so it fits through. That is cause and effect, so "As a result". Always name the relationship before reading the choices.', vi: 'Nối hai ý: vì không có xương nên chui lọt. Đó là nguyên nhân – kết quả, nên chọn “As a result”. Luôn gọi tên quan hệ trước khi nhìn đáp án.' } }
      ]
    },
    {
      id: 'v4', sec: 'verbal', diff: 'Medium', skill: 'Central Ideas and Details', day: 5,
      seg: [
        'For centuries, sailors told stories of rogue waves: single walls of water far taller than the waves around them. ',
        'Many scientists dismissed these reports as exaggerations. ',
        'Then, on January 1, 1995, a laser sensor on the Draupner platform in the North Sea recorded a wave about 26 meters high while the surrounding waves were about 12 meters high. ',
        'Since then, satellite data have shown that such waves, though rare, occur more often than scientists once believed.'
      ],
      stem: 'Which choice best states the main idea of the text?',
      choices: [
        'Sailors often exaggerated the height of ordinary ocean waves.',
        'Rogue waves, once doubted by many scientists, have been confirmed by measurements and are more common than expected.',
        'Laser sensors are more accurate than satellites for measuring the height of waves.',
        'Oil platforms in the North Sea are frequently damaged by rogue waves.'
      ], answer: 1, fact: 'digital',
      right: { en: 'You caught the turning point at the word "Then". Excellent reading.', vi: 'Đỉnh! Bạn đã bắt được bước ngoặt ở chữ “Then”.' },
      traps: {
        0: { en: 'That is what "many scientists" thought in sentence 2, but sentences 3 and 4 prove them wrong. A main idea has to cover the whole text.', vi: 'Đây là suy nghĩ của “nhiều nhà khoa học” ở câu 2, nhưng câu 3 và 4 đã lật ngược nó. Ý chính phải bao quát cả đoạn.' },
        2: { en: 'The text never compares lasers and satellites. This choice reuses words from the text to say something it does not say.', vi: 'Đoạn văn không hề so sánh laser với vệ tinh. Đáp án này mượn từ trong bài để nói một điều bài không nói.' },
        3: { en: 'Nothing in the text says platforms were damaged. It sounds reasonable, but it is invented.', vi: 'Bài không nói giàn khoan bị hư hại. Nghe thì hợp lý, nhưng là thông tin bịa thêm.' }
      },
      decode: [
        { hl: 0, say: { en: 'Sentence 1, roughly: sailors told stories about giant waves.', vi: 'Câu 1, đại khái là: thủy thủ kể chuyện về những con sóng khổng lồ.' } },
        { hl: 1, say: { en: 'Sentence 2: scientists did not believe them.', vi: 'Câu 2: các nhà khoa học không tin.' } },
        { hl: 2, say: { en: 'Sentence 3: in 1995 a sensor actually measured one. The word "Then" signals the turning point!', vi: 'Câu 3: năm 1995, máy đo được một con sóng như thế thật. Chữ “Then” báo hiệu bước ngoặt!' } },
        { hl: 3, say: { en: 'Sentence 4: and they happen more often than people thought.', vi: 'Câu 4: và chúng còn xuất hiện thường xuyên hơn người ta nghĩ.' } },
        { say: { en: 'Put it together: doubted, then proven real. Choice B tells exactly that story.', vi: 'Gom lại: bị nghi ngờ, rồi được chứng minh là có thật. Đáp án B kể đúng câu chuyện đó.' } }
      ]
    },
    {
      id: 'v5', sec: 'verbal', diff: 'Hard', skill: 'Inferences', day: 8,
      seg: [
        'On a certain island, a species of lizard has noticeably longer legs than members of the same species living on the nearby mainland. ',
        'Longer legs help lizards run quickly across open ground, but shorter legs make it easier to grip narrow branches. ',
        'Most of the island is open, rocky ground, while the mainland is covered by dense forest. ',
        'These observations suggest that ______'
      ],
      stem: 'Which choice most logically completes the text?',
      choices: [
        'the island lizards are unable to climb trees at all.',
        'the difference in leg length may be related to the kind of habitat each population lives in.',
        'the mainland lizards run faster across open ground than the island lizards do.',
        'the island will eventually become covered by dense forest.'
      ], answer: 1, fact: 's2400',
      right: { en: 'A Hard question, and you picked the modest answer over the extreme one. That is the skill.', vi: 'Câu Khó mà bạn chọn đúng đáp án “khiêm tốn” thay vì đáp án nói quá. Đó chính là kỹ năng!' },
      traps: {
        0: { en: 'The "too strong" trap. Longer legs make gripping branches harder, not impossible. Absolute words like "at all", "always" and "never" are warning signs.', vi: 'Bẫy “nói quá”. Chân dài làm bám cành khó hơn, chứ không phải không leo được. Những từ tuyệt đối như “at all”, “always”, “never” là dấu hiệu nguy hiểm.' },
        2: { en: 'That is backwards: longer legs mean faster running, and it is the island lizards that have longer legs.', vi: 'Ngược logic rồi: chân dài mới chạy nhanh, mà thằn lằn trên đảo mới là nhóm chân dài.' },
        3: { en: 'The text makes no prediction about the future of the island.', vi: 'Đoạn văn không dự đoán gì về tương lai của hòn đảo.' }
      },
      decode: [
        { hl: 0, say: { en: 'Sentence 1, roughly: island lizards have longer legs than mainland lizards.', vi: 'Câu 1, đại khái là: thằn lằn trên đảo chân dài hơn thằn lằn đất liền.' } },
        { hl: 1, say: { en: 'Sentence 2: long legs are good for running on open ground; short legs are good for gripping branches.', vi: 'Câu 2: chân dài thì chạy nhanh trên đất trống, chân ngắn thì bám cành tốt.' } },
        { hl: 2, say: { en: 'Sentence 3: the island is open ground; the mainland is forest.', vi: 'Câu 3: đảo là đất trống, đất liền là rừng rậm.' } },
        { hl: 3, say: { en: 'Sentence 4 asks: so what can we conclude? Combine the three: each group has the legs that suit where it lives.', vi: 'Câu 4 hỏi: vậy kết luận được gì? Ghép ba ý lại: mỗi nhóm có loại chân hợp với nơi nó sống.' } },
        { say: { en: 'Choice B says that, and it uses the careful words "may be". On Hard questions, the right answer usually says just enough, never too much.', vi: 'Đáp án B nói đúng như vậy, lại dùng chữ “may be” rất thận trọng. Ở câu Khó, đáp án đúng thường nói vừa đủ, không bao giờ nói quá.' } }
      ]
    },

    // ---------- MATH ----------
    {
      id: 'm1', sec: 'math', diff: 'Easy', skill: 'Linear equations in one variable', day: 1,
      stem: 'If \\(3x + 5 = 20\\), what is the value of \\(x\\)?',
      accept: ['5'], fact: 'calc',
      right: { en: 'Clean and quick. Two moves and done.', vi: 'Gọn gàng! Hai bước là xong.' },
      trapValues: {
        '15': { en: '15 is the value of 3x, not x. Ask: what does the question want? It wants x!', vi: '15 là giá trị của 3x, chưa phải x. Hỏi gì? Đề hỏi x cơ!' },
        '25/3': { en: 'Looks like you added 5 instead of subtracting it. To undo "+5", subtract 5.', vi: 'Hình như bạn đã cộng 5 thay vì trừ 5. Muốn bỏ “+5” thì phải trừ 5.' }
      },
      trapDefault: { en: "Let's check it together. Plug your answer back in: does 3 times it, plus 5, give 20?", vi: 'Cùng kiểm tra nhé. Thế đáp án của bạn vào: 3 nhân nó cộng 5 có ra 20 không?' },
      decode: [
        { say: { en: 'Ask: the last line wants the value of x.', vi: 'Hỏi gì? Dòng cuối hỏi giá trị của x.' } },
        { say: { en: 'Given: 3x + 5 = 20.', vi: 'Cho gì? 3x + 5 = 20.' } },
        { say: { en: 'Bridge: subtract 5 from both sides, 3x = 15. Divide by 3: x = 5.', vi: 'Nối gì? Bỏ 5 ở hai vế: 3x = 15. Chia cho 3: x = 5.' } }
      ]
    },
    {
      id: 'm2', sec: 'math', diff: 'Easy', skill: 'Percentages', day: 3,
      stem: 'A jacket costs $40. During a sale, its price is reduced by 25%. What is the sale price of the jacket?',
      choices: ['$10', '$30', '$35', '$50'], answer: 1, fact: 'penalty',
      right: { en: 'Yes! 75% of 40 in one step.', vi: 'Đúng rồi! 75% của 40, một phép nhân là xong.' },
      traps: {
        0: { en: '$10 is the amount taken OFF, not the new price. Ask: the question wants the sale price!', vi: '$10 là số tiền được GIẢM, không phải giá mới. Hỏi gì? Đề hỏi giá sau khi giảm!' },
        2: { en: '$35 means only $5 off. But 25% of 40 is 10, not 5.', vi: '$35 tức là chỉ giảm 5 đô. Nhưng 25% của 40 là 10 chứ không phải 5.' },
        3: { en: '$50 is a 25% increase. "Reduced" means it goes down.', vi: '$50 là giá TĂNG 25%. “Reduced” nghĩa là giảm.' }
      },
      decode: [
        { say: { en: 'Ask: the price after the discount.', vi: 'Hỏi gì? Giá sau khi giảm.' } },
        { say: { en: 'Given: original price 40, reduced by 25%.', vi: 'Cho gì? Giá gốc 40, giảm 25%.' } },
        { say: { en: 'Bridge: 25% off means 75% is left. 40 times 0.75 is 30. One multiplication, no separate discount step.', vi: 'Nối gì? Giảm 25% nghĩa là còn lại 75%. 40 × 0,75 = 30. Một phép nhân, khỏi tính tiền giảm riêng.' } }
      ]
    },
    {
      id: 'm3', sec: 'math', diff: 'Medium', skill: 'Linear functions', day: 2,
      stem: 'A taxi company charges a fixed fee of $3 plus $2 for each kilometer traveled. Which equation gives the total cost \\(C\\), in dollars, for a trip of \\(k\\) kilometers?',
      choices: ['\\(C = 3k + 2\\)', '\\(C = 2k + 3\\)', '\\(C = 5k\\)', '\\(C = 3 + 2 + k\\)'], answer: 1, fact: null,
      right: { en: 'Rate times k, plus the fixed fee. You nailed the structure.', vi: 'Giá mỗi km nhân k, cộng phí cố định. Bạn nắm đúng cấu trúc rồi!' },
      traps: {
        0: { en: 'You swapped the numbers. The number next to k is what you pay per kilometer, which is 2.', vi: 'Bạn đổi chỗ hai con số rồi. Số đứng cạnh k là tiền trả cho mỗi km, tức là 2.' },
        2: { en: '5k means $5 for every kilometer. The $3 fee is paid only once, so it is not multiplied by k.', vi: '5k nghĩa là mỗi km tốn 5 đô. Phí 3 đô chỉ trả một lần nên không nhân với k.' },
        3: { en: 'Each kilometer costs $2, so k has to be multiplied by 2.', vi: 'Mỗi km tốn 2 đô, nên k phải được nhân với 2.' }
      },
      decode: [
        { say: { en: 'Ask: a formula for the total cost C after k kilometers.', vi: 'Hỏi gì? Công thức tổng tiền C khi đi k km.' } },
        { say: { en: 'Given: a fixed fee of 3, paid once, and 2 for every kilometer.', vi: 'Cho gì? Phí cố định 3 đô (trả một lần) và 2 đô cho mỗi km.' } },
        { say: { en: 'Bridge: the part that grows with distance is 2k. Add the fixed part: C = 2k + 3. Quick check with 1 km: you pay 3 + 2 = 5, and 2 times 1 plus 3 is 5. It matches!', vi: 'Nối gì? Phần tăng theo quãng đường là 2k. Cộng phần cố định: C = 2k + 3. Thử nhanh với 1 km: trả 3 + 2 = 5 đô, và 2 × 1 + 3 = 5. Khớp!' } }
      ]
    },
    {
      id: 'm4', sec: 'math', diff: 'Medium', skill: 'Linear equations in one variable', day: 1,
      stem: 'If \\(4x - 2 = 10\\), what is the value of \\(2x - 1\\)?',
      accept: ['5'], fact: null,
      right: { en: 'Smart and lazy, in the best way!', vi: 'Lười một cách thông minh. Quá chuẩn!' },
      trapValues: {
        '3': { en: '3 is the value of x. Ask: the question wants 2x − 1, not x!', vi: '3 là giá trị của x. Hỏi gì? Đề hỏi 2x − 1, không phải x!' },
        '10': { en: '10 is the value of 4x − 2, the thing you were given. The question asks for something else.', vi: '10 là giá trị của 4x − 2, tức là cái đề đã cho. Đề hỏi một thứ khác cơ.' },
        '20': { en: 'You doubled instead of halving. 2x − 1 is half of 4x − 2.', vi: 'Bạn đã nhân đôi thay vì chia đôi. 2x − 1 bằng một nửa của 4x − 2.' }
      },
      trapDefault: { en: 'Close! Check what the question really asks for in its last line.', vi: 'Gần rồi! Đọc lại dòng cuối xem đề thật sự hỏi gì nhé.' },
      decode: [
        { say: { en: 'Ask: the value of 2x − 1. Not x!', vi: 'Hỏi gì? Giá trị của 2x − 1. Không phải x!' } },
        { say: { en: 'Given: 4x − 2 = 10.', vi: 'Cho gì? 4x − 2 = 10.' } },
        { say: { en: 'Bridge: look closely, 4x − 2 is exactly twice 2x − 1. So 2x − 1 = 10 ÷ 2 = 5. Smart and lazy: you never needed x!', vi: 'Nối gì? Nhìn kỹ: 4x − 2 chính là 2 lần (2x − 1). Vậy 2x − 1 = 10 : 2 = 5. Lười một cách thông minh: chẳng cần tìm x!' } }
      ]
    },
    {
      id: 'm5', sec: 'math', diff: 'Hard', skill: 'Systems of two linear equations in two variables', day: 4,
      stem: 'A school play sold 50 tickets in total. Student tickets cost $4 each, and adult tickets cost $10 each. If the total amount collected was $320, how many adult tickets were sold?',
      choices: ['15', '20', '30', '35'], answer: 1, fact: null,
      right: { en: 'You answered the question that was asked: adult tickets. Great finish!', vi: 'Bạn đã trả lời đúng câu được hỏi: vé người lớn. Kết thúc đẹp!' },
      traps: {
        0: { en: 'Check it: 15 adult tickets means 35 student tickets, and 35 × 4 + 15 × 10 = 290, not 320.', vi: 'Thử lại nhé: 15 vé người lớn thì có 35 vé học sinh, 35 × 4 + 15 × 10 = 290, không phải 320.' },
        2: { en: '30 is the number of STUDENT tickets. Ask: the question wants adult tickets!', vi: '30 là số vé HỌC SINH. Hỏi gì? Đề hỏi vé người lớn!' },
        3: { en: '35 adult tickets would already be $350, more than $320.', vi: '35 vé người lớn đã là 350 đô, vượt quá 320 rồi.' }
      },
      decode: [
        { say: { en: 'Ask: the number of ADULT tickets. Underline "adult" right away.', vi: 'Hỏi gì? Số vé NGƯỜI LỚN. Gạch chân chữ “adult” ngay!' } },
        { say: { en: 'Given: 50 tickets in total, prices 4 and 10, total money 320.', vi: 'Cho gì? Tổng 50 vé, giá 4 và 10 đô, tổng tiền 320.' } },
        { say: { en: 'Bridge: let a be adult tickets, so students are 50 − a. Money: 4 times (50 − a) plus 10a equals 320. That gives 200 + 6a = 320, so a = 20.', vi: 'Nối gì? Gọi a là số vé người lớn, vé học sinh là 50 − a. Tiền: 4(50 − a) + 10a = 320, ra 200 + 6a = 320, nên a = 20.' } },
        { say: { en: 'Smart and lazy: just test the choices! a = 20 means 30 students: 120 + 200 = 320. Right away.', vi: 'Lười thông minh: thử luôn đáp án! a = 20 thì 30 vé học sinh: 120 + 200 = 320. Đúng ngay.' } }
      ]
    }
  ]
};
