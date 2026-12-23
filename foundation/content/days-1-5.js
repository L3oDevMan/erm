/* days-1-5.js — SATLAB Foundation, Days 1–5. English + Vietnamese.
   Example questions written for this course are in English (as on the real test); every explanation is bilingual.
   Bank practice points at question ids in questionbank.js (Reading & Writing) and math_modules.js (Math). */
window.FOUNDATION_DAYS = (window.FOUNDATION_DAYS || []).concat([

// ═══════════════════════════ DAY 1 ═══════════════════════════
{ n: 1, minutes: 60,
  title: { en: 'Words in Context · Linear Equations · Desmos 101', vi: 'Words in Context · Phương trình bậc nhất · Desmos 101' },
  summary: { en: 'The most common Reading & Writing question, the most basic Math skill, and your first steps with the calculator you get on test day.', vi: 'Dạng câu Reading & Writing phổ biến nhất, kỹ năng Math nền tảng nhất, và những bước đầu với máy tính Desmos có sẵn trong phòng thi.' },
  tags: [{ kind: 'rw', label: 'Words in Context' }, { kind: 'math', label: { en: 'Linear equations', vi: 'Phương trình bậc nhất' } }, { kind: 'side', label: 'Desmos' }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Craft and Structure', vi: 'Reading & Writing · Craft and Structure' }, title: 'Words in Context', blocks: [
      { type: 'text', html: {
        en: '<p>You get a short text with a blank (<code>______</code>) and four words. The question is always: <i>“Which choice completes the text with the most logical and precise word or phrase?”</i> In the SATLab bank, about <b>one in six</b> Reading & Writing questions is this type, so it is the best place to start.</p><p>The trap: all four words are real English words, and you may know only two of them. Good news: you do not need to know every word. The text always contains a <b>clue</b> that tells you what the blank must mean.</p>',
        vi: '<p>Bạn sẽ thấy một đoạn văn ngắn có chỗ trống (<code>______</code>) và bốn từ để chọn. Câu hỏi luôn là: <i>“Which choice completes the text with the most logical and precise word or phrase?”</i> Trong ngân hàng SATLab, cứ khoảng <b>6 câu</b> Reading & Writing thì có 1 câu thuộc dạng này, nên đây là nơi tốt nhất để bắt đầu.</p><p>Cái bẫy: cả bốn lựa chọn đều là từ tiếng Anh thật, và có khi bạn chỉ biết hai từ. Tin vui: bạn không cần biết hết. Đoạn văn luôn có một <b>manh mối</b> cho biết chỗ trống phải mang nghĩa gì.</p>' } },
      { type: 'steps', title: { en: 'The method: Cover · Decode · Predict · Match', vi: 'Phương pháp: Che · Giải mã · Đoán · Khớp' }, items: [
        { title: { en: 'Cover the choices.', vi: 'Che các lựa chọn lại.' }, html: { en: 'If you read the words first, they plant ideas in your head. Read the text alone.', vi: 'Đọc đáp án trước sẽ “gieo” ý vào đầu bạn. Hãy đọc đoạn văn trước, một mình nó.' } },
        { title: { en: 'Decode with “roughly, it says…”.', vi: 'Giải mã bằng “đại khái là…”.' }, html: { en: 'Shrink each sentence to one short idea, and find the clue: a word or phrase that tells you the blank’s meaning.', vi: 'Thu gọn mỗi câu thành một ý ngắn, và tìm manh mối: từ hoặc cụm từ cho biết nghĩa của chỗ trống.' } },
        { title: { en: 'Predict your own word.', vi: 'Tự đoán một từ.' }, html: { en: 'Say what fits, in any language. “Strong”, “careful”, “ignore”, “bền”… A simple word is perfect.', vi: 'Tự nói ra từ phù hợp, tiếng gì cũng được. “Strong”, “careful”, “ignore”, “bền”… Từ đơn giản là tốt nhất.' } },
        { title: { en: 'Match, and eliminate.', vi: 'Khớp và loại trừ.' }, html: { en: 'Pick the choice closest to your prediction. Cross out words with the wrong direction (positive vs negative) or the wrong meaning.', vi: 'Chọn đáp án gần nhất với từ bạn đoán. Gạch bỏ những từ sai hướng (tích cực hay tiêu cực) hoặc sai nghĩa.' } }
      ] },
      { type: 'table', caption: { en: 'Clue words: which way does the blank point?', vi: 'Từ manh mối: chỗ trống đi theo hướng nào?' },
        head: [{ en: 'The clue says…', vi: 'Manh mối nói…' }, { en: 'Signal words', vi: 'Từ báo hiệu' }, { en: 'So the blank…', vi: 'Vậy chỗ trống…' }],
        rows: [
          [{ en: 'Same direction', vi: 'Cùng chiều' }, '<i>and, because, so, in fact, a colon (:) or semicolon (;) that explains</i>', { en: 'agrees with the clue', vi: 'cùng nghĩa với manh mối' }],
          [{ en: 'Opposite direction', vi: 'Ngược chiều' }, '<i>although, but, however, yet, despite, rather than, instead of, unlike</i>', { en: 'is the opposite of the clue', vi: 'ngược nghĩa với manh mối' }]
        ] },
      { type: 'reveal',
        problem: '<p class="fd-en" lang="en">Although the new bridge design looked fragile, engineers found it remarkably ______: it withstood winds of over 150 kilometers per hour without damage.</p><p class="fd-en" lang="en">A) delicate &nbsp; B) sturdy &nbsp; C) expensive &nbsp; D) temporary</p>',
        solution: {
          en: '<p><b>Decode:</b> roughly, “It looked weak, but in fact it survived huge winds.” Two clues: <i>although</i> (opposite of “fragile”) and the colon (the explanation: it withstood strong winds).</p><p><b>Predict:</b> “strong”.</p><p><b>Match:</b> <b>B) sturdy</b>. A means the opposite, C and D have nothing to do with surviving wind.</p>',
          vi: '<p><b>Giải mã:</b> đại khái là “Trông thì yếu, nhưng thật ra chịu được gió rất mạnh.” Có hai manh mối: <i>although</i> (ngược nghĩa với “fragile”) và dấu hai chấm (giải thích: nó chịu được gió mạnh).</p><p><b>Đoán:</b> “bền, chắc”.</p><p><b>Khớp:</b> <b>B) sturdy</b>. A mang nghĩa ngược lại, C và D không liên quan đến việc chịu gió.</p>' } },
      { type: 'mcq', id: 'd1-wic-1',
        stem: 'The historian’s account was praised for being ______: she included only claims that were supported by letters and records from the period.',
        choices: ['speculative', 'rigorous', 'entertaining', 'brief'], answer: 1,
        explain: { en: 'The colon explains the blank: she used only claims backed by evidence. That is careful and strict: “rigorous”. “Speculative” means the opposite (based on guesses).', vi: 'Dấu hai chấm giải thích chỗ trống: bà chỉ dùng những nhận định có bằng chứng. Tức là cẩn thận, chặt chẽ: “rigorous”. “Speculative” nghĩa ngược lại (dựa trên phỏng đoán).' } },
      { type: 'mcq', id: 'd1-wic-2',
        stem: 'Rather than ______ the critics’ complaints, the director studied each review closely and revised the film’s ending.',
        choices: ['dismissing', 'repeating', 'publishing', 'predicting'], answer: 0,
        explain: { en: '“Rather than” signals the opposite of “studied each review closely”. The opposite of paying close attention is ignoring: “dismissing”.', vi: '“Rather than” báo hiệu nghĩa ngược với “studied each review closely” (đọc kỹ từng bài phê bình). Ngược với chú ý kỹ là phớt lờ: “dismissing”.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Algebra', vi: 'Math · Đại số' }, title: { en: 'Linear Equations in One Variable', vi: 'Phương trình bậc nhất một ẩn' }, blocks: [
      { type: 'text', html: {
        en: '<p>One equation, one unknown, no squares: \\(4x - 7 = 21\\), \\(3(x - 4) + 2 = 2x + 7\\). You probably solved these in grade 8. On the SAT they are worth easy points, <b>if</b> you answer what is actually asked. Very often the question asks for \\(7x\\), \\(x + 2\\) or \\(6x + 9\\) instead of \\(x\\).</p>',
        vi: '<p>Một phương trình, một ẩn, không có bình phương: \\(4x - 7 = 21\\), \\(3(x - 4) + 2 = 2x + 7\\). Có lẽ bạn đã giải dạng này từ lớp 8. Trên SAT, đây là điểm dễ ăn, <b>với điều kiện</b> bạn trả lời đúng cái đề hỏi. Đề rất hay hỏi \\(7x\\), \\(x + 2\\) hay \\(6x + 9\\) thay vì \\(x\\).</p>' } },
      { type: 'steps', title: { en: 'Solving, step by step', vi: 'Giải từng bước' }, items: [
        { title: { en: 'Ask: circle what the question wants.', vi: 'Hỏi gì: khoanh cái đề muốn tìm.' }, html: { en: 'Read the last line first.', vi: 'Đọc dòng cuối trước.' } },
        { title: { en: 'Simplify each side.', vi: 'Rút gọn từng vế.' }, html: { en: 'Distribute: \\(3(x - 4) = 3x - 12\\). Combine like terms.', vi: 'Phân phối: \\(3(x - 4) = 3x - 12\\). Gộp các số hạng đồng dạng.' } },
        { title: { en: 'Get the x-terms on one side, numbers on the other.', vi: 'Đưa các số hạng chứa x về một vế, số về vế kia.' }, html: { en: 'Whatever you do to one side, do to the other.', vi: 'Làm gì với vế này thì làm y hệt với vế kia.' } },
        { title: { en: 'Divide, then check the Ask again.', vi: 'Chia, rồi nhìn lại câu hỏi.' }, html: { en: 'Found \\(x\\)? If they asked for something else, one more step.', vi: 'Tìm được \\(x\\) rồi? Nếu đề hỏi cái khác, làm thêm một bước.' } }
      ] },
      { type: 'reveal',
        problem: '<p class="fd-en" lang="en">\\(3(x - 4) + 2 = 2x + 7\\). What is the value of \\(x\\)?</p>',
        solution: {
          en: '<p>Distribute: \\(3x - 12 + 2 = 2x + 7\\), so \\(3x - 10 = 2x + 7\\).</p><p>Subtract \\(2x\\): \\(x - 10 = 7\\). Add 10: \\(x = 17\\).</p><p>Check: \\(3(13) + 2 = 41\\) and \\(2(17) + 7 = 41\\). ✓</p>',
          vi: '<p>Phân phối: \\(3x - 12 + 2 = 2x + 7\\), nên \\(3x - 10 = 2x + 7\\).</p><p>Trừ \\(2x\\): \\(x - 10 = 7\\). Cộng 10: \\(x = 17\\).</p><p>Kiểm tra: \\(3(13) + 2 = 41\\) và \\(2(17) + 7 = 41\\). ✓</p>' } },
      { type: 'mathframe', id: 'd1-frame',
        problem: 'If \\(5(x + 2) = 45\\), what is the value of \\(x + 2\\)?',
        steps: [
          { q: { en: 'What does the question ask for?', vi: 'Đề hỏi tìm cái gì?' }, choices: ['\\(x\\)', '\\(x + 2\\)', '\\(5x\\)', '\\(45\\)'], answer: 1, explain: { en: 'It asks for \\(x + 2\\), not \\(x\\).', vi: 'Đề hỏi \\(x + 2\\), không phải \\(x\\).' } },
          { q: { en: 'What are we given?', vi: 'Đề cho gì?' }, choices: ['\\(x + 2 = 45\\)', '\\(5(x + 2) = 45\\)', '\\(5x = 45\\)', '\\(x = 5\\)'], answer: 1, explain: { en: 'One fact: five times \\((x + 2)\\) equals 45.', vi: 'Một dữ kiện: năm lần \\((x + 2)\\) bằng 45.' } },
          { q: { en: 'Fastest bridge?', vi: 'Cách nối nhanh nhất?' }, choices: [{ en: 'Divide both sides by 5', vi: 'Chia hai vế cho 5' }, { en: 'Distribute, solve for x, then add 2', vi: 'Phân phối, giải x, rồi cộng 2' }, { en: 'Subtract 2 from 45', vi: 'Lấy 45 trừ 2' }, { en: 'Multiply 45 by 5', vi: 'Nhân 45 với 5' }], answer: 0,
            explain: { en: '\\((x + 2)\\) is already sitting there as one block: divide by 5 and you are done. The longer way also works, but why walk when you can teleport?', vi: '\\((x + 2)\\) đã nằm sẵn thành một khối: chia cho 5 là xong. Cách dài hơn vẫn đúng, nhưng sao phải đi bộ khi có thể dịch chuyển tức thời?' } }
        ],
        final: { type: 'spr', stem: 'What is the value of \\(x + 2\\)?', accept: ['9'], explain: { en: '\\(45 \\div 5 = 9\\). (And \\(x = 7\\), which is the trap answer.)', vi: '\\(45 \\div 5 = 9\\). (Còn \\(x = 7\\), chính là đáp án bẫy.)' } } },
      { type: 'mcq', id: 'd1-m-1', stem: 'If \\(3x = 15\\), what is the value of \\(7x\\)?', choices: ['\\(5\\)', '\\(21\\)', '\\(35\\)', '\\(105\\)'], answer: 2,
        explain: { en: '\\(x = 5\\), so \\(7x = 35\\). Choice A is \\(x\\) itself: the classic “answered the wrong question” trap.', vi: '\\(x = 5\\), nên \\(7x = 35\\). Đáp án A chính là \\(x\\): cái bẫy kinh điển “trả lời nhầm câu hỏi”.' } },
      { type: 'spr', id: 'd1-m-2', stem: 'If \\(4x - 7 = 21\\), what is the value of \\(x\\)?', accept: ['7'],
        explain: { en: 'Add 7: \\(4x = 28\\). Divide by 4: \\(x = 7\\).', vi: 'Cộng 7: \\(4x = 28\\). Chia 4: \\(x = 7\\).' } },
      { type: 'callout', tone: 'tip', title: { en: 'When x disappears', vi: 'Khi x biến mất' }, html: {
        en: '<p>Sometimes every \\(x\\) cancels. If you are left with something true like \\(6 = 6\\), the equation has <b>infinitely many solutions</b>. If you get something false like \\(6 = 9\\), it has <b>no solution</b>.</p>',
        vi: '<p>Đôi khi mọi \\(x\\) đều triệt tiêu. Nếu còn lại một điều luôn đúng như \\(6 = 6\\), phương trình có <b>vô số nghiệm</b>. Nếu còn lại điều sai như \\(6 = 9\\), phương trình <b>vô nghiệm</b>.</p>' } },
      { type: 'mcq', id: 'd1-m-3', stem: 'How many solutions does the equation \\(2(x + 3) = 2x + 6\\) have?', choices: ['Exactly one', 'Exactly two', 'Infinitely many', 'Zero'], answer: 2,
        explain: { en: 'Distribute: \\(2x + 6 = 2x + 6\\). Both sides are identical, so every \\(x\\) works.', vi: 'Phân phối: \\(2x + 6 = 2x + 6\\). Hai vế giống hệt nhau, nên mọi \\(x\\) đều thỏa mãn.' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: 'Desmos 101', blocks: [
      { type: 'text', html: {
        en: '<p>On test day, Bluebook gives you a full Desmos graphing calculator for the whole Math section. Three things to know today:</p><ul><li>Each line in the list on the left is one expression. Type <code>y = 2x + 7</code> and it graphs instantly.</li><li>Click any special point (where two graphs cross, or a graph hits an axis) and Desmos shows its coordinates.</li><li><b>To solve any one-variable equation:</b> graph the left side as one line and the right side as another. Where they cross, the x-coordinate is the solution.</li></ul>',
        vi: '<p>Vào ngày thi, Bluebook cho bạn dùng máy tính đồ thị Desmos đầy đủ trong toàn bộ phần Math. Hôm nay cần biết ba điều:</p><ul><li>Mỗi dòng ở danh sách bên trái là một biểu thức. Gõ <code>y = 2x + 7</code> là đồ thị hiện ra ngay.</li><li>Bấm vào điểm đặc biệt bất kỳ (chỗ hai đồ thị cắt nhau, hoặc đồ thị cắt trục) là Desmos hiện tọa độ.</li><li><b>Giải mọi phương trình một ẩn:</b> vẽ vế trái thành một đường, vế phải thành một đường khác. Giao điểm của chúng có hoành độ chính là nghiệm.</li></ul>' } },
      { type: 'desmos', id: 'd1-desmos',
        mission: { en: '<b>Mission:</b> solve \\(3(x - 4) + 2 = 2x + 7\\) without algebra. Type <code>y=3(x-4)+2</code> on line 1 and <code>y=2x+7</code> on line 2. Zoom out if you cannot see where they cross, then click the intersection.', vi: '<b>Nhiệm vụ:</b> giải \\(3(x - 4) + 2 = 2x + 7\\) mà không dùng đại số. Gõ <code>y=3(x-4)+2</code> ở dòng 1 và <code>y=2x+7</code> ở dòng 2. Thu nhỏ (zoom out) nếu chưa thấy giao điểm, rồi bấm vào giao điểm.' },
        hint: { en: 'The lines cross far to the right. Use the minus button to zoom out, or drag the graph to the right.', vi: 'Hai đường cắt nhau khá xa về bên phải. Bấm nút trừ để thu nhỏ, hoặc kéo đồ thị sang phải.' },
        ask: { en: 'What is the x-coordinate of the intersection?', vi: 'Hoành độ giao điểm là bao nhiêu?' },
        accept: ['17'], explain: { en: 'The graphs cross at \\((17, 41)\\): the same answer as the algebra, with zero algebra.', vi: 'Hai đồ thị cắt nhau tại \\((17, 41)\\): cùng đáp án với cách giải đại số, mà không cần làm đại số.' } }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd1-bank-rw', kind: 'rw', title: 'Words in Context', ids: ['SL-WIC-20261221-171', 'SL-WIC-20261221-161', 'SL-WIC-20261221-166', 'SL-WIC-20261220-101', 'SL-WIC-20261219-28', 'SL-WIC-20261221-168'], fallback: { skill: 'Words in Context' } },
      { type: 'bank', id: 'd1-bank-m', kind: 'math', title: { en: 'Linear equations in one variable', vi: 'Phương trình bậc nhất một ẩn' }, ids: ['SL-LEIOV-20261220-91', 'SL-LEIOV-20261220-96', 'SL-LEIOV-20261219-41', 'SL-LEIOV-20261220-92', 'SL-LEIOV-20261220-93'], fallback: { skill: 'Linear equations in one variable' } },
      { type: 'checklist', id: 'd1-check', items: [
        { en: 'I cover the choices and predict my own word before looking.', vi: 'Mình che đáp án và tự đoán từ trước khi nhìn.' },
        { en: 'I know the signal words for same and opposite direction.', vi: 'Mình nhận ra từ báo hiệu cùng chiều và ngược chiều.' },
        { en: 'I always circle what the Math question asks before solving.', vi: 'Mình luôn khoanh cái đề Math hỏi trước khi giải.' },
        { en: 'I can solve an equation by graphing both sides in Desmos.', vi: 'Mình giải được phương trình bằng cách vẽ hai vế trong Desmos.' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 2 ═══════════════════════════
{ n: 2, minutes: 65,
  title: { en: 'Transitions · Linear Functions · Function notation in Desmos', vi: 'Transitions · Hàm số bậc nhất · Ký hiệu hàm trong Desmos' },
  summary: { en: 'Learn to read the logic between two sentences, and the language of slope, intercepts and f(x).', vi: 'Học cách đọc mạch logic giữa hai câu, và “ngôn ngữ” của hệ số góc, tung độ gốc và f(x).' },
  tags: [{ kind: 'rw', label: 'Transitions' }, { kind: 'math', label: { en: 'Linear functions', vi: 'Hàm số bậc nhất' } }, { kind: 'side', label: 'Desmos' }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Expression of Ideas', vi: 'Reading & Writing · Expression of Ideas' }, title: 'Transitions', blocks: [
      { type: 'text', html: {
        en: '<p>The blank sits at the start of a sentence (or clause), and the choices are linking words like <i>However</i>, <i>Therefore</i>, <i>For example</i>. The question asks which one is <b>most logical</b>. That is pure logic: you are naming the relationship between two ideas.</p>',
        vi: '<p>Chỗ trống nằm ở đầu một câu (hoặc mệnh đề), và các lựa chọn là từ nối như <i>However</i>, <i>Therefore</i>, <i>For example</i>. Đề hỏi từ nào <b>hợp logic nhất</b>. Đây là logic thuần túy: bạn chỉ cần gọi tên mối quan hệ giữa hai ý.</p>' } },
      { type: 'table', caption: { en: 'The six relationships', vi: 'Sáu kiểu quan hệ' },
        head: [{ en: 'Relationship', vi: 'Quan hệ' }, { en: 'Means', vi: 'Nghĩa là' }, { en: 'Typical words', vi: 'Từ thường gặp' }],
        rows: [
          [{ en: 'Same direction / addition', vi: 'Cùng chiều / bổ sung' }, { en: 'adds a similar point', vi: 'thêm một ý tương tự' }, '<i>Additionally, Moreover, Similarly, Likewise, In fact</i>'],
          [{ en: 'Contrast', vi: 'Tương phản' }, { en: 'the second idea goes against the first', vi: 'ý sau đi ngược ý trước' }, '<i>However, Nevertheless, By contrast, Still, Instead</i>'],
          [{ en: 'Cause → result', vi: 'Nguyên nhân → kết quả' }, { en: 'the second happens because of the first', vi: 'ý sau xảy ra do ý trước' }, '<i>Therefore, Thus, As a result, Consequently, So</i>'],
          [{ en: 'Example', vi: 'Ví dụ' }, { en: 'the second is a specific case of the first', vi: 'ý sau là trường hợp cụ thể của ý trước' }, '<i>For example, For instance, Specifically</i>'],
          [{ en: 'Restatement', vi: 'Diễn đạt lại' }, { en: 'the second says the same thing in other words', vi: 'ý sau nói lại ý trước bằng cách khác' }, '<i>In other words, That is</i>'],
          [{ en: 'Sequence / time', vi: 'Trình tự / thời gian' }, { en: 'the second comes after the first', vi: 'ý sau xảy ra sau ý trước' }, '<i>Next, Then, Later, Finally, Subsequently</i>']
        ] },
      { type: 'steps', title: { en: 'The method', vi: 'Phương pháp' }, items: [
        { title: { en: 'Cover the choices.', vi: 'Che các lựa chọn.' } },
        { title: { en: '“Roughly” the sentence before the blank.', vi: '“Đại khái là” câu trước chỗ trống.' } },
        { title: { en: '“Roughly” the sentence with the blank.', vi: '“Đại khái là” câu chứa chỗ trống.' } },
        { title: { en: 'Name the relationship from the table.', vi: 'Gọi tên quan hệ theo bảng trên.' } },
        { title: { en: 'Pick the word, and use the twin rule.', vi: 'Chọn từ, và dùng quy tắc “anh em sinh đôi”.' }, html: { en: 'If two choices mean the same thing (<i>Similarly</i> and <i>Likewise</i>), they cannot both be right, so both are wrong.', vi: 'Nếu hai lựa chọn cùng nghĩa (<i>Similarly</i> và <i>Likewise</i>), chúng không thể cùng đúng, nên cả hai đều sai.' } }
      ] },
      { type: 'classify', id: 'd2-classify',
        prompt: { en: 'For each pair, choose the relationship the blank should show.', vi: 'Với mỗi cặp câu, chọn quan hệ mà chỗ trống cần thể hiện.' },
        categories: [{ en: 'Same direction', vi: 'Cùng chiều' }, { en: 'Contrast', vi: 'Tương phản' }, { en: 'Cause → result', vi: 'Nguyên nhân → kết quả' }, { en: 'Example', vi: 'Ví dụ' }, { en: 'Restatement', vi: 'Diễn đạt lại' }, { en: 'Sequence', vi: 'Trình tự' }],
        items: [
          { text: 'The museum’s ticket sales doubled in 2023. ______ the museum hired twelve new staff members.', cat: 2, explain: { en: 'More visitors led to more staff: “As a result,”.', vi: 'Khách tăng dẫn đến tuyển thêm người: “As a result,”.' } },
          { text: 'Most desert plants store water in their leaves. The saguaro cactus, ______ stores water in its thick stem.', cat: 1, explain: { en: 'Leaves vs stem: “by contrast,”.', vi: 'Lá với thân: “by contrast,”.' } },
          { text: 'Many early films told their stories without spoken dialogue. ______ <i>The Great Train Robbery</i> (1903) used only images and a few title cards.', cat: 3, explain: { en: 'One specific film illustrates the general point: “For example,”.', vi: 'Một bộ phim cụ thể minh họa ý chung: “For example,”.' } },
          { text: 'The new law requires every plastic bottle to be recycled. ______ no bottle may be thrown away with regular trash.', cat: 4, explain: { en: 'Same rule, said another way: “In other words,”.', vi: 'Cùng quy định, nói theo cách khác: “In other words,”.' } },
          { text: 'First, the seeds were soaked in water overnight. ______ they were planted in shallow trays of soil.', cat: 5, explain: { en: 'One step after another: “Next,”.', vi: 'Bước này nối tiếp bước kia: “Next,”.' } },
          { text: 'Octopuses can change the color of their skin in a fraction of a second. ______ they can change its texture, raising small bumps that imitate rock or coral.', cat: 0, explain: { en: 'A second, similar ability is added: “Additionally,”.', vi: 'Thêm một khả năng tương tự: “Additionally,”.' } }
        ] },
      { type: 'mcq', id: 'd2-tr-1',
        stem: 'Early critics dismissed the novel as too strange to find many readers. ______ it became one of the best-selling books of the decade.',
        choices: ['Therefore,', 'Similarly,', 'Nevertheless,', 'For instance,'], answer: 2,
        explain: { en: 'Critics expected failure; it succeeded anyway. That is contrast: “Nevertheless,”.', vi: 'Giới phê bình đoán sẽ thất bại; cuốn sách vẫn thành công. Đó là tương phản: “Nevertheless,”.' } },
      { type: 'mcq', id: 'd2-tr-2',
        stem: 'Honeybees communicate the location of food through a “waggle dance” performed inside the hive. ______ the angle of the dance shows the direction of the food relative to the sun.',
        choices: ['Specifically,', 'However,', 'Likewise,', 'Similarly,'], answer: 0,
        explain: { en: 'The second sentence gives a precise detail of how the dance works: “Specifically,”. And “Likewise” and “Similarly” are twins, so both are out.', vi: 'Câu sau nêu chi tiết cụ thể về cách điệu nhảy hoạt động: “Specifically,”. Còn “Likewise” và “Similarly” là anh em sinh đôi, nên loại cả hai.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Algebra', vi: 'Math · Đại số' }, title: { en: 'Linear Functions', vi: 'Hàm số bậc nhất' }, blocks: [
      { type: 'text', html: {
        en: '<p>A linear function is \\(f(x) = mx + b\\).</p><ul><li>\\(m\\) is the <b>slope</b>, the rate of change: how much \\(y\\) changes when \\(x\\) goes up by 1. Slope through two points: \\(m = \\dfrac{y_2 - y_1}{x_2 - x_1}\\).</li><li>\\(b\\) is the <b>y-intercept</b>, the starting value: the output when \\(x = 0\\).</li><li>\\(f(5)\\) simply means “put 5 in place of \\(x\\)”.</li></ul><p>In word problems, the slope is the “per” number (dollars <i>per</i> hour) and the intercept is the one-time or starting amount.</p>',
        vi: '<p>Hàm số bậc nhất có dạng \\(f(x) = mx + b\\).</p><ul><li>\\(m\\) là <b>hệ số góc</b> (slope), tức tốc độ thay đổi: \\(y\\) thay đổi bao nhiêu khi \\(x\\) tăng 1. Hệ số góc qua hai điểm: \\(m = \\dfrac{y_2 - y_1}{x_2 - x_1}\\).</li><li>\\(b\\) là <b>tung độ gốc</b> (y-intercept), tức giá trị ban đầu: kết quả khi \\(x = 0\\).</li><li>\\(f(5)\\) đơn giản là “thay 5 vào chỗ của \\(x\\)”.</li></ul><p>Trong bài toán có lời văn, hệ số góc là con số đi với chữ “mỗi” (bao nhiêu đô <i>mỗi</i> giờ), còn tung độ gốc là khoản cố định hoặc giá trị ban đầu.</p>' } },
      { type: 'reveal',
        problem: '<p class="fd-en" lang="en">A taxi company charges \\(C(m) = 2.5m + 4\\) dollars for a ride of \\(m\\) miles. What does 2.5 represent, and how much does a 10-mile ride cost?</p>',
        solution: { en: '<p>2.5 is the slope: <b>$2.50 per mile</b>. 4 is the intercept: a <b>$4 fee</b> you pay even for 0 miles.</p><p>\\(C(10) = 2.5(10) + 4 = 29\\): <b>$29</b>.</p>', vi: '<p>2.5 là hệ số góc: <b>2,5 đô mỗi dặm</b>. 4 là tung độ gốc: <b>phí cố định 4 đô</b> dù đi 0 dặm.</p><p>\\(C(10) = 2.5(10) + 4 = 29\\): <b>29 đô</b>.</p>' } },
      { type: 'mathframe', id: 'd2-frame',
        problem: 'A line in the \\(xy\\)-plane passes through the points \\((1, 4)\\) and \\((5, 16)\\). What is the slope of the line?',
        steps: [
          { q: { en: 'What is asked?', vi: 'Đề hỏi gì?' }, choices: [{ en: 'The slope', vi: 'Hệ số góc' }, { en: 'The y-intercept', vi: 'Tung độ gốc' }, { en: 'The equation of the line', vi: 'Phương trình đường thẳng' }, { en: 'The point where x = 0', vi: 'Điểm có x = 0' }], answer: 0, explain: { en: 'Just the slope.', vi: 'Chỉ hỏi hệ số góc.' } },
          { q: { en: 'What is given?', vi: 'Đề cho gì?' }, choices: [{ en: 'Two points on the line', vi: 'Hai điểm trên đường thẳng' }, { en: 'The slope and a point', vi: 'Hệ số góc và một điểm' }, { en: 'The equation', vi: 'Phương trình' }, { en: 'Only one point', vi: 'Chỉ một điểm' }], answer: 0, explain: { en: '\\((1, 4)\\) and \\((5, 16)\\).', vi: '\\((1, 4)\\) và \\((5, 16)\\).' } },
          { q: { en: 'Bridge?', vi: 'Nối bằng gì?' }, choices: ['\\(\\dfrac{16 - 4}{5 - 1}\\)', '\\(\\dfrac{5 - 1}{16 - 4}\\)', '\\(\\dfrac{16 + 4}{5 + 1}\\)', '\\(16 - 4\\)'], answer: 0, explain: { en: 'Rise over run: change in \\(y\\) over change in \\(x\\).', vi: 'Độ thay đổi của \\(y\\) chia cho độ thay đổi của \\(x\\).' } }
        ],
        final: { type: 'spr', stem: 'What is the slope?', accept: ['3'], explain: { en: '\\(\\dfrac{12}{4} = 3\\).', vi: '\\(\\dfrac{12}{4} = 3\\).' } } },
      { type: 'mcq', id: 'd2-m-1', stem: 'The function \\(f\\) is defined by \\(f(x) = -2x + 9\\). What is the value of \\(f(-3)\\)?', choices: ['\\(3\\)', '\\(6\\)', '\\(15\\)', '\\(-15\\)'], answer: 2,
        explain: { en: '\\(-2(-3) + 9 = 6 + 9 = 15\\). Choice A comes from forgetting that a negative times a negative is positive.', vi: '\\(-2(-3) + 9 = 6 + 9 = 15\\). Đáp án A đến từ việc quên âm nhân âm ra dương.' } },
      { type: 'mcq', id: 'd2-m-2', stem: 'A gym charges \\(C = 25m + 40\\) dollars for a membership of \\(m\\) months. What is the best interpretation of 40 in this context?',
        choices: ['The cost per month', 'A one-time fee paid regardless of the number of months', 'The total cost for 25 months', 'The number of months of the membership'], answer: 1,
        explain: { en: '40 is the value when \\(m = 0\\): what you pay before any month counts. The per-month cost is 25.', vi: '40 là giá trị khi \\(m = 0\\): khoản phải trả trước khi tính tháng nào. Chi phí mỗi tháng là 25.' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'Functions in Desmos', vi: 'Hàm số trong Desmos' }, blocks: [
      { type: 'text', html: {
        en: '<p>Desmos understands function notation. Type <code>f(x)=3x-4</code> on one line, then <code>f(5)</code> on the next, and it prints the value, 11. This saves you from sign mistakes when the inputs are negative or the function is messy.</p>',
        vi: '<p>Desmos hiểu ký hiệu hàm số. Gõ <code>f(x)=3x-4</code> ở một dòng, rồi <code>f(5)</code> ở dòng tiếp theo, Desmos sẽ in ra giá trị 11. Cách này giúp bạn tránh sai dấu khi đầu vào là số âm hoặc hàm số phức tạp.</p>' } },
      { type: 'desmos', id: 'd2-desmos',
        mission: { en: '<b>Mission:</b> define \\(g(x) = -2x + 9\\) in Desmos (type <code>g(x)=-2x+9</code>), then type <code>g(-3)+g(4)</code> on a new line.', vi: '<b>Nhiệm vụ:</b> khai báo \\(g(x) = -2x + 9\\) trong Desmos (gõ <code>g(x)=-2x+9</code>), rồi gõ <code>g(-3)+g(4)</code> ở dòng mới.' },
        ask: { en: 'What is \\(g(-3) + g(4)\\)?', vi: '\\(g(-3) + g(4)\\) bằng bao nhiêu?' },
        accept: ['16'], explain: { en: '\\(g(-3) = 15\\) and \\(g(4) = 1\\), so the total is 16.', vi: '\\(g(-3) = 15\\) và \\(g(4) = 1\\), nên tổng là 16.' } }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd2-bank-rw', kind: 'rw', title: 'Transitions', ids: ['SL-TR-20261220-141', 'SL-TR-20261220-136', 'SL-TR-20261220-126', 'SL-TR-20261220-143', 'SL-TR-20261220-142'], fallback: { skill: 'Transitions' } },
      { type: 'bank', id: 'd2-bank-m', kind: 'math', title: { en: 'Linear functions', vi: 'Hàm số bậc nhất' }, ids: ['SL-LF-20261221-141', 'SL-LF-20261221-151', 'SL-LF-20261221-166', 'SL-LF-20261219-38', 'SL-LF-20261221-142'], fallback: { skill: 'Linear functions' } },
      { type: 'checklist', id: 'd2-check', items: [
        { en: 'I can name the six transition relationships.', vi: 'Mình gọi tên được sáu kiểu quan hệ của từ nối.' },
        { en: 'I use the twin rule to eliminate choices.', vi: 'Mình dùng quy tắc anh em sinh đôi để loại đáp án.' },
        { en: 'I can find a slope from two points and explain what the slope and intercept mean.', vi: 'Mình tính được hệ số góc từ hai điểm và giải thích được ý nghĩa của hệ số góc và tung độ gốc.' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 3 ═══════════════════════════
{ n: 3, minutes: 65,
  title: { en: 'Boundaries · Percentages · The multiplier trick', vi: 'Boundaries · Phần trăm · Mẹo hệ số nhân' },
  summary: { en: 'Punctuation is just logic about complete sentences. Percentages are just multiplication.', vi: 'Dấu câu thực chất là logic về câu hoàn chỉnh. Phần trăm thực chất là phép nhân.' },
  tags: [{ kind: 'rw', label: 'Boundaries' }, { kind: 'math', label: { en: 'Percentages', vi: 'Phần trăm' } }, { kind: 'side', label: { en: 'Multipliers', vi: 'Hệ số nhân' } }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Standard English Conventions', vi: 'Reading & Writing · Standard English Conventions' }, title: 'Boundaries', blocks: [
      { type: 'text', html: {
        en: '<p>The four choices are the same words with different punctuation: <code>Earth.</code> <code>Earth,</code> <code>Earth;</code> <code>Earth:</code>. Everything depends on one question: <b>is each side a complete sentence?</b> A complete sentence (an <i>independent clause</i>) has a subject and a main verb and can stand alone: <i>“It rained.”</i> is complete; <i>“Because it rained.”</i> is not.</p>',
        vi: '<p>Bốn lựa chọn là cùng những từ đó nhưng khác dấu câu: <code>Earth.</code> <code>Earth,</code> <code>Earth;</code> <code>Earth:</code>. Mọi thứ phụ thuộc vào một câu hỏi: <b>mỗi bên có phải là một câu hoàn chỉnh không?</b> Câu hoàn chỉnh (<i>mệnh đề độc lập</i>) có chủ ngữ, có động từ chính và đứng một mình được: <i>“It rained.”</i> là câu hoàn chỉnh; <i>“Because it rained.”</i> thì không.</p>' } },
      { type: 'table', caption: { en: 'The punctuation rules you need', vi: 'Những quy tắc dấu câu cần nhớ' },
        head: [{ en: 'Punctuation', vi: 'Dấu câu' }, { en: 'Use it…', vi: 'Dùng khi…' }],
        rows: [
          ['<b>.</b> &nbsp;<b>;</b>', { en: 'between two complete sentences. A period and a semicolon do the same job.', vi: 'giữa hai câu hoàn chỉnh. Dấu chấm và chấm phẩy có cùng chức năng.' }],
          ['<b>, and</b> / <b>, but</b> / <b>, so</b>…', { en: 'comma + FANBOYS (for, and, nor, but, or, yet, so) joins two complete sentences.', vi: 'dấu phẩy + FANBOYS (for, and, nor, but, or, yet, so) nối hai câu hoàn chỉnh.' }],
          [{ en: '<b>,</b> <span class="fd-bad-text">alone</span>', vi: '<b>,</b> <span class="fd-bad-text">một mình</span>' },{ en: 'NEVER between two complete sentences (that error is a “comma splice”).', vi: 'KHÔNG BAO GIỜ đặt một mình giữa hai câu hoàn chỉnh (lỗi này gọi là “comma splice”).' }],
          ['<b>:</b>', { en: 'after a complete sentence, to introduce a list, an explanation or an example.', vi: 'sau một câu hoàn chỉnh, để giới thiệu danh sách, lời giải thích hoặc ví dụ.' }],
          ['<b>—</b>', { en: 'like a colon; or in a pair around extra information (— like this —).', vi: 'giống dấu hai chấm; hoặc đi thành cặp bao quanh thông tin bổ sung (— như thế này —).' }],
          ['<b>, … ,</b>', { en: 'a pair of commas around extra information that could be removed.', vi: 'một cặp dấu phẩy bao quanh thông tin bổ sung có thể bỏ đi.' }],
          [{ en: '<i>nothing</i>', vi: '<i>không dấu</i>' }, { en: 'between a subject and its verb, a verb and its object, or before “that”.', vi: 'giữa chủ ngữ và động từ, giữa động từ và tân ngữ, hoặc trước “that”.' }]
        ] },
      { type: 'callout', tone: 'tip', title: { en: 'Shortcut: twins again', vi: 'Mẹo: lại là anh em sinh đôi' }, html: {
        en: '<p>A period and a semicolon are grammatically identical. If both appear in the choices, they cannot both be right, so neither is. This one observation often removes two choices in two seconds.</p>',
        vi: '<p>Dấu chấm và dấu chấm phẩy giống hệt nhau về ngữ pháp. Nếu cả hai cùng xuất hiện trong đáp án, chúng không thể cùng đúng, nên cả hai đều sai. Chỉ một nhận xét này thường loại được hai đáp án trong hai giây.</p>' } },
      { type: 'classify', id: 'd3-classify',
        prompt: { en: 'Can it stand alone? Mark each one.', vi: 'Có đứng một mình được không? Phân loại từng câu.' },
        categories: [{ en: 'Complete sentence', vi: 'Câu hoàn chỉnh' }, { en: 'Not complete', vi: 'Chưa hoàn chỉnh' }],
        items: [
          { text: 'The scientists collected samples from the lake.', cat: 0 },
          { text: 'Because the samples were contaminated.', cat: 1, explain: { en: '“Because” makes it depend on another sentence.', vi: '“Because” khiến nó phụ thuộc vào câu khác.' } },
          { text: 'Running through the forest at dawn.', cat: 1, explain: { en: 'No subject and no main verb (“running” alone is not one).', vi: 'Không có chủ ngữ và động từ chính (“running” đứng một mình không phải động từ chính).' } },
          { text: 'It rained.', cat: 0, explain: { en: 'Short, but subject + verb: complete.', vi: 'Ngắn, nhưng có chủ ngữ + động từ: hoàn chỉnh.' } },
          { text: 'The novel, which was published in 1925.', cat: 1, explain: { en: '“which was published…” is extra information; “The novel” still has no verb.', vi: '“which was published…” chỉ là thông tin bổ sung; “The novel” vẫn chưa có động từ.' } },
          { text: 'Although she was tired, she finished the race.', cat: 0, explain: { en: '“she finished the race” is complete, so the whole sentence is.', vi: '“she finished the race” là câu hoàn chỉnh, nên cả câu hoàn chỉnh.' } }
        ] },
      { type: 'mcq', id: 'd3-b-1',
        stem: 'The Atacama Desert in Chile is one of the driest places on ______ some weather stations there have never recorded a single drop of rain.',
        choices: ['Earth', 'Earth,', 'Earth;', 'Earth and'], answer: 2,
        explain: { en: 'Both sides are complete sentences. A semicolon joins them. A is a run-on, B is a comma splice, and D would need a comma before “and”.', vi: 'Cả hai bên đều là câu hoàn chỉnh. Dấu chấm phẩy nối được chúng. A là câu chạy (run-on), B là lỗi comma splice, còn D cần thêm dấu phẩy trước “and”.' } },
      { type: 'mcq', id: 'd3-b-2',
        stem: 'The festival featured three kinds of ______ jazz, blues, and gospel.',
        choices: ['music:', 'music,', 'music;', 'music'], answer: 0,
        explain: { en: 'The left side is a complete sentence, and a list follows: a colon. A semicolon needs a complete sentence on the right too.', vi: 'Vế trái là câu hoàn chỉnh, và tiếp theo là một danh sách: dùng dấu hai chấm. Dấu chấm phẩy đòi hỏi vế phải cũng là câu hoàn chỉnh.' } },
      { type: 'mcq', id: 'd3-b-3',
        stem: 'Zaha Hadid, the architect who designed the London Aquatics ______ was the first woman to win the Pritzker Architecture Prize.',
        choices: ['Centre,', 'Centre', 'Centre;', 'Centre:'], answer: 0,
        explain: { en: '“the architect who designed the London Aquatics Centre” is extra information opened by a comma after “Hadid”, so it must close with a comma. Without it, the subject “Zaha Hadid” and the verb “was” are cut off from each other.', vi: '“the architect who designed the London Aquatics Centre” là thông tin bổ sung, đã mở bằng dấu phẩy sau “Hadid”, nên phải đóng bằng dấu phẩy. Thiếu nó, chủ ngữ “Zaha Hadid” và động từ “was” bị tách rời.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Problem-Solving and Data Analysis', vi: 'Math · Problem-Solving and Data Analysis' }, title: { en: 'Percentages', vi: 'Phần trăm' }, blocks: [
      { type: 'text', html: {
        en: '<p>“Percent” means “per hundred”: \\(18\\% = 0.18\\). Almost every percent question is one of three sentences:</p><ul><li><b>Part of a whole:</b> part \\(= p\\% \\times\\) whole. (“What is 30% of 250?” → \\(0.3 \\times 250 = 75\\).)</li><li><b>Change:</b> new \\(=\\) old \\(\\times (1 \\pm p\\%)\\). A 20% increase is \\(\\times 1.2\\); a 15% decrease is \\(\\times 0.85\\).</li><li><b>Percent change:</b> \\(\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\).</li></ul>',
        vi: '<p>“Percent” nghĩa là “trên một trăm”: \\(18\\% = 0.18\\). Gần như mọi câu phần trăm đều thuộc một trong ba dạng:</p><ul><li><b>Một phần của tổng:</b> phần \\(= p\\% \\times\\) tổng. (“30% của 250 là bao nhiêu?” → \\(0.3 \\times 250 = 75\\).)</li><li><b>Thay đổi:</b> mới \\(=\\) cũ \\(\\times (1 \\pm p\\%)\\). Tăng 20% là \\(\\times 1.2\\); giảm 15% là \\(\\times 0.85\\).</li><li><b>Phần trăm thay đổi:</b> \\(\\dfrac{\\text{mới} - \\text{cũ}}{\\text{cũ}} \\times 100\\).</li></ul>' } },
      { type: 'reveal',
        problem: '<p class="fd-en" lang="en">A jacket costs $80. Its price increases by 25%, and then the new price decreases by 20%. What is the final price?</p>',
        solution: { en: '<p>\\(80 \\times 1.25 \\times 0.80 = 80\\). The final price is <b>$80</b>, back where it started.</p><p>Lesson: chain the multipliers. And “+20% then −20%” does <b>not</b> return to the start: \\(1.2 \\times 0.8 = 0.96\\), a 4% loss. The SAT loves this trap.</p>', vi: '<p>\\(80 \\times 1.25 \\times 0.80 = 80\\). Giá cuối là <b>80 đô</b>, quay về đúng giá ban đầu.</p><p>Bài học: nhân nối các hệ số. Còn “tăng 20% rồi giảm 20%” thì <b>không</b> quay về giá cũ: \\(1.2 \\times 0.8 = 0.96\\), tức giảm 4%. SAT rất thích cái bẫy này.</p>' } },
      { type: 'mathframe', id: 'd3-frame',
        problem: '\\(45\\) is \\(18\\%\\) of what number?',
        steps: [
          { q: { en: 'What is asked?', vi: 'Đề hỏi gì?' }, choices: [{ en: 'The whole', vi: 'Tổng (số ban đầu)' }, { en: 'The part', vi: 'Phần' }, { en: 'The percent', vi: 'Phần trăm' }, { en: 'The change', vi: 'Độ thay đổi' }], answer: 0, explain: { en: '“of what number” = the whole.', vi: '“của số nào” = tổng.' } },
          { q: { en: 'What is given?', vi: 'Đề cho gì?' }, choices: [{ en: 'part = 45, percent = 18%', vi: 'phần = 45, phần trăm = 18%' }, { en: 'whole = 45, percent = 18%', vi: 'tổng = 45, phần trăm = 18%' }, { en: 'part = 18, whole = 45', vi: 'phần = 18, tổng = 45' }, { en: 'only 45', vi: 'chỉ có 45' }], answer: 0, explain: { en: '45 is the part.', vi: '45 là phần.' } },
          { q: { en: 'Bridge?', vi: 'Nối bằng gì?' }, choices: ['\\(45 = 0.18w\\), so \\(w = \\dfrac{45}{0.18}\\)', '\\(w = 45 \\times 0.18\\)', '\\(w = 45 + 18\\)', '\\(w = \\dfrac{0.18}{45}\\)'], answer: 0, explain: { en: 'part = percent × whole, then divide.', vi: 'phần = phần trăm × tổng, rồi chia.' } }
        ],
        final: { type: 'spr', stem: 'What is the number?', accept: ['250'], explain: { en: '\\(45 \\div 0.18 = 250\\). Check: \\(0.18 \\times 250 = 45\\). ✓', vi: '\\(45 \\div 0.18 = 250\\). Kiểm tra: \\(0.18 \\times 250 = 45\\). ✓' } } },
      { type: 'mcq', id: 'd3-m-1', stem: 'A concert ticket cost $60. The price increased by 25%. What is the new price?', choices: ['$15', '$45', '$75', '$85'], answer: 2,
        explain: { en: '\\(60 \\times 1.25 = 75\\). $15 is only the increase; $45 is a 25% decrease.', vi: '\\(60 \\times 1.25 = 75\\). 15 đô chỉ là phần tăng thêm; 45 đô là giá sau khi giảm 25%.' } },
      { type: 'spr', id: 'd3-m-2', stem: 'After a \\(20\\%\\) discount, a backpack costs \\(\\$48\\). What was the original price, in dollars?', accept: ['60'],
        explain: { en: 'Original \\(\\times 0.8 = 48\\), so original \\(= 48 \\div 0.8 = 60\\). The trap answer \\(57.6\\) adds 20% to 48, but 20% of what? Of the original, not of 48.', vi: 'Giá gốc \\(\\times 0.8 = 48\\), nên giá gốc \\(= 48 \\div 0.8 = 60\\). Đáp án bẫy \\(57.6\\) là cộng 20% vào 48, nhưng 20% của cái gì? Của giá gốc, không phải của 48.' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'The multiplier trick', vi: 'Mẹo hệ số nhân' }, blocks: [
      { type: 'text', html: { en: '<p>Turn every percent change into one multiplier, and percent problems become one multiplication. Practice until it is automatic.</p>', vi: '<p>Biến mọi thay đổi phần trăm thành một hệ số nhân, và bài phần trăm chỉ còn là một phép nhân. Luyện đến khi thành phản xạ.</p>' } },
      { type: 'classify', id: 'd3-mult',
        prompt: { en: 'Match each change to its multiplier.', vi: 'Ghép mỗi thay đổi với hệ số nhân của nó.' },
        categories: ['× 1.3', '× 0.7', '× 1.05', '× 0.95', '× 2.5', '× 0.4'],
        items: [
          { text: 'increase by 30%', cat: 0 },
          { text: 'decrease by 30%', cat: 1 },
          { text: 'increase by 5%', cat: 2 },
          { text: 'decrease by 5%', cat: 3 },
          { text: 'increase by 150%', cat: 4, explain: { en: '100% + 150% = 250%.', vi: '100% + 150% = 250%.' } },
          { text: 'keep only 40% (a 60% decrease)', cat: 5 }
        ] }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd3-bank-rw', kind: 'rw', title: 'Boundaries', ids: ['SL-BD-20261220-126', 'SL-BD-20261220-121', 'SL-BD-20261220-111', 'SL-BD-20261218-13', 'SL-BD-20261220-127'], fallback: { skill: 'Boundaries' } },
      { type: 'bank', id: 'd3-bank-m', kind: 'math', title: { en: 'Percentages', vi: 'Phần trăm' }, ids: ['SL-PCT-20261221-166', 'SL-PCT-20261220-96', 'SL-PCT-20261220-66', 'SL-PCT-20261220-128', 'SL-PCT-20261221-167'], fallback: { skill: 'Percentages' } },
      { type: 'checklist', id: 'd3-check', items: [
        { en: 'I test whether each side is a complete sentence before choosing punctuation.', vi: 'Mình kiểm tra từng vế có phải câu hoàn chỉnh không trước khi chọn dấu câu.' },
        { en: 'I know a comma alone can never join two sentences.', vi: 'Mình biết một dấu phẩy đứng một mình không bao giờ nối được hai câu.' },
        { en: 'I turn every percent change into a multiplier.', vi: 'Mình biến mọi thay đổi phần trăm thành hệ số nhân.' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 4 ═══════════════════════════
{ n: 4, minutes: 70,
  title: { en: 'Form, Structure, and Sense · Systems of Equations · Odd One Out', vi: 'Form, Structure, and Sense · Hệ phương trình · Odd One Out' },
  summary: { en: 'Grammar inside the sentence (verbs, pronouns, possessives), two equations at once, and a shortcut for spotting what a grammar question is testing.', vi: 'Ngữ pháp bên trong câu (động từ, đại từ, sở hữu), giải hai phương trình cùng lúc, và mẹo nhận ra câu ngữ pháp đang kiểm tra điều gì.' },
  tags: [{ kind: 'rw', label: 'Form, Structure, and Sense' }, { kind: 'math', label: { en: 'Systems', vi: 'Hệ phương trình' } }, { kind: 'side', label: 'Odd One Out' }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Standard English Conventions', vi: 'Reading & Writing · Standard English Conventions' }, title: 'Form, Structure, and Sense', blocks: [
      { type: 'text', html: {
        en: '<p>Same question as Boundaries (“…conforms to the conventions of Standard English?”), but now the choices differ in <b>word form</b>: <i>is / are</i>, <i>was / has been</i>, <i>its / their</i>, <i>dog’s / dogs’</i>. Five rules cover almost all of them.</p>',
        vi: '<p>Cùng câu hỏi với Boundaries (“…conforms to the conventions of Standard English?”), nhưng lần này các lựa chọn khác nhau ở <b>dạng từ</b>: <i>is / are</i>, <i>was / has been</i>, <i>its / their</i>, <i>dog’s / dogs’</i>. Năm quy tắc dưới đây bao gần hết.</p>' } },
      { type: 'steps', title: { en: 'Five rules', vi: 'Năm quy tắc' }, items: [
        { title: { en: 'Subject–verb agreement: find the real subject.', vi: 'Hòa hợp chủ ngữ – động từ: tìm chủ ngữ thật.' }, html: { en: 'Cross out “of …” phrases and anything between commas. <i>The list <s>of items</s> <b>is</b> long.</i>', vi: 'Gạch bỏ cụm “of …” và mọi thứ nằm giữa hai dấu phẩy. <i>The list <s>of items</s> <b>is</b> long.</i>' } },
        { title: { en: 'Tense: follow the time clue.', vi: 'Thì: theo dấu hiệu thời gian.' }, html: { en: '<i>In 1869</i> → past. <i>Since 2010</i> → has/have + past participle. <i>Currently</i> → present. No clue → match the other verbs in the text.', vi: '<i>In 1869</i> → quá khứ. <i>Since 2010</i> → has/have + quá khứ phân từ. <i>Currently</i> → hiện tại. Không có dấu hiệu → theo thì của các động từ khác trong đoạn.' } },
        { title: { en: 'Every sentence needs a main verb.', vi: 'Mỗi câu cần một động từ chính.' }, html: { en: '<i>-ing</i> words and <i>to + verb</i> cannot be the main verb on their own.', vi: 'Từ dạng <i>-ing</i> và <i>to + động từ</i> không tự làm động từ chính được.' } },
        { title: { en: 'Pronouns match their nouns.', vi: 'Đại từ khớp với danh từ.' }, html: { en: 'One thing → <i>it / its</i>. Many → <i>they / their</i>. <i>it’s</i> = it is; <i>its</i> = belonging to it.', vi: 'Một vật → <i>it / its</i>. Nhiều → <i>they / their</i>. <i>it’s</i> = it is; <i>its</i> = của nó.' } },
        { title: { en: 'Possessive vs plural.', vi: 'Sở hữu hay số nhiều.' }, html: { en: '<i>dogs</i> = more than one dog. <i>dog’s</i> = belonging to one dog. <i>dogs’</i> = belonging to several dogs.', vi: '<i>dogs</i> = nhiều con chó. <i>dog’s</i> = của một con chó. <i>dogs’</i> = của nhiều con chó.' } }
      ] },
      { type: 'reveal',
        problem: '<p class="fd-en" lang="en">The collection of ancient coins ______ displayed in the museum’s east wing.</p><p class="fd-en" lang="en">A) are &nbsp; B) were &nbsp; C) is &nbsp; D) have been</p>',
        solution: { en: '<p>Cross out “of ancient coins”: <i>The collection … displayed.</i> “Collection” is one thing, so the verb is singular: <b>C) is</b>. Notice: A, B and D are all plural forms, and C is the only singular one. Remember that for the side quest.</p>', vi: '<p>Gạch bỏ “of ancient coins”: <i>The collection … displayed.</i> “Collection” là một bộ sưu tập (số ít), nên động từ số ít: <b>C) is</b>. Để ý: A, B và D đều là dạng số nhiều, chỉ có C là số ít. Nhớ điều này cho nhiệm vụ phụ nhé.</p>' } },
      { type: 'mcq', id: 'd4-f-1', stem: 'In 1869, the first transcontinental railroad in the United States ______ completed at Promontory Summit, Utah.', choices: ['is', 'will be', 'was', 'has been'], answer: 2,
        explain: { en: '“In 1869” is a finished past time: simple past, “was”.', vi: '“In 1869” là một thời điểm đã kết thúc trong quá khứ: quá khứ đơn, “was”.' } },
      { type: 'mcq', id: 'd4-f-2', stem: 'The researchers, after months of analyzing ocean samples, ______ that most of the microplastic fibers came from synthetic clothing.', choices: ['concluding', 'to conclude', 'concluded', 'having concluded'], answer: 2,
        explain: { en: 'Cross out the part between commas: “The researchers ______ that…”. The sentence has no main verb yet, and only “concluded” can be one.', vi: 'Gạch bỏ phần giữa hai dấu phẩy: “The researchers ______ that…”. Câu chưa có động từ chính, và chỉ “concluded” làm được động từ chính.' } },
      { type: 'mcq', id: 'd4-f-3', stem: 'Each of the bee colonies in the study stored honey in ______ own hive.', choices: ['their', 'its', 'it’s', 'they’re'], answer: 1,
        explain: { en: '“Each” is singular, so “its”. “It’s” means “it is”.', vi: '“Each” là số ít, nên dùng “its”. “It’s” nghĩa là “it is”.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Algebra', vi: 'Math · Đại số' }, title: { en: 'Systems of Linear Equations', vi: 'Hệ phương trình bậc nhất' }, blocks: [
      { type: 'text', html: {
        en: '<p>Two equations, two unknowns. The solution is the point \\((x, y)\\) that makes <b>both</b> true: where the two lines cross. Three ways to find it:</p><ul><li><b>Substitution</b>, when one equation already says \\(y = \\ldots\\) or \\(x = \\ldots\\).</li><li><b>Elimination</b>, when adding or subtracting the equations cancels a variable.</li><li><b>Desmos</b>: graph both and click the intersection. Often the fastest.</li></ul>',
        vi: '<p>Hai phương trình, hai ẩn. Nghiệm là điểm \\((x, y)\\) làm <b>cả hai</b> phương trình đúng: chính là giao điểm của hai đường thẳng. Ba cách tìm:</p><ul><li><b>Thế</b>, khi một phương trình đã có dạng \\(y = \\ldots\\) hoặc \\(x = \\ldots\\).</li><li><b>Cộng/trừ đại số</b>, khi cộng hoặc trừ hai phương trình làm triệt tiêu một ẩn.</li><li><b>Desmos</b>: vẽ cả hai rồi bấm vào giao điểm. Thường là nhanh nhất.</li></ul>' } },
      { type: 'reveal', problem: '<p class="fd-en" lang="en">\\(x + y = 10\\) and \\(x - y = 4\\). Find \\(x\\) and \\(y\\).</p>',
        solution: { en: '<p>Add the equations: the \\(y\\)s cancel. \\(2x = 14\\), so \\(x = 7\\). Then \\(7 + y = 10\\), so \\(y = 3\\).</p>', vi: '<p>Cộng hai phương trình: \\(y\\) triệt tiêu. \\(2x = 14\\), nên \\(x = 7\\). Khi đó \\(7 + y = 10\\), nên \\(y = 3\\).</p>' } },
      { type: 'callout', tone: 'key', title: { en: 'No solution or infinitely many?', vi: 'Vô nghiệm hay vô số nghiệm?' }, html: {
        en: '<ul><li><b>No solution:</b> parallel lines, so same slope, different intercepts. (\\(y = 2x + 3\\) and \\(y = 2x - 1\\).)</li><li><b>Infinitely many:</b> the same line written twice. (\\(y = 3x + 1\\) and \\(2y = 6x + 2\\).)</li></ul>',
        vi: '<ul><li><b>Vô nghiệm:</b> hai đường song song, tức cùng hệ số góc, khác tung độ gốc. (\\(y = 2x + 3\\) và \\(y = 2x - 1\\).)</li><li><b>Vô số nghiệm:</b> cùng một đường thẳng viết hai lần. (\\(y = 3x + 1\\) và \\(2y = 6x + 2\\).)</li></ul>' } },
      { type: 'mathframe', id: 'd4-frame',
        problem: '\\(y = 2x + 1\\) and \\(y = -x + 7\\). If \\((x, y)\\) is the solution to the system, what is the value of \\(x + y\\)?',
        steps: [
          { q: { en: 'What is asked?', vi: 'Đề hỏi gì?' }, choices: ['\\(x\\)', '\\(y\\)', '\\(x + y\\)', '\\(xy\\)'], answer: 2, explain: { en: 'The sum, not \\(x\\) or \\(y\\) alone.', vi: 'Hỏi tổng, không phải riêng \\(x\\) hay \\(y\\).' } },
          { q: { en: 'Best method here?', vi: 'Cách nào hợp nhất ở đây?' }, choices: [{ en: 'Substitution: set \\(2x + 1 = -x + 7\\)', vi: 'Thế: cho \\(2x + 1 = -x + 7\\)' }, { en: 'Add the equations as they are', vi: 'Cộng nguyên hai phương trình' }, { en: 'Multiply both by 2', vi: 'Nhân cả hai với 2' }, { en: 'Guess and check', vi: 'Đoán rồi thử' }], answer: 0, explain: { en: 'Both equations already say \\(y = \\ldots\\), so set them equal.', vi: 'Cả hai đều có sẵn dạng \\(y = \\ldots\\), nên cho chúng bằng nhau.' } },
          { q: { en: 'Solving \\(2x + 1 = -x + 7\\) gives…', vi: 'Giải \\(2x + 1 = -x + 7\\) được…' }, choices: ['\\(x = 2\\)', '\\(x = 6\\)', '\\(x = 8\\)', '\\(x = -2\\)'], answer: 0, explain: { en: '\\(3x = 6\\), so \\(x = 2\\). Then \\(y = 2(2) + 1 = 5\\).', vi: '\\(3x = 6\\), nên \\(x = 2\\). Khi đó \\(y = 2(2) + 1 = 5\\).' } }
        ],
        final: { type: 'spr', stem: 'What is \\(x + y\\)?', accept: ['7'], explain: { en: '\\(2 + 5 = 7\\). Check in the second equation: \\(-2 + 7 = 5\\). ✓', vi: '\\(2 + 5 = 7\\). Kiểm tra bằng phương trình thứ hai: \\(-2 + 7 = 5\\). ✓' } } },
      { type: 'mcq', id: 'd4-m-1', stem: 'Which of the following systems of equations has no solution?',
        choices: ['\\(y = 2x + 3\\) and \\(y = 2x - 1\\)', '\\(y = 2x + 3\\) and \\(y = -2x + 3\\)', '\\(y = x\\) and \\(y = 2x\\)', '\\(y = 3x + 1\\) and \\(2y = 6x + 2\\)'], answer: 0,
        explain: { en: 'A: same slope (2), different intercepts → parallel → no solution. D is the same line twice → infinitely many.', vi: 'A: cùng hệ số góc (2), khác tung độ gốc → song song → vô nghiệm. D là cùng một đường thẳng → vô số nghiệm.' } },
      { type: 'spr', id: 'd4-m-2', stem: '\\(3x + 2y = 16\\) and \\(x - 2y = 0\\). What is the value of \\(y\\)?', accept: ['2'],
        explain: { en: 'Add the equations: \\(4x = 16\\), \\(x = 4\\). Then \\(4 - 2y = 0\\), \\(y = 2\\).', vi: 'Cộng hai phương trình: \\(4x = 16\\), \\(x = 4\\). Khi đó \\(4 - 2y = 0\\), \\(y = 2\\).' } },
      { type: 'desmos', id: 'd4-desmos',
        mission: { en: '<b>Mission:</b> type <code>4x-3y=5</code> and <code>2x+y=15</code> exactly as written (Desmos does not need \\(y = \\ldots\\) form). Click the intersection.', vi: '<b>Nhiệm vụ:</b> gõ <code>4x-3y=5</code> và <code>2x+y=15</code> đúng như vậy (Desmos không cần dạng \\(y = \\ldots\\)). Bấm vào giao điểm.' },
        ask: { en: 'What is the x-coordinate of the solution?', vi: 'Hoành độ của nghiệm là bao nhiêu?' }, accept: ['5'],
        explain: { en: 'The lines cross at \\((5, 5)\\).', vi: 'Hai đường cắt nhau tại \\((5, 5)\\).' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: 'Odd One Out', blocks: [
      { type: 'text', html: {
        en: '<p>When the four choices are forms of one verb, sort them. Usually three of them share something (all singular, all plural, all past…) and <b>one is different</b>. The odd one out tells you <b>what the question is testing</b>, and very often it is the answer.</p><p>Example: <i>use · is using · uses · has used</i>. Three are singular forms (they go with “he/she/it”). Only <b>use</b> is plural. So the question is testing singular vs plural; if the subject is plural, <b>use</b> wins.</p><p>But it is a shortcut, not a rule: <b>always confirm</b> with the subject or the time clue. The last item below shows why.</p>',
        vi: '<p>Khi bốn lựa chọn là các dạng của cùng một động từ, hãy chia nhóm. Thường thì ba lựa chọn có điểm chung (cùng số ít, cùng số nhiều, cùng quá khứ…) và <b>một cái khác biệt</b>. Lựa chọn khác biệt cho bạn biết <b>câu hỏi đang kiểm tra điều gì</b>, và rất thường chính là đáp án.</p><p>Ví dụ: <i>use · is using · uses · has used</i>. Ba lựa chọn là dạng số ít (đi với “he/she/it”). Chỉ có <b>use</b> là số nhiều. Vậy câu này kiểm tra số ít hay số nhiều; nếu chủ ngữ số nhiều, chọn <b>use</b>.</p><p>Nhưng đây là mẹo, không phải luật: <b>luôn kiểm tra lại</b> bằng chủ ngữ hoặc dấu hiệu thời gian. Câu cuối dưới đây cho thấy vì sao.</p>' } },
      { type: 'oddone', id: 'd4-odd',
        intro: { en: 'Step 1: click the odd one out. Step 2: read whether it is the answer.', vi: 'Bước 1: bấm vào lựa chọn khác biệt. Bước 2: xem nó có phải đáp án không.' },
        items: [
          { stem: 'Scientists who study the deep ocean ______ remote-controlled vehicles to collect samples.', choices: ['use', 'is using', 'uses', 'has used'], odd: 0, answer: 0,
            explain: { en: 'Only “use” is plural, and the subject “Scientists” is plural. (“who study the deep ocean” is extra.)', vi: 'Chỉ “use” là số nhiều, và chủ ngữ “Scientists” là số nhiều. (“who study the deep ocean” chỉ là phần bổ sung.)' } },
          { stem: 'The flock of geese ______ south every autumn.', choices: ['fly', 'flies', 'are flying', 'have flown'], odd: 1, answer: 1,
            explain: { en: 'Only “flies” is singular. Cross out “of geese”: the subject is “flock”, one flock.', vi: 'Chỉ “flies” là số ít. Gạch bỏ “of geese”: chủ ngữ là “flock”, một đàn.' } },
          { stem: 'The museum’s collection of paintings ______ more than 2,000 works.', choices: ['include', 'are including', 'includes', 'have included'], odd: 2, answer: 2,
            explain: { en: '“includes” is the only singular form; the subject is “collection”.', vi: '“includes” là dạng số ít duy nhất; chủ ngữ là “collection”.' } },
          { stem: 'Last summer, volunteers ______ more than 500 trees along the river.', choices: ['plant', 'are planting', 'planted', 'have planted'], odd: 2, answer: 2,
            explain: { en: 'This time the odd one is about time: “planted” is the only simple past. “Last summer” confirms it.', vi: 'Lần này lựa chọn khác biệt là về thời gian: “planted” là quá khứ đơn duy nhất. “Last summer” xác nhận điều đó.' } },
          { stem: 'Since 2010, the author ______ six novels.', choices: ['has written', 'writes', 'wrote', 'is writing'], odd: 2, answer: 0,
            explain: { en: 'The odd one (“wrote”, the only past form) shows the question is about tense, but it is not the answer. “Since 2010” means from then until now: present perfect, “has written”. Always confirm!', vi: 'Lựa chọn khác biệt (“wrote”, dạng quá khứ duy nhất) cho thấy câu này kiểm tra thì, nhưng nó không phải đáp án. “Since 2010” nghĩa là từ đó đến nay: hiện tại hoàn thành, “has written”. Luôn kiểm tra lại!' } }
        ] }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd4-bank-rw', kind: 'rw', title: 'Form, Structure, and Sense', ids: ['SL-FSS-20261219-41', 'SL-FSS-20261219-42', 'SL-FSS-20261219-22', 'SL-FSS-20261219-21', 'SL-FSS-20261219-43', 'SL-FSS-20261219-23'], fallback: { skill: 'Form, Structure, and Sense' } },
      { type: 'bank', id: 'd4-bank-m', kind: 'math', title: { en: 'Systems of linear equations', vi: 'Hệ phương trình bậc nhất' }, ids: ['SL-SLE-20261218-7', 'SL-SLE-20261218-6', 'SL-SLE-20261218-2', 'SL-SLE-20261218-8', 'SL-SLE-20261218-3'], fallback: { skill: 'Systems of two linear equations in two variables' } },
      { type: 'checklist', id: 'd4-check', items: [
        { en: 'I cross out “of …” phrases to find the real subject.', vi: 'Mình gạch bỏ cụm “of …” để tìm chủ ngữ thật.' },
        { en: 'I use Odd One Out to see what a grammar question tests, then confirm.', vi: 'Mình dùng Odd One Out để thấy câu ngữ pháp kiểm tra gì, rồi kiểm tra lại.' },
        { en: 'I can solve a system by substitution, elimination, or Desmos.', vi: 'Mình giải được hệ phương trình bằng phép thế, cộng đại số hoặc Desmos.' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 5 ═══════════════════════════
{ n: 5, minutes: 65,
  title: { en: 'Central Ideas and Details · Ratios, Rates, and Units · Unit chains', vi: 'Central Ideas and Details · Tỉ số, tốc độ, đơn vị · Chuỗi đổi đơn vị' },
  summary: { en: 'The full “roughly, it says…” method on longer texts, and the math of “per”.', vi: 'Áp dụng trọn vẹn phương pháp “đại khái là” cho đoạn dài hơn, và toán học của chữ “mỗi”.' },
  tags: [{ kind: 'rw', label: 'Central Ideas and Details' }, { kind: 'math', label: { en: 'Ratios & rates', vi: 'Tỉ số & tốc độ' } }, { kind: 'side', label: { en: 'Units', vi: 'Đơn vị' } }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Information and Ideas', vi: 'Reading & Writing · Information and Ideas' }, title: 'Central Ideas and Details', blocks: [
      { type: 'text', html: {
        en: '<p>Three kinds of question:</p><ul><li><b>Main idea:</b> “Which choice best states the main idea of the text?”</li><li><b>Detail:</b> “According to the text, …?” The answer is written in the text, in other words.</li><li><b>Literature:</b> what a character feels, does or notices.</li></ul><p>This is where “roughly, it says…” pays off most. Decode every sentence, then join your lines.</p>',
        vi: '<p>Có ba kiểu câu hỏi:</p><ul><li><b>Ý chính:</b> “Which choice best states the main idea of the text?”</li><li><b>Chi tiết:</b> “According to the text, …?” Đáp án có sẵn trong đoạn văn, chỉ được diễn đạt lại.</li><li><b>Văn học:</b> nhân vật cảm thấy gì, làm gì, để ý điều gì.</li></ul><p>Đây là nơi “đại khái là” phát huy tác dụng nhất. Giải mã từng câu, rồi ghép các dòng lại.</p>' } },
      { type: 'callout', tone: 'warn', title: { en: 'The four wrong-answer types', vi: 'Bốn kiểu đáp án sai' }, html: {
        en: '<ul><li><b>Too narrow:</b> a true detail, but not the main idea.</li><li><b>Too broad:</b> goes beyond what the text covers.</li><li><b>Half right:</b> starts well, then one word is wrong.</li><li><b>Not there:</b> sounds smart, but the text never says it.</li></ul>',
        vi: '<ul><li><b>Quá hẹp:</b> một chi tiết đúng, nhưng không phải ý chính.</li><li><b>Quá rộng:</b> vượt quá những gì đoạn văn nói.</li><li><b>Đúng một nửa:</b> mở đầu đúng, nhưng có một từ sai.</li><li><b>Không có trong bài:</b> nghe hay, nhưng đoạn văn không hề nói.</li></ul>' } },
      { type: 'decoder', id: 'd5-decoder',
        title: { en: 'Can flowers hear?', vi: 'Hoa có “nghe” được không?' },
        sentences: [
          { text: 'For a long time, most biologists assumed that <mark>plants</mark> had no meaningful way to <mark>sense airborne sound</mark>.', gist: { en: 'People believed plants can’t hear.', vi: 'Xưa nay người ta tin cây không nghe được.' } },
          { text: 'In a 2019 study, <mark>however</mark>, researchers at Tel Aviv University played the recorded buzz of a flying bee to beach evening primrose flowers.', gist: { en: 'BUT (turn!) a study played bee sounds to flowers.', vi: 'NHƯNG (điểm chuyển!) một nghiên cứu cho hoa nghe tiếng ong.' } },
          { text: 'Within about <mark>three minutes</mark>, the flowers produced nectar with a <mark>higher sugar concentration</mark>, while flowers exposed to silence or to high-pitched sounds did not.', gist: { en: 'The flowers made sweeter nectar fast, only for bee-like sound.', vi: 'Hoa tiết mật ngọt hơn rất nhanh, chỉ với âm thanh giống tiếng ong.' } },
          { text: 'The petals themselves <mark>vibrated</mark> at the frequency of the bee’s wings, leading the team to suggest that the flower may act as a kind of <mark>ear</mark>.', gist: { en: 'The petals vibrate, so the flower may work like an ear.', vi: 'Cánh hoa rung, nên hoa có thể hoạt động như một cái tai.' } }
        ],
        final: { stem: 'Which choice best states the main idea of the text?', answer: 2,
          choices: [
            'Beach evening primrose flowers produce more nectar than most other flowers.',
            'Bees are attracted to flowers that vibrate at high frequencies.',
            'A study found that some flowers respond to the sound of bees, challenging the belief that plants cannot sense sound.',
            'Biologists have proved that all plants can hear sounds in the same way animals do.'
          ],
          explain: { en: 'Join the lines: belief (plants can’t hear) → turn → flowers responded to bee sound → maybe the flower is an ear. A is “not there” (sugar concentration, not amount), B gets the frequency backwards, D is far too broad (“all plants”, “proved”).', vi: 'Ghép các dòng: niềm tin cũ (cây không nghe được) → điểm chuyển → hoa phản ứng với tiếng ong → có thể hoa là một cái tai. A “không có trong bài” (nói về độ ngọt, không phải lượng mật), B nói ngược tần số, D quá rộng (“tất cả các loài cây”, “đã chứng minh”).' } } },
      { type: 'mcq', id: 'd5-c-1',
        passage: 'Mai had practiced the piano piece for weeks, yet when she sat down on the stage her hands felt like someone else’s. She looked out at the dark hall, found her grandmother’s small wave in the third row, and began to play.',
        stem: 'According to the text, what does Mai do just before she begins to play?',
        choices: ['She notices her grandmother waving.', 'She feels her hands stop shaking.', 'She asks for the hall lights to be turned on.', 'She practices the piece one more time.'], answer: 0,
        explain: { en: 'The text says she “found her grandmother’s small wave… and began to play.” B is “not there”: the text never says her hands stopped feeling strange.', vi: 'Đoạn văn nói cô “found her grandmother’s small wave… and began to play.” B “không có trong bài”: đoạn văn không hề nói tay cô hết run.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Problem-Solving and Data Analysis', vi: 'Math · Problem-Solving and Data Analysis' }, title: { en: 'Ratios, Rates, and Units', vi: 'Tỉ số, tốc độ và đơn vị' }, blocks: [
      { type: 'text', html: {
        en: '<ul><li>A <b>ratio</b> \\(a : b\\) compares parts. If boys : girls \\(= 3 : 5\\), the class splits into \\(3 + 5 = 8\\) equal parts.</li><li>A <b>rate</b> is a ratio with units: 48 miles per hour, $2.50 per notebook. Find the rate for 1, then multiply.</li><li>A <b>proportion</b> sets two ratios equal: \\(\\dfrac{3}{7.5} = \\dfrac{8}{x}\\).</li></ul>',
        vi: '<ul><li><b>Tỉ số</b> \\(a : b\\) so sánh các phần. Nếu nam : nữ \\(= 3 : 5\\), cả lớp chia thành \\(3 + 5 = 8\\) phần bằng nhau.</li><li><b>Tốc độ</b> (rate) là tỉ số có đơn vị: 48 dặm mỗi giờ, 2,5 đô mỗi quyển vở. Tìm giá trị cho 1 đơn vị, rồi nhân lên.</li><li><b>Tỉ lệ thức</b> cho hai tỉ số bằng nhau: \\(\\dfrac{3}{7.5} = \\dfrac{8}{x}\\).</li></ul>' } },
      { type: 'reveal', problem: '<p class="fd-en" lang="en">3 notebooks cost $7.50. At this rate, how much do 8 notebooks cost?</p>',
        solution: { en: '<p>Rate for one: \\(7.50 \\div 3 = 2.50\\) dollars per notebook. For 8: \\(8 \\times 2.50 = 20\\). <b>$20</b>.</p>', vi: '<p>Giá một quyển: \\(7.50 \\div 3 = 2.50\\) đô. Tám quyển: \\(8 \\times 2.50 = 20\\). <b>20 đô</b>.</p>' } },
      { type: 'mathframe', id: 'd5-frame',
        problem: 'A boat travels at a constant speed of 18 kilometers per hour. How many meters does it travel in 1 minute?',
        steps: [
          { q: { en: 'What is asked, with units?', vi: 'Đề hỏi gì, đơn vị gì?' }, choices: [{ en: 'meters per minute', vi: 'mét mỗi phút' }, { en: 'kilometers per hour', vi: 'kilômét mỗi giờ' }, { en: 'minutes', vi: 'số phút' }, { en: 'meters per hour', vi: 'mét mỗi giờ' }], answer: 0, explain: { en: 'Meters in 1 minute.', vi: 'Số mét trong 1 phút.' } },
          { q: { en: 'Which facts do you need besides 18 km/h?', vi: 'Ngoài 18 km/h, cần thêm dữ kiện gì?' }, choices: [{ en: '1 km = 1,000 m and 1 hour = 60 minutes', vi: '1 km = 1.000 m và 1 giờ = 60 phút' }, { en: '1 km = 100 m and 1 hour = 60 minutes', vi: '1 km = 100 m và 1 giờ = 60 phút' }, { en: '1 hour = 100 minutes', vi: '1 giờ = 100 phút' }, { en: 'Nothing else', vi: 'Không cần gì thêm' }], answer: 0, explain: { en: 'Two conversion facts.', vi: 'Hai dữ kiện đổi đơn vị.' } },
          { q: { en: 'Bridge?', vi: 'Nối bằng gì?' }, choices: ['\\(18 \\times 1000 \\div 60\\)', '\\(18 \\times 60 \\div 1000\\)', '\\(18 \\div 1000 \\div 60\\)', '\\(18 \\times 1000 \\times 60\\)'], answer: 0, explain: { en: 'km → m: multiply by 1,000. Per hour → per minute: divide by 60.', vi: 'km → m: nhân 1.000. Mỗi giờ → mỗi phút: chia 60.' } }
        ],
        final: { type: 'spr', stem: 'How many meters per minute?', accept: ['300'], explain: { en: '\\(18{,}000 \\div 60 = 300\\) meters.', vi: '\\(18{,}000 \\div 60 = 300\\) mét.' } } },
      { type: 'mcq', id: 'd5-m-1', stem: 'In a class of 40 students, the ratio of boys to girls is \\(3 : 5\\). How many boys are in the class?', choices: ['\\(8\\)', '\\(15\\)', '\\(24\\)', '\\(25\\)'], answer: 1,
        explain: { en: '8 parts make 40, so one part is 5. Boys: \\(3 \\times 5 = 15\\). 25 is the number of girls.', vi: '8 phần bằng 40, nên một phần là 5. Số nam: \\(3 \\times 5 = 15\\). 25 là số nữ.' } },
      { type: 'spr', id: 'd5-m-2', stem: 'A car travels at an average speed of 48 miles per hour for 2.5 hours. How many miles does it travel?', accept: ['120'],
        explain: { en: 'distance = rate × time = \\(48 \\times 2.5 = 120\\).', vi: 'quãng đường = tốc độ × thời gian = \\(48 \\times 2.5 = 120\\).' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'Unit chains', vi: 'Chuỗi đổi đơn vị' }, blocks: [
      { type: 'text', html: {
        en: '<p>Write every conversion as a fraction equal to 1, and arrange them so the units you don’t want cancel:</p><p>\\[90\\ \\tfrac{\\text{ft}}{\\text{min}} \\times \\tfrac{12\\ \\text{in}}{1\\ \\text{ft}} \\times \\tfrac{1\\ \\text{min}}{60\\ \\text{s}} = 18\\ \\tfrac{\\text{in}}{\\text{s}}\\]</p><p>If the units cancel correctly, the numbers are automatically right.</p>',
        vi: '<p>Viết mỗi phép đổi thành một phân số bằng 1, rồi sắp xếp để các đơn vị không cần thiết tự triệt tiêu:</p><p>\\[90\\ \\tfrac{\\text{ft}}{\\text{min}} \\times \\tfrac{12\\ \\text{in}}{1\\ \\text{ft}} \\times \\tfrac{1\\ \\text{min}}{60\\ \\text{s}} = 18\\ \\tfrac{\\text{in}}{\\text{s}}\\]</p><p>Nếu đơn vị triệt tiêu đúng, thì các con số tự động đúng.</p>' } },
      { type: 'spr', id: 'd5-u-1', stem: 'A printer prints 12 pages every 40 seconds. At this rate, how many pages does it print in 5 minutes?', accept: ['90'],
        explain: { en: '5 minutes = 300 seconds. \\(\\dfrac{12}{40} \\times 300 = 90\\).', vi: '5 phút = 300 giây. \\(\\dfrac{12}{40} \\times 300 = 90\\).' } },
      { type: 'spr', id: 'd5-u-2', stem: 'There are 3 feet in a yard. An object moves at 4 yards per second. What is its speed in feet per minute?', accept: ['720'],
        explain: { en: '\\(4 \\times 3 \\times 60 = 720\\) feet per minute.', vi: '\\(4 \\times 3 \\times 60 = 720\\) feet mỗi phút.' } }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd5-bank-rw', kind: 'rw', title: 'Central Ideas and Details', ids: ['SL-CIAD-20261220-52', 'SL-CIAD-20261219-11', 'SL-CIAD-20261219-16', 'SL-CIAD-20261220-53', 'SL-CIAD-20261221-157'], fallback: { skill: 'Central Ideas and Details' } },
      { type: 'bank', id: 'd5-bank-m', kind: 'math', title: { en: 'Ratios, rates, and units', vi: 'Tỉ số, tốc độ và đơn vị' }, ids: ['SL-RRU-20261218-1', 'SL-RRU-20261220-126', 'SL-RRU-20261220-121', 'SL-RRU-20261220-127', 'SL-RRU-20261220-122'], fallback: { skill: 'Ratios, rates, proportional relationships, and units' } },
      { type: 'checklist', id: 'd5-check', items: [
        { en: 'I decode every sentence and join the lines into the main idea.', vi: 'Mình giải mã từng câu và ghép các dòng thành ý chính.' },
        { en: 'I can name the four wrong-answer types.', vi: 'Mình gọi tên được bốn kiểu đáp án sai.' },
        { en: 'I find the rate for one unit, and I let units cancel in conversions.', vi: 'Mình tìm giá trị cho một đơn vị, và để đơn vị tự triệt tiêu khi đổi.' }
      ] }
    ] }
  ] }
]);
