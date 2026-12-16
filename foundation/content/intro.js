/* intro.js — the SATLAB Foundation landing page: what the SAT is, facts (with sources),
   the two core philosophies, and how the course works. English + Vietnamese. */
window.FOUNDATION_INTRO = {
  tagline: {
    en: 'Ten short days that take you from “What is the SAT?” to knowing how to attack every question type. Each day pairs one Reading & Writing skill with one Math skill, adds a side quest (Desmos, grammar shortcuts, pacing), and ends with real questions from the SATLab bank.',
    vi: 'Mười ngày ngắn gọn đưa bạn từ “SAT là gì?” đến việc biết cách xử lý từng dạng câu hỏi. Mỗi ngày gồm một kỹ năng Reading & Writing, một kỹ năng Math, một nhiệm vụ phụ (Desmos, mẹo ngữ pháp, phân bổ thời gian) và kết thúc bằng câu hỏi thật từ ngân hàng SATLab.'
  },

  // ── 1. What the SAT really is ─────────────────────────────────
  about: {
    kicker: { en: 'Start here', vi: 'Bắt đầu từ đây' },
    title: { en: 'What is the SAT, really?', vi: 'SAT thực sự là gì?' },
    blocks: [
      { type: 'callout', tone: 'myth',
        title: { en: 'The biggest myth: “The SAT is an English test.”', vi: 'Hiểu lầm lớn nhất: “SAT là bài thi tiếng Anh.”' },
        html: {
          en: '<p>Many students, especially international students, think the SAT mostly rewards great English. It does not. You need solid, everyday English to <i>read</i> the questions, but what the test actually scores is <b>reasoning</b>: finding what a text really claims, spotting what follows logically, checking whether evidence supports a claim, applying a small set of grammar rules exactly, and solving math problems precisely.</p><p>That is why students who are strong in math, physics and the other sciences often have an advantage: they are already trained to break a problem into parts, work from evidence and eliminate what cannot be true. English is the vehicle; logic is what gets graded.</p>',
          vi: '<p>Nhiều bạn, đặc biệt là học sinh quốc tế, nghĩ SAT chủ yếu chấm tiếng Anh giỏi. Không phải vậy. Bạn cần tiếng Anh vững ở mức dùng hằng ngày để <i>đọc hiểu</i> đề, nhưng thứ bài thi thực sự chấm điểm là <b>tư duy logic</b>: tìm ra văn bản thật sự khẳng định điều gì, nhận ra điều gì suy ra được, kiểm tra bằng chứng có ủng hộ nhận định không, áp dụng chính xác một số ít quy tắc ngữ pháp, và giải toán cẩn thận.</p><p>Vì thế các bạn giỏi Toán, Vật lý và các môn tự nhiên thường có lợi thế: các bạn đã quen chia nhỏ vấn đề, lập luận dựa trên dữ kiện và loại bỏ những gì không thể đúng. Tiếng Anh chỉ là phương tiện; logic mới là thứ được chấm điểm.</p>'
        } },
      { type: 'text', html: {
        en: '<p>The SAT is a standardized test made by the College Board and used for admission to colleges and universities, mainly in the United States. Since 2023 for international students and 2024 in the US, it is taken on a laptop or tablet in the <b>Bluebook</b> app, and it is <b>adaptive</b>: how you do in the first module of a section decides whether the second module is easier or harder.</p>',
        vi: '<p>SAT là bài thi chuẩn hóa do College Board xây dựng, được dùng để xét tuyển đại học, chủ yếu tại Mỹ. Từ năm 2023 với thí sinh quốc tế và 2024 tại Mỹ, bài thi được làm trên laptop hoặc máy tính bảng qua ứng dụng <b>Bluebook</b>, và mang tính <b>thích ứng</b>: kết quả module đầu tiên của mỗi phần quyết định module thứ hai sẽ dễ hơn hay khó hơn.</p>'
      } },
      { type: 'table',
        caption: { en: 'The Digital SAT at a glance', vi: 'Tổng quan Digital SAT' },
        head: [{ en: 'Section', vi: 'Phần thi' }, { en: 'Modules', vi: 'Module' }, { en: 'Questions', vi: 'Số câu' }, { en: 'Time', vi: 'Thời gian' }, { en: 'Score', vi: 'Điểm' }],
        rows: [
          [{ en: 'Reading & Writing', vi: 'Reading & Writing' }, '2', { en: '27 per module (54)', vi: '27 mỗi module (54)' }, { en: '32 min per module', vi: '32 phút mỗi module' }, '200–800'],
          [{ en: 'Math', vi: 'Math' }, '2', { en: '22 per module (44)', vi: '22 mỗi module (44)' }, { en: '35 min per module', vi: '35 phút mỗi module' }, '200–800'],
          [{ en: '<b>Total</b>', vi: '<b>Tổng</b>' }, '4', '<b>98</b>', { en: '<b>2 h 14 min</b> (+ a 10-min break)', vi: '<b>2 giờ 14 phút</b> (+ 10 phút nghỉ)' }, '<b>400–1600</b>']
        ] },
      { type: 'steps', title: { en: 'Five things every beginner should know', vi: 'Năm điều người mới nhất định phải biết' }, items: [
        { title: { en: 'Reading passages are short.', vi: 'Đoạn văn Reading rất ngắn.' },
          html: { en: 'Each Reading & Writing question has its own short text (about 25–150 words) and exactly one question. No more 700-word essays.', vi: 'Mỗi câu Reading & Writing có một đoạn văn ngắn riêng (khoảng 25–150 từ) và chỉ một câu hỏi. Không còn những bài đọc 700 chữ nữa.' } },
        { title: { en: 'The questions come in a fixed order.', vi: 'Các dạng câu xuất hiện theo thứ tự cố định.' },
          html: { en: 'Reading & Writing goes roughly: vocabulary in context → structure and purpose → main ideas and evidence → inferences → grammar (boundaries, verb forms) → transitions and note synthesis. You will learn each one in this course.', vi: 'Reading & Writing đi theo thứ tự đại khái: từ vựng theo ngữ cảnh → cấu trúc và mục đích → ý chính và bằng chứng → suy luận → ngữ pháp (dấu câu, dạng động từ) → từ nối và tổng hợp ghi chú. Khóa học này dạy bạn từng dạng.' } },
        { title: { en: 'A calculator is allowed on all of Math.', vi: 'Được dùng máy tính cho toàn bộ phần Math.' },
          html: { en: 'Bluebook has a built-in Desmos graphing calculator. Knowing Desmos well can turn a 2-minute algebra problem into a 20-second one, so we train it as a side quest.', vi: 'Bluebook có sẵn máy tính đồ thị Desmos. Dùng Desmos thành thạo có thể biến bài đại số 2 phút thành 20 giây, nên chúng ta luyện nó trong các nhiệm vụ phụ.' } },
        { title: { en: 'Wrong answers cost nothing.', vi: 'Sai không bị trừ điểm.' },
          html: { en: 'Never leave a question blank. If you are out of time, eliminate what you can and guess.', vi: 'Đừng bao giờ bỏ trống. Nếu hết giờ, hãy loại trừ đáp án sai chắc chắn rồi đoán.' } },
        { title: { en: 'Module 1 matters most.', vi: 'Module 1 quan trọng nhất.' },
          html: { en: 'A strong first module unlocks the harder second module, which is the only route to the top scores. Careful beats fast in Module 1.', vi: 'Làm tốt module 1 sẽ mở ra module 2 khó hơn, con đường duy nhất để đạt điểm cao nhất. Ở module 1, cẩn thận quan trọng hơn nhanh.' } }
      ] }
    ]
  },

  // ── 2. Facts ─────────────────────────────────────────────────
  facts: {
    kicker: { en: 'Fun facts', vi: 'Fun fact' },
    title: { en: 'The SAT has a 100-year story', vi: 'SAT có một câu chuyện dài 100 năm' },
    note: {
      en: 'Each fact links to its source. A strong correlation with general reasoning ability does not make the SAT an IQ test, and your score can rise with practice: that is the whole point of this course.',
      vi: 'Mỗi fact đều có nguồn bên dưới. Tương quan mạnh với năng lực tư duy tổng quát không có nghĩa SAT là bài kiểm tra IQ, và điểm của bạn hoàn toàn tăng được nhờ luyện tập: đó chính là mục đích của khóa học này.'
    },
    items: [
      { big: '1926',
        title: { en: 'A century old', vi: 'Tròn 100 tuổi' },
        text: { en: 'The first SAT was given on June 23, 1926, to about 8,000 students. 2026 is its 100th year.', vi: 'Bài SAT đầu tiên được tổ chức ngày 23/6/1926 với khoảng 8.000 học sinh. Năm 2026 là năm thứ 100 của SAT.' },
        src: [{ name: 'Smithsonian', url: 'https://www.smithsonianmag.com/innovation/100-years-ago-students-across-the-us-took-the-first-sat-today-relatively-few-colleges-require-the-test-where-is-it-headed-180988997/' }, { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_SAT' }] },
      { big: 'WWI',
        title: { en: 'Born from an army test', vi: 'Có “tổ tiên” là bài test quân đội' },
        text: { en: 'Psychologist Carl Brigham adapted the SAT from the Army Alpha, a test given to World War I recruits and the first IQ-style test taken by people in very large numbers.', vi: 'Nhà tâm lý học Carl Brigham phát triển SAT dựa trên Army Alpha, bài kiểm tra dành cho tân binh trong Thế chiến I và là bài test kiểu IQ đầu tiên được tổ chức trên diện rộng.' },
        src: [{ name: 'PBS Frontline', url: 'https://www.pbs.org/wgbh/pages/frontline/shows/sats/where/history.html' }, { name: 'EBSCO', url: 'https://www.ebsco.com/research-starters/education/scholastic-aptitude-test-sat-begins' }] },
      { big: '0.82',
        title: { en: 'Closely linked to IQ', vi: 'Liên hệ chặt chẽ với IQ' },
        text: { en: 'A 2004 study of 917 people found SAT scores correlated 0.82 with general intelligence (g). The researchers even published equations to estimate IQ from SAT scores. It is a strong link, not an IQ test.', vi: 'Một nghiên cứu năm 2004 trên 917 người cho thấy điểm SAT tương quan 0,82 với trí tuệ tổng quát (g). Các tác giả còn công bố công thức ước tính IQ từ điểm SAT. Đây là mối liên hệ mạnh, chứ SAT không phải bài kiểm tra IQ.' },
        src: [{ name: 'Frey & Detterman, Psychological Science (2004)', url: 'https://pubmed.ncbi.nlm.nih.gov/15147489/' }] },
      { big: '2400',
        title: { en: '1600 → 2400 → 1600', vi: '1600 → 2400 → 1600' },
        text: { en: 'For decades the maximum was 1600. In 2005 a Writing section raised it to 2400; in 2016 the test went back to 1600.', vi: 'Suốt nhiều thập kỷ, điểm tối đa là 1600. Năm 2005, phần Writing được thêm vào nâng điểm tối đa lên 2400; đến năm 2016 bài thi quay lại thang 1600.' },
        src: [{ name: 'PrepScholar', url: 'https://blog.prepscholar.com/whats-the-highest-new-sat-score-possible' }, { name: 'Manhattan Review', url: 'https://www.manhattanreview.com/sat-changes/' }] },
      { big: '0',
        title: { en: 'No penalty for guessing', vi: 'Đoán sai không bị trừ điểm' },
        text: { en: 'Until 2016, wrong answers lost points. Since then they cost nothing, so an empty answer is always a wasted chance.', vi: 'Trước năm 2016, trả lời sai bị trừ điểm. Từ đó đến nay thì không, nên bỏ trống luôn là phí một cơ hội.' },
        src: [{ name: 'Pew Research Center', url: 'https://www.pewresearch.org/short-reads/2026/06/11/for-the-100th-anniversary-of-the-sat-a-look-at-standardized-test-scores-over-time/' }, { name: 'PrepScholar', url: 'https://blog.prepscholar.com/whats-the-highest-new-sat-score-possible' }] },
      { big: '1994',
        title: { en: 'From no calculator to Desmos', vi: 'Từ không máy tính đến Desmos' },
        text: { en: 'Calculators were first allowed in 1994. Today a full graphing calculator (Desmos) is built into the test for the whole Math section.', vi: 'Máy tính bỏ túi lần đầu được phép mang vào năm 1994. Ngày nay, máy tính đồ thị Desmos được tích hợp sẵn trong bài thi cho toàn bộ phần Math.' },
        src: [{ name: 'Pew Research Center', url: 'https://www.pewresearch.org/short-reads/2026/06/11/for-the-100th-anniversary-of-the-sat-a-look-at-standardized-test-scores-over-time/' }, { name: 'Manhattan Review', url: 'https://www.manhattanreview.com/sat-history/' }] },
      { big: '2023',
        title: { en: 'Paper to digital', vi: 'Từ giấy sang máy tính' },
        text: { en: 'The digital SAT started in March 2023 for international students and on March 9, 2024 in the US. It is about an hour shorter than the paper test, with one short passage per question.', vi: 'SAT trên máy tính bắt đầu từ tháng 3/2023 với thí sinh quốc tế và ngày 9/3/2024 tại Mỹ. Bài thi ngắn hơn bản giấy khoảng một tiếng, mỗi câu hỏi đi kèm một đoạn văn ngắn.' },
        src: [{ name: 'College Board', url: 'https://newsroom.collegeboard.org/digital-sat-launches-across-country-completing-transition-digital-and-providing-simpler-testing' }, { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/SAT' }] }
    ]
  },

  // ── 3. The two philosophies ──────────────────────────────────
  philosophy: {
    kicker: { en: 'The two core ideas of this course', vi: 'Hai triết lý cốt lõi của khóa học' },
    title: { en: 'How to think on the SAT', vi: 'Cách tư duy khi làm SAT' },
    blocks: [
      { type: 'heading', kicker: { en: 'Reading & Writing', vi: 'Reading & Writing' }, text: { en: 'Philosophy 1 · “Roughly, it says…”', vi: 'Triết lý 1 · “Đại khái là…”' } },
      { type: 'dialogue', lines: [
        { who: 'panic', html: { en: '“Whoa, a wall of text. This is way too much!”', vi: '“Woah, khiếp, một đoạn văn bản siêu nhiều chữ, overwhelming quá!”' } },
        { who: 'calm', html: { en: 'Calm down. One sentence at a time.', vi: 'Bình tĩnh, đọc từng câu đã nào.' } },
        { who: 'calm', html: { en: 'Okay, sentence 1. <i>(reads)</i> Hmm, roughly: it says A is a physicist who discovered B. That’s all, right? Okay, decoded. On to sentence 2.', vi: 'Oke, đọc dòng thứ nhất. <i>(đọc xong)</i> Hừm, đại khái là câu 1 nói về A, một nhà vật lý học, khám phá ra B thôi đúng không? Okay, decoded, tiếp đến dòng 2 nào.' } },
        { who: 'calm', html: { en: 'Sentence 2. <i>(reads)</i> Roughly: more background on A, who worked in the golden age of B scientists. That’s all? Decoded. Next.', vi: 'Oke, đọc dòng thứ hai. <i>(đọc xong)</i> Đại khái là câu 2 nói tiếp về tiểu sử của A trong thời kỳ vàng son của các nhà khoa học B thôi đúng không? Okay, decoded, tiếp đến câu cuối.' } },
        { who: 'note', html: { en: '(…and so on, sentence by sentence.)', vi: '(… cứ tiếp tục như thế với từng câu.)' } },
        { who: 'calm', html: { en: 'So this whole long text only says three things: A is a physicist, A discovered B, and A thinks C’s claim D is wrong. That’s it, right?', vi: 'Oke, vậy đại khái cả đoạn văn dài dằng dặc này chỉ nói 3 thứ: A là một nhà vật lý học, A khám phá ra B, và A cho rằng nhận định D của C là sai. Thế thôi đúng không?' } }
      ] },
      { type: 'callout', tone: 'key', title: { en: 'Why it works', vi: 'Vì sao triết lý này hiệu quả' }, html: {
        en: '<p>Your brain can hold only a few ideas at once. Reading a whole passage and then trying to remember it overloads that memory. Shrinking each sentence into one short “roughly” line does three things:</p><ul><li>You spot the <b>keywords</b> (names, the key finding, words like <i>however</i>, <i>but</i>, <i>surprisingly</i>).</li><li>You turn a long text into a small list of <b>main ideas</b>, which is exactly what the answer choices are built from.</li><li>You notice the <b>turn</b>: the moment the author agrees, disagrees or changes direction. Most questions are about that turn.</li></ul>',
        vi: '<p>Não chỉ giữ được vài ý cùng lúc. Đọc hết cả đoạn rồi mới cố nhớ sẽ làm trí nhớ quá tải. Thu gọn mỗi câu thành một dòng “đại khái là” giúp bạn ba việc:</p><ul><li>Bắt được <b>từ khóa</b> (tên riêng, phát hiện chính, các từ như <i>however</i>, <i>but</i>, <i>surprisingly</i>).</li><li>Biến một đoạn dài thành danh sách ngắn các <b>ý chính</b>, mà đáp án cũng được xây từ chính những ý này.</li><li>Nhận ra <b>điểm chuyển</b>: lúc tác giả đồng ý, phản bác hay đổi hướng. Phần lớn câu hỏi xoay quanh điểm chuyển đó.</li></ul>'
      } },
      { type: 'decoder', id: 'intro-decoder',
        title: { en: 'Try it: a text about a physicist', vi: 'Thử ngay: đoạn văn về một nhà vật lý' },
        intro: { en: 'Read one sentence, write what it roughly says, then compare. The highlighted words are the keywords we used.', vi: 'Đọc một câu, viết đại khái câu đó nói gì, rồi so với gợi ý. Những từ được tô sáng là từ khóa mà gợi ý dựa vào.' },
        sentences: [
          { text: 'In 1932, <mark>physicist Carl Anderson</mark> photographed the track of a particle that behaved like an electron but <mark>carried a positive charge</mark>.',
            gist: { en: 'A (Anderson, a physicist) found B (a positive “electron”).', vi: 'A (Anderson, nhà vật lý) phát hiện ra B (một hạt giống electron nhưng mang điện dương).' } },
          { text: 'The particle, later named the <mark>positron</mark>, had been <mark>predicted</mark> a few years earlier by <mark>Paul Dirac</mark>, whose equations suggested that every particle might have an oppositely charged twin.',
            gist: { en: 'B is the positron, and C (Dirac) had predicted it.', vi: 'B tên là positron, và C (Dirac) đã dự đoán ra nó từ trước.' } },
          { text: 'Many physicists, however, <mark>doubted</mark> Dirac’s idea, treating the strange solutions in his equations as mathematical leftovers rather than real objects.',
            gist: { en: 'Many people doubted C’s idea. (Note the turn: “however”.)', vi: 'Nhiều người nghi ngờ ý tưởng của C. (Chú ý điểm chuyển: “however”.)' } },
          { text: 'Anderson’s photographs <mark>ended that debate</mark>, showing that antimatter was not merely a curiosity on paper.',
            gist: { en: 'A’s discovery proved C right.', vi: 'Phát hiện của A chứng minh C đúng.' } }
        ],
        final: {
          stem: 'Which choice best states the main idea of the text?',
          choices: [
            'Paul Dirac photographed the first positron after many physicists doubted that it existed.',
            'Carl Anderson’s discovery of the positron confirmed a prediction that many physicists had doubted.',
            'Many physicists believed that Dirac’s equations contained serious mathematical errors.',
            'Antimatter is now considered a mathematical curiosity rather than a real object.'
          ],
          answer: 1,
          explain: { en: 'Our four “roughly” lines add up to: A found B → C predicted B → people doubted C → A proved C right. Choice A swaps the people, C exaggerates “doubted” into “errors”, and D says the opposite of the last sentence.', vi: 'Bốn dòng “đại khái là” cộng lại thành: A tìm ra B → C đã dự đoán B → mọi người nghi ngờ C → A chứng minh C đúng. Đáp án A đảo người, C phóng đại “nghi ngờ” thành “sai sót”, còn D nói ngược với câu cuối.' }
        } },

      { type: 'heading', kicker: { en: 'Math', vi: 'Math' }, text: { en: 'Philosophy 2 · Ask, Given, Bridge', vi: 'Triết lý 2 · Hỏi gì, Cho gì, Nối gì' } },
      { type: 'dialogue', lines: [
        { who: 'panic', html: { en: '“Letters, numbers, a long story about a store… where do I even start?”', vi: '“Toàn chữ với số, lại còn một câu chuyện dài về cửa hàng… bắt đầu từ đâu bây giờ?”' } },
        { who: 'calm', html: { en: 'Calm down. Read the <b>last line</b> first. What is it actually <b>asking</b>? Not x? Then x is not my answer.', vi: 'Bình tĩnh. Đọc <b>dòng cuối</b> trước đã. Đề thật sự <b>hỏi</b> cái gì? Không hỏi x à? Vậy x không phải đáp án của mình.' } },
        { who: 'calm', html: { en: 'Now, what am I <b>given</b>? Let me list it: this equation, that number, this condition. Okay, decoded.', vi: 'Giờ đề <b>cho</b> mình những gì? Liệt kê ra nào: phương trình này, con số kia, điều kiện này. Okay, decoded.' } },
        { who: 'calm', html: { en: 'Last: what is the <b>bridge</b> from Given to Ask? A formula? A substitution? Or is Desmos just faster here?', vi: 'Cuối cùng: <b>nối</b> từ cái đã cho đến cái cần tìm bằng gì? Một công thức? Thế số? Hay dùng Desmos cho nhanh?' } },
        { who: 'calm', html: { en: 'Solved. One last look: does my number answer what was <b>asked</b>?', vi: 'Giải xong. Nhìn lại lần cuối: con số của mình có trả lời đúng cái đề <b>hỏi</b> không?' } }
      ] },
      { type: 'callout', tone: 'key', title: { en: 'Two rules that come with it', vi: 'Hai nguyên tắc đi kèm' }, html: {
        en: '<ul><li><b>Never solve the question they did not ask.</b> The SAT loves asking for \\(3x\\) or \\(x+2\\) instead of \\(x\\). Many wrong choices are the right answer to the wrong question.</li><li><b>Be smart-lazy.</b> Before you start a long calculation, ask: is there a shortcut? Plug in a number, test the answer choices, or let Desmos do the algebra. The fastest correct method is the best method.</li></ul>',
        vi: '<ul><li><b>Đừng giải cái đề không hỏi.</b> SAT rất hay hỏi \\(3x\\) hay \\(x+2\\) thay vì \\(x\\). Nhiều đáp án sai chính là đáp án đúng của… một câu hỏi khác.</li><li><b>Lười một cách thông minh.</b> Trước khi lao vào một phép tính dài, hãy hỏi: có đường tắt không? Thế một con số, thử từng đáp án, hay để Desmos làm phần đại số. Cách nhanh nhất mà vẫn đúng là cách tốt nhất.</li></ul>'
      } },
      { type: 'mathframe', id: 'intro-frame',
        problem: 'If \\(2x + 3 = 11\\), what is the value of \\(6x + 9\\)?',
        steps: [
          { q: { en: 'What does the question ask for?', vi: 'Đề hỏi tìm cái gì?' }, choices: ['\\(x\\)', '\\(2x + 3\\)', '\\(6x + 9\\)', '\\(11\\)'], answer: 2,
            explain: { en: 'The last line asks for \\(6x + 9\\). Finding \\(x\\) is at most a middle step.', vi: 'Dòng cuối hỏi \\(6x + 9\\). Tìm \\(x\\) cùng lắm chỉ là bước trung gian.' } },
          { q: { en: 'What are we given?', vi: 'Đề cho mình biết gì?' }, choices: ['\\(6x + 9 = 11\\)', '\\(2x + 3 = 11\\)', '\\(x = 11\\)', { en: 'Nothing useful', vi: 'Không có gì hữu ích' }], answer: 1,
            explain: { en: 'The only fact we have is \\(2x + 3 = 11\\).', vi: 'Dữ kiện duy nhất là \\(2x + 3 = 11\\).' } },
          { q: { en: 'What is the fastest bridge?', vi: 'Cách nối nhanh nhất là gì?' },
            choices: [{ en: 'Notice that \\(6x + 9 = 3(2x + 3)\\), so multiply 11 by 3', vi: 'Nhận ra \\(6x + 9 = 3(2x + 3)\\), nên nhân 11 với 3' }, { en: 'Add 6 to both sides', vi: 'Cộng 6 vào hai vế' }, { en: 'Divide 11 by 6', vi: 'Chia 11 cho 6' }, { en: 'Subtract 9 from 11', vi: 'Lấy 11 trừ 9' }], answer: 0,
            explain: { en: '\\(6x + 9\\) is exactly 3 times \\(2x + 3\\). Solving for \\(x = 4\\) first and then computing \\(6(4) + 9\\) also works; it is just one step longer.', vi: '\\(6x + 9\\) đúng bằng 3 lần \\(2x + 3\\). Giải \\(x = 4\\) rồi tính \\(6(4) + 9\\) cũng được, chỉ dài hơn một bước.' } }
        ],
        final: { type: 'spr', stem: 'What is the value of \\(6x + 9\\)?', accept: ['33'], explain: { en: '\\(3 \\times 11 = 33\\). Check: \\(x = 4\\), and \\(6(4) + 9 = 33\\).', vi: '\\(3 \\times 11 = 33\\). Kiểm tra: \\(x = 4\\), và \\(6(4) + 9 = 33\\).' } } }
    ]
  },

  // ── 4. The course ────────────────────────────────────────────
  course: {
    kicker: { en: 'The course', vi: 'Lộ trình' },
    title: { en: 'Ten days, one skill pair at a time', vi: 'Mười ngày, mỗi ngày một cặp kỹ năng' },
    blocks: [
      { type: 'text', html: {
        en: '<p>Each day takes about an hour and has the same rhythm: <b>learn</b> one Reading & Writing skill and one Math skill, <b>practice</b> them actively (you write, choose, sort and solve, not just read), do a <b>side quest</b>, then finish with <b>real questions</b> from the SATLab bank.</p><p>The order is deliberate. We start with the skills that appear most often and pay off fastest (vocabulary in context, linear equations), build up to the ones that need them (systems, functions, evidence), and end with geometry, trigonometry and a full-test strategy. Try to do one day at a time with a rest day in between: spacing your practice helps you remember far more than cramming.</p>',
        vi: '<p>Mỗi ngày mất khoảng một tiếng và có cùng một nhịp: <b>học</b> một kỹ năng Reading & Writing và một kỹ năng Math, <b>luyện chủ động</b> (bạn tự viết, chọn, phân loại và giải, không chỉ đọc), làm một <b>nhiệm vụ phụ</b>, rồi kết thúc bằng <b>câu hỏi thật</b> từ ngân hàng SATLab.</p><p>Thứ tự các ngày được sắp xếp có chủ đích. Bắt đầu bằng những kỹ năng xuất hiện nhiều nhất và tăng điểm nhanh nhất (từ vựng theo ngữ cảnh, phương trình bậc nhất), sau đó đến những kỹ năng cần nền tảng đó (hệ phương trình, hàm số, bằng chứng), và kết thúc bằng hình học, lượng giác và chiến lược làm cả bài. Nên học mỗi lần một ngày và nghỉ xen kẽ: học cách quãng giúp nhớ lâu hơn nhiều so với học dồn.</p>'
      } }
    ]
  }
};
