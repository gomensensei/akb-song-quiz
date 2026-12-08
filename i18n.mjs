export const languages = {
  "zh-HK": "繁體中文",
  "zh-Hans": "简体中文",
  en: "English",
  ja: "日本語",
  ko: "한국어",
  th: "ไทย",
  id: "Indonesia",
};

const rows = {
  stages: "出題關卡（至少一項）|出题关卡（至少一项）|Stages (choose at least one)|出題種目（1つ以上）|출제 종목 (1개 이상)|เลือกอย่างน้อยหนึ่งด่าน|Pilih minimal satu babak",
  middle: "中途搶答（第 30–60 秒起播）|中途抢答（第 30–60 秒起播）|Mid-song (start at 30–60 s)|途中ドン（30〜60秒から）|중간 퀴즈 (30~60초부터)|ทายกลางเพลง (เริ่มวินาทีที่ 30–60)|Tebak tengah lagu (mulai detik 30–60)",
  downloadPng: "下載 PNG|下载 PNG|Download PNG|PNGをダウンロード|PNG 다운로드|ดาวน์โหลด PNG|Unduh PNG",
  resultImage: "儲存結果圖|保存结果图|Save result image|結果画像を保存|결과 이미지 저장|บันทึกภาพผลการเล่น|Simpan gambar hasil",
  holdImage: "長按圖片即可儲存，亦可使用下載按鈕。|长按图片即可保存，也可使用下载按钮。|Touch and hold the image to save it, or download it below.|画像を長押しするか、下のボタンから保存できます。|이미지를 길게 누르거나 아래에서 다운로드하세요.|กดภาพค้างไว้เพื่อบันทึก หรือดาวน์โหลดด้านล่าง|Tekan lama gambar untuk menyimpan atau unduh di bawah.",
  shareImage: "分享結果圖|分享结果图|Share result image|結果画像を共有|결과 이미지 공유|แชร์ภาพผลการเล่น|Bagikan gambar hasil",
  shareFallback: "請先儲存圖片，再於發文時加入。|请先保存图片，再在发帖时添加。|Save the image, then attach it to your post.|画像を保存してから投稿に添付してください。|이미지를 저장한 뒤 게시물에 첨부하세요.|บันทึกภาพก่อนแล้วแนบภาพในโพสต์|Simpan gambar lalu lampirkan pada postingan.",
  shareX: "分享到 X|分享到 X|Share on X|Xでシェア|X에 공유|แชร์ไปยัง X|Bagikan ke X",
  saveCloud: "儲存至 Tool48 帳戶|保存到 Tool48 账户|Save to Tool48 account|Tool48に結果を保存|Tool48 계정에 저장|บันทึกไปยังบัญชี Tool48|Simpan ke akun Tool48",
  saved: "已儲存|已保存|Saved|保存しました|저장됨|บันทึกแล้ว|Tersimpan",
  savedResults: "已儲存的成績|已保存的成绩|Saved results|保存した成績|저장된 성적|ผลที่บันทึกไว้|Hasil tersimpan",
  login: "登入 Tool48 後再試|登录 Tool48 后重试|Sign in to Tool48 and try again|Tool48にログインして再試行|Tool48 로그인 후 다시 시도|เข้าสู่ระบบ Tool48 แล้วลองอีกครั้ง|Masuk ke Tool48 lalu coba lagi",
  emptyResults: "暫無成績|暂无成绩|No saved results yet|保存した成績はまだありません|저장된 성적이 없습니다|ยังไม่มีผลที่บันทึก|Belum ada hasil",
  cloudFail: "未能連接帳戶，請重試。|无法连接账户，请重试。|Could not access your results. Try again.|成績にアクセスできません。もう一度お試しください。|성적에 접근할 수 없습니다. 다시 시도하세요.|เข้าถึงผลไม่ได้ โปรดลองอีกครั้ง|Tidak dapat mengakses hasil. Coba lagi.",
  trio: "聖德太子搶答|圣德太子抢答|Three-song chorus quiz|聖徳太子ドン|세 곡 후렴 퀴즈|ทายสามเพลง|Kuis tiga lagu",
  previewApple:
    "在 Apple Music 試聽|在 Apple Music 试听|Preview on Apple Music|Apple Musicで試聴|Apple Music 미리 듣기|ฟังตัวอย่างบน Apple Music|Pratinjau di Apple Music",
  related:
    "同年發行的歌曲|同年发行的歌曲|Also released that year|同じ年のシングル|같은 해에 나온 곡|เพลงที่ออกในปีเดียวกัน|Juga dirilis pada tahun itu",
  intro:
    "前奏搶答|前奏抢答|Intro quiz|イントロドン|인트로 퀴즈|ทายอินโทร|Tebak intro",
  outro:
    "尾奏搶答|尾奏抢答|Outro quiz|アウトロドン|아웃트로 퀴즈|ทายเอาต์โทร|Tebak outro",
  countHint:
    "使用 ▲／▼ 設定每關 0–99 題，0 題會略過該關。|使用 ▲／▼ 设置每关 0–99 题，0 题会跳过该关。|Tap ▲ or ▼ to set 0–99 rounds per stage. Zero skips that stage.|▲／▼で各種目を0〜99問に設定できます。0問の種目はスキップします。|▲／▼로 종목마다 0~99문제를 설정하세요. 0이면 건너뜁니다.|แตะ ▲ หรือ ▼ เพื่อเลือก 0–99 ข้อต่อด่าน เลือก 0 เพื่อข้ามด่าน|Ketuk ▲ atau ▼ untuk memilih 0–99 soal per babak. Angka 0 melewati babak.",
  yield:
    "交回答題權|交回答题权|Release buzzer|解答権を譲る|답변권 넘기기|สละสิทธิ์ตอบ|Lepas giliran",
  giveUp:
    "棄權|弃权|Give up|ギブアップ|포기|ยอมแพ้|Menyerah",
  mode: "選擇賽制|选择赛制|Choose a mode|モード選択|모드 선택|เลือกโหมด|Pilih mode",
  answerModeLabel:
    "作答方式|作答方式|Answer style|回答方式|답변 방식|รูปแบบการตอบ|Cara menjawab",
  modeInput:
    "搜尋曲名／假名／羅馬字|搜索歌名／假名／罗马字|Search title / kana / romaji|曲名・かな・ローマ字検索|곡명·가나·로마자 검색|พิมพ์ค้นหาชื่อเพลง|Cari judul / kana / romaji",
  modeChoice:
    "4 項選擇題|4 项选择题|4-choice quiz|4択クイズ|4지선다 퀴즈|ปรนัย 4 ตัวเลือก|Pilihan ganda (4 opsi)",
  songSlot:
    "第 {n} 首歌|第 {n} 首歌|Song {n}|曲 {n}|{n}번째 곡|เพลงที่ {n}|Lagu {n}",
  category:
    "題庫難度／分類|题库难度／分类|Difficulty & song pool|出題範囲・難易度|출제 범위 · 난이도|หมวดหมู่และความยาก|Kategori & tingkat kesulitan",
  cat_kickoff2027:
    "セトリ予想プレイリスト｜AKB48 KICK OFF PARTY 2027 in YOYOGI Supported by 30th ANNIVERSARY ローソンチケット|セトリ予想プレイリスト｜AKB48 KICK OFF PARTY 2027 in YOYOGI Supported by 30th ANNIVERSARY ローソンチケット|Setlist Prediction · AKB48 KICK OFF PARTY 2027 in YOYOGI (30th Anniversary)|セトリ予想プレイリスト｜AKB48 KICK OFF PARTY 2027 in YOYOGI Supported by 30th ANNIVERSARY ローソンチケット|세트리스트 예상 · AKB48 KICK OFF PARTY 2027 in YOYOGI|คาดการณ์เซ็ตลิสต์ · AKB48 KICK OFF PARTY 2027 in YOYOGI|Prediksi Setlist · AKB48 KICK OFF PARTY 2027 in YOYOGI",
  cat_reiwa:
    "令和時代|令和时代|Reiwa Era|令和時代|레이와 시대|ยุคเรวะ|Era Reiwa",
  cat_top100:
    "大熱歌曲 Top 100|大热歌曲 Top 100|Top 100 Hits|人気曲 Top 100|인기곡 Top 100|เพลงฮิต Top 100|100 Lagu Terpopuler",
  cat_singlesA:
    "單曲 A 面|单曲 A 面|Single A-sides|シングル表題曲（A面）|싱글 타이틀곡 (A면)|ซิงเกิลหน้า A|Singel Sisi-A",
  cat_singlesB:
    "單曲 B 面|单曲 B 面|Single B-sides|シングルカップリング（B面）|싱글 커플링곡 (B면)|ซิงเกิลหน้า B|Singel Sisi-B",
  cat_singlesAll:
    "所有單曲及 B 面|所有单曲及 B 面|All Singles (A & B-sides)|全シングル・カップリング曲|전체 싱글 및 커플링곡|ซิงเกิลและหน้า B ทั้งหมด|Semua Singel (A & B)",
  cat_albums:
    "所有專輯|所有专辑|All Albums|全アルバム・公演曲|전체 앨범 곡|อัลบั้มทั้งหมด|Semua Album",
  cat_all:
    "所有歌曲|所有歌曲|All Songs|全楽曲|전체 곡|เพลงทั้งหมด|Semua Lagu",
  poolCount:
    "共 {n} 首可出題歌曲|共 {n} 首可出题歌曲|{n} playable songs|{n} 曲が対象|출제 가능 {n}곡|มี {n} เพลง|{n} lagu tersedia",
  playlistLink:
    "歌單 ↗|歌单 ↗|Playlist ↗|プレイリスト ↗|플레이리스트 ↗|เพลย์ลิสต์ ↗|Daftar putar ↗",
  classic: "經典|经典|Classic|クラシック|클래식|คลาสสิก|Klasik",
  challenge: "挑戰|挑战|Challenge|チャレンジ|도전|ท้าทาย|Tantangan",
  survival:
    "極限死鬥|极限死斗|Survival|極限サバイバル|서바이벌|เอาตัวรอด|Bertahan hidup",
  free: "自由|自由|Free play|フリー|자유|อิสระ|Bebas",
  per: "每關 {n} 題|每关 {n} 题|{n} per stage|各 {n} 問|각 {n}문제|ด่านละ {n} ข้อ|{n} per babak",
  lives:
    "3 顆心・循環賽|3 颗心・循环赛|3 hearts · endless|ハート3個・無限|하트 3개 · 무한|3 หัวใจ · ไม่จำกัด|3 nyawa · tanpa batas",
  choose:
    "自選關卡及題數|自选关卡及题数|Pick stages & rounds|種目と問題数を設定|종목·문제 수 선택|เลือกด่านและจำนวนข้อ|Pilih babak dan jumlah soal",
  players:
    "參賽人數|参赛人数|Players|参加人数|참가 인원|ผู้เล่น|Pemain",
  playerNames:
    "玩家名稱|玩家名称|Player names|プレイヤー名|플레이어 이름|ชื่อผู้เล่น|Nama pemain",
  yourName:
    "你的名稱|你的名称|Your name|あなたの名前|내 이름|ชื่อของคุณ|Nama Anda",
  namePlaceholder:
    "輸入名稱（預設 P{n}）|输入名称（默认 P{n}）|Name (default P{n})|名前（初期値 P{n}）|이름 (기본 P{n})|ชื่อ (ค่าเริ่มต้น P{n})|Nama (bawaan P{n})",
  noAudio:
    "AKB48 盲估音訊尚未開放。|AKB48 盲猜音频尚未开放。|AKB48 audio clues are not available yet.|AKB48の出題音源は準備中です。|AKB48 듣기 퀴즈 음원을 준비 중입니다.|เสียงคำถาม AKB48 ยังไม่พร้อมใช้งาน|Audio kuis AKB48 belum tersedia.",
  start:
    "開始比賽|开始比赛|Start match|対戦スタート|경기 시작|เริ่มเกม|Mulai bermain",
  host: "建立房間|创建房间|Create room|部屋を作る|방 만들기|สร้างห้อง|Buat ruang",
  join: "加入房間|加入房间|Join room|部屋に入る|참가하기|เข้าห้อง|Gabung ruang",
  rules: "玩法|玩法|How to play|遊び方|게임 방법|วิธีเล่น|Cara bermain",
  ruleText: "先搶答再作答。單曲答對 +1，答錯 −1。三曲同播每次答中 2 首 +1、3 首 +2，其餘 0 分。極限死鬥答錯仍失去一顆心。|先抢答再作答。单曲答对 +1，答错 −1。三曲同播每次答对 2 首 +1、3 首 +2，其余 0 分。极限死斗答错仍失去一颗心。|Buzz first. Single song: +1 right, −1 wrong. Trio: 2 correct in one turn earn +1, 3 earn +2, otherwise 0. A wrong answer still costs a heart in Survival.|早押しで解答。単曲は正解＋1点、誤答−1点。聖徳太子ドンは一度に2曲正解で＋1点、3曲で＋2点、それ以外は0点。サバイバルでは誤答でハートを1つ失います。|먼저 버저를 누르세요. 한 곡은 정답 +1, 오답 −1. 세 곡 퀴즈는 한 번에 2곡 정답 +1, 3곡 +2, 나머지는 0점입니다. 서바이벌에서는 오답 시 하트가 줄어듭니다.|กดตอบก่อน เพลงเดี่ยวถูก +1 ผิด −1 ด่านสามเพลงตอบถูกในครั้งเดียว 2 เพลง +1 หรือ 3 เพลง +2 นอกนั้น 0 โหมดเอาตัวรอดตอบผิดเสียหัวใจ|Tekan bel dulu. Lagu tunggal: benar +1, salah −1. Dalam satu giliran trio: 2 benar +1, 3 benar +2, lainnya 0. Jawaban salah tetap mengurangi nyawa di mode Bertahan hidup.",
  voiceNotice:
    "遊戲內語音辨識由瀏覽器處理（iPhone 請使用 Safari 並開啟「設定 > 一般 > 鍵盤 > 啟用聽寫」）。|游戏内语音识别由浏览器处理（iPhone 请使用 Safari 并开启“设置 > 通用 > 键盘 > 启用听写”）。|Speech recognition uses your browser (on iPhone, use Safari with Dictation enabled in Settings).|音声認識はブラウザーの機能を使用します（iPhoneはSafariで「音声入力」をオンにしてください）。|음성 인식은 브라우저 기능을 사용합니다 (iPhone은 Safari에서 받아쓰기를 켜주세요).|ระบบรู้จำเสียงทำงานผ่านเบราว์เซอร์ (iPhone โปรดใช้ Safari และเปิดการป้อนตามคำบอก)|Pengenalan suara memakai fitur peramban (di iPhone, gunakan Safari dan aktifkan Dikte).",
  room: "線上對戰|线上对战|Online room|オンライン対戦|온라인 대전|ห้องออนไลน์|Ruang daring",
  code: "邀請碼|邀请码|Invite code|招待コード|초대 코드|รหัสเชิญ|Kode undangan",
  copy: "複製邀請連結|复制邀请链接|Copy invite link|招待リンクをコピー|초대 링크 복사|คัดลอกลิงก์เชิญ|Salin tautan undangan",
  copied: "已複製|已复制|Copied|コピーしました|복사됨|คัดลอกแล้ว|Disalin",
  back: "返回|返回|Back|戻る|돌아가기|กลับ|Kembali",
  leave: "離開|离开|Leave|退出|나가기|ออก|Keluar",
  confirm:
    "離開這場比賽？|离开这场比赛？|Leave this match?|この対戦を終了しますか？|경기를 나갈까요?|ออกจากเกมนี้ไหม|Keluar dari pertandingan?",
  reconnectLobby:
    "正在使用原邀請碼連接房間，請稍候。|正在使用原邀请码连接房间，请稍候。|Waiting to connect with the same invite code…|同じ招待コードで部屋に接続しています。|같은 초대 코드로 방에 연결하고 있습니다.|กำลังเชื่อมต่อห้องด้วยรหัสเชิญเดิม|Menghubungkan ke ruang dengan kode undangan yang sama…",
  connecting:
    "正在連線…|正在连接…|Connecting…|接続中…|연결 중…|กำลังเชื่อมต่อ…|Menghubungkan…",
  network:
    "連線失敗。請檢查邀請碼及網絡，再試一次。|连接失败。请检查邀请码及网络后重试。|Could not connect. Check the code and network, then retry.|接続できません。コードと通信環境を確認して再試行してください。|연결 실패. 코드와 네트워크를 확인하세요.|เชื่อมต่อไม่ได้ ตรวจรหัสและเครือข่ายแล้วลองอีกครั้ง|Gagal terhubung. Periksa kode dan jaringan, lalu coba lagi.",
  full: "房間已滿或已開賽。|房间已满或已开赛。|Room full or already playing.|満室または対戦中です。|방이 꽉 찼거나 경기 중입니다.|ห้องเต็มหรือเกมเริ่มแล้ว|Ruang penuh atau sudah bermain.",
  left: "有玩家離線，比賽已結束。可建立新房間。|有玩家离线，比赛已结束。可创建新房间。|A player disconnected. This match ended. Create a new room to play again.|切断により終了しました。新しい部屋で再戦できます。|연결이 끊겨 종료되었습니다. 새 방을 만드세요.|ผู้เล่นหลุด เกมจบแล้ว สร้างห้องใหม่ได้|Pemain terputus. Pertandingan berakhir. Buat ruang baru.",
  pool: "所選題庫歌曲不足或題數無效，請調整分類或題數。|所选题库歌曲不足或题数无效，请调整分类或题数。|Not enough songs in this pool or invalid round count.|選択した範囲の曲数が不足しているか問題数が無効です。|선택한 범위의 곡 수가 부족하거나 문제 수가 올바르지 않습니다.|จำนวนเพลงในหมวดนี้ไม่พอหรือจำนวนข้อไม่ถูกต้อง|Jumlah lagu dalam kategori ini kurang atau jumlah soal tidak valid.",
  prepare:
    "正在準備音訊…|正在准备音频…|Preparing audio…|音源を準備中…|음원 준비 중…|กำลังเตรียมเสียง…|Menyiapkan audio…",
  play: "播放題目|播放题目|Play clue|出題音を再生|문제 재생|เล่นเสียงโจทย์|Putar soal",
  tapUnlockPlay:
    "🔊 點擊啟用音訊並同步播放|🔊 点击启用音频并同步播放|🔊 Tap to enable audio & sync play|🔊 タップして音声を有効化し同時再生|🔊 탭하여 오디오 활성화 및 동시 재생|🔊 แตะเพื่อเปิดเสียงและเล่นพร้อมกัน|🔊 Ketuk untuk aktifkan audio & putar serentak",
  replay:
    "重播|重播|Replay|もう一度聴く|다시 듣기|เล่นซ้ำ|Putar ulang",
  listen:
    "聽出來了嗎？|听出来了吗？|Know the song?|この曲、わかった？|어떤 곡일까요?|รู้ชื่อเพลงไหม|Tahu judulnya?",
  buzz: "搶答|抢答|Buzz|早押し|버저|กดตอบ|Tekan bel",
  skip: "略過此題|跳过此题|Skip round|パス|건너뛰기|ข้ามข้อ|Lewati soal",
  skipVoted:
    "已按略過|已按跳过|Voted skip|パス同意済|건너뛰기 동의|โหวตข้ามแล้ว|Setuju lewati",
  answer: "作答中|作答中|Answering|解答中|답변 중|กำลังตอบ|Menjawab",
  trioHint: "選答 1–{n} 首。答中 2 首 +1 分，3 首 +2 分；答錯不扣分。|可答 1–{n} 首。答对 2 首 +1 分，3 首 +2 分；答错不扣分。|Pick 1–{n}. Two correct: +1, three: +2. No point penalty.|1〜{n}曲を選択。2曲正解で＋1点、3曲で＋2点。誤答の減点なし。|1~{n}곡 선택. 2곡 정답 +1점, 3곡 +2점. 오답 감점 없음.|เลือก 1–{n} เพลง ถูก 2 เพลง +1 แต้ม ถูก 3 เพลง +2 ตอบผิดไม่หักแต้ม|Pilih 1–{n} lagu. Dua benar +1, tiga benar +2. Salah tidak mengurangi poin.",
  solvedLabel:
    "已答中：|已答中：|Solved:|正解済み：|맞힌 곡:|ตอบถูกแล้ว:|Terjawab:",
  search:
    "搜尋曲名、假名或羅馬字|搜索歌名、假名或罗马字|Search by title, kana or romaji|曲名・かな・ローマ字で検索|제목·가나·로마자 검색|ค้นหาชื่อ คานะ หรือโรมาจิ|Cari judul, kana atau romaji",
  dictate:
    "語音輸入|语音输入|Dictate|音声入力|음성 입력|พิมพ์ด้วยเสียง|Dikte",
  speak:
    "直接語音作答|直接语音作答|Answer by voice|声で直接回答|음성으로 답하기|ตอบด้วยเสียง|Jawab lisan",
  spoken:
    "辨識語言|识别语言|Speech language|認識言語|인식 언어|ภาษาที่พูด|Bahasa ucapan",
  submit:
    "提交答案|提交答案|Submit answer|回答する|답 제출|ส่งคำตอบ|Kirim jawaban",
  mic: "🎤 正在聆聽…（講完可再撳一下完成）|🎤 正在聆听…（讲完可再按一下完成）|🎤 Listening… (tap again when done)|🎤 聞き取り中…（話し終えたらもう一度タップ）|🎤 듣는 중… (말씀 후 다시 누르면 완료)|🎤 กำลังฟัง… (แตะอีกครั้งเมื่อพูดจบ)|🎤 Mendengarkan… (ketuk lagi jika selesai)",
  micFail:
    "語音未能辨識，可重試或改為打字輸入。|语音未能识别，可重试或改为打字输入。|Speech unclear. Retry or type a title.|音声を認識できませんでした。再試行するか入力してください。|음성을 인식하지 못했습니다. 다시 시도하거나 입력하세요.|รู้จำเสียงไม่ได้ ลองใหม่หรือพิมพ์ชื่อเพลง|Suara tidak dikenali. Coba lagi atau ketik judul.",
  micUnsupported:
    "此瀏覽器不支援語音辨識（iPhone 請用 Safari 開啟網頁）。|此浏览器不支持语音识别（iPhone 请用 Safari 打开网页）。|Voice input unsupported in this browser (on iPhone, open in Safari).|このブラウザーは音声認識に非対応です（iPhoneはSafariで開いてください）。|이 브라우저는 음성 인식을 지원하지 않습니다 (iPhone은 Safari를 사용하세요).|เบราว์เซอร์นี้ไม่รองรับเสียง (iPhone โปรดเปิดใน Safari)|Peramban ini tidak mendukung suara (di iPhone, buka di Safari).",
  micPermission:
    "未能啟動麥克風。請允許麥克風權限，並於 iPhone「設定 > 一般 > 鍵盤」開啟「啟用聽寫」。|未能启动麦克风。请允许麦克风权限，并于 iPhone“设置 > 通用 > 键盘”开启“启用听写”。|Microphone blocked. Allow mic access and enable Dictation in iPhone Settings > General > Keyboard.|マイクを使えません。マイク権限とiPhone「設定＞一般＞キーボード＞音声入力」をオンにしてください。|마이크 권한을 허용하고 iPhone 설정 > 일반 > 키보드에서 받아쓰기를 켜주세요.|ไมโครโฟนถูกบล็อก โปรดอนุญาตไมค์และเปิดการป้อนตามคำบอกใน iPhone|Mikrofon diblokir. Izinkan mikrofon & aktifkan Dikte di Pengaturan iPhone.",
  right: "答對了！|答对了！|Correct!|正解！|정답!|ถูกต้อง!|Benar!",
  partial:
    "部分答對！|部分答对！|Partially correct!|一部正解！|일부 정답!|ถูกบางส่วน!|Benar sebagian!",
  wrong: "答錯了|答错了|Incorrect|不正解|오답|ไม่ถูกต้อง|Salah",
  skipResult:
    "本題已略過|本题已跳过|Round skipped|パスしました|건너뜀|ข้ามข้อนี้แล้ว|Soal dilewati",
  next: "繼續|继续|Continue|次へ|계속|ต่อไป|Lanjut",
  finish:
    "比賽結果|比赛结果|Match results|対戦結果|경기 결과|ผลการแข่งขัน|Hasil pertandingan",
  champion:
    "優勝：{n}|优胜：{n}|Champion: {n}|優勝：{n}|우승: {n}|แชมป์: {n}|Juara: {n}",
  soloFinish:
    "最終成績：{n} pt|最终成绩：{n} pt|Final score: {n} pt|最終スコア：{n} pt|최종 점수: {n} pt|คะแนนรวม: {n} pt|Skor akhir: {n} pt",
  again:
    "再玩一場|再玩一场|Play again|もう一度遊ぶ|다시 하기|เล่นอีกครั้ง|Main lagi",
  mediaFail:
    "未能播放題目，請重試或略過。|无法播放题目，请重试或跳过。|Could not play the clue. Retry or skip.|出題音源を再生できません。再試行するかパスしてください。|음원을 재생할 수 없습니다. 다시 시도하거나 건너뛰세요.|เล่นเสียงไม่ได้ ลองอีกครั้งหรือข้าม|Audio tidak dapat diputar. Coba lagi atau lewati.",
  wait: "等待其他玩家|等待其他玩家|Waiting for players|他のプレイヤーを待機中|다른 플레이어 대기 중|รอผู้เล่นอื่น|Menunggu pemain",
  flipPanel:
    "⇅ 翻轉方向|⇅ 翻转方向|⇅ Flip view|⇅ 向きを反転|⇅ 화면 뒤집기|⇅ พลิกมุมมอง|⇅ Balik arah",
  rotateSeat:
    "旋轉座位方向|旋转座位方向|Rotate seat|向きを回転|좌석 회전|หมุนที่นั่ง|Putar kursi",
  you: "你|你|You|あなた|나|คุณ|Anda",
 fan: "本非官方粉絲網站由粉絲 ゴメン先生(gomensensei) 製作。圖片及相關素材版權屬於 AKB48 與 DH Co., Ltd. 使用音源來自 YouTube Music 及 Apple Music 官方頻道。|本非官方粉丝网站由粉丝 ゴメン先生(gomensensei) 制作。图片及相关素材版权属于 AKB48 与 DH Co., Ltd. 使用音源来自 YouTube Music 及 Apple Music 官方频道。|This unofficial fan site is created by fan ゴメン先生 (gomensensei). Images and related materials are copyrighted by AKB48 and DH Co., Ltd. Audio sources are streamed from official YouTube Music and Apple Music channels.|本非公式ファンサイトはファンのゴメン先生（gomensensei）が制作しています。画像および関連素材の著作権は AKB48 および DH Co., Ltd. に帰属します。使用音源は YouTube Music および Apple Music の公式チャンネルより取得しています。|본 비공식 팬 사이트는 팬 ゴメン先生(gomensensei)이 제작했습니다. 이미지 및 관련 소재의 저작권은 AKB48 및 DH Co., Ltd.에 있으며, 사용된 음원은 YouTube Music 및 Apple Music 공식 채널에서 제공됩니다.|เว็บไซต์แฟนคลับอย่างไม่เป็นทางการนี้จัดทำโดยแฟนคลับ ゴメン先生 (gomensensei) ลิขสิทธิ์รูปภาพและสื่อที่เกี่ยวข้องเป็นของ AKB48 และ DH Co., Ltd. แหล่งเสียงที่ใช้มาจากช่องทางการของ YouTube Music และ Apple Music|Situs penggemar tidak resmi ini dibuat oleh penggemar ゴメン先生 (gomensensei). Hak cipta gambar dan materi terkait dimiliki oleh AKB48 dan DH Co., Ltd. Sumber audio berasal dari kanal resmi YouTube Music dan Apple Music.",
};

export function locale(value = "") {
  const code = String(value).toLowerCase();
  if (code.split("-")[0] === "zh") {
    const parts = code.split("-");
    if (parts.includes("hant")) return "zh-HK";
    return parts.some(part => ["hans", "cn", "sg"].includes(part)) ? "zh-Hans" : "zh-HK";
  }
  return Object.keys(languages).find((k) => code.split("-")[0] === k);
}

export function translate(lang, key, n) {
  const vals = rows[key]?.split("|");
  return (vals?.[Object.keys(languages).indexOf(lang)] ?? key).replace(
    "{n}",
    String(n ?? ""),
  );
}
