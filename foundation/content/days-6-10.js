/* days-6-10.js — SATLAB Foundation, Days 6–10. English + Vietnamese. */
window.FOUNDATION_DAYS = (window.FOUNDATION_DAYS || []).concat([

// ═══════════════════════════ DAY 6 ═══════════════════════════
{ n: 6, minutes: 65,
  title: { en: 'Rhetorical Synthesis · Equivalent Expressions · Plug in numbers', vi: 'Rhetorical Synthesis · Biểu thức tương đương · Thế số' },
  summary: { en: 'Read the goal before the notes, and let numbers check your algebra for you.', vi: 'Đọc mục tiêu trước khi đọc ghi chú, và để con số kiểm tra đại số giúp bạn.' },
  tags: [{ kind: 'rw', label: 'Rhetorical Synthesis' }, { kind: 'math', label: { en: 'Equivalent expressions', vi: 'Biểu thức tương đương' } }, { kind: 'side', label: { en: 'Plug in', vi: 'Thế số' } }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Expression of Ideas', vi: 'Reading & Writing · Expression of Ideas' }, title: 'Rhetorical Synthesis', blocks: [
      { type: 'text', html: {
        en: '<p>A student has taken bullet-point notes. Then: <i>“The student wants to [goal]. Which choice most effectively uses relevant information from the notes to accomplish this goal?”</i></p><p>Every choice is usually <b>true</b> according to the notes. Only one does exactly what the goal asks. So this is not a reading test; it is a <b>matching</b> test.</p>',
        vi: '<p>Một học sinh đã ghi chú thành các gạch đầu dòng. Sau đó: <i>“The student wants to [mục tiêu]. Which choice most effectively uses relevant information from the notes to accomplish this goal?”</i></p><p>Thường thì mọi lựa chọn đều <b>đúng</b> theo ghi chú. Chỉ một lựa chọn làm đúng điều mục tiêu yêu cầu. Vì vậy đây không phải bài đọc hiểu, mà là bài <b>đối chiếu</b>.</p>' } },
      { type: 'steps', title: { en: 'The method: Goal first', vi: 'Phương pháp: Mục tiêu trước' }, items: [
        { title: { en: 'Skip the notes. Read the goal at the bottom.', vi: 'Bỏ qua ghi chú. Đọc mục tiêu ở cuối.' } },
        { title: { en: 'Underline the goal’s key words.', vi: 'Gạch chân từ khóa của mục tiêu.' }, html: { en: '“emphasize a <b>similarity</b>”, “introduce X to an audience <b>unfamiliar</b> with it”, “present the study’s <b>findings</b>”…', vi: '“emphasize a <b>similarity</b>”, “introduce X to an audience <b>unfamiliar</b> with it”, “present the study’s <b>findings</b>”…' } },
        { title: { en: 'Test each choice against the goal only.', vi: 'Đối chiếu từng lựa chọn chỉ với mục tiêu.' }, html: { en: 'Does it do that exact job? Ignore how much information it packs in.', vi: 'Nó có làm đúng việc đó không? Đừng quan tâm nó chứa bao nhiêu thông tin.' } },
        { title: { en: 'Only then glance at the notes to confirm.', vi: 'Sau cùng mới liếc ghi chú để xác nhận.' } }
      ] },
      { type: 'table', caption: { en: 'Goal → what the right answer must contain', vi: 'Mục tiêu → đáp án đúng phải có gì' },
        head: [{ en: 'If the goal says…', vi: 'Nếu mục tiêu nói…' }, { en: 'The answer must…', vi: 'Đáp án phải…' }],
        rows: [
          ['<i>similarity</i>', { en: 'mention both things and what they share (<i>both, also, like</i>)', vi: 'nhắc cả hai đối tượng và điểm chung (<i>both, also, like</i>)' }],
          ['<i>difference / contrast</i>', { en: 'mention both and how they differ (<i>whereas, while, unlike, but</i>)', vi: 'nhắc cả hai và điểm khác (<i>whereas, while, unlike, but</i>)' }],
          ['<i>introduce X to an unfamiliar audience</i>', { en: 'explain who or what X is', vi: 'giải thích X là ai hoặc là gì' }],
          ['<i>present a study / its findings</i>', { en: 'state the result (and often the method)', vi: 'nêu kết quả (thường kèm phương pháp)' }],
          ['<i>emphasize the significance / purpose</i>', { en: 'say why it matters or what it was for', vi: 'nói vì sao nó quan trọng hoặc nhằm mục đích gì' }]
        ] },
      { type: 'classify', id: 'd6-classify',
        prompt: { en: '<b>Notes:</b> The Golden Gate Bridge (USA) opened in 1937; its main span is 1,280 meters. The Akashi Kaikyō Bridge (Japan) opened in 1998; its main span is 1,991 meters. Both are suspension bridges.<br>Which goal does each sentence accomplish?', vi: '<b>Ghi chú:</b> Cầu Cổng Vàng (Mỹ) khánh thành năm 1937; nhịp chính dài 1.280 mét. Cầu Akashi Kaikyō (Nhật Bản) khánh thành năm 1998; nhịp chính dài 1.991 mét. Cả hai đều là cầu treo.<br>Mỗi câu dưới đây đạt mục tiêu nào?' },
        categories: [{ en: 'Emphasize a similarity', vi: 'Nhấn mạnh điểm giống' }, { en: 'Emphasize a difference in length', vi: 'Nhấn mạnh khác biệt về độ dài' }, { en: 'Introduce one bridge', vi: 'Giới thiệu một cây cầu' }, { en: 'Emphasize the time between openings', vi: 'Nhấn mạnh khoảng cách thời gian khánh thành' }],
        items: [
          { text: 'Both the Golden Gate Bridge and the Akashi Kaikyō Bridge are suspension bridges.', cat: 0 },
          { text: 'The Akashi Kaikyō Bridge’s main span is over 700 meters longer than that of the Golden Gate Bridge.', cat: 1 },
          { text: 'Opened in 1937, the Golden Gate Bridge is a suspension bridge with a main span of 1,280 meters.', cat: 2 },
          { text: 'The Akashi Kaikyō Bridge opened 61 years after the Golden Gate Bridge.', cat: 3 }
        ] },
      { type: 'mcq', id: 'd6-r-1',
        passage: '<p>While researching a topic, a student has taken the following notes:</p><ul class="fd-notes"><li>Hedy Lamarr was a Hollywood film actress in the 1930s and 1940s.</li><li>In 1942, she and composer George Antheil received a patent for a “frequency-hopping” communication system.</li><li>The system was designed to keep radio signals from being jammed.</li><li>Frequency hopping later helped inspire wireless technologies such as Bluetooth.</li></ul>',
        stem: 'The student wants to emphasize Lamarr’s contribution to modern technology. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
        choices: [
          'Hedy Lamarr was a Hollywood film actress in the 1930s and 1940s.',
          'Actress Hedy Lamarr co-invented frequency hopping, a 1942 idea that later helped inspire wireless technologies such as Bluetooth.',
          'Composer George Antheil worked with Hedy Lamarr on a project in the 1940s.',
          'In 1942, a patent was granted for a communication system designed to keep radio signals from being jammed.'
        ], answer: 1,
        explain: { en: 'The goal has two parts: Lamarr + modern technology. Only B links her to Bluetooth. D does not even name her.', vi: 'Mục tiêu có hai phần: Lamarr + công nghệ hiện đại. Chỉ B nối bà với Bluetooth. D thậm chí không nhắc tên bà.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Advanced Math', vi: 'Math · Advanced Math' }, title: { en: 'Equivalent Expressions', vi: 'Biểu thức tương đương' }, blocks: [
      { type: 'text', html: {
        en: '<p>Two expressions are equivalent if they give the same value for <b>every</b> \\(x\\). The moves:</p><ul><li><b>Distribute:</b> \\(4(2x - 5) = 8x - 20\\).</li><li><b>Combine like terms:</b> \\(8x - 3x = 5x\\).</li><li><b>Factor:</b> \\(x^2 - 7x + 12 = (x - 3)(x - 4)\\): find two numbers that multiply to 12 and add to \\(-7\\).</li><li><b>Multiply binomials:</b> \\((2x + 1)(x - 3) = 2x^2 - 6x + x - 3 = 2x^2 - 5x - 3\\).</li><li><b>Difference of squares:</b> \\(a^2 - b^2 = (a - b)(a + b)\\).</li></ul>',
        vi: '<p>Hai biểu thức tương đương khi chúng cho cùng giá trị với <b>mọi</b> \\(x\\). Các bước biến đổi:</p><ul><li><b>Phân phối:</b> \\(4(2x - 5) = 8x - 20\\).</li><li><b>Gộp số hạng đồng dạng:</b> \\(8x - 3x = 5x\\).</li><li><b>Phân tích nhân tử:</b> \\(x^2 - 7x + 12 = (x - 3)(x - 4)\\): tìm hai số có tích 12 và tổng \\(-7\\).</li><li><b>Nhân hai nhị thức:</b> \\((2x + 1)(x - 3) = 2x^2 - 6x + x - 3 = 2x^2 - 5x - 3\\).</li><li><b>Hiệu hai bình phương:</b> \\(a^2 - b^2 = (a - b)(a + b)\\).</li></ul>' } },
      { type: 'reveal', problem: '<p class="fd-en" lang="en">Which expression is equivalent to \\(4(2x - 5) - 3x\\)?</p>',
        solution: { en: '<p>\\(8x - 20 - 3x = 5x - 20\\). A common slip is \\(4(2x - 5) = 8x - 5\\): the 4 must multiply <b>both</b> terms.</p>', vi: '<p>\\(8x - 20 - 3x = 5x - 20\\). Lỗi hay gặp là \\(4(2x - 5) = 8x - 5\\): số 4 phải nhân với <b>cả hai</b> số hạng.</p>' } },
      { type: 'mcq', id: 'd6-m-1', stem: 'Which expression is equivalent to \\(x^2 - 7x + 12\\)?', choices: ['\\((x - 3)(x - 4)\\)', '\\((x + 3)(x + 4)\\)', '\\((x - 2)(x - 6)\\)', '\\((x - 12)(x + 1)\\)'], answer: 0,
        explain: { en: '\\(-3 \\times -4 = 12\\) and \\(-3 + -4 = -7\\). C multiplies to 12 but adds to \\(-8\\).', vi: '\\(-3 \\times -4 = 12\\) và \\(-3 + -4 = -7\\). C có tích 12 nhưng tổng \\(-8\\).' } },
      { type: 'mcq', id: 'd6-m-2', stem: 'Which expression is equivalent to \\((2x + 1)(x - 3)\\)?', choices: ['\\(2x^2 - 5x - 3\\)', '\\(2x^2 - 6x - 3\\)', '\\(2x^2 + 5x - 3\\)', '\\(2x^2 - 7x + 3\\)'], answer: 0,
        explain: { en: '\\(2x \\cdot x = 2x^2\\), \\(2x \\cdot (-3) = -6x\\), \\(1 \\cdot x = x\\), \\(1 \\cdot (-3) = -3\\). Middle: \\(-6x + x = -5x\\).', vi: '\\(2x \\cdot x = 2x^2\\), \\(2x \\cdot (-3) = -6x\\), \\(1 \\cdot x = x\\), \\(1 \\cdot (-3) = -3\\). Số hạng giữa: \\(-6x + x = -5x\\).' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'Plug in numbers', vi: 'Thế số' }, blocks: [
      { type: 'text', html: {
        en: '<p>When the question asks “which expression is equivalent…”, you do not have to do the algebra. Pick a small number for \\(x\\) (2 or 3 is good; avoid 0 and 1, which hide differences), compute the original, then compute each choice. The match is the answer. If two choices tie, try a second number.</p><p>Desmos version: graph the original and a choice. If the two graphs lie exactly on top of each other, they are equivalent.</p>',
        vi: '<p>Khi đề hỏi “biểu thức nào tương đương…”, bạn không cần làm đại số. Chọn một số nhỏ cho \\(x\\) (2 hoặc 3 là tốt; tránh 0 và 1 vì dễ che mất khác biệt), tính biểu thức gốc, rồi tính từng đáp án. Đáp án nào ra cùng số là đúng. Nếu hai đáp án trùng, thử thêm một số khác.</p><p>Cách dùng Desmos: vẽ biểu thức gốc và một đáp án. Nếu hai đồ thị trùng khít lên nhau, chúng tương đương.</p>' } },
      { type: 'mcq', id: 'd6-p-1', stem: 'Which expression is equivalent to \\((x + 3)^2 - 9\\)?', choices: ['\\(x^2\\)', '\\(x^2 + 6x\\)', '\\(x^2 - 6\\)', '\\(x^2 + 9x\\)'], answer: 1,
        explain: { en: 'Plug in \\(x = 2\\): \\((5)^2 - 9 = 16\\). A gives 4, B gives \\(4 + 12 = 16\\) ✓, C gives \\(-2\\), D gives 22.', vi: 'Thế \\(x = 2\\): \\((5)^2 - 9 = 16\\). A ra 4, B ra \\(4 + 12 = 16\\) ✓, C ra \\(-2\\), D ra 22.' } },
      { type: 'desmos', id: 'd6-desmos',
        mission: { en: '<b>Mission:</b> type <code>y=(x+3)^2-9</code> and <code>y=x(x+6)</code>. Do the graphs lie on top of each other? Then click where the curve crosses the x-axis.', vi: '<b>Nhiệm vụ:</b> gõ <code>y=(x+3)^2-9</code> và <code>y=x(x+6)</code>. Hai đồ thị có trùng nhau không? Sau đó bấm vào chỗ đường cong cắt trục hoành.' },
        ask: { en: 'What is the negative x-intercept?', vi: 'Giao điểm với trục hoành có hoành độ âm là bao nhiêu?' }, accept: ['-6'],
        explain: { en: 'The two graphs are identical, so the expressions are equivalent. They cross the x-axis at \\(x = 0\\) and \\(x = -6\\).', vi: 'Hai đồ thị trùng nhau, nên hai biểu thức tương đương. Chúng cắt trục hoành tại \\(x = 0\\) và \\(x = -6\\).' } }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd6-bank-rw', kind: 'rw', title: 'Rhetorical Synthesis', ids: ['SL-RS-20261220-62', 'SL-RS-20261220-91', 'SL-RS-20261220-81', 'SL-RS-20261220-78', 'SL-RS-20261220-88'], fallback: { skill: 'Rhetorical Synthesis' } },
      { type: 'bank', id: 'd6-bank-m', kind: 'math', title: { en: 'Equivalent expressions', vi: 'Biểu thức tương đương' }, ids: ['SL-EE-20261221-141', 'SL-EE-20261221-151', 'SL-EE-20261221-146', 'SL-EE-20261221-142', 'SL-EE-20261221-143'], fallback: { skill: 'Equivalent expressions' } },
      { type: 'checklist', id: 'd6-check', items: [
        { en: 'I read the goal before the notes and match choices to the goal only.', vi: 'Mình đọc mục tiêu trước ghi chú và chỉ đối chiếu đáp án với mục tiêu.' },
        { en: 'I can distribute, factor and multiply binomials.', vi: 'Mình biết phân phối, phân tích nhân tử và nhân hai nhị thức.' },
        { en: 'I plug in a number when algebra gets long.', vi: 'Mình thế số khi đại số trở nên dài dòng.' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 7 ═══════════════════════════
{ n: 7, minutes: 70,
  title: { en: 'Command of Evidence · Data and Probability · Read a table in 3 seconds', vi: 'Command of Evidence · Thống kê và xác suất · Đọc bảng trong 3 giây' },
  summary: { en: 'Supporting a claim with quotes and with data, plus the statistics every SAT student needs.', vi: 'Dùng trích dẫn và số liệu để ủng hộ một nhận định, cùng những kiến thức thống kê mọi thí sinh SAT cần.' },
  tags: [{ kind: 'rw', label: 'Command of Evidence' }, { kind: 'math', label: { en: 'Data & probability', vi: 'Thống kê & xác suất' } }, { kind: 'side', label: { en: 'Tables', vi: 'Bảng biểu' } }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Information and Ideas', vi: 'Reading & Writing · Information and Ideas' }, title: 'Command of Evidence', blocks: [
      { type: 'text', html: {
        en: '<p>Two kinds:</p><ul><li><b>Textual:</b> “Which quotation / finding would most directly support (or weaken) the claim?”</li><li><b>Quantitative:</b> a table or graph, and “Which choice most effectively uses data from the table to complete the statement?”</li></ul><p>In both, the whole game is the <b>claim</b>. Find it, shrink it to “roughly…”, and ask what evidence would prove exactly that.</p>',
        vi: '<p>Có hai dạng:</p><ul><li><b>Bằng chứng văn bản:</b> “Trích dẫn / phát hiện nào ủng hộ (hoặc làm yếu) nhận định một cách trực tiếp nhất?”</li><li><b>Bằng chứng số liệu:</b> một bảng hoặc biểu đồ, và “Lựa chọn nào dùng số liệu hiệu quả nhất để hoàn thành câu?”</li></ul><p>Ở cả hai dạng, mọi thứ xoay quanh <b>nhận định</b> (claim). Tìm nó, thu gọn bằng “đại khái là…”, rồi hỏi: bằng chứng nào chứng minh đúng điều đó?</p>' } },
      { type: 'steps', title: { en: 'For tables and graphs', vi: 'Với bảng và biểu đồ' }, items: [
        { title: { en: 'Read the title, labels and units first.', vi: 'Đọc tiêu đề, nhãn và đơn vị trước.' } },
        { title: { en: 'Find the claim in the text (often the last sentence).', vi: 'Tìm nhận định trong đoạn văn (thường ở câu cuối).' } },
        { title: { en: 'Cross out choices that are false according to the data.', vi: 'Gạch bỏ các lựa chọn sai so với số liệu.' } },
        { title: { en: 'Among the true ones, pick the one that matches the claim exactly.', vi: 'Trong các lựa chọn đúng, chọn cái khớp chính xác với nhận định.' }, html: { en: 'This last step is where most students lose the point: several choices are true, but only one is relevant.', vi: 'Bước cuối là nơi nhiều bạn mất điểm nhất: nhiều lựa chọn đúng với số liệu, nhưng chỉ một cái liên quan đến nhận định.' } }
      ] },
      { type: 'mcq', id: 'd7-e-1',
        passage: 'Ecologists studying kelp forests off the Pacific coast hypothesize that sea otters help kelp forests grow because the otters eat large numbers of sea urchins, which feed on kelp.',
        stem: 'Which finding, if true, would most directly support the ecologists’ hypothesis?',
        choices: [
          'Kelp forests where sea otters live have fewer sea urchins and more kelp than similar forests without sea otters.',
          'Sea otters spend much of their time floating on their backs at the water’s surface.',
          'Some kelp forests contain species of fish that do not eat sea urchins.',
          'Sea urchins are found in oceans around the world.'
        ], answer: 0,
        explain: { en: 'The claim is a chain: otters → fewer urchins → more kelp. Only A shows the whole chain.', vi: 'Nhận định là một chuỗi: rái cá → ít nhím biển hơn → nhiều tảo bẹ hơn. Chỉ A thể hiện trọn chuỗi đó.' } },
      { type: 'mcq', id: 'd7-e-2',
        passage: '<table class="fd-table fd-inline"><caption>Percentage of Seeds That Germinated, by Temperature</caption><thead><tr><th>Temperature (°C)</th><th>Germinated (%)</th></tr></thead><tbody><tr><td>10</td><td>12</td></tr><tr><td>20</td><td>58</td></tr><tr><td>30</td><td>81</td></tr><tr><td>40</td><td>23</td></tr></tbody></table><p>A student tested how temperature affects the germination of a certain seed (fictional data). The student concluded that germination increased with temperature only up to a point, after which it dropped sharply. The data support this conclusion, since ______</p>',
        stem: 'Which choice most effectively uses data from the table to complete the statement?',
        choices: [
          'germination was 58% at 20°C.',
          'germination rose from 12% at 10°C to 81% at 30°C but fell to 23% at 40°C.',
          'germination was lowest at 10°C.',
          'more seeds germinated at 40°C than at 10°C.'
        ], answer: 1,
        explain: { en: 'All four choices are true. Only B shows both halves of the claim: the rise and then the sharp drop.', vi: 'Cả bốn lựa chọn đều đúng với bảng. Chỉ B thể hiện cả hai nửa của nhận định: tăng lên rồi giảm mạnh.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Problem-Solving and Data Analysis', vi: 'Math · Problem-Solving and Data Analysis' }, title: { en: 'One-Variable Data and Probability', vi: 'Thống kê một biến và xác suất' }, blocks: [
      { type: 'text', html: {
        en: '<ul><li><b>Mean</b> = sum ÷ count. <b>Median</b> = the middle value after sorting (with an even count, the average of the two middle values). <b>Range</b> = max − min. <b>Mode</b> = most frequent.</li><li>An <b>outlier</b> (one very large or small value) pulls the mean much more than the median.</li><li><b>Probability</b> = favorable outcomes ÷ total outcomes.</li><li>In a table, “<b>given</b> that…” means: shrink the total to that row or column only.</li></ul>',
        vi: '<ul><li><b>Trung bình</b> (mean) = tổng ÷ số lượng. <b>Trung vị</b> (median) = giá trị ở giữa sau khi sắp xếp (nếu số lượng chẵn, lấy trung bình hai giá trị giữa). <b>Khoảng biến thiên</b> (range) = lớn nhất − nhỏ nhất. <b>Mốt</b> (mode) = giá trị xuất hiện nhiều nhất.</li><li><b>Giá trị ngoại lai</b> (một số rất lớn hoặc rất nhỏ) kéo trung bình mạnh hơn nhiều so với trung vị.</li><li><b>Xác suất</b> = số kết quả thuận lợi ÷ tổng số kết quả.</li><li>Trong bảng, “<b>given</b> that…” nghĩa là: thu nhỏ tổng lại, chỉ xét hàng hoặc cột đó.</li></ul>' } },
      { type: 'mcq', id: 'd7-m-1', stem: 'What is the median of the data set \\(1, 9, 4, 12, 20\\)?', choices: ['\\(4\\)', '\\(9\\)', '\\(9.2\\)', '\\(12\\)'], answer: 1,
        explain: { en: 'Sort: 1, 4, 9, 12, 20. The middle value is 9. 9.2 is the mean.', vi: 'Sắp xếp: 1, 4, 9, 12, 20. Giá trị ở giữa là 9. 9.2 là trung bình.' } },
      { type: 'spr', id: 'd7-m-2', stem: 'What is the mean of \\(6, 8, 10, 16\\)?', accept: ['10'], explain: { en: '\\(40 \\div 4 = 10\\).', vi: '\\(40 \\div 4 = 10\\).' } },
      { type: 'mcq', id: 'd7-m-3',
        stem: '<table class="fd-table fd-inline"><thead><tr><th></th><th>Likes the new menu</th><th>Does not</th><th>Total</th></tr></thead><tbody><tr><td>Grade 10</td><td>18</td><td>12</td><td>30</td></tr><tr><td>Grade 11</td><td>22</td><td>13</td><td>35</td></tr><tr><td>Total</td><td>40</td><td>25</td><td>65</td></tr></tbody></table>A student is chosen at random from those who like the new menu. What is the probability that the student is in grade 11?',
        choices: ['\\(\\dfrac{22}{65}\\)', '\\(\\dfrac{22}{40}\\)', '\\(\\dfrac{22}{35}\\)', '\\(\\dfrac{40}{65}\\)'], answer: 1,
        explain: { en: '“From those who like the menu” → the total is 40, not 65. Of those 40, 22 are in grade 11. C answers a different question (likes, given grade 11).', vi: '“Trong số những bạn thích thực đơn” → tổng là 40, không phải 65. Trong 40 bạn đó, 22 bạn học lớp 11. C trả lời một câu hỏi khác (thích thực đơn, biết là lớp 11).' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'Read a table in 3 seconds', vi: 'Đọc bảng trong 3 giây' }, blocks: [
      { type: 'text', html: {
        en: '<p>Before any number: <b>title</b> (what is measured?), <b>labels</b> (what are the rows and columns?), <b>units</b> (percent? count? thousands?). Most data traps are unit traps: 12% of seeds is not 12 seeds.</p><p>Use the germination table from the Command of Evidence question above.</p>',
        vi: '<p>Trước khi nhìn bất kỳ con số nào: <b>tiêu đề</b> (đo cái gì?), <b>nhãn</b> (hàng và cột là gì?), <b>đơn vị</b> (phần trăm? số lượng? nghìn?). Phần lớn bẫy số liệu là bẫy đơn vị: 12% số hạt không phải là 12 hạt.</p><p>Dùng bảng nảy mầm ở câu Command of Evidence phía trên.</p>' } },
      { type: 'classify', id: 'd7-table',
        prompt: { en: 'Is each statement supported by the germination table, contradicted by it, or impossible to tell?', vi: 'Mỗi nhận định dưới đây được bảng nảy mầm ủng hộ, bị bảng bác bỏ, hay không thể kết luận?' },
        categories: [{ en: 'Supported', vi: 'Được ủng hộ' }, { en: 'Contradicted', vi: 'Bị bác bỏ' }, { en: 'Can’t tell', vi: 'Không thể kết luận' }],
        items: [
          { text: 'Germination was highest at 30°C.', cat: 0 },
          { text: 'More than half of the seeds germinated at 20°C.', cat: 0, explain: { en: '58% > 50%.', vi: '58% > 50%.' } },
          { text: 'Exactly 12 seeds germinated at 10°C.', cat: 2, explain: { en: 'The table shows a percent, not a count. We don’t know how many seeds were tested.', vi: 'Bảng cho phần trăm, không phải số lượng. Ta không biết có bao nhiêu hạt được thử.' } },
          { text: 'The best temperature for germination is exactly 35°C.', cat: 2, explain: { en: '35°C was never tested.', vi: 'Nhiệt độ 35°C không được thử nghiệm.' } },
          { text: 'Germination at 40°C was higher than at 20°C.', cat: 1, explain: { en: '23% < 58%.', vi: '23% < 58%.' } }
        ] }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd7-bank-rw', kind: 'rw', title: 'Command of Evidence', ids: ['SL-COE-20261220-101', 'SL-COE-20261219-26', 'SL-COE-20261220-111', 'SL-COE-20261220-103', 'SL-COE-20261220-113'], fallback: { skill: 'Command of Evidence' } },
      { type: 'bank', id: 'd7-bank-m', kind: 'math', title: { en: 'Data and probability', vi: 'Thống kê và xác suất' }, ids: ['SL-OVD-20261221-166', 'SL-PROB-20261220-136', 'SL-OVD-20261221-161', 'SL-OVD-20261221-163', 'SL-PROB-20261220-138'], fallback: { skill: 'One-variable data: distributions and measures of center and spread' } },
      { type: 'checklist', id: 'd7-check', items: [
        { en: 'I find the exact claim before looking at evidence.', vi: 'Mình tìm đúng nhận định trước khi xem bằng chứng.' },
        { en: 'I read title, labels and units before any number.', vi: 'Mình đọc tiêu đề, nhãn và đơn vị trước mọi con số.' },
        { en: 'I know mean, median and range, and how “given that” shrinks the total.', vi: 'Mình biết trung bình, trung vị, khoảng biến thiên, và hiểu “given that” thu nhỏ tổng như thế nào.' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 8 ═══════════════════════════
{ n: 8, minutes: 70,
  title: { en: 'Inferences · Nonlinear Functions · Vertex and zeros in Desmos', vi: 'Inferences · Hàm số phi tuyến · Đỉnh và nghiệm trong Desmos' },
  summary: { en: 'Finish an argument the way the author would, and meet parabolas and exponential growth.', vi: 'Hoàn thành lập luận theo cách tác giả muốn, và làm quen với parabol và tăng trưởng hàm mũ.' },
  tags: [{ kind: 'rw', label: 'Inferences' }, { kind: 'math', label: { en: 'Quadratics & exponentials', vi: 'Bậc hai & hàm mũ' } }, { kind: 'side', label: 'Desmos' }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Information and Ideas', vi: 'Reading & Writing · Information and Ideas' }, title: 'Inferences', blocks: [
      { type: 'text', html: {
        en: '<p>The text ends with a blank, and you choose what “most logically completes the text”. You are finishing someone else’s argument. The right answer <b>must</b> follow from what is written: not “could be true”, not “sounds smart”, but “has to be true given these sentences”.</p>',
        vi: '<p>Đoạn văn kết thúc bằng một chỗ trống, và bạn chọn điều “hoàn thành đoạn văn một cách logic nhất”. Bạn đang viết nốt lập luận của người khác. Đáp án đúng <b>bắt buộc</b> phải suy ra từ những gì đã viết: không phải “có thể đúng”, không phải “nghe hay”, mà là “phải đúng dựa trên các câu này”.</p>' } },
      { type: 'steps', title: { en: 'The method', vi: 'Phương pháp' }, items: [
        { title: { en: '“Roughly” each sentence, as a chain: A → B → …', vi: '“Đại khái là” từng câu, thành một chuỗi: A → B → …' } },
        { title: { en: 'Predict the missing link before reading the choices.', vi: 'Đoán mắt xích còn thiếu trước khi đọc đáp án.' } },
        { title: { en: 'Eliminate extremes and new ideas.', vi: 'Loại những đáp án cực đoan và ý mới.' }, html: { en: 'Words like <i>all, always, never, proves</i> are usually too strong. A choice that brings in a topic the text never mentioned is out.', vi: 'Các từ như <i>all, always, never, proves</i> thường quá mạnh. Lựa chọn đưa vào chủ đề mà đoạn văn chưa hề nhắc thì loại.' } }
      ] },
      { type: 'decoder', id: 'd8-decoder', title: { en: 'Why glass frogs disappear while they sleep', vi: 'Vì sao ếch thủy tinh “biến mất” khi ngủ' },
        sentences: [
          { text: 'Glass frogs, which live in Central and South American rainforests, have skin so <mark>transparent</mark> that their internal organs can be seen from below.', gist: { en: 'Glass frogs are see-through.', vi: 'Ếch thủy tinh trong suốt.' } },
          { text: 'Red blood cells strongly <mark>absorb light</mark>, so blood normally makes an animal’s body easy to see.', gist: { en: 'Blood makes bodies visible.', vi: 'Máu khiến cơ thể dễ bị nhìn thấy.' } },
          { text: 'A 2022 study found that sleeping glass frogs move nearly <mark>90 percent</mark> of their red blood cells out of circulation and <mark>pack them into the liver</mark>, whose surface reflects light.', gist: { en: 'While sleeping, they hide most of their blood in the liver.', vi: 'Khi ngủ, chúng giấu gần hết máu vào gan.' } },
          { text: 'Because the frogs sleep during the day on the undersides of leaves, this behavior most likely ______', gist: { en: 'So: hiding blood → harder to see → safer while asleep in daylight.', vi: 'Vậy: giấu máu → khó bị nhìn thấy hơn → an toàn hơn khi ngủ ban ngày.' } }
        ],
        final: { stem: 'Which choice most logically completes the text?', answer: 0,
          choices: [
            'makes the frogs harder for predators to spot while they rest.',
            'helps the frogs digest food more quickly during the day.',
            'shows that all rainforest frogs are transparent.',
            'causes the frogs’ organs to stop working while they sleep.'
          ],
          explain: { en: 'Chain: transparent → blood is visible → they hide blood while sleeping in daylight → so they are harder to see. B is a new idea, C is extreme (“all”), D is never stated.', vi: 'Chuỗi: trong suốt → máu dễ thấy → giấu máu khi ngủ ban ngày → nên khó bị nhìn thấy hơn. B là ý mới, C cực đoan (“all”), D không hề được nói tới.' } } },
      { type: 'mcq', id: 'd8-i-1',
        passage: 'Researchers comparing populations of a songbird found that birds living in cities sing at a higher pitch than birds of the same species living in forests. Traffic noise in cities is made up mostly of low-pitched sounds. Therefore, singing at a higher pitch most likely ______',
        stem: 'Which choice most logically completes the text?',
        choices: ['helps city birds be heard over traffic noise.', 'makes city birds’ songs louder than forest birds’ songs.', 'shows that city birds learned their songs from forest birds.', 'causes forest birds to move into cities.'], answer: 0,
        explain: { en: 'Low-pitched noise + higher-pitched song → the song stands out from the noise. B mixes up pitch and volume.', vi: 'Tiếng ồn trầm + tiếng hót cao hơn → tiếng hót nổi bật giữa tiếng ồn. B nhầm giữa cao độ và âm lượng.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Advanced Math', vi: 'Math · Advanced Math' }, title: { en: 'Nonlinear Functions', vi: 'Hàm số phi tuyến' }, blocks: [
      { type: 'table', caption: { en: 'Read the answer straight from the form', vi: 'Đọc thẳng đáp án từ dạng của hàm' },
        head: [{ en: 'Form', vi: 'Dạng' }, { en: 'Example', vi: 'Ví dụ' }, { en: 'You can read…', vi: 'Đọc được ngay…' }],
        rows: [
          [{ en: 'Vertex form', vi: 'Dạng đỉnh' }, '\\(f(x) = (x - 3)^2 + 2\\)', { en: 'vertex \\((3, 2)\\); minimum value 2', vi: 'đỉnh \\((3, 2)\\); giá trị nhỏ nhất 2' }],
          [{ en: 'Factored form', vi: 'Dạng tích' }, '\\(f(x) = (x - 2)(x + 5)\\)', { en: 'zeros (x-intercepts) 2 and \\(-5\\)', vi: 'nghiệm (giao với trục hoành) 2 và \\(-5\\)' }],
          [{ en: 'Standard form', vi: 'Dạng tổng quát' }, '\\(f(x) = x^2 - 6x + 5\\)', { en: 'y-intercept 5 (the constant)', vi: 'tung độ gốc 5 (hằng số)' }],
          [{ en: 'Exponential', vi: 'Hàm mũ' }, '\\(P(t) = 500(1.04)^t\\)', { en: 'starts at 500; grows 4% per unit of \\(t\\)', vi: 'bắt đầu từ 500; tăng 4% mỗi đơn vị \\(t\\)' }]
        ] },
      { type: 'text', html: {
        en: '<p>In \\(a \\cdot b^t\\): \\(a\\) is the starting value. If \\(b > 1\\), it grows by \\((b - 1)\\) as a percent; if \\(b < 1\\), it shrinks by \\((1 - b)\\). So \\(0.9\\) means “loses 10% each time”.</p>',
        vi: '<p>Trong \\(a \\cdot b^t\\): \\(a\\) là giá trị ban đầu. Nếu \\(b > 1\\), hàm tăng \\((b - 1)\\) tính theo phần trăm; nếu \\(b < 1\\), hàm giảm \\((1 - b)\\). Vậy \\(0.9\\) nghĩa là “mỗi lần giảm 10%”.</p>' } },
      { type: 'mcq', id: 'd8-m-1', stem: 'What is the minimum value of \\(g(x) = (x + 1)^2 - 6\\)?', choices: ['\\(-6\\)', '\\(-1\\)', '\\(1\\)', '\\(6\\)'], answer: 0,
        explain: { en: '\\((x + 1)^2\\) is never negative, so the smallest \\(g\\) can be is \\(0 - 6 = -6\\), at \\(x = -1\\). \\(-1\\) is where the minimum happens, not its value.', vi: '\\((x + 1)^2\\) không bao giờ âm, nên \\(g\\) nhỏ nhất là \\(0 - 6 = -6\\), tại \\(x = -1\\). \\(-1\\) là vị trí đạt giá trị nhỏ nhất, không phải giá trị đó.' } },
      { type: 'spr', id: 'd8-m-2', stem: 'What is the positive solution to \\(x^2 - x - 12 = 0\\)?', accept: ['4'],
        explain: { en: '\\((x - 4)(x + 3) = 0\\), so \\(x = 4\\) or \\(x = -3\\).', vi: '\\((x - 4)(x + 3) = 0\\), nên \\(x = 4\\) hoặc \\(x = -3\\).' } },
      { type: 'mcq', id: 'd8-m-3', stem: 'The population of a town is modeled by \\(P(t) = 1200(0.9)^t\\), where \\(t\\) is years after 2020. Which statement is true?',
        choices: ['The population increases by 90% each year.', 'The population decreases by 10% each year.', 'The population decreases by 90% each year.', 'The population in 2020 was 0.9.'], answer: 1,
        explain: { en: '\\(b = 0.9 < 1\\), so it keeps 90% and loses 10% each year. The 2020 population is 1,200.', vi: '\\(b = 0.9 < 1\\), nên mỗi năm còn lại 90%, tức giảm 10%. Dân số năm 2020 là 1.200.' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'Vertex and zeros in Desmos', vi: 'Đỉnh và nghiệm trong Desmos' }, blocks: [
      { type: 'text', html: {
        en: '<p>Graph any quadratic and Desmos marks its special points in gray. Click them: the vertex (the turning point) and the zeros (where it crosses the x-axis). No completing the square needed. When you want more, the <a href="index.html#dojo">Desmos Dojo</a> has whole sets of real questions on these moves.</p>',
        vi: '<p>Vẽ một hàm bậc hai bất kỳ, Desmos sẽ đánh dấu các điểm đặc biệt bằng chấm xám. Bấm vào: đỉnh (điểm đổi chiều) và các nghiệm (chỗ cắt trục hoành). Không cần biến đổi thành bình phương. Muốn luyện thêm, <a href="index.html#dojo">Desmos Dojo</a> có cả bộ câu hỏi thật cho các kỹ năng này.</p>' } },
      { type: 'desmos', id: 'd8-desmos',
        mission: { en: '<b>Mission:</b> type <code>y=x^2-6x+5</code>. Click the lowest point of the parabola.', vi: '<b>Nhiệm vụ:</b> gõ <code>y=x^2-6x+5</code>. Bấm vào điểm thấp nhất của parabol.' },
        ask: { en: 'What is the y-coordinate of the vertex?', vi: 'Tung độ của đỉnh là bao nhiêu?' }, accept: ['-4'],
        explain: { en: 'The vertex is \\((3, -4)\\). The zeros are 1 and 5.', vi: 'Đỉnh là \\((3, -4)\\). Hai nghiệm là 1 và 5.' } }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd8-bank-rw', kind: 'rw', title: 'Inferences', ids: ['SL-INF-20261219-31', 'SL-INF-20261219-32', 'SL-INF-20261219-22', 'SL-INF-20261219-33', 'SL-INF-20261219-23'], fallback: { skill: 'Inferences' } },
      { type: 'bank', id: 'd8-bank-m', kind: 'math', title: { en: 'Nonlinear functions', vi: 'Hàm số phi tuyến' }, ids: ['SL-NLF-20261219-12', 'SL-NLF-20261219-11', 'SL-NLF-20261219-26', 'SL-NLF-20261219-18', 'SL-NLF-20261219-13'], fallback: { skill: 'Nonlinear functions' } },
      { type: 'checklist', id: 'd8-check', items: [
        { en: 'I build a chain of “roughly” lines and predict the missing link.', vi: 'Mình nối các dòng “đại khái là” thành chuỗi và đoán mắt xích còn thiếu.' },
        { en: 'I can read the vertex, zeros or y-intercept from the right form.', vi: 'Mình đọc được đỉnh, nghiệm hoặc tung độ gốc từ đúng dạng của hàm.' },
        { en: 'I know what \\(b\\) means in \\(a \\cdot b^t\\).', vi: 'Mình hiểu ý nghĩa của \\(b\\) trong \\(a \\cdot b^t\\).' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 9 ═══════════════════════════
{ n: 9, minutes: 70,
  title: { en: 'Structure, Purpose, and Cross-Text · Geometry · The reference sheet', vi: 'Cấu trúc, mục đích và Cross-Text · Hình học · Bảng công thức' },
  summary: { en: 'What each sentence does, how two texts talk to each other, and the geometry you need (plus what you never have to memorize).', vi: 'Mỗi câu đóng vai trò gì, hai đoạn văn “đối thoại” với nhau ra sao, và phần hình học cần biết (kèm những gì không cần học thuộc).' },
  tags: [{ kind: 'rw', label: { en: 'Structure & Cross-Text', vi: 'Cấu trúc & Cross-Text' } }, { kind: 'math', label: { en: 'Geometry', vi: 'Hình học' } }, { kind: 'side', label: { en: 'Reference sheet', vi: 'Bảng công thức' } }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · Craft and Structure', vi: 'Reading & Writing · Craft and Structure' }, title: { en: 'Text Structure and Purpose · Cross-Text Connections', vi: 'Text Structure and Purpose · Cross-Text Connections' }, blocks: [
      { type: 'text', html: {
        en: '<p>These questions ask <b>why</b> the author wrote something, not <b>what</b> it says: the main purpose of a text, the function of one sentence, or the overall structure. Upgrade your “roughly” lines: for each sentence, also name its <b>job</b>: introduces, gives an example, challenges, explains, concludes.</p>',
        vi: '<p>Dạng này hỏi <b>vì sao</b> tác giả viết, không phải đoạn văn nói <b>gì</b>: mục đích chính của đoạn, chức năng của một câu, hay cấu trúc tổng thể. Nâng cấp các dòng “đại khái là”: với mỗi câu, gọi tên thêm <b>nhiệm vụ</b> của nó: giới thiệu, đưa ví dụ, phản bác, giải thích, kết luận.</p>' } },
      { type: 'classify', id: 'd9-roles',
        prompt: { en: 'What job does each sentence do in this paragraph?', vi: 'Mỗi câu làm nhiệm vụ gì trong đoạn này?' },
        categories: [{ en: 'States a common belief', vi: 'Nêu một niềm tin phổ biến' }, { en: 'Challenges it (the turn)', vi: 'Phản bác niềm tin đó (điểm chuyển)' }, { en: 'Adds a supporting detail', vi: 'Bổ sung chi tiết' }, { en: 'Draws the conclusion', vi: 'Rút ra kết luận' }],
        items: [
          { text: '(1) Most people picture deserts as lifeless places.', cat: 0 },
          { text: '(2) Yet after rare heavy rains, the Atacama Desert in Chile bursts into bloom with hundreds of flower species.', cat: 1 },
          { text: '(3) Seeds and bulbs that lay dormant in the dry soil for years sprout within days.', cat: 2 },
          { text: '(4) The event, known as the <i>desierto florido</i>, shows how much life a desert can hide.', cat: 3 }
        ] },
      { type: 'mcq', id: 'd9-t-1',
        passage: 'Most people picture deserts as lifeless places. Yet after rare heavy rains, the Atacama Desert in Chile bursts into bloom with hundreds of flower species. Seeds and bulbs that lay dormant in the dry soil for years sprout within days. The event, known as the <i>desierto florido</i>, shows how much life a desert can hide.',
        stem: 'Which choice best states the main purpose of the text?',
        choices: ['To challenge a common view of deserts by describing an unusual natural event', 'To explain how seeds survive for many years without water', 'To argue that the Atacama is the driest desert in the world', 'To compare the Atacama Desert with deserts on other continents'], answer: 0,
        explain: { en: 'The roles from the exercise add up to: belief → challenge → detail → conclusion. B is only sentence 3 (too narrow); C and D are not there.', vi: 'Các vai trò ở bài tập trên cộng lại thành: niềm tin → phản bác → chi tiết → kết luận. B chỉ là câu 3 (quá hẹp); C và D không có trong bài.' } },
      { type: 'callout', tone: 'key', title: { en: 'Cross-Text Connections: two texts, one relationship', vi: 'Cross-Text Connections: hai đoạn văn, một mối quan hệ' }, html: {
        en: '<ol><li>Shrink Text 1 to one “roughly” line.</li><li>Shrink Text 2 to one line.</li><li>Name the relationship: agrees, disagrees, adds a limit (“yes, but…”), or gives a different explanation.</li><li>For “How would the author of Text 2 respond…?”, answer <b>from Text 2’s point of view</b>.</li></ol>',
        vi: '<ol><li>Thu gọn Đoạn 1 thành một dòng “đại khái là”.</li><li>Thu gọn Đoạn 2 thành một dòng.</li><li>Gọi tên quan hệ: đồng ý, phản đối, thêm giới hạn (“đúng, nhưng…”), hay đưa ra cách giải thích khác.</li><li>Với câu “Tác giả Đoạn 2 sẽ phản hồi thế nào…?”, hãy trả lời <b>từ góc nhìn của Đoạn 2</b>.</li></ol>' } },
      { type: 'mcq', id: 'd9-c-1',
        passage: '<p><b>Text 1</b><br>Some historians argue that the printing press spread new ideas across Europe mainly because printed books were far cheaper than handwritten ones.</p><p><b>Text 2</b><br>Lower prices alone cannot explain how quickly ideas traveled. Most people still could not read, and many learned about new books by hearing them read aloud in markets, churches and taverns.</p>',
        stem: 'Based on the texts, how would the author of Text 2 most likely respond to the historians’ argument in Text 1?',
        choices: [
          'By arguing that cheaper books were only part of the explanation, since ideas also spread through public reading',
          'By agreeing that lower prices were the only reason new ideas spread',
          'By claiming that the printing press slowed the spread of new ideas',
          'By pointing out that printed books were more expensive than historians believe'
        ], answer: 0,
        explain: { en: 'Text 1: price explains it. Text 2: “yes, but not alone”: reading aloud mattered too. That is a limit, not a full rejection, so C and D go too far.', vi: 'Đoạn 1: giá rẻ giải thích tất cả. Đoạn 2: “đúng, nhưng không chỉ thế”: việc đọc to cũng quan trọng. Đó là thêm giới hạn, không phải bác bỏ hoàn toàn, nên C và D đi quá xa.' } }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Geometry and Trigonometry', vi: 'Math · Geometry and Trigonometry' }, title: { en: 'Lines, Angles, Triangles · Area and Volume', vi: 'Đường thẳng, góc, tam giác · Diện tích và thể tích' }, blocks: [
      { type: 'text', html: {
        en: '<ul><li>Angles on a straight line add to \\(180^\\circ\\); angles in a triangle add to \\(180^\\circ\\).</li><li>Vertical angles (opposite each other where two lines cross) are equal.</li><li>When a line crosses two parallel lines, the angles it makes are either equal or add to \\(180^\\circ\\).</li><li><b>Similar triangles</b> have the same shape: corresponding sides share one scale factor.</li><li>Area and volume formulas are on the reference sheet (see the side quest), so the skill is choosing the right one and reading the question’s units.</li></ul>',
        vi: '<ul><li>Các góc trên một đường thẳng có tổng \\(180^\\circ\\); ba góc trong tam giác có tổng \\(180^\\circ\\).</li><li>Hai góc đối đỉnh (đối diện nhau tại chỗ hai đường cắt nhau) bằng nhau.</li><li>Khi một đường thẳng cắt hai đường song song, các góc tạo thành hoặc bằng nhau, hoặc có tổng \\(180^\\circ\\).</li><li><b>Tam giác đồng dạng</b> có cùng hình dạng: các cạnh tương ứng có chung một tỉ số.</li><li>Công thức diện tích và thể tích có sẵn trong bảng công thức (xem nhiệm vụ phụ), nên kỹ năng ở đây là chọn đúng công thức và đọc đúng đơn vị đề hỏi.</li></ul>' } },
      { type: 'reveal', problem: '<p class="fd-en" lang="en">Two angles of a triangle measure \\(52^\\circ\\) and \\(71^\\circ\\). What is the third angle?</p>',
        solution: { en: '<p>\\(180 - 52 - 71 = 57^\\circ\\).</p>', vi: '<p>\\(180 - 52 - 71 = 57^\\circ\\).</p>' } },
      { type: 'mcq', id: 'd9-m-1', stem: 'A rectangle has an area of 96 square inches and a width of 8 inches. What is its perimeter, in inches?', choices: ['\\(20\\)', '\\(40\\)', '\\(48\\)', '\\(96\\)'], answer: 1,
        explain: { en: 'Length \\(= 96 \\div 8 = 12\\). Perimeter \\(= 2(12 + 8) = 40\\). 20 forgets to double.', vi: 'Chiều dài \\(= 96 \\div 8 = 12\\). Chu vi \\(= 2(12 + 8) = 40\\). 20 là quên nhân đôi.' } },
      { type: 'mcq', id: 'd9-m-2', stem: 'A triangle has side lengths 3, 4 and 5. A similar triangle has a shortest side of length 9. What is the length of its longest side?', choices: ['\\(11\\)', '\\(12\\)', '\\(15\\)', '\\(20\\)'], answer: 2,
        explain: { en: 'Scale factor \\(9 \\div 3 = 3\\). Longest side \\(5 \\times 3 = 15\\). 11 adds 6 instead of multiplying.', vi: 'Tỉ số đồng dạng \\(9 \\div 3 = 3\\). Cạnh dài nhất \\(5 \\times 3 = 15\\). 11 là cộng thêm 6 thay vì nhân.' } },
      { type: 'spr', id: 'd9-m-3', stem: 'A right circular cylinder has a radius of 3 and a height of 10. Its volume is \\(a\\pi\\). What is the value of \\(a\\)?', accept: ['90'],
        explain: { en: '\\(V = \\pi r^2 h = \\pi \\cdot 9 \\cdot 10 = 90\\pi\\).', vi: '\\(V = \\pi r^2 h = \\pi \\cdot 9 \\cdot 10 = 90\\pi\\).' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'The reference sheet', vi: 'Bảng công thức' }, blocks: [
      { type: 'text', html: {
        en: '<p>In Bluebook, the <b>Reference</b> button opens a sheet with: area of a circle, rectangle and triangle; circumference; the Pythagorean theorem; the 30°-60°-90° and 45°-45°-90° special right triangles; volumes of a box, cylinder, sphere, cone and pyramid; and the facts that a circle has \\(360^\\circ\\) (\\(2\\pi\\) radians) and a triangle’s angles add to \\(180^\\circ\\).</p><p>Do <b>not</b> waste time memorizing those. Do memorize what is <b>not</b> there: slope, the equation of a circle, the quadratic formula, and the rules of exponents.</p>',
        vi: '<p>Trong Bluebook, nút <b>Reference</b> mở ra bảng gồm: diện tích hình tròn, hình chữ nhật, tam giác; chu vi đường tròn; định lý Pythagoras; hai tam giác vuông đặc biệt 30°-60°-90° và 45°-45°-90°; thể tích hình hộp, hình trụ, hình cầu, hình nón, hình chóp; và các dữ kiện: đường tròn có \\(360^\\circ\\) (\\(2\\pi\\) radian), tổng ba góc tam giác là \\(180^\\circ\\).</p><p><b>Đừng</b> mất thời gian học thuộc những thứ đó. Hãy học thuộc những gì <b>không có</b> trong bảng: hệ số góc, phương trình đường tròn, công thức nghiệm bậc hai, và các quy tắc lũy thừa.</p>' } },
      { type: 'mcq', id: 'd9-ref', stem: { en: 'Which of these will you NOT find on the SAT reference sheet?', vi: 'Thứ nào dưới đây KHÔNG có trong bảng công thức SAT?' }, english: false,
        choices: [{ en: 'The volume of a cylinder', vi: 'Thể tích hình trụ' }, { en: 'The Pythagorean theorem', vi: 'Định lý Pythagoras' }, { en: 'The quadratic formula', vi: 'Công thức nghiệm bậc hai' }, { en: 'The area of a circle', vi: 'Diện tích hình tròn' }], answer: 2,
        explain: { en: 'The quadratic formula is not given, so learn it (or let Desmos find the zeros).', vi: 'Công thức nghiệm bậc hai không được cho sẵn, nên hãy học thuộc (hoặc để Desmos tìm nghiệm).' } }
    ] },

    { key: 'practice', kind: 'practice', kicker: { en: 'Real questions', vi: 'Câu hỏi thật' }, title: { en: 'Practice from the SATLab bank', vi: 'Luyện tập với ngân hàng SATLab' }, blocks: [
      { type: 'bank', id: 'd9-bank-rw', kind: 'rw', title: { en: 'Structure, purpose and cross-text', vi: 'Cấu trúc, mục đích và cross-text' }, ids: ['SL-TSAP-20261219-46', 'SL-CTC-20261220-111', 'SL-TSAP-20261219-47', 'SL-TSAP-20261220-132', 'SL-CTC-20261220-118'], fallback: { skill: 'Text Structure and Purpose' } },
      { type: 'bank', id: 'd9-bank-m', kind: 'math', title: { en: 'Geometry', vi: 'Hình học' }, ids: ['SL-AV-20261219-42', 'SL-LAT-20261218-6', 'SL-AV-20261219-41', 'SL-AV-20261220-132', 'SL-LAT-20261218-8'], fallback: { skill: 'Area and volume' } },
      { type: 'checklist', id: 'd9-check', items: [
        { en: 'I name each sentence’s job, not just its content.', vi: 'Mình gọi tên nhiệm vụ của từng câu, không chỉ nội dung.' },
        { en: 'I answer cross-text questions from Text 2’s point of view.', vi: 'Mình trả lời câu cross-text từ góc nhìn của Đoạn 2.' },
        { en: 'I know what is on the reference sheet and what is not.', vi: 'Mình biết cái gì có và cái gì không có trong bảng công thức.' }
      ] }
    ] }
  ] },

// ═══════════════════════════ DAY 10 ═══════════════════════════
{ n: 10, minutes: 75,
  title: { en: 'Test strategy · Right Triangles, Trigonometry, Circles · Pacing', vi: 'Chiến lược làm bài · Tam giác vuông, lượng giác, đường tròn · Phân bổ thời gian' },
  summary: { en: 'Put it all together: how a module flows, how to spend your minutes, and the last Math topics.', vi: 'Ghép tất cả lại: một module diễn ra thế nào, phân bổ thời gian ra sao, và những chủ đề Math cuối cùng.' },
  tags: [{ kind: 'rw', label: { en: 'Strategy', vi: 'Chiến lược' } }, { kind: 'math', label: { en: 'Trig & circles', vi: 'Lượng giác & đường tròn' } }, { kind: 'side', label: { en: 'Pacing', vi: 'Thời gian' } }],
  parts: [
    { key: 'rw', kind: 'rw', kicker: { en: 'Reading & Writing · The whole module', vi: 'Reading & Writing · Cả module' }, title: { en: 'How a module flows', vi: 'Một module diễn ra như thế nào' }, blocks: [
      { type: 'table', caption: { en: 'Reading & Writing question order, and where you learned each type', vi: 'Thứ tự câu hỏi Reading & Writing, và bạn đã học mỗi dạng ở ngày nào' },
        head: [{ en: 'Order', vi: 'Thứ tự' }, { en: 'Question type', vi: 'Dạng câu hỏi' }, { en: 'Course day', vi: 'Ngày học' }],
        rows: [
          ['1', 'Words in Context', { en: 'Day 1', vi: 'Ngày 1' }],
          ['2', 'Text Structure and Purpose · Cross-Text Connections', { en: 'Day 9', vi: 'Ngày 9' }],
          ['3', 'Central Ideas and Details · Command of Evidence · Inferences', { en: 'Days 5, 7, 8', vi: 'Ngày 5, 7, 8' }],
          ['4', 'Boundaries · Form, Structure, and Sense', { en: 'Days 3, 4', vi: 'Ngày 3, 4' }],
          ['5', 'Transitions · Rhetorical Synthesis', { en: 'Days 2, 6', vi: 'Ngày 2, 6' }]
        ] },
      { type: 'callout', tone: 'key', title: { en: 'Your time budget', vi: 'Ngân sách thời gian' }, html: {
        en: '<ul><li>Reading & Writing: 32 minutes ÷ 27 questions ≈ <b>71 seconds</b> per question.</li><li>Math: 35 minutes ÷ 22 questions ≈ <b>95 seconds</b> per question.</li></ul><p>Grammar, transitions and synthesis questions at the end of an R&W module are usually the fastest. Inferences and evidence questions in the middle are usually the slowest.</p>',
        vi: '<ul><li>Reading & Writing: 32 phút ÷ 27 câu ≈ <b>71 giây</b> mỗi câu.</li><li>Math: 35 phút ÷ 22 câu ≈ <b>95 giây</b> mỗi câu.</li></ul><p>Các câu ngữ pháp, từ nối và tổng hợp ghi chú ở cuối module R&W thường nhanh nhất. Câu suy luận và bằng chứng ở giữa module thường lâu nhất.</p>' } },
      { type: 'steps', title: { en: 'The two-pass method', vi: 'Phương pháp làm hai lượt' }, items: [
        { title: { en: 'Pass 1: answer everything you can in about a minute.', vi: 'Lượt 1: trả lời mọi câu làm được trong khoảng một phút.' }, html: { en: 'Stuck after ~90 seconds? Pick your best guess, <b>Mark for Review</b>, move on.', vi: 'Kẹt quá ~90 giây? Chọn đáp án bạn nghĩ hợp lý nhất, bấm <b>Mark for Review</b>, đi tiếp.' } },
        { title: { en: 'Pass 2: return to the marked questions with fresh eyes.', vi: 'Lượt 2: quay lại các câu đã đánh dấu với cái nhìn mới.' } },
        { title: { en: 'Last minute: no blanks.', vi: 'Phút cuối: không để trống câu nào.' }, html: { en: 'Wrong answers cost nothing.', vi: 'Sai không bị trừ điểm.' } }
      ] },
      { type: 'callout', tone: 'warn', title: { en: 'Module 1 is the gate', vi: 'Module 1 là cánh cổng' }, html: {
        en: '<p>Your Module 1 result decides whether Module 2 is the harder version, and only the harder version can take you to the top of the score range. Careful and accurate beats fast and sloppy in Module 1.</p>',
        vi: '<p>Kết quả Module 1 quyết định Module 2 có phải phiên bản khó hay không, và chỉ phiên bản khó mới đưa bạn lên vùng điểm cao nhất. Ở Module 1, cẩn thận và chính xác tốt hơn nhanh mà ẩu.</p>' } },
      { type: 'mcq', id: 'd10-s-1', english: false,
        stem: { en: 'You have 6 minutes left in a Reading & Writing module and 8 questions untouched, including 3 transitions and 2 boundaries questions at the end. What is the best plan?', vi: 'Bạn còn 6 phút trong một module Reading & Writing và 8 câu chưa làm, trong đó có 3 câu từ nối và 2 câu dấu câu ở cuối. Kế hoạch tốt nhất là gì?' },
        choices: [{ en: 'Do the questions in order, slowly and carefully', vi: 'Làm theo thứ tự, chậm và cẩn thận' }, { en: 'Jump to the quick grammar and transition questions first, return to the rest, and guess on anything left before time runs out', vi: 'Nhảy đến các câu ngữ pháp và từ nối làm nhanh trước, quay lại các câu còn lại, và đoán những câu chưa kịp làm trước khi hết giờ' }, { en: 'Leave the hardest ones blank', vi: 'Bỏ trống những câu khó nhất' }, { en: 'Spend all 6 minutes on the hardest question', vi: 'Dành cả 6 phút cho câu khó nhất' }], answer: 1,
        explain: { en: 'Collect the fast points first, then never leave a blank.', vi: 'Gom điểm dễ trước, và không bao giờ để trống.' } },
      { type: 'bank', id: 'd10-bank-rw', kind: 'rw', title: { en: 'Mixed review (medium)', vi: 'Ôn tập tổng hợp (mức trung bình)' }, ids: ['SL-WIC-20261219-28', 'SL-TR-20261220-143', 'SL-BD-20261218-13', 'SL-FSS-20261219-43', 'SL-CIAD-20261220-53', 'SL-INF-20261219-33'] }
    ] },

    { key: 'math', kind: 'math', kicker: { en: 'Math · Geometry and Trigonometry', vi: 'Math · Geometry and Trigonometry' }, title: { en: 'Right Triangles, Trigonometry, and Circles', vi: 'Tam giác vuông, lượng giác và đường tròn' }, blocks: [
      { type: 'text', html: {
        en: '<ul><li><b>Pythagorean theorem:</b> \\(a^2 + b^2 = c^2\\), with \\(c\\) the hypotenuse. Common triples: 3-4-5, 5-12-13 (and their multiples, like 6-8-10).</li><li><b>SOH CAH TOA:</b> \\(\\sin = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}\\), \\(\\cos = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\), \\(\\tan = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).</li><li>In a right triangle, the two acute angles add to \\(90^\\circ\\), so \\(\\sin A = \\cos(90^\\circ - A)\\): the sine of one acute angle equals the cosine of the other.</li><li><b>Special triangles:</b> 30°-60°-90° has sides \\(x, x\\sqrt{3}, 2x\\); 45°-45°-90° has sides \\(x, x, x\\sqrt{2}\\).</li><li><b>Circle:</b> \\((x - h)^2 + (y - k)^2 = r^2\\) has center \\((h, k)\\) and radius \\(r\\). And \\(180^\\circ = \\pi\\) radians.</li></ul>',
        vi: '<ul><li><b>Định lý Pythagoras:</b> \\(a^2 + b^2 = c^2\\), với \\(c\\) là cạnh huyền. Bộ ba hay gặp: 3-4-5, 5-12-13 (và bội của chúng, như 6-8-10).</li><li><b>SOH CAH TOA:</b> \\(\\sin = \\dfrac{\\text{đối}}{\\text{huyền}}\\), \\(\\cos = \\dfrac{\\text{kề}}{\\text{huyền}}\\), \\(\\tan = \\dfrac{\\text{đối}}{\\text{kề}}\\).</li><li>Trong tam giác vuông, hai góc nhọn có tổng \\(90^\\circ\\), nên \\(\\sin A = \\cos(90^\\circ - A)\\): sin của góc nhọn này bằng cos của góc nhọn kia.</li><li><b>Tam giác đặc biệt:</b> 30°-60°-90° có các cạnh \\(x, x\\sqrt{3}, 2x\\); 45°-45°-90° có các cạnh \\(x, x, x\\sqrt{2}\\).</li><li><b>Đường tròn:</b> \\((x - h)^2 + (y - k)^2 = r^2\\) có tâm \\((h, k)\\) và bán kính \\(r\\). Và \\(180^\\circ = \\pi\\) radian.</li></ul>' } },
      { type: 'reveal', problem: '<p class="fd-en" lang="en">A right triangle has legs of length 6 and 8. Find the hypotenuse, and the sine of the angle opposite the side of length 6.</p>',
        solution: { en: '<p>\\(6^2 + 8^2 = 100\\), so the hypotenuse is 10 (a 3-4-5 triangle doubled). \\(\\sin = \\dfrac{6}{10} = \\dfrac{3}{5}\\).</p>', vi: '<p>\\(6^2 + 8^2 = 100\\), nên cạnh huyền là 10 (tam giác 3-4-5 gấp đôi). \\(\\sin = \\dfrac{6}{10} = \\dfrac{3}{5}\\).</p>' } },
      { type: 'mcq', id: 'd10-m-1', stem: 'In right triangle \\(ABC\\), angle \\(C\\) is the right angle and \\(\\sin A = \\dfrac{3}{5}\\). What is the value of \\(\\cos B\\)?', choices: ['\\(\\dfrac{3}{5}\\)', '\\(\\dfrac{4}{5}\\)', '\\(\\dfrac{3}{4}\\)', '\\(\\dfrac{5}{3}\\)'], answer: 0,
        explain: { en: '\\(A\\) and \\(B\\) add to \\(90^\\circ\\), so \\(\\cos B = \\sin A = \\dfrac{3}{5}\\). The side opposite \\(A\\) is the side adjacent to \\(B\\).', vi: '\\(A\\) và \\(B\\) có tổng \\(90^\\circ\\), nên \\(\\cos B = \\sin A = \\dfrac{3}{5}\\). Cạnh đối của góc \\(A\\) chính là cạnh kề của góc \\(B\\).' } },
      { type: 'mcq', id: 'd10-m-2', stem: 'What are the center and radius of the circle \\((x - 4)^2 + (y + 1)^2 = 49\\)?', choices: ['center \\((4, -1)\\), radius 7', 'center \\((-4, 1)\\), radius 7', 'center \\((4, -1)\\), radius 49', 'center \\((-4, 1)\\), radius 49'], answer: 0,
        explain: { en: 'Flip the signs inside the parentheses: \\((4, -1)\\). The radius is \\(\\sqrt{49} = 7\\), not 49.', vi: 'Đổi dấu các số trong ngoặc: \\((4, -1)\\). Bán kính là \\(\\sqrt{49} = 7\\), không phải 49.' } },
      { type: 'spr', id: 'd10-m-3', stem: 'In a 30°-60°-90° triangle, the side opposite the 30° angle has length 5. What is the length of the hypotenuse?', accept: ['10'],
        explain: { en: 'The hypotenuse is twice the shortest side: \\(2 \\times 5 = 10\\).', vi: 'Cạnh huyền gấp đôi cạnh ngắn nhất: \\(2 \\times 5 = 10\\).' } },
      { type: 'bank', id: 'd10-bank-m', kind: 'math', title: { en: 'Trigonometry and circles', vi: 'Lượng giác và đường tròn' }, ids: ['SL-RTT-20261220-111', 'SL-CIR-20261219-46', 'SL-RTT-20261220-101', 'SL-RTT-20261221-148', 'SL-CIR-20261220-73'], fallback: { skill: 'Circles' } }
    ] },

    { key: 'side', kind: 'side', kicker: { en: 'Side quest', vi: 'Nhiệm vụ phụ' }, title: { en: 'Pacing decisions', vi: 'Quyết định về thời gian' }, blocks: [
      { type: 'classify', id: 'd10-pace',
        prompt: { en: 'What should you do in each situation?', vi: 'Bạn nên làm gì trong từng tình huống?' },
        categories: [{ en: 'Answer now', vi: 'Làm ngay' }, { en: 'Use Desmos', vi: 'Dùng Desmos' }, { en: 'Guess, mark, move on', vi: 'Đoán, đánh dấu, đi tiếp' }],
        items: [
          { text: { en: 'A Words in Context question where you can predict the word immediately', vi: 'Câu Words in Context mà bạn đoán được từ ngay' }, cat: 0 },
          { text: { en: 'A system of two equations that would take three minutes by elimination', vi: 'Một hệ hai phương trình mất ba phút nếu giải bằng cộng đại số' }, cat: 1 },
          { text: { en: 'An inference question where you are still stuck after 90 seconds', vi: 'Câu suy luận mà sau 90 giây bạn vẫn còn kẹt' }, cat: 2 },
          { text: { en: 'A quadratic question asking for the vertex', vi: 'Câu hàm bậc hai hỏi tọa độ đỉnh' }, cat: 1 },
          { text: { en: 'A boundaries question at the end of the module', vi: 'Câu dấu câu ở cuối module' }, cat: 0 },
          { text: { en: '30 seconds left and two questions untouched', vi: 'Còn 30 giây và hai câu chưa làm' }, cat: 2 }
        ] },
      { type: 'callout', tone: 'tip', title: { en: 'What to do after this course', vi: 'Sau khóa học này làm gì' }, html: {
        en: '<ol><li>Take an <a href="index.html#adaptive">Adaptive Test</a> to see where you stand.</li><li>Open your <a href="weakness.html">Weakness Profile</a> and pick your two weakest skills.</li><li>Drill them in <a href="index.html#drills">Topical Drills</a>, and come back to the matching day of this course if a method feels shaky.</li><li>Keep Desmos sharp in the <a href="index.html#dojo">Desmos Dojo</a>.</li></ol>',
        vi: '<ol><li>Làm một bài <a href="index.html#adaptive">Adaptive Test</a> để biết mình đang ở đâu.</li><li>Mở <a href="weakness.html">Weakness Profile</a> và chọn hai kỹ năng yếu nhất.</li><li>Luyện chúng trong <a href="index.html#drills">Topical Drills</a>, và quay lại ngày học tương ứng của khóa này nếu thấy phương pháp chưa chắc.</li><li>Giữ phong độ Desmos ở <a href="index.html#dojo">Desmos Dojo</a>.</li></ol>' } },
      { type: 'checklist', id: 'd10-check', items: [
        { en: 'I know the order of question types in a Reading & Writing module.', vi: 'Mình biết thứ tự các dạng câu trong một module Reading & Writing.' },
        { en: 'I use the two-pass method and never leave a blank.', vi: 'Mình làm bài theo hai lượt và không bao giờ để trống.' },
        { en: 'I can use SOH CAH TOA, the special triangles and the circle equation.', vi: 'Mình dùng được SOH CAH TOA, các tam giác đặc biệt và phương trình đường tròn.' }
      ] }
    ] }
  ] }
]);
