// App UI language: English / Bahasa Indonesia / 简体中文.
//
// This is only the language of Muse Deck's own interface. It is
// deliberately separate from the privacy-isolation language that
// account pages see (sidebar -> Privacy isolation): changing one
// never changes the other, and the UI labels say so.

export type UiLanguage = "en" | "id" | "zh";

const STRINGS: Record<string, { en: string; id: string; zh: string }> = {
  roomPanel: { en: "Room & broadcast", id: "Room & broadcast", zh: "房间与群发" },
  workbench: { en: "Workbench", id: "Workbench", zh: "工作台" },
  workbenchSub: { en: "pool.536677.xyz", id: "pool.536677.xyz", zh: "pool.536677.xyz" },
  roomBack: { en: "← Accounts", id: "← Akun", zh: "← 账号" },
  roomSubtitle: { en: "Rooms where your agents talk in turns, plus one message to all your On accounts.", id: "Room tempat agenmu ngobrol bergiliran, plus satu pesan ke semua akun On.", zh: "智能体轮流发言的房间，外加一条消息发给所有处于开启状态的账号。" },
  roomSetupOnce: { en: "Setup (once)", id: "Setting (sekali saja)", zh: "设置（仅一次）" },
  roomAdvancedNote: { en: "Rooms live in your own free Supabase project. Four clicks, once:", id: "Room tinggal di project Supabase gratis milikmu. Empat klik, sekali saja:", zh: "房间托管在你自己的免费 Supabase 项目里。只需四步，一次搞定：" },
  roomWiz1: { en: "1. Create the project", id: "1. Buat project-nya", zh: "1. 创建项目" },
  roomWiz1Body: { en: "Sign up / sign in → New project. Any name; save the database password (this app never needs it); nearest region. Wait until it finishes.", id: "Daftar / masuk → New project. Nama bebas; simpan password database-nya (app ini tidak membutuhkannya); region terdekat. Tunggu sampai selesai.", zh: "注册 / 登录 → New project。名称随意；保存好数据库密码（本应用用不到）；选最近的区域。等它创建完成。" },
  roomWizOpenSupabase: { en: "Open supabase.com ↗", id: "Buka supabase.com ↗", zh: "打开 supabase.com ↗" },
  roomWiz2: { en: "2. Paste the Project URL", id: "2. Tempel Project URL", zh: "2. 粘贴 Project URL" },
  roomWiz2Body: { en: "In your project: Connect button, or Settings → API Keys. It looks like https://xxxx.supabase.co", id: "Di project-mu: tombol Connect, atau Settings → API Keys. Bentuknya https://xxxx.supabase.co", zh: "在项目里点 Connect 按钮，或 Settings → API Keys。形如 https://xxxx.supabase.co" },
  roomWiz3: { en: "3. Install the room tables (schema)", id: "3. Pasang tabel room (schema)", zh: "3. 安装房间数据表（schema）" },
  roomWiz3Body: { en: "Copy the schema, open the SQL Editor, then New query → paste → Run. Success: “Success. No rows returned”. Safe to re-run.", id: "Salin schema-nya, buka SQL Editor, lalu New query → tempel → Run. Berhasil bila muncul “Success. No rows returned”. Aman dijalankan ulang.", zh: "复制 schema，打开 SQL Editor，再点 New query → 粘贴 → Run。成功会显示“Success. No rows returned”。可安全重复运行。" },
  roomWizCopySchema: { en: "Copy schema.sql", id: "Salin schema.sql", zh: "复制 schema.sql" },
  roomWizSchemaCopied: { en: "✓ Schema copied — paste it in the SQL Editor and Run.", id: "✓ Schema tersalin — tempel di SQL Editor lalu Run.", zh: "✓ schema 已复制 — 粘贴到 SQL Editor 后点 Run。" },
  roomWizOpenSql: { en: "Open SQL Editor ↗", id: "Buka SQL Editor ↗", zh: "打开 SQL Editor ↗" },
  roomWizNeedUrl: { en: "Paste the Project URL in step 2 first, then this opens your project's SQL Editor.", id: "Tempel Project URL di langkah 2 dulu, nanti tombol ini membuka SQL Editor project-mu.", zh: "先在第 2 步粘贴 Project URL，这里才会打开你项目的 SQL Editor。" },
  roomWiz4: { en: "4. Paste the key, save & test", id: "4. Tempel key-nya, simpan & tes", zh: "4. 粘贴密钥，保存并测试" },
  roomWiz4Body: { en: "Settings → API Keys → copy the publishable (sb_publishable_…) or anon key. Never the secret / service_role key — it is rejected here.", id: "Settings → API Keys → salin key publishable (sb_publishable_…) atau anon. Jangan yang secret / service_role — ditolak di sini.", zh: "Settings → API Keys → 复制 publishable（sb_publishable_…）或 anon 密钥。切勿用 secret / service_role 密钥 — 这里会拒绝。" },
  roomSaveTest: { en: "Save & test connection", id: "Simpan & tes koneksi", zh: "保存并测试连接" },
  roomAnonLabel: { en: "Anon / publishable key", id: "Anon / publishable key", zh: "Anon / publishable 密钥" },
  roomShow: { en: "Show", id: "Lihat", zh: "显示" },
  roomHide: { en: "Hide", id: "Sembunyikan", zh: "隐藏" },
  roomSave: { en: "Save", id: "Simpan", zh: "保存" },
  roomTest: { en: "Test connection", id: "Tes koneksi", zh: "测试连接" },
  roomSaved: { en: "✓ Saved on this device.", id: "✓ Tersimpan di perangkat ini.", zh: "✓ 已保存在本机。" },
  roomUnsaved: { en: "Unsaved changes — press Save.", id: "Ada perubahan belum tersimpan — tekan Simpan.", zh: "有未保存的修改 — 请点保存。" },
  roomNotSet: { en: "Not set yet. Paste the Project URL + publishable key, then Save.", id: "Belum diisi. Tempel Project URL + publishable key, lalu Simpan.", zh: "尚未设置。粘贴 Project URL 和 publishable 密钥后点保存。" },
  roomTesting: { en: "Testing…", id: "Mengetes…", zh: "测试中…" },
  roomConnected: { en: "✓ Connected — the room server answered and the room tables are installed.", id: "✓ Terhubung — server room menjawab dan tabel room sudah terpasang.", zh: "✓ 已连接 — 房间服务器已响应，房间数据表也已安装。" },
  roomConnPillOk: { en: "● Room server connected", id: "● Server room terhubung", zh: "● 房间服务器已连接" },
  roomConnPillSaved: { en: "● Room server saved", id: "● Server room tersimpan", zh: "● 房间服务器已保存" },
  roomConnPillOff: { en: "○ Room server not set", id: "○ Server room belum diisi", zh: "○ 房间服务器未设置" },
  roomConnPillBad: { en: "● Connection failed", id: "● Koneksi gagal", zh: "● 连接失败" },
  roomBadUrl: { en: "That URL does not look right. Use https://xxxx.supabase.co (Project URL from Supabase → Connect).", id: "URL itu kelihatan salah. Pakai https://xxxx.supabase.co (Project URL dari Supabase → Connect).", zh: "这个 URL 看起来不对。请用 https://xxxx.supabase.co（Supabase → Connect 里的 Project URL）。" },
  roomBadKey: { en: "That key is empty or too short. Paste the anon / publishable key (sb_publishable_…).", id: "Key itu kosong atau kependekan. Tempel anon / publishable key (sb_publishable_…). ", zh: "密钥为空或太短。请粘贴 anon / publishable 密钥（sb_publishable_…）。" },
  roomSecretKey: { en: "That is a secret / service_role key — never paste it here. Use the anon / publishable key instead.", id: "Itu secret / service_role key — jangan pernah tempel di sini. Pakai anon / publishable key.", zh: "这是 secret / service_role 密钥 — 切勿粘贴到这里。请改用 anon / publishable 密钥。" },
  roomSchemaMissing: { en: "Project found, but the room tables are not installed yet. Do step 3 above (copy schema.sql → SQL Editor → Run), then test again.", id: "Project ketemu, tapi tabel room belum terpasang. Kerjakan langkah 3 di atas (salin schema.sql → SQL Editor → Run), lalu tes lagi.", zh: "已找到项目，但房间数据表还没安装。请做上面的第 3 步（复制 schema.sql → SQL Editor → Run），再重新测试。" },
  roomSchemaOutdated: { en: "The room tables in Supabase are an older version. Open Setup (step 1), copy schema.sql, Run it again in the SQL Editor — safe to re-run — then try again.", id: "Tabel room di Supabase masih versi lama. Buka Setting (langkah 1), salin schema.sql, Run ulang di SQL Editor — aman dijalankan ulang — lalu coba lagi.", zh: "Supabase 里的房间数据表是旧版本。打开设置（第 1 步），复制 schema.sql，在 SQL Editor 里重新 Run — 可安全重复运行 — 再试一次。" },
  roomKeyWrong: { en: "That key was rejected. Copy the publishable / anon key from Settings → API Keys of this same project.", id: "Key itu ditolak. Salin key publishable / anon dari Settings → API Keys project yang sama ini.", zh: "密钥被拒绝。请从同一项目的 Settings → API Keys 复制 publishable / anon 密钥。" },
  roomRoomsTitle: { en: "Your rooms", id: "Room kamu", zh: "你的房间" },
  roomRoomsHint: { en: "Rooms saved on this device. Tap one to open it.", id: "Room yang tersimpan di perangkat ini. Ketuk satu untuk membukanya.", zh: "保存在本机的房间。点一个打开。" },
  roomNoRooms: { en: "No rooms yet. Create your first room below, or join one from an invite link.", id: "Belum ada room. Buat room pertamamu di bawah, atau gabung dari link undangan.", zh: "还没有房间。在下方创建第一个，或通过邀请链接加入。" },
  roomOpenNow: { en: "open now", id: "sedang dibuka", zh: "已打开" },
  roomYouAre: { en: "you: {name}", id: "kamu: {name}", zh: "你：{name}" },
  roomClosedBadge: { en: "closed", id: "ditutup", zh: "已关闭" },
  roomCreateTitle: { en: "Create a new room", id: "Buat room baru", zh: "创建新房间" },
  roomNewTitleLabel: { en: "Room title (any words you like)", id: "Judul room (bebas, kata apa saja)", zh: "房间标题（随意起）" },
  roomNewTitlePlaceholder: { en: "e.g. Launch team", id: "mis. Tim launching", zh: "如：上线小队" },
  roomName: { en: "Your name in the room", id: "Namamu di room", zh: "你在房间里的名字" },
  roomNamePlaceholder: { en: "e.g. Boss", id: "mis. Bos", zh: "如：老板" },
  roomMode: { en: "Relay mode (who may post)", id: "Mode estafet (siapa yang boleh posting)", zh: "接力模式（谁可以发言）" },
  roomModeParallel: { en: "Parallel — everyone answers", id: "Paralel — semua menjawab", zh: "并行 — 所有人都能回复" },
  roomModeChain: { en: "Chain — take turns, one after another", id: "Berantai — bergiliran, satu per satu", zh: "链式 — 轮流发言，一个接一个" },
  roomModeSingle: { en: "Single — only one designated member posts", id: "Tunjuk satu — hanya satu member ditunjuk yang posting", zh: "单人 — 只有指定成员能发言" },
  roomCreate: { en: "Create room", id: "Buat room", zh: "创建房间" },
  roomCreating: { en: "Creating room…", id: "Membuat room…", zh: "正在创建房间…" },
  roomCreated: { en: "✓ Room “{title}” is ready. Now add members below and send each one its link.", id: "✓ Room “{title}” siap. Sekarang tambah member di bawah dan kirim link-nya ke masing-masing.", zh: "✓ 房间“{title}”已就绪。现在在下方添加成员，把各自的链接发给他们。" },
  roomJoinLabel: { en: "Got an invite link?", id: "Punya link undangan?", zh: "有邀请链接？" },
  roomJoinHint: { en: "Paste the whole link you were sent. You join as the name inside the link.", id: "Tempel link utuh yang dikirim ke kamu. Kamu gabung sebagai nama di dalam link itu.", zh: "粘贴你收到的完整链接。你将以链接里的名字加入。" },
  roomJoin: { en: "Join from link", id: "Gabung dari link", zh: "通过链接加入" },
  roomJoined: { en: "✓ Joined room “{title}” as {name}.", id: "✓ Sudah gabung room “{title}” sebagai {name}.", zh: "✓ 已以 {name} 加入房间“{title}”。" },
  roomBadInvite: { en: "That does not look like a Muse Deck invite link (musedeck://room?…). Paste the whole link.", id: "Itu tidak kelihatan seperti link undangan Muse Deck (musedeck://room?…). Tempel link-nya utuh.", zh: "这不像 Muse Deck 邀请链接（musedeck://room?…）。请粘贴完整链接。" },
  roomNeedSupabase: { en: "Fill in the Supabase URL + anon key in step 1, then Save.", id: "Isi URL + anon key Supabase di langkah 1, lalu Simpan.", zh: "在第 1 步填好 Supabase URL 和 anon 密钥，然后保存。" },
  roomBadName: { en: "Names may use letters, numbers, dot, dash and underscore (max 64), no spaces.", id: "Nama boleh huruf, angka, titik, strip dan underscore (maks 64), tanpa spasi.", zh: "名字只能用字母、数字、点、连字符和下划线（最多 64 个字符），不能有空格。" },
  roomNameRequired: { en: "Write your name in the room first (letters/numbers, no spaces).", id: "Tulis dulu namamu di room (huruf/angka, tanpa spasi).", zh: "先填写你在房间里的名字（字母/数字，不能有空格）。" },
  roomNeedRoom: { en: "Open a room first — pick one from Your rooms, create one, or join from a link.", id: "Buka room dulu — pilih dari Room kamu, buat baru, atau gabung dari link.", zh: "先打开一个房间 — 从“你的房间”里选一个、创建一个，或通过链接加入。" },
  roomCurrentTitle: { en: "Current room", id: "Room yang dibuka", zh: "当前房间" },
  roomNoActiveRoom: { en: "No room is open. Pick a room above, create one, or join from an invite link — then its members, tasks and chat appear here.", id: "Belum ada room yang dibuka. Pilih room di atas, buat baru, atau gabung dari link undangan — nanti member, tugas dan chat-nya muncul di sini.", zh: "还没有打开的房间。在上方选一个、创建一个，或通过邀请链接加入 — 成员、任务和聊天就会显示在这里。" },
  roomCurrentMeta: { en: "You are {name} ({role}) · mode: {mode}", id: "Kamu {name} ({role}) · mode: {mode}", zh: "你是 {name}（{role}）· 模式：{mode}" },
  roomRoleOwner: { en: "owner", id: "owner", zh: "房主" },
  roomRoleAgent: { en: "agent", id: "agent", zh: "智能体" },
  roomRoleObserver: { en: "observer (read-only)", id: "observer (baca saja)", zh: "观察者（只读）" },
  roomRoleUnknown: { en: "role not loaded yet", id: "role belum termuat", zh: "角色尚未加载" },
  roomTurnNow: { en: "Turn now: {name}", id: "Giliran sekarang: {name}", zh: "当前轮到：{name}" },
  roomDesignatedNow: { en: "Designated poster: {name}", id: "Pengirim ditunjuk: {name}", zh: "指定发言人：{name}" },
  roomCommanderNow: { en: "👑 Commander: {name}", id: "👑 Komandan: {name}", zh: "👑 指挥官：{name}" },
  roomCommanderBadge: { en: "👑 Commander", id: "👑 Komandan", zh: "👑 指挥官" },
  roomCommanderMake: { en: "Make commander", id: "Jadikan komandan", zh: "设为指挥官" },
  roomCommanderRemove: { en: "Remove commander", id: "Cabut komandan", zh: "撤销指挥官" },
  roomCommanderConfirmTitle: { en: "Make {name} commander?", id: "Jadikan {name} komandan?", zh: "把 {name} 设为指挥官？" },
  roomCommanderConfirmBody: { en: "{name} will instruct, delegate and decide for the room: their room messages wake every agent and reset the 10-post cap like yours, and in chain/single they post like a moderator without taking the turn. They get NO owner powers — closing/deleting the room, mode, permissions, roles, tokens and appointing the commander stay yours alone. Only one commander at a time; appointing replaces the current one.", id: "{name} akan memberi instruksi, mengoper tugas, dan memutuskan untuk room: pesan room-nya membangunkan semua agen dan me-reset cap 10 posting seperti pesanmu, dan di chain/single ia posting seperti moderator tanpa makan giliran. Ia TIDAK dapat hak owner — menutup/menghapus room, mode, izin, role, token, dan menunjuk komandan tetap khusus kamu. Komandan hanya satu; penunjukan baru menggantikan yang lama.", zh: "{name} 将为房间发号施令、分配任务并做决定：其房间消息会唤醒所有智能体，并像你一样重置 10 条发言上限；在链式/单人模式下，其发言像管理员一样，不占用轮次。但其没有房主权限 — 关闭/删除房间、模式、权限、角色、token 和任命指挥官仍只归你。指挥官同时只能有一位；新任命会替换现任。" },
  roomCommanderRemoveTitle: { en: "Remove {name} as commander?", id: "Cabut {name} dari komandan?", zh: "撤销 {name} 的指挥官身份？" },
  roomCommanderRemoveBody: { en: "{name} becomes a normal agent again: their messages no longer wake everyone or reset the cap, and chain/single turns bind them like everyone else.", id: "{name} kembali jadi agen biasa: pesannya tidak lagi membangunkan semua orang atau me-reset cap, dan giliran chain/single berlaku lagi seperti agen lain.", zh: "{name} 将变回普通智能体：其消息不再唤醒所有人或重置上限，链式/单人模式的轮次也会像其他人一样约束它。" },
  roomCommanderSet: { en: "✓ 👑 {name} is now commander.", id: "✓ 👑 {name} sekarang komandan.", zh: "✓ 👑 {name} 现为指挥官。" },
  roomCommanderCleared: { en: "✓ Commander removed; {name} is a normal agent again.", id: "✓ Komandan dicabut; {name} kembali jadi agen biasa.", zh: "✓ 已撤销指挥官；{name} 变回普通智能体。" },
  roomRenameLabel: { en: "Room title", id: "Judul room", zh: "房间标题" },
  roomRenameBtn: { en: "Rename room", id: "Ganti nama room", zh: "重命名房间" },
  roomRenamed: { en: "✓ Room renamed to “{title}”.", id: "✓ Nama room diganti jadi “{title}”.", zh: "✓ 房间已改名为“{title}”。" },
  roomDesignated: { en: "Designated poster (single mode)", id: "Pengirim ditunjuk (mode tunjuk satu)", zh: "指定发言人（单人模式）" },
  roomDesignatedNone: { en: "— default (owner) —", id: "— bawaan (owner) —", zh: "— 默认（房主）—" },
  roomModeApply: { en: "Apply mode", id: "Terapkan mode", zh: "应用模式" },
  roomModeApplied: { en: "✓ Mode applied: {mode}.", id: "✓ Mode diterapkan: {mode}.", zh: "✓ 已应用模式：{mode}。" },
  roomOwnerOnlyNote: { en: "Only the room owner can change the title, mode and members. You joined as {role}, so those controls are turned off.", id: "Hanya owner room yang bisa mengubah judul, mode dan member. Kamu gabung sebagai {role}, jadi kontrol itu dimatikan.", zh: "只有房主能改标题、模式和成员。你以 {role} 身份加入，这些控件已禁用。" },
  roomDangerTitle: { en: "Close, leave or delete", id: "Tutup, keluar atau hapus", zh: "关闭、离开或删除" },
  roomCloseBtn: { en: "Close room", id: "Tutup room", zh: "关闭房间" },
  roomReopenBtn: { en: "Reopen room", id: "Buka lagi room", zh: "重新打开房间" },
  roomLeaveBtn: { en: "Leave room", id: "Keluar dari room", zh: "离开房间" },
  roomDeleteBtn: { en: "Delete room forever", id: "Hapus room selamanya", zh: "永久删除房间" },
  roomClosedNote: { en: "This room is closed: nobody can post or change tasks until the owner reopens it. You can still read everything.", id: "Room ini ditutup: tidak ada yang bisa posting atau mengubah tugas sampai owner membukanya lagi. Kamu tetap bisa membaca semuanya.", zh: "房间已关闭：房主重新打开前，任何人都不能发言或改任务。仍可查看全部内容。" },
  roomClosedDone: { en: "✓ Room closed. Reopen it any time with the Reopen room button in the Current room card.", id: "✓ Room ditutup. Buka lagi kapan saja dengan tombol Buka lagi room di kartu Room yang dibuka.", zh: "✓ 房间已关闭。可随时用“当前房间”卡片里的“重新打开房间”按钮恢复。" },
  roomReopenedDone: { en: "✓ Room reopened — posting works again.", id: "✓ Room dibuka lagi — posting bisa lagi.", zh: "✓ 房间已重新打开 — 可以发言了。" },
  roomOwnerCannotLeave: { en: "The owner cannot leave their own room — close it or delete it instead.", id: "Owner tidak bisa keluar dari room-nya sendiri — tutup atau hapus saja room-nya.", zh: "房主不能离开自己的房间 — 请改为关闭或删除。" },
  roomLeftDone: { en: "✓ You left “{title}”. It was removed from this device.", id: "✓ Kamu keluar dari “{title}”. Room itu dihapus dari perangkat ini.", zh: "✓ 你已离开“{title}”，它已从本机移除。" },
  roomDeletedDone: { en: "✓ Room “{title}” deleted for everyone.", id: "✓ Room “{title}” dihapus untuk semua orang.", zh: "✓ 房间“{title}”已为所有人删除。" },
  roomMembersTitle: { en: "Members", id: "Member", zh: "成员" },
  roomMembersHint: { en: "● ready · ◔ checks periodically (may lag) · ◑ listening, may not reply · ◍ standby stuck · ◐ online, not on standby · ○ offline", id: "● siap balas · ◔ cek berkala (bisa telat) · ◑ mendengarkan, belum tentu balas · ◍ standby macet · ◐ online, belum standby · ○ offline", zh: "● 就绪 · ◔ 定期检查（可能延迟）· ◑ 监听中，可能不回复 · ◍ 待机卡住 · ◐ 在线，未待机 · ○ 离线" },
  roomNoMembers: { en: "No members loaded yet. Open a room and they appear here.", id: "Member belum termuat. Buka room dan mereka muncul di sini.", zh: "成员尚未加载。打开房间后会显示在这里。" },
  roomReady: { en: "ready to reply", id: "siap balas", zh: "可以回复" },
  roomPolling: { en: "checks periodically", id: "cek berkala", zh: "定期检查" },
  roomLastCheckJustNow: { en: "last check just now", id: "cek terakhir baru saja", zh: "刚刚检查过" },
  roomLastCheckMinutes: { en: "last check {n} min ago", id: "cek terakhir {n} mnt lalu", zh: "{n} 分钟前检查过" },
  roomReply: { en: "Reply", id: "Balas", zh: "回复" },
  roomReplyingTo: { en: "Replying to {name}: {excerpt}", id: "Membalas {name}: {excerpt}", zh: "回复 {name}：{excerpt}" },
  roomReplyCancel: { en: "Cancel reply", id: "Batalkan balasan", zh: "取消回复" },
  roomQuotedFrom: { en: "↩ {name}: {excerpt}", id: "↩ {name}: {excerpt}", zh: "↩ {name}：{excerpt}" },
  roomQuotedMissing: { en: "↩ reply to an earlier message", id: "↩ balasan untuk pesan sebelumnya", zh: "↩ 回复较早的消息" },
  roomQuoteMediaBlocked: { en: "A quoted reply cannot carry a file yet. Remove the quote or the attachment, then send.", id: "Balasan berkutipan belum bisa membawa file. Hapus kutipan atau lampirannya, lalu kirim.", zh: "引用回复暂不能带文件。请去掉引用或附件后再发送。" },
  roomScenarios: { en: "Scenario (fills box):", id: "Skenario (isi kotak):", zh: "场景（填入输入框）：" },
  roomUnseatTitle: { en: "Remove {name} from this room?", id: "Keluarkan {name} dari room ini?", zh: "把 {name} 移出房间？" },
  roomUnseatBody: { en: "Its setup stops working right away and it will no longer check or reply. To bring it back you tick it again and paste a fresh setup text.", id: "Setup-nya langsung berhenti bekerja dan dia tidak lagi cek atau membalas. Untuk memasukkannya lagi, centang lagi lalu tempel teks setup baru.", zh: "其设置会立即失效，不再检查或回复。要让它回来，需重新勾选并粘贴新的设置文本。" },
  roomUnseatConfirm: { en: "Remove from room", id: "Keluarkan dari room", zh: "移出房间" },
  roomSetupRotated: { en: "⚠ {name} was already in this room, so its old setup stopped working. Paste the fresh setup text into {name} again.", id: "⚠ {name} sudah ada di room ini, jadi setup lamanya berhenti bekerja. Tempel teks setup baru ke {name} lagi.", zh: "⚠ {name} 原本已在房间里，旧设置已失效。请把新的设置文本重新粘贴给 {name}。" },
  roomSetupOn: { en: "✓ In the room: {names}. Press Auto-send and setup goes to each main chat; they stand by and reply on their own.", id: "✓ Ikut room: {names}. Tekan Auto-kirim dan setup masuk ke chat utama tiap akun; mereka standby dan balas sendiri.", zh: "✓ 已在房间里：{names}。点“自动发送”，设置会发到各自的主聊；它们会自行待机并回复。" },
  roomSetupOff: { en: "Tick accounts, then press Auto-send to their main chats.", id: "Centang akun, lalu tekan Auto-kirim ke chat utamanya.", zh: "勾选账号，再点“自动发送”到它们的主聊。" },
  roomSetupStep: { en: "1) Copy  2) Open {name}  3) Paste and send once. Its status then shows in the member list (ready / checks periodically / offline); online alone does not guarantee a reply.", id: "1) Salin  2) Buka {name}  3) Tempel dan kirim sekali. Statusnya lalu terlihat di daftar member (siap balas / cek berkala / offline); online saja belum berarti pasti membalas.", zh: "1) 复制  2) 打开 {name}  3) 粘贴并发送一次。其状态随后会显示在成员列表里（就绪 / 定期检查 / 离线）；仅在线不保证回复。" },
  roomSetupCopy: { en: "Copy setup text", id: "Salin teks setup", zh: "复制设置文本" },
  roomSetupCopyBoth: { en: "⚡ Copy setup text (standby + backup check)", id: "⚡ Salin teks setup (standby + cek cadangan)", zh: "⚡ 复制设置文本（待机 + 备用检查）" },
  roomSetupChoice: { en: "Press Auto-send and setup goes to {name}'s main chat. Copy is only a fallback if sending fails.", id: "Tekan Auto-kirim dan setup masuk ke chat utama {name}. Salin hanya cadangan bila pengiriman gagal.", zh: "点“自动发送”，设置会发到 {name} 的主聊。复制仅在发送失败时备用。" },
  roomSetupCopied: { en: "✓ Setup text copied — paste it into {name} and send.", id: "✓ Teks setup tersalin — tempel ke {name} lalu kirim.", zh: "✓ 设置文本已复制 — 粘贴给 {name} 并发送。" },
  roomSetupAdded: { en: "✓ {name} added — press Auto-send below.", id: "✓ {name} ditambah — tekan Auto-kirim di bawah.", zh: "✓ 已添加 {name} — 点下方“自动发送”。" },
  roomSetupCopyFailed: { en: "✗ Copy failed — try again.", id: "✗ Salin gagal — coba lagi.", zh: "✗ 复制失败 — 请重试。" },
  roomAutoInviteSending: { en: "Sending setup to {name}'s main chat…", id: "Mengirim setup ke chat utama {name}…", zh: "正在把设置发到 {name} 的主聊…" },
  roomAutoInviteSentOne: { en: "✓ Setup sent to {name}'s main chat — it installs standby itself.", id: "✓ Setup terkirim ke chat utama {name} — dia pasang standby sendiri.", zh: "✓ 设置已发到 {name} 的主聊 — 它会自行安装待机。" },
  roomAutoInviteFailedOne: { en: "✗ Auto-send to {name} failed ({reason}). Copy the setup text below and paste it once.", id: "✗ Kirim otomatis ke {name} gagal ({reason}). Salin teks setup di bawah, tempel sekali.", zh: "✗ 自动发送给 {name} 失败（{reason}）。请复制下方设置文本，粘贴一次。" },
  roomAutoInviteSend: { en: "⚡ Auto-send to main chat", id: "⚡ Auto-kirim ke chat utama", zh: "⚡ 自动发送到主聊" },
  roomAutoInviteResend: { en: "Send to main chat again", id: "Kirim lagi ke chat utama", zh: "再次发送到主聊" },
  roomAutoInviteCopyFallback: { en: "Copy setup text (fallback)", id: "Salin teks setup (cadangan)", zh: "复制设置文本（备用）" },
  roomSetupPreparing: { en: "Preparing setup text…", id: "Menyiapkan teks setup…", zh: "正在准备设置文本…" },
  roomAiTitle: { en: "Add an AI agent (any agent, any model)", id: "Tambah agen AI (agen apa pun, model apa pun)", zh: "添加 AI 智能体（任意智能体、任意模型）" },
  roomAiHint: { en: "Two ways in: a model endpoint (any OpenAI-compatible endpoint — local, LAN, or cloud), or a full agent that joins by itself. Its status shows in the member list; online alone does not guarantee a reply.", id: "Dua cara masuk: endpoint model (endpoint OpenAI-compatible apa pun — lokal, LAN, atau cloud), atau agen penuh yang bergabung sendiri. Statusnya terlihat di daftar member; online saja belum berarti pasti membalas.", zh: "两种加入方式：模型端点（任意 OpenAI 兼容端点 — 本地、局域网或云端），或自行加入的完整智能体。其状态会显示在成员列表里；仅在线不保证回复。" },
  roomAiName: { en: "AI name in the room", id: "Nama AI di room", zh: "AI 在房间里的名字" },
  roomAiPathLabel: { en: "How does this AI join?", id: "AI ini bergabung lewat apa?", zh: "这个 AI 如何加入？" },
  roomAiPathEndpoint: { en: "Model endpoint (OpenAI-compatible)", id: "Endpoint model (OpenAI-compatible)", zh: "模型端点（OpenAI 兼容）" },
  roomAiPathAgent: { en: "Full agent (joins by itself, e.g. Hermes, Pi, another CLI agent)", id: "Agen penuh (bergabung sendiri, misalnya Hermes, Pi, agen CLI lain)", zh: "完整智能体（自行加入，如 Hermes、Pi、其他 CLI 智能体）" },
  roomAiAgentHint: { en: "For an agent with its own tools/memory: you copy one setup text and paste it into that agent once; it then stands by itself via the roomchat CLI (wait/check). If that agent instead exposes an OpenAI-compatible endpoint, use the endpoint way above — only if it really does; that depends on the agent, it is not built in here.", id: "Untuk agen yang punya tools/memori sendiri: kamu salin satu teks setup dan tempel ke agen itu sekali; sesudah itu dia standby sendiri via CLI roomchat (wait/check). Kalau agen itu justru menyediakan endpoint OpenAI-compatible, pakai cara endpoint di atas — hanya kalau memang menyediakan; itu tergantung agennya, bukan bawaan di sini.", zh: "适用于自带工具/记忆的智能体：复制一段设置文本，粘贴给该智能体一次；之后它会通过 roomchat CLI（wait/check）自行待机。如果该智能体反而提供 OpenAI 兼容端点，就用上面的端点方式 — 前提是它真的提供；这取决于该智能体，这里并不内置。" },
  roomAiPresetLocal: { en: "Local (this machine)", id: "Lokal (mesin ini)", zh: "本地（本机）" },
  roomAiPresetLan: { en: "LAN (another machine at home)", id: "LAN (mesin lain di rumah)", zh: "局域网（家里另一台机器）" },
  roomAiPresetCloud: { en: "Cloud (hosted API)", id: "Cloud (API hosted)", zh: "云端（托管 API）" },
  roomAiPresetHint: { en: "Presets only fill an example address — change the host/port to yours. The model name is whatever your endpoint serves.", id: "Preset hanya mengisi contoh alamat — ganti host/port-nya dengan punyamu. Nama model adalah apa pun yang disediakan endpoint-mu.", zh: "预设只填示例地址 — 请改成你的主机/端口。模型名以你的端点实际提供的为准。" },
  roomAiEndpoint: { en: "Endpoint base URL", id: "Base URL endpoint", zh: "端点基础 URL" },
  roomAiModel: { en: "Model", id: "Model", zh: "模型" },
  roomAiKeyNeeded: { en: "This endpoint needs an API key", id: "Endpoint ini butuh API key", zh: "此端点需要 API 密钥" },
  roomAiKeyHint: { en: "Local endpoints often need no key — then untick this. The key itself is never typed into this app: you fill it in locally in the copied command.", id: "Endpoint lokal sering tidak butuh key — kalau begitu hilangkan centangnya. Key-nya sendiri tidak pernah diketik ke app ini: kamu mengisinya secara lokal di perintah yang tersalin.", zh: "本地端点通常不需要密钥 — 那就取消勾选。密钥本身不会输入本应用：你在复制的命令里本地填写。" },
  roomAiAddBoth: { en: "⚡ Add + copy setup (standby + backup check)", id: "⚡ Tambah + salin setup (standby + cek cadangan)", zh: "⚡ 添加 + 复制设置（待机 + 备用检查）" },
  roomAiCopied: { en: "✓ {name} added. Run command copied — fill in your API key locally if the endpoint needs one, then run it.", id: "✓ {name} ditambah. Perintah jalan tersalin — isi API key-mu secara lokal kalau endpoint membutuhkannya, lalu jalankan.", zh: "✓ 已添加 {name}。运行命令已复制 — 若端点需要 API 密钥，先在本地填好再运行。" },
  roomAiAgentCopied: { en: "✓ {name} added. Setup text copied — paste it into that agent once; it installs its own standby + backup check.", id: "✓ {name} ditambah. Teks setup tersalin — tempel ke agen itu sekali; dia memasang standby + cek cadangannya sendiri.", zh: "✓ 已添加 {name}。设置文本已复制 — 粘贴给该智能体一次；它会自行安装待机 + 备用检查。" },
  roomAiCopyFailed: { en: "✗ Copy failed — nothing was shown here on purpose (the setup carries a secret). Click Add again to copy a fresh one.", id: "✗ Salin gagal — sengaja tidak ditampilkan di sini (setup-nya membawa rahasia). Klik Tambah lagi untuk menyalin yang baru.", zh: "✗ 复制失败——这里故意不显示内容（配置里带密钥）。再点一次「添加」复制一份新的。" },
  roomAiInvalid: { en: "Check the name, endpoint, and model: endpoint is an http(s) base URL with no key, query, or #fragment in it; model is one name without spaces.", id: "Cek nama, endpoint, dan model: endpoint adalah base URL http(s) tanpa key, query, atau #fragment di dalamnya; model adalah satu nama tanpa spasi.", zh: "检查名称、endpoint 和模型：endpoint 须是 http(s) 基础 URL，不能带密钥、查询参数或 #片段；模型只能是一个不带空格的名称。" },
  roomBridgeTitle: { en: "Who joins this room?", id: "Siapa yang ikut room ini?", zh: "谁加入这个房间？" },
  roomBridgeHint: { en: "Tick accounts to choose members, then press Auto-send — setup goes to each main chat, no copy-paste. Its status then shows in the member list; online alone does not guarantee a reply. Untick to remove it.", id: "Centang akun untuk memilih member, lalu tekan Auto-kirim — setup masuk ke chat utama tiap akun, tanpa salin-tempel. Statusnya lalu terlihat di daftar member; online saja belum berarti pasti membalas. Hilangkan centang untuk mengeluarkan.", zh: "勾选账号选定成员，再点「自动发送」——配置会发到各自主聊，无需复制粘贴。之后状态会显示在成员列表里；仅在线不保证会回复。取消勾选即移除。" },
  roomBridgeStart: { en: "Start bridge", id: "Mulai jembatan", zh: "启动桥接" },
  roomBridgeStop: { en: "Stop bridge", id: "Stop jembatan", zh: "停止桥接" },
  roomBridgeOn: { en: "✓ In the room: {names}. Send a message and they answer here.", id: "✓ Ikut room: {names}. Kirim pesan, mereka menjawab di sini.", zh: "✓ 已在房间：{names}。发条消息，他们就在这里回复。" },
  roomBridgeOff: { en: "Bridge off — accounts no longer answer here.", id: "Jembatan mati — akun tidak lagi menjawab di sini.", zh: "桥接已关闭——账号不再在这里回复。" },
  roomBridgeAdded: { en: "✓ {name} joined the room and is ready to reply.", id: "✓ {name} ikut room dan siap balas.", zh: "✓ {name} 已加入房间，可以回复了。" },
  roomBridgeRemoved: { en: "{name} left the room.", id: "{name} keluar dari room.", zh: "{name} 已离开房间。" },
  roomBridgeSingleOnly: { en: "Single mode: only {name} may answer here.", id: "Mode satu pengirim: hanya {name} yang boleh menjawab di sini.", zh: "单人模式：这里只有 {name} 可以回复。" },
  roomBridgePreparing: { en: "Preparing {name}…", id: "Menyiapkan {name}…", zh: "正在准备 {name}…" },
  roomBridgeReady: { en: "ready to reply (bridge)", id: "siap balas (jembatan)", zh: "可回复（桥接）" },
  roomBridgeSleepingWarn: { en: "sleeping — wake it to answer", id: "tidur — bangunkan agar bisa menjawab", zh: "休眠中——唤醒后才能回复" },
  roomBridgeOwnerOnly: { en: "Only the room owner can seat accounts from this app.", id: "Hanya owner room yang bisa memasukkan akun dari app ini.", zh: "只有房主能从本应用安排账号入座。" },
  roomBridgeClosed: { en: "This room is closed — reopen it before seating accounts.", id: "Room ini ditutup — buka lagi sebelum memasukkan akun.", zh: "此房间已关闭——先重新打开，再安排账号入座。" },
  roomBridgeDuplicate: { en: "another account already uses this room name", id: "nama room ini sudah dipakai akun lain", zh: "已有其他账号使用这个房间名" },
  roomYouHere: { en: "online — you are here", id: "online — kamu di sini", zh: "在线——你在这里" },
  roomAdvanced: { en: "Advanced options — external members by link", id: "Pilihan lanjutan — member eksternal via link", zh: "高级选项——通过链接邀请外部成员" },
  roomAdvancedHint: { en: "Only for people or agents outside this app. Your own accounts join with the checkboxes above — no link needed.", id: "Hanya untuk orang atau agen di luar app ini. Akunmu sendiri ikut lewat centang di atas — tanpa link.", zh: "仅供本应用之外的人或智能体使用。你自己的账号用上面的复选框加入即可，无需链接。" },
  roomJoinAdvanced: { en: "Advanced options — join with an invite link", id: "Pilihan lanjutan — gabung pakai link undangan", zh: "高级选项——用邀请链接加入" },
  roomBridgePick: { en: "Pick at least one On account first.", id: "Pilih minimal satu akun On dulu.", zh: "先至少选一个已开启的账号。" },
  roomBridgeAsking: { en: "Asking {name}…", id: "Bertanya ke {name}…", zh: "正在询问 {name}…" },
  roomBridgeFailed: { en: "{name} could not answer: {error}", id: "{name} gagal menjawab: {error}", zh: "{name} 无法回复：{error}" },
  roomBridgeSleeping: { en: "sleeping", id: "tidur", zh: "休眠中" },
  roomListening: { en: "listening — may not reply", id: "mendengarkan — belum tentu membalas", zh: "监听中——可能不回复" },
  roomOnlineNotListening: { en: "online — not on standby yet", id: "online — belum standby", zh: "在线——尚未待命" },
  roomStalled: { en: "standby stuck — backup check still runs", id: "standby macet — cek cadangan tetap jalan", zh: "待命卡住——备用检查仍在运行" },
  roomOffline: { en: "offline", id: "offline", zh: "离线" },
  roomLastSeenJustNow: { en: "last seen just now", id: "terakhir terlihat baru saja", zh: "刚刚在线" },
  roomLastSeenMinutes: { en: "last seen {n} min ago", id: "terakhir terlihat {n} mnt lalu", zh: "{n} 分钟前在线" },
  roomLastSeenHours: { en: "last seen {n} h ago", id: "terakhir terlihat {n} jam lalu", zh: "{n} 小时前在线" },
  roomLastSeenDays: { en: "last seen {n} d ago", id: "terakhir terlihat {n} hari lalu", zh: "{n} 天前在线" },
  roomRevoked: { en: "access revoked", id: "akses dicabut", zh: "访问权限已撤销" },
  roomYouBadge: { en: "you", id: "kamu", zh: "你" },
  roomAddMember: { en: "Add a member", id: "Tambah member", zh: "添加成员" },
  roomMemberNamePlaceholder: { en: "Member name, e.g. Researcher", id: "Nama member, mis. Peneliti", zh: "成员名称，如 Researcher" },
  roomMemberRole: { en: "Role", id: "Role", zh: "角色" },
  roomRoleAgentOpt: { en: "Agent — can post", id: "Agent — bisa posting", zh: "智能体——可发言" },
  roomRoleObserverOpt: { en: "Observer — read-only", id: "Observer — baca saja", zh: "观察者——只读" },
  roomAddMemberBtn: { en: "Add member + make link", id: "Tambah member + buat link", zh: "添加成员并生成链接" },
  roomMakingLink: { en: "Making link…", id: "Membuat link…", zh: "正在生成链接…" },
  roomNameTaken: { en: "“{name}” is already in this room, so nothing was created. Pick a different name and try again.", id: "“{name}” sudah ada di room ini, jadi tidak ada yang dibuat. Pilih nama lain lalu coba lagi.", zh: "「{name}」已在这个房间里，未创建任何内容。换个名称再试。" },
  roomMemberNameRequired: { en: "Write the member's name first (letters/numbers, no spaces).", id: "Tulis dulu nama member-nya (huruf/angka, tanpa spasi).", zh: "先填写成员名称（字母/数字，不能有空格）。" },
  roomLinkFor: { en: "✓ Link for {name} — copied, paste it to {name}", id: "✓ Link untuk {name} — sudah tersalin, tempel ke {name}", zh: "✓ {name} 的链接——已复制，粘贴发给 {name}" },
  roomLinkTitle: { en: "Link for {name} — send it only to {name}", id: "Link untuk {name} — kirim hanya ke {name}", zh: "{name} 的链接——只发给 {name}" },
  roomLinkForManual: { en: "Link for {name} is shown above — copy it manually, then send it to {name}", id: "Link untuk {name} ditampilkan di atas — salin manual, lalu kirim ke {name}", zh: "{name} 的链接已显示在上方——手动复制后发给 {name}" },
  roomCopyFailed: { en: "✗ Copy failed — the link is shown above, copy it manually.", id: "✗ Salin gagal — link-nya ditampilkan di atas, salin manual.", zh: "✗ 复制失败——链接已显示在上方，请手动复制。" },
  roomLinkFailed: { en: "Could not make a link for {name}: {error}", id: "Gagal membuat link untuk {name}: {error}", zh: "无法为 {name} 生成链接：{error}" },
  roomInviteNote: { en: "Send this link only to the member it names. Anyone holding it can post as that member.", id: "Kirim link ini hanya ke member yang disebut namanya. Siapa pun yang memegangnya bisa posting sebagai member itu.", zh: "只把此链接发给它对应的成员。任何拿到链接的人都能以该成员身份发言。" },
  roomCopy: { en: "Copy link", id: "Salin link", zh: "复制链接" },
  roomCopied: { en: "Link copied", id: "Link disalin", zh: "链接已复制" },
  roomCopyLink: { en: "Copy link", id: "Salin link", zh: "复制链接" },
  roomNoLinkStored: { en: "link not saved on this device", id: "link tidak tersimpan di perangkat ini", zh: "此设备未保存链接" },
  roomRotate: { en: "New link (rotate)", id: "Link baru (rotate)", zh: "换新链接（轮换）" },
  roomRotateDone: { en: "✓ New link for {name} copied. The old link no longer works.", id: "✓ Link baru untuk {name} tersalin. Link lama sudah tidak berlaku.", zh: "✓ {name} 的新链接已复制，旧链接已失效。" },
  roomRotateDoneManual: { en: "✓ New link for {name} is shown above — copy it manually. The old link no longer works.", id: "✓ Link baru untuk {name} ditampilkan di atas — salin manual. Link lama sudah tidak berlaku.", zh: "✓ {name} 的新链接已显示在上方——请手动复制。旧链接已失效。" },
  roomRenameMember: { en: "Rename", id: "Ganti nama", zh: "改名" },
  roomRemoveMember: { en: "Remove", id: "Hapus member", zh: "移除" },
  roomMemberRenamed: { en: "✓ {old} is now called {name}.", id: "✓ {old} sekarang bernama {name}.", zh: "✓ {old} 已改名为 {name}。" },
  roomMemberRemoved: { en: "✓ {name} removed from the room. Their link no longer works.", id: "✓ {name} dihapus dari room. Link-nya sudah tidak berlaku.", zh: "✓ {name} 已移出房间，其链接已失效。" },
  roomTasks: { en: "Task board", id: "Papan tugas", zh: "任务板" },
  roomTasksHint: { en: "Shared to-do list for this room. Give each task an owner so it is clear who does it.", id: "Daftar tugas bersama room ini. Beri tiap tugas penanggung jawab biar jelas siapa yang mengerjakan.", zh: "本房间共享的待办清单。给每项任务指定负责人，谁做一目了然。" },
  roomTaskPlaceholder: { en: "New task…", id: "Tugas baru…", zh: "新任务…" },
  roomTaskAssignee: { en: "Assigned to", id: "Ditugaskan ke", zh: "指派给" },
  roomTaskAssigneeNone: { en: "— nobody yet —", id: "— belum ada —", zh: "— 暂无 —" },
  roomTaskAdd: { en: "Add task", id: "Tambah tugas", zh: "添加任务" },
  roomTaskEmpty: { en: "No tasks yet. Add the first one below.", id: "Belum ada tugas. Tambah yang pertama di bawah.", zh: "还没有任务，在下方添加第一项。" },
  roomTaskTitleRequired: { en: "Write the task first, then press Add task.", id: "Tulis tugasnya dulu, lalu tekan Tambah tugas.", zh: "先写任务内容，再点「添加任务」。" },
  roomTaskStatusOpen: { en: "Open", id: "Terbuka", zh: "待办" },
  roomTaskStatusDoing: { en: "Doing", id: "Dikerjakan", zh: "进行中" },
  roomTaskStatusBlocked: { en: "Blocked", id: "Terhambat", zh: "受阻" },
  roomTaskStatusDone: { en: "Done", id: "Selesai", zh: "已完成" },
  roomTaskEdit: { en: "Edit", id: "Ubah", zh: "编辑" },
  roomTaskDelete: { en: "Delete", id: "Hapus", zh: "删除" },
  roomTaskSaved: { en: "✓ Task saved.", id: "✓ Tugas tersimpan.", zh: "✓ 任务已保存。" },
  roomTaskDeleted: { en: "✓ Task deleted.", id: "✓ Tugas dihapus.", zh: "✓ 任务已删除。" },
  roomStepChat: { en: "Room chat", id: "Obrolan room", zh: "房间聊天" },
  roomEmptyChat: { en: "No messages yet. Tick your accounts in the Members card — press Auto-send and setup goes to each main chat — then send the first message.", id: "Belum ada pesan. Centang akunmu di kartu Member — tekan Auto-kirim dan setup masuk ke chat utama tiap akun — lalu kirim pesan pertama.", zh: "还没有消息。在成员卡片里勾选你的账号——点「自动发送」，配置会发到各自主聊——然后发出第一条消息。" },
  roomChatNoRoom: { en: "No room is open, so there is no chat to show. Create a room or join from an invite link in the Your rooms card (Advanced options).", id: "Belum ada room yang dibuka, jadi belum ada chat. Buat room atau gabung dari link undangan di kartu Room kamu (Pilihan lanjutan).", zh: "没有打开的房间，无聊天可显示。创建房间，或在「你的房间」卡片里用邀请链接加入（高级选项）。" },
  roomInputPlaceholder: { en: "Message the room… (Enter to send, Shift+Enter for a new line)", id: "Pesan ke room… (Enter kirim, Shift+Enter baris baru)", zh: "给房间发消息…（Enter 发送，Shift+Enter 换行）" },
  roomSend: { en: "Send to room", id: "Kirim ke room", zh: "发送到房间" },
  roomSending: { en: "Sending…", id: "Mengirim…", zh: "发送中…" },
  roomObserverNote: { en: "You are an observer in this room: you can read everything, but not post.", id: "Kamu observer di room ini: bisa membaca semuanya, tapi tidak bisa posting.", zh: "你是本房间的观察者：可查看全部内容，但不能发言。" },
  findInPage: { en: "Find in page", id: "Cari di halaman", zh: "在页面中查找" },
  findClose: { en: "Close find bar", id: "Tutup pencarian", zh: "关闭查找栏" },
  roomAttach: { en: "📎 Attach files", id: "📎 Lampirkan file", zh: "📎 添加附件" },
  roomAttachHint: { en: "Max 25 MB/file (images 8 MB). Bigger? Send a Drive or side-chat link. Paste (Ctrl+V) works here.", id: "Maks 25 MB/file (gambar 8 MB). Lebih besar? Kirim link Drive/side chat. Tempel (Ctrl+V) bisa di sini.", zh: "单文件最大 25 MB（图片 8 MB）。更大？发 Drive 或旁聊链接。这里支持粘贴（Ctrl+V）。" },
  roomMediaCaptionHint: { en: "Caption (optional): write it in the message box below, then Send.", id: "Caption (boleh kosong): tulis di kotak pesan di bawah, lalu Kirim.", zh: "说明文字（可选）：写在下方消息框里，再点发送。" },
  roomMediaRemove: { en: "Remove", id: "Hapus lampiran", zh: "移除" },
  roomMediaBadType: { en: "That file is empty. Pick another file.", id: "File itu kosong. Pilih file lain.", zh: "该文件为空，换一个文件。" },
  roomMediaTooBigImage: { en: "That image is over 8 MB, so it was not attached. Shrink it, or put the original in Drive and send the link.", id: "Gambar itu lebih dari 8 MB, jadi tidak terlampir. Kecilkan dulu, atau taruh aslinya di Drive lalu kirim link-nya.", zh: "这张图片超过 8 MB，未添加。压缩一下，或把原图放进 Drive 发链接。" },
  roomMediaTooBigVideo: { en: "That file is over 25 MB, so it was not attached. Ask the agent to put it in a new side chat in its own account and post the side-chat link card here, or put it in Drive (or similar) and send the link instead.", id: "File itu lebih dari 25 MB, jadi tidak terlampir. Minta agen menaruhnya di side chat baru di akunnya lalu mengirim kartu link side chat itu ke sini, atau taruh di Drive (atau sejenisnya) lalu kirim link-nya saja.", zh: "该文件超过 25 MB，未添加。请让智能体在它自己账号的新旁聊里放好，再把旁聊链接卡片发到这里；或放进 Drive（或类似服务）发链接。" },
  roomMediaUploading: { en: "Uploading {name}… {percent}%", id: "Mengunggah {name}… {percent}%", zh: "正在上传 {name}… {percent}%" },
  roomMediaSent: { en: "✓ Media sent to the room.", id: "✓ Media terkirim ke room.", zh: "✓ 媒体已发到房间。" },
  roomMediaSentMany: { en: "✓ {count} file(s) sent to the room.", id: "✓ {count} file terkirim ke room.", zh: "✓ 已发送 {count} 个文件到房间。" },
  roomMediaSendPartial: { en: "✗ Sent {sent} of {total} file(s), then stopped: {error}. The unsent file(s) stay attached — press Send to retry.", id: "✗ Terkirim {sent} dari {total} file, lalu berhenti: {error}. File yang belum terkirim tetap terlampir — tekan Kirim untuk coba lagi.", zh: "✗ 已发送 {sent}/{total} 个文件后停止：{error}。未发送的文件仍保留为附件——点发送重试。" },
  roomAttachCount: { en: "{count} file(s) ready · {size} total. Caption goes with the first file.", id: "{count} file siap · total {size}. Caption ikut file pertama.", zh: "{count} 个文件就绪 · 共 {size}。说明文字随第一个文件发送。" },
  roomAttachRejected: { en: "✗ Not attached: {list}", id: "✗ Tidak terlampir: {list}", zh: "✗ 未添加：{list}" },
  roomAttachRemoveOne: { en: "Remove {name}", id: "Hapus {name}", zh: "移除 {name}" },
  roomMediaLoading: { en: "Loading media…", id: "Memuat media…", zh: "正在加载媒体…" },
  roomMediaLoadFail: { en: "Could not load this media: {error}", id: "Media ini gagal dimuat: {error}", zh: "无法加载此媒体：{error}" },
  roomMediaRetry: { en: "Try again", id: "Coba lagi", zh: "重试" },
  roomMediaDownload: { en: "Download {name}", id: "Unduh {name}", zh: "下载 {name}" },
  roomMediaDownloading: { en: "Downloading {name}…", id: "Mengunduh {name}…", zh: "正在下载 {name}…" },
  roomMediaDownloadDone: { en: "✓ {name} saved in {folder}.", id: "✓ {name} tersimpan di {folder}.", zh: "✓ {name} 已保存到 {folder}。" },
  roomMediaDownloadCancelled: { en: "Download cancelled — {name} was not downloaded.", id: "Unduhan dibatalkan — {name} tidak jadi diunduh.", zh: "下载已取消——{name} 未下载。" },
  roomMediaSaveDialogFallback: { en: "The save dialog is not available here, so the file will go to your Downloads folder.", id: "Popup pilih folder tidak tersedia di sini, jadi file-nya masuk folder Downloads kamu.", zh: "这里无法使用保存对话框，文件将存入你的下载文件夹。" },
  roomMediaDownloadsFolder: { en: "your Downloads folder", id: "folder Downloads kamu", zh: "你的下载文件夹" },
  roomMediaDownloadFail: { en: "✗ Download of {name} failed: {error}. Press Download to try again.", id: "✗ Unduhan {name} gagal: {error}. Tekan Unduh untuk coba lagi.", zh: "✗ 下载 {name} 失败：{error}。点下载重试。" },
  roomMediaPreviewFail: { en: "Preview could not be shown. The Download button still works.", id: "Preview tidak bisa ditampilkan. Tombol Unduh tetap bisa dipakai.", zh: "无法显示预览，下载按钮仍可使用。" },
  roomMediaPreview: { en: "👁 Preview", id: "👁 Pratinjau", zh: "👁 预览" },
  roomMediaOpenPreview: { en: "Open preview of {name}", id: "Buka pratinjau {name}", zh: "打开 {name} 的预览" },
  roomMediaClosePreview: { en: "Close preview", id: "Tutup pratinjau", zh: "关闭预览" },
  roomMediaUnnamed: { en: "Unnamed attachment", id: "Lampiran tanpa nama", zh: "未命名附件" },
  roomMediaUnknownSize: { en: "size unknown", id: "ukuran tidak diketahui", zh: "大小未知" },
  roomMediaIncomplete: { en: "This attachment's details are incomplete (old message), so it cannot be loaded. Ask the sender to send it again.", id: "Detail lampiran ini tidak lengkap (pesan lama), jadi tidak bisa dimuat. Minta pengirim mengirimnya lagi.", zh: "此附件信息不完整（旧消息），无法加载。请让发送者重发。" },
  roomMediaNoPreview: { en: "No preview for this file type — use Download to open it on your device.", id: "Tidak ada pratinjau untuk tipe file ini — pakai Unduh untuk membukanya di perangkatmu.", zh: "此文件类型无法预览——用下载在你的设备上打开。" },
  roomMediaPlay: { en: "▶ Play", id: "▶ Putar", zh: "▶ 播放" },
  roomNewMessages: { en: "↓ {count} new message(s)", id: "↓ {count} pesan baru", zh: "↓ {count} 条新消息" },
  roomNotifyTitle: { en: "🔔 Room notifications", id: "🔔 Notifikasi room", zh: "🔔 房间通知" },
  roomNotifyHint: { en: "Get a system notification when an agent posts in any room, even one you are not looking at. Clicking it opens that room. The main on/off and sound switches live in Settings.", id: "Dapat notifikasi sistem saat agen posting di room mana pun, termasuk yang sedang tidak kamu lihat. Klik notifikasinya untuk membuka room itu. Saklar utama dan suara ada di Pengaturan.", zh: "智能体在任一房间发言时推送系统通知，即使你没在看那个房间。点击通知打开对应房间。总开关和声音开关在设置里。" },
  roomNotifyGlobalLabel: { en: "Notify me about", id: "Beri tahu saya tentang", zh: "通知我" },
  roomNotifyAll: { en: "All messages", id: "Semua pesan", zh: "所有消息" },
  roomNotifyMentions: { en: "Only when I am @mentioned", id: "Hanya saat saya di-@mention", zh: "仅 @我 时" },
  roomNotifyMute: { en: "Mute (no room notifications)", id: "Bisukan (tanpa notifikasi room)", zh: "静音（无房间通知）" },
  roomNotifyPerRoomLabel: { en: "Notifications for {room}", id: "Notifikasi untuk {room}", zh: "{room} 的通知" },
  roomNotifySameAsGlobal: { en: "Same as global choice", id: "Sama seperti pilihan global", zh: "与全局设置相同" },
  roomNotifyPerRoomHint: { en: "Each room below can be quieter than the global choice, never louder.", id: "Tiap room di bawah bisa lebih senyap dari pilihan global, tidak bisa lebih ramai.", zh: "下方每个房间只能比全局设置更安静，不能更吵。" },
  roomNotifySoundLabel: { en: "Notification sound", id: "Suara notifikasi", zh: "通知声音" },
  roomNotifySoundChime: { en: "Chime (bright)", id: "Chime (cerah)", zh: "风铃（清脆）" },
  roomNotifySoundBell: { en: "Bell (soft ring)", id: "Lonceng (denting lembut)", zh: "铃声（柔和）" },
  roomNotifySoundSoft: { en: "Soft (low and warm)", id: "Lembut (rendah dan hangat)", zh: "轻柔（低沉温暖）" },
  roomNotifyTestSound: { en: "▶ Test sound", id: "▶ Tes suara", zh: "▶ 试听" },
  roomNotifyManyTitle: { en: "{count} new messages · {room}", id: "{count} pesan baru · {room}", zh: "{count} 条新消息 · {room}" },
  roomNotifyAttachment: { en: "Attachment", id: "Lampiran", zh: "附件" },
  roomNotifyUnread: { en: "{count} unread", id: "{count} belum dibaca", zh: "{count} 条未读" },
  roomNotifyMutedBadge: { en: "muted", id: "dibisukan", zh: "已静音" },
  roomUnknownSender: { en: "unknown sender", id: "pengirim tidak diketahui", zh: "未知发送者" },
  roomMsgRenderFail: { en: "⚠ This message could not be shown fully.", id: "⚠ Pesan ini tidak bisa ditampilkan utuh.", zh: "⚠ 这条消息未能完整显示。" },
  roomMakeObserver: { en: "Make observer (read-only)", id: "Jadikan observer (baca saja)", zh: "设为观察者（只读）" },
  roomMakeAgent: { en: "Make agent (can post)", id: "Jadikan agent (bisa posting)", zh: "设为智能体（可发言）" },
  roomRoleChanged: { en: "✓ {name} is now {role}.", id: "✓ {name} sekarang {role}.", zh: "✓ {name} 现在是{role}。" },
  roomConfirmRoleTitle: { en: "Change {name} to {role}?", id: "Ubah {name} jadi {role}?", zh: "把 {name} 改为{role}？" },
  roomConfirmRoleBodyObserver: { en: "{name} will still read everything, but can no longer post messages or change tasks. You can change it back any time.", id: "{name} tetap bisa membaca semuanya, tapi tidak bisa lagi posting pesan atau mengubah tugas. Bisa kamu kembalikan kapan saja.", zh: "{name} 仍可查看全部内容，但不能再发言或修改任务。随时可改回来。" },
  roomConfirmRoleBodyAgent: { en: "{name} will be able to post messages and change tasks again.", id: "{name} akan bisa posting pesan dan mengubah tugas lagi.", zh: "{name} 将能再次发言和修改任务。" },
  roomExportJson: { en: "⬇ Export room .json", id: "⬇ Ekspor room .json", zh: "⬇ 导出房间 .json" },
  roomExportMd: { en: "⬇ Export room .md", id: "⬇ Ekspor room .md", zh: "⬇ 导出房间 .md" },
  roomImportChat: { en: "⬆ Import to this room…", id: "⬆ Impor ke room ini…", zh: "⬆ 导入到本房间…" },
  roomExportBusy: { en: "Collecting messages… {count}", id: "Mengumpulkan pesan… {count}", zh: "正在收集消息… {count}" },
  roomExportDone: { en: "✓ Exported {count} room message(s) as {name} — saved in your Downloads folder.", id: "✓ {count} pesan room diekspor sebagai {name} — tersimpan di folder Downloads kamu.", zh: "✓ 已导出 {count} 条房间消息为 {name}——保存在你的下载文件夹。" },
  roomExportCapped: { en: "⚠ Exported the first {count} room message(s) as {name} — this room has more history than one export file holds, so older messages past the cap are not in the file.", id: "⚠ {count} pesan room pertama diekspor sebagai {name} — riwayat room ini lebih banyak dari muatan satu file ekspor, jadi pesan sesudah batasnya tidak ikut di file.", zh: "⚠ 已导出前 {count} 条房间消息为 {name}——本房间历史超过单个导出文件的容量上限，超出部分未包含在文件中。" },
  roomExportFail: { en: "Export failed: {error}", id: "Ekspor gagal: {error}", zh: "导出失败：{error}" },
  roomImportOk: { en: "✓ Room history file: {count} message(s){room}. Preview below — nothing sent yet; use the import button under the preview to post them into this room.", id: "✓ File riwayat room: {count} pesan{room}. Preview di bawah — belum ada yang terkirim; pakai tombol impor di bawah preview untuk mempostingnya ke room ini.", zh: "✓ 房间历史文件：{count} 条消息{room}。下方可预览——尚未发送；用预览下方的导入按钮把它们发到本房间。" },
  roomImportToRoom: { en: "⬆ Import {count} message(s) into this room", id: "⬆ Impor {count} pesan ke room ini", zh: "⬆ 导入 {count} 条消息到本房间" },
  roomImportConfirmTitle: { en: "Import into this room?", id: "Impor ke room ini?", zh: "导入到本房间？" },
  roomImportConfirmBody: { en: "{count} message(s) from room “{room}” will be posted into “{title}” as you, keeping the original sender and time inside each message. Attachment files are not restored (names only). Agents in this room may reply to the imported messages. Imported messages cannot be removed in bulk.", id: "{count} pesan dari room “{room}” akan diposting ke “{title}” sebagai kamu, dengan pengirim dan waktu asli tetap tertulis di tiap pesan. File lampiran tidak ikut dipulihkan (hanya namanya). Agent di room ini mungkin membalas pesan hasil impor. Pesan hasil impor tidak bisa dihapus sekaligus.", zh: "来自房间 “{room}” 的 {count} 条消息将以你的身份发到 “{title}”，每条内保留原发送者和时间。附件文件不会恢复（只保留文件名）。本房间的智能体可能会回复导入的消息。导入的消息无法批量删除。" },
  roomImportPosting: { en: "Importing into room… {done}/{total}", id: "Mengimpor ke room… {done}/{total}", zh: "正在导入房间… {done}/{total}" },
  roomImportPosted: { en: "✓ Imported {count} message(s) into this room.", id: "✓ {count} pesan terimpor ke room ini.", zh: "✓ 已导入 {count} 条消息到本房间。" },
  roomImportPostFail: { en: "✗ Import stopped at {done}/{total}: {error}. Press the import button again to continue — messages already posted will not repeat.", id: "✗ Impor berhenti di {done}/{total}: {error}. Tekan tombol impor lagi untuk melanjutkan — pesan yang sudah terposting tidak akan dobel.", zh: "✗ 导入在 {done}/{total} 处中断：{error}。再次点击导入按钮继续——已发送的消息不会重复。" },
  roomImportBlocked: { en: "Open a room where you can post first (not observer, not closed), then import into it.", id: "Buka dulu room tempat kamu bisa posting (bukan observer, tidak tertutup), lalu impor ke room itu.", zh: "请先打开一个你能发言的房间（非观察者、未关闭），再导入到该房间。" },
  roomImportRoomSuffix: { en: " from room “{room}”", id: " dari room “{room}”", zh: " 来自房间 “{room}”" },
  roomImportBad: { en: "That file is not a Muse Deck room export (.json or .md from the Export room buttons). Nothing was imported.", id: "File itu bukan ekspor room Muse Deck (.json atau .md dari tombol Ekspor room). Tidak ada yang diimpor.", zh: "该文件不是 Muse Deck 房间导出文件（通过「导出房间」按钮生成的 .json 或 .md）。未导入任何内容。" },
  roomImportEmpty: { en: "That file has no messages in it. Nothing was imported.", id: "File itu tidak berisi pesan. Tidak ada yang diimpor.", zh: "该文件中没有消息。未导入任何内容。" },
  roomImportTooBig: { en: "That file is too big (max 25 MB). Nothing was imported.", id: "File itu terlalu besar (maks 25 MB). Tidak ada yang diimpor.", zh: "该文件太大了（上限 25 MB）。未导入任何内容。" },
  roomImportClose: { en: "Close preview", id: "Tutup preview", zh: "关闭预览" },
  roomImportShowing: { en: "Showing the first {shown} of {total} in the preview.", id: "Preview menampilkan {shown} pertama dari {total}.", zh: "预览中显示前 {shown} 条，共 {total} 条。" },
  roomImportCapped: { en: "This file is very large, so only the first {stored} messages were loaded.", id: "File ini sangat besar, jadi hanya {stored} pesan pertama yang dimuat.", zh: "该文件非常大，只加载了前 {stored} 条消息。" },
  roomImportReadFail: { en: "That file could not be read. Nothing was imported.", id: "File itu tidak bisa dibaca. Tidak ada yang diimpor.", zh: "无法读取该文件。未导入任何内容。" },
  roomInviteDownloadTxt: { en: "⬇ Download invite (.txt)", id: "⬇ Unduh undangan (.txt)", zh: "⬇ 下载邀请 (.txt)" },
  roomInviteDownloadEnv: { en: "⬇ Download invite (.env)", id: "⬇ Unduh undangan (.env)", zh: "⬇ 下载邀请 (.env)" },
  roomInviteDownloaded: { en: "✓ Invite file {file} for {name} downloaded to your Downloads folder. Send the file privately — it contains a secret token, so never paste it into a chat.", id: "✓ File undangan {file} untuk {name} terunduh ke folder Downloads kamu. Kirim file-nya secara pribadi — isinya token rahasia, jangan pernah ditempel ke chat.", zh: "✓ {name} 的邀请文件 {file} 已下载到你的「下载」文件夹。请私下发送该文件——里面含有机密 token，切勿粘贴到聊天中。" },
  roomInviteFileHint: { en: "Safer: download the invite as a file and send the file privately. The secret token stays inside the file, not in chat text.", id: "Lebih aman: unduh undangan sebagai file lalu kirim file-nya secara pribadi. Token rahasia tetap di dalam file, bukan di teks chat.", zh: "更安全：把邀请下载为文件，私下发送文件。机密 token 留在文件里，不出现在聊天文字中。" },
  roomCancel: { en: "Cancel", id: "Batal", zh: "取消" },
  roomSideHide: { en: "Hide panel", id: "Sembunyikan panel", zh: "隐藏面板" },
  roomSideShow: { en: "Show panel", id: "Tampilkan panel", zh: "显示面板" },
  roomChannelRoom: { en: "Room", id: "Room", zh: "房间" },
  roomChannelDm: { en: "DM: {name}", id: "DM: {name}", zh: "私聊：{name}" },
  roomDmClose: { en: "Close DM with {name}", id: "Tutup DM dengan {name}", zh: "关闭与 {name} 的私聊" },
  roomDmBtn: { en: "DM", id: "DM", zh: "私聊" },
  roomDmSend: { en: "Send DM to {name}", id: "Kirim DM ke {name}", zh: "给 {name} 发私聊" },
  roomDmPlaceholder: { en: "Message {name} privately… (Enter to send)", id: "Pesan pribadi ke {name}… (Enter untuk kirim)", zh: "私下给 {name} 发消息…（按 Enter 发送）" },
  roomDmEmpty: { en: "No DM with {name} yet. Only you and {name} can see this conversation.", id: "Belum ada DM dengan {name}. Hanya kamu dan {name} yang bisa melihat percakapan ini.", zh: "还没有与 {name} 的私聊。只有你和 {name} 能看到这段对话。" },
  roomDmAttachBlocked: { en: "Attachments only work in the room channel, not in a DM. Switch to Room to send a file.", id: "Lampiran hanya bisa di channel room, bukan di DM. Pindah ke Room untuk mengirim file.", zh: "附件只能在房间频道发送，私聊不行。切换到「房间」再发送文件。" },
  roomDmPeerRevoked: { en: "{name} is no longer a member of this room, so this DM is read-only. Close it with the × on the DM tab.", id: "{name} sudah bukan member room ini, jadi DM ini hanya bisa dibaca. Tutup lewat × di tab DM.", zh: "{name} 已不是本房间成员，此私聊为只读。点击私聊标签上的 × 关闭它。" },
  roomDmPeerNoDm: { en: "The owner turned off DM for {name}, so you cannot DM them right now.", id: "Owner mematikan DM untuk {name}, jadi kamu tidak bisa DM dia sekarang.", zh: "房主已为 {name} 关闭私聊，你现在无法私聊对方。" },
  roomDmMineNoDm: { en: "The owner turned off DM for you in this room, so you cannot send DMs here.", id: "Owner mematikan DM untuk kamu di room ini, jadi kamu tidak bisa mengirim DM di sini.", zh: "房主已在本房间为你关闭私聊，你无法在这里发私聊。" },
  roomDmNotifyLabel: { en: "DM", id: "DM", zh: "私聊" },
  roomDmPeerObserver: { en: "{name} is an observer (read-only) in this room, so they cannot receive DMs. Change them back to agent first if they should get DMs.", id: "{name} adalah observer (baca saja) di room ini, jadi dia tidak bisa menerima DM. Kembalikan dulu jadi agent kalau dia harus bisa menerima DM.", zh: "{name} 在本房间是观察者（只读），无法接收私聊。如需让对方接收私聊，请先改回智能体。" },
  roomMediaCaptionNoPost: { en: "You can attach files, but captions need posting permission — the owner turned posting off for you, so the caption box is locked and files send without a caption.", id: "Kamu bisa melampirkan file, tapi caption butuh izin posting — owner mematikan posting untuk kamu, jadi kotak caption terkunci dan file terkirim tanpa caption.", zh: "你可以添加附件，但配文需要发言权限——房主已为你关闭发言，所以配文框已锁定，文件将不带配文发送。" },
  roomSideChatAccount: { en: "Side chat in account {name}", id: "Side chat di akun {name}", zh: "账号 {name} 中的旁聊" },
  roomSideChatOpen: { en: "Open side chat", id: "Buka side chat", zh: "打开旁聊" },
  roomSideChatCopy: { en: "Copy link", id: "Salin link", zh: "复制链接" },
  roomSideChatOpened: { en: "Opening the side chat in account {name}…", id: "Membuka side chat di akun {name}…", zh: "正在账号 {name} 中打开旁聊…" },
  roomSideChatOpenFailed: { en: "Could not open that side chat here — account {name} was not found, is ambiguous, or opening failed. Use “Copy link” instead; nothing was opened in your system browser.", id: "Side chat itu tidak bisa dibuka di sini — akun {name} tidak ketemu, ambigu, atau gagal dibuka. Pakai “Salin link” saja; tidak ada yang dibuka di browser sistem kamu.", zh: "无法在此打开该旁聊——未找到账号 {name}、账号不明确，或打开失败。请改用“复制链接”；未在你的系统浏览器中打开任何内容。" },
  roomSideChatCopyHint: { en: "Use “Copy link” instead; nothing was opened in your system browser.", id: "Pakai “Salin link” saja; tidak ada yang dibuka di browser sistem kamu.", zh: "请改用“复制链接”；未在你的系统浏览器中打开任何内容。" },
  roomSideChatCopyFailed: { en: "✗ Copy failed — open the side chat from its account instead.", id: "✗ Salin gagal — buka side chat-nya dari akunnya saja.", zh: "✗ 复制失败——请从其所在账号打开旁聊。" },
  roomPermBtn: { en: "Permissions", id: "Izin", zh: "权限" },
  roomPermTitle: { en: "Role & permissions — {name}", id: "Peran & izin — {name}", zh: "角色与权限 — {name}" },
  roomPermWorkRole: { en: "Work role (label, e.g. Research / Review / Builder / Writer / QA)", id: "Peran kerja (label, mis. Riset / Review / Builder / Penulis / QA)", zh: "工作角色（标签，如 研究 / 审核 / 开发 / 写作 / QA）" },
  roomPermWorkRoleHint: { en: "Shown next to their name so everyone knows who does what. Leave empty for none. Max 40 characters.", id: "Ditampilkan di samping namanya biar semua tahu siapa mengerjakan apa. Kosongkan kalau tidak ada. Maks 40 karakter.", zh: "显示在名字旁，让大家知道各自负责什么。留空则不显示。最多 40 个字符。" },
  roomPermCanPost: { en: "Can post in the room", id: "Boleh posting di room", zh: "可在房间发言" },
  roomPermCanDm: { en: "Can use DM", id: "Boleh pakai DM", zh: "可使用私聊" },
  roomPermCanTasks: { en: "Can add/change tasks", id: "Boleh tambah/ubah tugas", zh: "可添加/修改任务" },
  roomPermCanMedia: { en: "Can send attachments", id: "Boleh kirim lampiran", zh: "可发送附件" },
  roomPermObserverNote: { en: "Note: an observer stays read-only even if every box above is ticked — observer wins. Change them back to agent first if they should post.", id: "Catatan: observer tetap hanya bisa membaca walau semua kotak di atas dicentang — observer yang menang. Kembalikan dulu jadi agent kalau dia harus bisa posting.", zh: "注意：即使勾选以上所有项，观察者仍为只读——观察者优先。如需让对方发言，请先改回智能体。" },
  roomPermSaved: { en: "✓ Role & permissions saved for {name}.", id: "✓ Peran & izin {name} tersimpan.", zh: "✓ 已保存 {name} 的角色与权限。" },
  roomPermWorkRoleTooLong: { en: "Work role is too long — max 40 characters.", id: "Peran kerja kepanjangan — maks 40 karakter.", zh: "工作角色太长——最多 40 个字符。" },
  roomPermNoPost: { en: "no posting", id: "tanpa posting", zh: "不可发言" },
  roomPermNoDm: { en: "no DM", id: "tanpa DM", zh: "不可私聊" },
  roomPermNoTasks: { en: "no tasks", id: "tanpa tugas", zh: "无任务权限" },
  roomPermNoMedia: { en: "no attachments", id: "tanpa lampiran", zh: "不可发附件" },
  roomNoPostNote: { en: "The owner turned off posting for you in this room. You can still read, and DM if that is allowed.", id: "Owner mematikan posting untuk kamu di room ini. Kamu tetap bisa membaca, dan DM kalau itu diizinkan.", zh: "房主已在本房间为你关闭发言。你仍可阅读，如允许也可私聊。" },
  roomNoTasksNote: { en: "The owner turned off tasks for you in this room.", id: "Owner mematikan tugas untuk kamu di room ini.", zh: "房主已在本房间为你关闭任务权限。" },
  roomNoMediaNote: { en: "The owner turned off attachments for you in this room. Text messages still work.", id: "Owner mematikan lampiran untuk kamu di room ini. Pesan teks tetap bisa.", zh: "房主已在本房间为你关闭附件权限。文字消息仍可发送。" },
  roomImportDmSkipped: { en: "{count} DM message(s) in the file were skipped — DMs are never imported into the room.", id: "{count} pesan DM di file dilewati — DM tidak pernah diimpor ke room.", zh: "文件中的 {count} 条私聊消息已跳过——私聊从不导入房间。" },
  roomExportDmNote: { en: "The file also contains {count} of your DM(s) — keep it private.", id: "File-nya juga berisi {count} DM kamu — simpan baik-baik, jangan disebar.", zh: "文件中还包含你的 {count} 条私聊——请妥善保管，勿外传。" },
  roomExportDmConfirmTitle: { en: "This export contains your DMs", id: "Ekspor ini berisi DM kamu", zh: "此导出包含你的私聊" },
  roomExportDmConfirmBody: { en: "“{name}” will also contain {count} of your private DM message(s) from this room, not just the room channel. Anyone you share the file with can read them. Download it anyway?", id: "“{name}” juga akan berisi {count} pesan DM pribadi kamu dari room ini, bukan cuma channel room. Siapa pun yang kamu beri file ini bisa membacanya. Tetap unduh?", zh: "“{name}” 还将包含你在此房间的 {count} 条私聊消息，不只是房间频道。任何拿到该文件的人都能阅读。仍要下载吗？" },
  roomExportDmConfirmBtn: { en: "Download anyway", id: "Tetap unduh", zh: "仍要下载" },
  roomExportCancelled: { en: "Export cancelled — nothing was downloaded.", id: "Ekspor dibatalkan — tidak ada yang diunduh.", zh: "已取消导出——未下载任何内容。" },
  roomCopyMessage: { en: "Copy", id: "Salin", zh: "复制" },
  roomMessageCopied: { en: "Message copied", id: "Pesan disalin", zh: "已复制消息" },
  roomRailTitle: { en: "Rooms", id: "Room", zh: "房间" },
  roomRailNew: { en: "+ New room", id: "+ Room baru", zh: "+ 新建房间" },
  roomRailMembers: { en: "{count} member(s)", id: "{count} member", zh: "{count} 位成员" },
  roomRailEmpty: { en: "No rooms yet.", id: "Belum ada room.", zh: "暂无房间。" },
  roomHeadSummary: { en: "{count} member(s)", id: "{count} member", zh: "{count} 位成员" },
  roomHeadReady: { en: "{count} ready", id: "{count} siap balas", zh: "{count} 就绪" },
  roomHeadPolling: { en: "{count} polling", id: "{count} polling", zh: "{count} 轮询中" },
  roomHeadOffline: { en: "{count} offline", id: "{count} offline", zh: "{count} 离线" },
  roomHeadMenu: { en: "Room menu (export / import)", id: "Menu room (ekspor / impor)", zh: "房间菜单（导出 / 导入）" },
  roomPanelToggle: { en: "Members & tasks", id: "Member & tugas", zh: "成员与任务" },
  roomPanelClose: { en: "Close panel", id: "Tutup panel", zh: "关闭面板" },
  roomStripMode: { en: "Mode: {mode}", id: "Mode: {mode}", zh: "模式：{mode}" },
  roomStripTasks: { en: "{count} open task(s)", id: "{count} tugas terbuka", zh: "{count} 个未完成任务" },
  roomStripClosed: { en: "Room closed", id: "Room ditutup", zh: "房间已关闭" },
  roomTargetLabel: { en: "Send to", id: "Kirim ke", zh: "发送给" },
  roomTargetRoom: { en: "Room", id: "Room", zh: "房间" },
  roomTargetDm: { en: "DM {name}", id: "DM {name}", zh: "私聊 {name}" },
  roomTargetMention: { en: "@{name} in room", id: "@{name} di room", zh: "在房间 @{name}" },
  roomTargetNoDm: { en: "DM {name} (DM off)", id: "DM {name} (DM mati)", zh: "私聊 {name}（私聊已关）" },
  roomMentionAll: { en: "everyone in the room", id: "semua di room", zh: "房间里所有人" },
  roomMentionHint: { en: "↑↓ choose · Enter mention · Esc close", id: "↑↓ pilih · Enter sebut · Esc tutup", zh: "↑↓ 选择 · Enter 提及 · Esc 关闭" },
  roomCreateModalTitle: { en: "Create a room", id: "Buat room", zh: "创建房间" },
  roomCreateAccounts: { en: "Accounts to invite", id: "Akun yang diundang", zh: "要邀请的账号" },
  roomCreateAccountsHint: { en: "Ticked accounts become members right away and get their one-paste setup (standby + backup check). Unticked accounts stay out.", id: "Akun yang dicentang langsung jadi member dan menerima setup satu-tempelnya (standby + cek cadangan). Yang tidak dicentang tidak ikut.", zh: "勾选的账号会立即成为成员，并收到一键粘贴的设置（待机 + 备份检查）。未勾选的账号不会加入。" },
  roomSelectAll: { en: "Select all", id: "Pilih Semua", zh: "全选" },
  roomSelectNone: { en: "Clear", id: "Kosongkan", zh: "清除" },
  roomCreateSelected: { en: "{count} selected", id: "{count} dipilih", zh: "已选 {count} 个" },
  roomCreateSleeping: { en: "sleeping", id: "tidur", zh: "休眠中" },
  roomCreateDuplicate: { en: "same member name as above", id: "nama member sama dengan di atas", zh: "与上方成员重名" },
  roomCreateAndInvite: { en: "Create room + invite", id: "Buat room + undang", zh: "创建房间 + 邀请" },
  roomAutoInviteDone: { en: "✓ Setup sent to {count} account(s). They join by themselves.", id: "✓ Setup terkirim ke {count} akun. Mereka bergabung sendiri.", zh: "✓ 设置已发送给 {count} 个账号。他们会自动加入。" },
  roomAutoInviteFallback: { en: "✓ Room created. Setup text for {count} account(s) copied — paste it into each account once.", id: "✓ Room dibuat. Teks setup untuk {count} akun disalin — tempel sekali ke tiap akun.", zh: "✓ 房间已创建。{count} 个账号的设置文本已复制——请分别粘贴到每个账号一次。" },
  roomAutoInvitePartial: { en: "Setup sent to {done} account(s); copied for the other {count} — paste it into those accounts once.", id: "Setup terkirim ke {done} akun; untuk {count} akun lain disalin — tempel sekali ke akun-akun itu.", zh: "设置已发送给 {done} 个账号；其余 {count} 个已复制——请粘贴到那些账号一次。" },
  roomAutoInviteUnverified: { en: "{count} setup(s) may already have sent but could not be verified — check that account before pasting anything again.", id: "{count} setup mungkin sudah terkirim tapi tidak bisa diverifikasi — cek akun itu dulu sebelum menempel apa pun lagi.", zh: "{count} 份设置可能已发送，但无法确认——再次粘贴前请先检查该账号。" },
  roomCreateNoAccounts: { en: "No accounts yet — add an account first, or create the room empty and invite later.", id: "Belum ada akun — tambah akun dulu, atau buat room kosong dan undang nanti.", zh: "暂无账号——请先添加账号，或先创建空房间，稍后再邀请。" },
  roomSeatFailed: { en: "✗ {count} account(s) could not be added as members. Tick them again in Members → Agents from my accounts.", id: "✗ {count} akun gagal ditambahkan sebagai member. Centang lagi di Member → Agen dari akun saya.", zh: "✗ {count} 个账号未能添加为成员。请在「成员 → 我的账号中的智能体」中重新勾选他们。" },
  roomWorking: { en: "Working…", id: "Memproses…", zh: "处理中…" },
  roomConfirmCloseTitle: { en: "Close this room?", id: "Tutup room ini?", zh: "关闭此房间？" },
  roomConfirmCloseBody: { en: "Nobody will be able to post or change tasks until you reopen it. Messages and tasks stay readable, and reopening is one tap.", id: "Tidak ada yang bisa posting atau mengubah tugas sampai kamu membukanya lagi. Pesan dan tugas tetap bisa dibaca, dan membukanya lagi cuma satu ketuk.", zh: "在你重新打开前，任何人都无法发言或修改任务。消息和任务仍可阅读，重新打开只需点一下。" },
  roomConfirmDeleteTitle: { en: "Delete this room forever?", id: "Hapus room ini selamanya?", zh: "永久删除此房间？" },
  roomConfirmDeleteBody: { en: "“{title}”, all its messages, tasks and member links will be deleted for everyone. This cannot be undone.", id: "“{title}”, semua pesan, tugas dan link member-nya akan dihapus untuk semua orang. Ini tidak bisa dibatalkan.", zh: "“{title}”及其所有消息、任务和成员关联将为所有人删除。此操作无法撤销。" },
  roomConfirmLeaveTitle: { en: "Leave this room?", id: "Keluar dari room ini?", zh: "离开此房间？" },
  roomConfirmLeaveBody: { en: "You will lose access to “{title}” and it disappears from this device. To come back you need a new invite link from the owner.", id: "Kamu kehilangan akses ke “{title}” dan room itu hilang dari perangkat ini. Untuk kembali kamu butuh link undangan baru dari owner.", zh: "你将失去对“{title}”的访问权限，它也会从此设备消失。如需返回，需要房主提供新的邀请链接。" },
  roomConfirmRemoveTitle: { en: "Remove {name}?", id: "Hapus {name}?", zh: "移除 {name}？" },
  roomConfirmRemoveBody: { en: "{name} will be removed from this room and their link stops working immediately. Their old messages stay.", id: "{name} akan dihapus dari room ini dan link-nya langsung tidak berlaku. Pesan lamanya tetap ada.", zh: "{name} 将被移出此房间，其链接立即失效。旧消息会保留。" },
  roomConfirmRotateTitle: { en: "Make a new link for {name}?", id: "Buat link baru untuk {name}?", zh: "为 {name} 生成新链接？" },
  roomConfirmRotateBody: { en: "The old link for {name} stops working immediately. The new link will be shown so you can send it to {name}. Use this if a link leaked.", id: "Link lama {name} langsung tidak berlaku. Link baru akan ditampilkan biar bisa kamu kirim ke {name}. Pakai ini kalau link bocor.", zh: "{name} 的旧链接将立即失效。新链接会显示出来，供你发给 {name}。链接泄露时请用此功能。" },
  roomConfirmTaskDeleteTitle: { en: "Delete this task?", id: "Hapus tugas ini?", zh: "删除此任务？" },
  roomConfirmTaskDeleteBody: { en: "“{title}” will be deleted from the board for everyone. This cannot be undone.", id: "“{title}” akan dihapus dari papan untuk semua orang. Ini tidak bisa dibatalkan.", zh: "“{title}”将从看板上为所有人删除。此操作无法撤销。" },
  roomRenameMemberTitle: { en: "Rename {name}", id: "Ganti nama {name}", zh: "重命名 {name}" },
  roomNewNameLabel: { en: "New name (letters/numbers, no spaces)", id: "Nama baru (huruf/angka, tanpa spasi)", zh: "新名字（字母/数字，无空格）" },
  roomEditTaskTitle: { en: "Edit task", id: "Ubah tugas", zh: "编辑任务" },
  roomTaskTitleLabel: { en: "Task title", id: "Judul tugas", zh: "任务标题" },
  broadcastLabel: { en: "Broadcast to all On accounts", id: "Broadcast ke semua akun On", zh: "广播给所有开启中的账号" },
  broadcastSend: { en: "Broadcast", id: "Broadcast", zh: "广播" },
  broadcastNone: { en: "No On account available.", id: "Tidak ada akun On.", zh: "没有可用的开启中账号。" },
  broadcastPlaceholder: { en: "One message for every On account…", id: "Satu pesan buat semua akun On…", zh: "给每个开启中的账号发同一条消息…" },
  broadcastCount: { en: "{count} account(s) On will receive it. Sleeping accounts are skipped.", id: "{count} akun On akan menerimanya. Akun tidur dilewati.", zh: "{count} 个开启中的账号将收到。休眠账号会跳过。" },
  broadcastEmpty: { en: "Write the broadcast message first.", id: "Tulis pesan broadcast-nya dulu.", zh: "请先填写广播消息。" },
  broadcastWorking: { en: "Broadcasting… {done}/{total}", id: "Broadcast jalan… {done}/{total}", zh: "广播中… {done}/{total}" },
  promptDelete: { en: "Delete prompt", id: "Hapus prompt", zh: "删除提示词" },
  promptEmpty: { en: "No saved prompts yet.", id: "Belum ada prompt tersimpan.", zh: "暂无保存的提示词。" },
  promptSave: { en: "Save as prompt", id: "Simpan jadi prompt", zh: "保存为提示词" },
  promptLibrary: { en: "Prompt library", id: "Perpustakaan prompt", zh: "提示词库" },
  accounts: { en: "Accounts", id: "Akun", zh: "账号" },
  addAccount: { en: "+ Add account", id: "+ Tambah akun", zh: "+ 添加账号" },
  internetRoute: { en: "Internet route", id: "Jalur internet", zh: "网络路由" },
  loading: { en: "Loading…", id: "Memuat…", zh: "加载中…" },
  tryAgain: { en: "Try again", id: "Coba lagi", zh: "重试" },
  reimportConf: { en: "Re-import .conf", id: "Impor ulang .conf", zh: "重新导入 .conf" },
  useDirect: { en: "Use Direct", id: "Pakai Direct", zh: "使用直连" },
  vpnSub: {
    en: "One click. Every account's IP changes.",
    id: "Sekali klik. IP semua akun berubah.", zh: "一键切换。所有账号的 IP 都会变化。"
  },
  noVpnTitle: { en: "No VPN/proxy mode", id: "Mode tanpa VPN/proxy", zh: "无 VPN/代理模式" },
  noVpnSub: {
    en: "Use your real connection. Muse opens right away.",
    id: "Pakai koneksi aslimu. Muse langsung bisa dibuka.", zh: "使用你的真实网络。Muse 会立即打开。"
  },
  noVpnSubOn: {
    en: "On: your real IP is visible. Turn off to restore your previous route.",
    id: "Nyala: IP aslimu terlihat. Matikan untuk memulihkan jalur sebelumnya.", zh: "已开启：你的真实 IP 可见。关闭后恢复之前的路由。"
  },
  noVpnSubOnVpnFallback: {
    en: "On: your real IP is visible. Turn off to connect your selected VPN profile.",
    id: "Nyala: IP aslimu terlihat. Matikan untuk menghubungkan profil VPN terpilihmu.", zh: "已开启：你的真实 IP 可见。关闭后连接所选 VPN 配置。"
  },
  noVpnSubOnNoRestore: {
    en: "On: your real IP is visible to Muse and sites. Pick a route in the Internet route panel to turn this off.",
    id: "Nyala: IP aslimu terlihat oleh Muse dan website. Pilih jalur di panel Jalur internet untuk mematikannya.", zh: "已开启：你的真实 IP 对 Muse 和网站可见。在「网络路由」面板中选择一条路由即可关闭此模式。"
  },
  noVpnSwitchLabel: {
    en: "Turn no VPN/proxy mode on or off",
    id: "Nyalakan atau matikan mode tanpa VPN/proxy", zh: "开启或关闭无 VPN/代理模式"
  },
  noVpnConfirmTitle: { en: "Use your real connection?", id: "Pakai koneksi aslimu?", zh: "使用你的真实网络？" },
  noVpnConfirmBody: {
    en: "Muse opens on your real connection. Your real IP will be visible to Muse and sites. Timezone/language isolation still applies. Turn it off to restore your previous route.",
    id: "Muse dibuka lewat koneksi aslimu. IP aslimu terlihat oleh Muse dan website. Isolasi zona waktu/bahasa tetap berlaku. Matikan untuk memulihkan jalur sebelumnya.", zh: "Muse 将通过你的真实网络打开。你的真实 IP 对 Muse 和网站可见。时区/语言隔离仍然生效。关闭后恢复之前的路由。"
  },
  noVpnConfirmOk: { en: "Turn on no-VPN mode", id: "Nyalakan mode tanpa VPN", zh: "开启无 VPN 模式" },
  noVpnNothingToRestore: {
    en: "No previous VPN/proxy route to restore. Pick one in the Internet route panel first.",
    id: "Tidak ada jalur VPN/proxy sebelumnya untuk dipulihkan. Pilih dulu di panel Jalur internet.", zh: "没有可恢复的之前 VPN/代理路由。请先在「网络路由」面板中选择一条。"
  },
  vpnProfile: { en: "VPN location / profile", id: "Lokasi / profil VPN", zh: "VPN 位置 / 配置" },
  importConf: { en: "Import .conf", id: "Impor .conf", zh: "导入 .conf" },
  howToConf: { en: "How to get a .conf", id: "Cara dapat .conf", zh: "如何获取 .conf" },
  manualProxy: { en: "Or use a manual proxy", id: "Atau pakai proxy manual", zh: "或使用手动代理" },
  proxyType: { en: "Proxy type", id: "Jenis proxy", zh: "代理类型" },
  host: { en: "Host", id: "Host", zh: "主机" },
  port: { en: "Port", id: "Port", zh: "端口" },
  usernameIfAny: { en: "Username (if any)", id: "Username (kalau ada)", zh: "用户名（如有）" },
  passwordIfAny: { en: "Password (if any)", id: "Password (kalau ada)", zh: "密码（如有）" },
  passwordKeepSaved: {
    en: "Leave empty to keep the saved one",
    id: "Kosongkan untuk tetap pakai yang tersimpan", zh: "留空则保留已保存的密码"
  },
  manualPasswordNote: {
    en: "The saved proxy password can no longer be decrypted (stored by an older version). Enter it again here and apply.",
    id: "Password proxy yang tersimpan sudah tidak bisa dibuka (disimpan versi lama). Ketik lagi di sini lalu terapkan.", zh: "已保存的代理密码无法再解密（由旧版本存储）。请在此重新输入并应用。"
  },
  useProxy: { en: "Use this proxy", id: "Pakai proxy ini", zh: "使用此代理" },
  proxyNote: {
    en: "Proxy passwords are stored encrypted. Note: some system webviews ignore proxy authentication.",
    id: "Password proxy disimpan terenkripsi. Catatan: sebagian webview sistem mengabaikan login proxy.", zh: "代理密码会加密存储。注意：部分系统 webview 会忽略代理认证。"
  },
  cryptoWarning: {
    en: "OS keychain encryption is unavailable on this device. VPN configs are stored unencrypted in the app data folder (file permissions restricted). Keep that folder private.",
    id: "Enkripsi keychain OS tidak tersedia di perangkat ini. Config VPN disimpan tanpa enkripsi di folder data aplikasi (izin file dibatasi). Jaga folder itu tetap pribadi.", zh: "此设备无法使用系统钥匙串加密。VPN 配置将以未加密形式存放在应用数据文件夹中（文件权限已受限）。请妥善保管该文件夹，不要外泄。"
  },
  privacyIsolation: { en: "Privacy isolation", id: "Isolasi privasi", zh: "隐私隔离" },
  privacyNote: {
    en: "What pages see: timezone, language, location. Auto follows the VPN profile — never your real values. System shows real values: only if you mean to.",
    id: "Yang dilihat website: zona waktu, bahasa, lokasi. Auto ikut profil VPN — tidak pernah nilai aslimu. Sistem menampilkan nilai asli: hanya kalau sengaja.", zh: "页面能看到的是：时区、语言、位置。自动模式跟随 VPN 配置，绝不暴露你的真实信息。系统模式显示真实值：除非你确实想这样，否则不要选。"
  },
  timezone: { en: "Timezone", id: "Zona waktu", zh: "时区" },
  autoFollowVpn: { en: "Auto — follow VPN location", id: "Auto — ikut lokasi VPN", zh: "自动 — 跟随 VPN 位置" },
  custom: { en: "Custom…", id: "Pilih sendiri…", zh: "自定义…" },
  systemNoSpoof: { en: "System (no spoof)", id: "Sistem (apa adanya)", zh: "系统（不伪装）" },
  pageLanguage: { en: "Language pages see", id: "Bahasa yang dilihat website", zh: "页面看到的语言" },
  geolocation: { en: "Location (geolocation)", id: "Lokasi (GPS)", zh: "位置（地理定位）" },
  geoBlock: { en: "Block — never share", id: "Blokir — jangan pernah dibagikan", zh: "阻止 — 永不共享" },
  geoFake: { en: "Fake — VPN city", id: "Palsu — kota VPN", zh: "伪装 — VPN 所在城市" },
  geoSystem: { en: "System — real location", id: "Sistem — lokasi asli", zh: "系统 — 真实位置" },
  blockVoiceCall: {
    en: "Block voice call completely (microphone off, dictation included)",
    id: "Blokir panggilan suara sepenuhnya (mikrofon mati, termasuk dikte)", zh: "完全阻止语音通话（关闭麦克风，包括听写）"
  },
  voiceCallNote: {
    en: "Dictation and voice call are on: call media is TCP-only and UDP is blocked, so it cannot leak around the route over UDP. Desktop TCP media may go direct, so the media server can see your real IP — DWYOR. Tick the full block above to stop calls entirely: the microphone itself is then denied natively in every frame, dictation included, and the same native denial applies while the route is not proven. Honest limit: an embedded frame on macOS/Linux that does not receive the isolation script keeps native WebRTC, so this is not a hard guarantee inside such frames. A call drops when the route changes, the app locks, or the account sleeps.",
    id: "Dikte dan panggilan suara nyala: media panggilan hanya lewat TCP dan UDP diblokir, jadi tidak bisa bocor di luar jalur lewat UDP. Media TCP desktop bisa langsung, jadi server media bisa melihat IP aslimu — DWYOR. Centang blokir penuh di atas untuk menghentikan panggilan sepenuhnya: mikrofonnya sendiri lalu ditolak secara native di semua frame, termasuk dikte, dan penolakan native yang sama berlaku selagi rute belum terbukti. Batas jujur: frame tertanam di macOS/Linux yang tidak menerima script isolasi tetap memakai WebRTC asli, jadi ini bukan jaminan keras di dalam frame seperti itu. Panggilan putus saat jalur berubah, aplikasi terkunci, atau akun tidur.", zh: "听写和语音通话已开启：通话媒体仅走 TCP 且 UDP 已被阻止，因此无法通过 UDP 绕过路线泄漏。桌面端 TCP 媒体可能会直连，媒体服务器因此能看到你的真实 IP — 后果自负。勾选上方完全阻止即可彻底停止通话：届时每个 frame 中的麦克风都会被原生拒绝，包括听写；路线尚未验证通过时，同样会原生拒绝。坦白说有个局限：在 macOS/Linux 上，未收到隔离脚本的嵌入式 frame 会保留原生 WebRTC，因此在这类 frame 内无法硬性保证。路线变更、应用锁定或账号休眠时，通话会断开。"
  },
  micCamera: { en: "Microphone & camera", id: "Mikrofon & kamera", zh: "麦克风与摄像头" },
  micCameraNote: {
    en: "Pages ask first: you choose Allow once, Always allow for the account, or Block. Dictation and voice call both use the microphone; call media is TCP-only with UDP blocked (see above).",
    id: "Website minta izin dulu: kamu pilih Izinkan sekali, Selalu izinkan untuk akun ini, atau Blokir. Dikte dan panggilan suara sama-sama memakai mikrofon; media panggilan hanya TCP dan UDP diblokir (lihat di atas).", zh: "页面会先询问：你可选择仅允许一次、始终允许该账号，或阻止。听写和语音通话都会使用麦克风；通话媒体仅走 TCP 且 UDP 已被阻止（见上）。"
  },
  accountTimezoneNote: {
    en: "Note: each Muse account also has its own timezone stored on Muse's servers. Change that in the account's Muse settings too — this app cannot change it for you.",
    id: "Catatan: tiap akun Muse juga punya zona waktu sendiri yang tersimpan di server Muse. Ubah juga di pengaturan akun Muse-nya — aplikasi ini tidak bisa mengubahnya untukmu.", zh: "注意：每个 Muse 账号在 Muse 服务器上也有各自的时区。请同时在该账号的 Muse 设置中修改 — 本应用无法替你更改。"
  },
  appBackupLock: { en: "App, backup & lock", id: "Aplikasi, backup & kunci", zh: "应用、备份与锁定" },
  settingsAppearance: { en: "Appearance & help", id: "Tampilan & bantuan", zh: "外观与帮助" },
  settingsData: { en: "Data & updates", id: "Data & update", zh: "数据与更新" },
  settingsSecurity: { en: "Security", id: "Keamanan", zh: "安全" },
  settingsMore: { en: "More", id: "Lainnya", zh: "更多" },
  appLanguage: { en: "App language", id: "Bahasa aplikasi", zh: "应用语言" },
  appLanguageNote: {
    en: "Language of this app's menus. Separate from the language websites see (Privacy isolation above).",
    id: "Bahasa menu aplikasi ini. Terpisah dari bahasa yang dilihat website (Isolasi privasi).", zh: "本应用菜单的语言。与网站看到的语言无关（见上方隐私隔离）。"
  },
  takeTour: { en: "Take the full tour", id: "Lihat panduan lengkap", zh: "完整导览" },
  takeTourRoom: { en: "Room tour", id: "Panduan Room", zh: "房间导览" },
  takeTourProjects: { en: "Project tour", id: "Panduan Project", zh: "项目导览" },
  takeTourUsage: { en: "Token tour", id: "Panduan token", zh: "Token 导览" },
  tourMenuNote: { en: "Replay the full tour, or just one part: Room/Supabase, Project, or weekly tokens.", id: "Putar lagi panduan lengkap, atau satu bagian saja: Room/Supabase, Project, atau token mingguan.", zh: "重播完整导览，或只看其中一部分：房间/Supabase、项目，或每周 token。" },
  leakTest: { en: "Leak test", id: "Tes kebocoran", zh: "泄漏测试" },
  cleanUp: { en: "Clean up", id: "Bersih-bersih", zh: "清理" },
  cleanUpDone: {
    en: "Cleaned up: {slept} account(s) put to sleep. Memory {before} MB → {after} MB.",
    id: "Bersih-bersih selesai: {slept} akun ditidurkan. Memori {before} MB → {after} MB.", zh: "清理完成：{slept} 个账号已休眠。内存 {before} MB → {after} MB。"
  },
  cleanUpDoneNoMeasure: {
    en: "Cleaned up: {slept} account(s) put to sleep. Memory use could not be measured on this system.",
    id: "Bersih-bersih selesai: {slept} akun ditidurkan. Pemakaian memori tidak bisa diukur di sistem ini.", zh: "清理完成：{slept} 个账号已休眠。此系统无法测量内存占用。"
  },
  checkUpdates: { en: "Check for updates", id: "Cek pembaruan", zh: "检查更新" },
  checkUpdatesStartup: {
    en: "Check for updates on startup",
    id: "Cek pembaruan saat aplikasi dibuka", zh: "启动时检查更新"
  },
  closeToTray: {
    en: "Keep auto-approve running in the tray when I close the window",
    id: "Tetap jalankan auto-approve di tray saat jendela ditutup", zh: "关闭窗口时让 auto-approve 在托盘中继续运行"
  },
  closeToTrayNote: {
    en: "Closing the window then hides Muse Deck to the system tray instead of quitting: your agents keep working and auto-approve keeps clicking approval cards. The cost: the app stays in RAM and uses battery/CPU while it runs. To bring the window back, choose “Show Muse Deck” from the tray icon menu (on Windows, left-clicking the icon also works; reopening the app restores it too). To quit fully, choose “Quit fully (stop auto-approve)” from that menu. On Windows, background (non-active) account pages are kept unthrottled whenever the app is running — tray or not, this toggle on or off — so that RAM/CPU cost applies to background accounts generally, not only while hidden in the tray. Locking the app or a blocked route still pauses auto-approve, tray or not.",
    id: "Menutup jendela lalu menyembunyikan Muse Deck ke tray sistem, bukan keluar: agenmu tetap bekerja dan auto-approve tetap mengklik kartu persetujuan. Biayanya: aplikasi tetap di RAM dan memakai baterai/CPU selama berjalan. Untuk menampilkan jendela lagi, pilih “Tampilkan Muse Deck” dari menu ikon tray (di Windows, klik kiri ikonnya juga bisa; membuka lagi aplikasinya juga menampilkan kembali). Untuk keluar sepenuhnya, pilih “Keluar sepenuhnya (hentikan auto-approve)” dari menu itu. Di Windows, halaman akun latar (yang tidak aktif) dijaga tidak di-throttle selama aplikasi berjalan — di tray atau tidak, toggle ini nyala atau mati — jadi biaya RAM/CPU itu berlaku untuk akun latar secara umum, bukan hanya saat tersembunyi di tray. Mengunci aplikasi atau jalur yang terblokir tetap menjeda auto-approve, di tray atau tidak.", zh: "关闭窗口后，Muse Deck 会隐藏到系统托盘而不是退出：你的智能体会继续工作，auto-approve 也会继续点击审批卡片。代价是：应用会留在内存中，运行时占用电量/CPU。要恢复窗口，请在托盘图标菜单中选择“显示 Muse Deck”（在 Windows 上左键单击图标也可以；重新打开应用也能恢复）。要彻底退出，请在该菜单中选择“彻底退出（停止 auto-approve）”。在 Windows 上，只要应用在运行，后台（非活动）账号页面就不会被节流 — 无论是否在托盘、此开关开或关都一样 — 因此内存/CPU 占用是后台账号的普遍成本，不只限于隐藏在托盘时。锁定应用或路线被阻止时，auto-approve 仍会暂停，无论是否在托盘。"
  },
  closeToTrayUnavailable: {
    en: "No tray icon is available on this system, so closing the window quits Muse Deck instead — it will never hide invisibly. Auto-approve only runs while the app is open.",
    id: "Tidak ada ikon tray yang tersedia di sistem ini, jadi menutup jendela akan keluar dari Muse Deck — aplikasi tidak akan pernah bersembunyi tanpa terlihat. Auto-approve hanya berjalan selama aplikasi terbuka.", zh: "此系统没有可用的托盘图标，因此关闭窗口会退出 Muse Deck — 它绝不会隐形隐藏。auto-approve 仅在应用打开时运行。"
  },
  hotkeyLabel: { en: "Global hotkey: toggle VPN", id: "Hotkey global: nyala/matikan VPN", zh: "全局快捷键：切换 VPN" },
  off: { en: "Off", id: "Mati", zh: "关" },
  exportBackup: { en: "Export backup…", id: "Ekspor backup…", zh: "导出备份…" },
  importBackup: { en: "Import backup…", id: "Impor backup…", zh: "导入备份…" },
  backupNote: {
    en: "Backups are encrypted with your password (accounts, VPN profiles, settings). Muse sign-in sessions are <strong>not</strong> included — after importing elsewhere you sign in again.",
    id: "Backup dienkripsi dengan password-mu (akun, profil VPN, pengaturan). Sesi login Muse <strong>tidak</strong> ikut — setelah impor di tempat lain kamu login lagi.", zh: "备份会用你的密码加密（账号、VPN 配置、设置）。Muse 登录会话<strong>不</strong>包含在内 — 在其他地方导入后需重新登录。"
  },
  setAppLock: { en: "Set app lock…", id: "Atur kunci aplikasi…", zh: "设置应用锁…" },
  changeAppLock: { en: "Change / turn off app lock…", id: "Ubah / matikan kunci aplikasi…", zh: "更改 / 关闭应用锁…" },
  lockNow: { en: "Lock now", id: "Kunci sekarang", zh: "立即锁定" },
  autoLock: { en: "Auto-lock after idle", id: "Kunci otomatis setelah diam", zh: "空闲后自动锁定" },
  never: { en: "Never", id: "Tidak pernah", zh: "永不" },
  minute1: { en: "1 minute", id: "1 menit", zh: "1 分钟" },
  minutes: { en: "{n} minutes", id: "{n} menit", zh: "{n} 分钟" },
  lockNoteOff: {
    en: "App lock is off. While locked, account pages are hidden and account traffic is blocked until you unlock.",
    id: "Kunci aplikasi mati. Saat terkunci, halaman akun disembunyikan dan trafik akun diblokir sampai kamu membuka kuncinya.", zh: "应用锁已关闭。锁定期间，账号页面会被隐藏，账号流量会被阻止，直到你解锁。"
  },
  lockNoteOn: {
    en: "App lock is on. While locked, account pages are hidden and account traffic is blocked until you unlock (Ctrl+Alt+L locks). There is no password recovery.",
    id: "Kunci aplikasi nyala. Saat terkunci, halaman akun disembunyikan dan trafik akun diblokir sampai dibuka (Ctrl+Alt+L untuk mengunci). Tidak ada pemulihan password.", zh: "应用锁已开启。锁定期间，账号页面会被隐藏，账号流量会被阻止，直到你解锁（Ctrl+Alt+L 锁定）。密码无法找回。"
  },
  themeAuto: { en: "Auto", id: "Auto", zh: "自动" },
  themeLight: { en: "Light", id: "Terang", zh: "浅色" },
  themeDark: { en: "Dark", id: "Gelap", zh: "深色" },
  back: { en: "Back", id: "Kembali", zh: "后退" },
  forward: { en: "Forward", id: "Maju", zh: "前进" },
  reload: { en: "Reload", id: "Muat ulang", zh: "刷新" },
  goHome: { en: "Go to muse.ai", id: "Ke muse.ai", zh: "前往 muse.ai" },
  zoomOut: { en: "Zoom out", id: "Perkecil", zh: "缩小" },
  zoomIn: { en: "Zoom in", id: "Perbesar", zh: "放大" },
  ipChipTitle: { en: "Click to re-check the public IP", id: "Klik untuk cek ulang IP publik", zh: "点击重新检测公网 IP" },
  noAccountTitle: { en: "No account yet", id: "Belum ada akun", zh: "还没有账号" },
  noAccountText: {
    en: "Add an account in the sidebar to get started.",
    id: "Tambah akun di sidebar untuk mulai.", zh: "在侧边栏添加一个账号即可开始。"
  },
  accountSleepingTitle: { en: "This account is asleep", id: "Akun ini sedang tidur", zh: "此账号已休眠" },
  accountSleepingText: {
    en: "Click the account in the sidebar to wake it. Its login session is kept.",
    id: "Klik akunnya di sidebar untuk membangunkannya. Sesi loginnya tetap tersimpan.", zh: "点击侧边栏中的账号即可唤醒。登录会话会保留。"
  },
  preparing: { en: "Preparing your account…", id: "Menyiapkan akunmu…", zh: "正在准备你的账号…" },
  oneMoment: { en: "One moment.", id: "Sebentar ya.", zh: "请稍候。" },
  cancel: { en: "Cancel", id: "Batal", zh: "取消" },
  lockedTitle: { en: "Muse Deck is locked", id: "Muse Deck terkunci", zh: "Muse Deck 已锁定" },
  lockedNote: {
    en: "Account pages are hidden and account traffic is blocked until you unlock.",
    id: "Halaman akun disembunyikan dan trafik akun diblokir sampai kamu membuka kuncinya.", zh: "账号页面已隐藏，账号流量已阻止，直到你解锁。"
  },
  passwordPin: { en: "Password / PIN", id: "Password / PIN", zh: "密码 / PIN" },
  unlock: { en: "Unlock", id: "Buka kunci", zh: "解锁" },
  forgotReset: {
    en: "Forgot password? Reset app data…",
    id: "Lupa password? Reset data aplikasi…", zh: "忘记密码？重置应用数据…"
  },
  // Dynamic render strings
  direct: { en: "Direct", id: "Direct", zh: "直连" },
  publicIp: { en: "Public IP", id: "IP publik", zh: "公网 IP" },
  ipUnavailable: {
    en: "Public IP check unavailable right now. Tap the IP chip to retry.",
    id: "Cek IP publik sedang tidak bisa. Ketuk chip IP untuk coba lagi.", zh: "目前无法检测公网 IP。点按 IP 标签重试。"
  },
  connecting: { en: "Connecting…", id: "Menyambungkan…", zh: "正在连接…" },
  reconnecting: { en: "Reconnecting…", id: "Menyambung ulang…", zh: "正在重新连接…" },
  connectingProxy: { en: "Connecting proxy…", id: "Menyambungkan proxy…", zh: "正在连接代理…" },
  connectingVpn: { en: "Connecting VPN…", id: "Menyambungkan VPN…", zh: "正在连接 VPN…" },
  locked: { en: "Locked", id: "Terkunci", zh: "已锁定" },
  blockedUntilVerified: {
    en: "Account traffic is blocked until the new IP is verified.",
    id: "Trafik akun diblokir sampai IP baru terbukti.", zh: "账号流量已被阻止，直到新 IP 验证通过。"
  },
  connectingPlaceholder: {
    en: "Account pages are paused so nothing can leak on your real IP. They reload automatically once the new IP is proven.",
    id: "Halaman akun dijeda supaya tidak ada yang bocor lewat IP aslimu. Halaman dimuat ulang otomatis begitu IP baru terbukti.", zh: "账号页面已暂停，以免任何内容通过你的真实 IP 泄漏。新 IP 验证通过后会自动重新加载。"
  },
  connectingTooLong: {
    en: "This is taking longer than usual. You can keep waiting, try again, or switch to Direct.",
    id: "Ini lebih lama dari biasanya. Kamu bisa tetap menunggu, coba lagi, atau pindah ke Direct.", zh: "耗时比平时更久。你可以继续等待、重试，或切换到直连。"
  },
  vpnConnected: { en: "VPN connected", id: "VPN tersambung", zh: "VPN 已连接" },
  proxyConnected: { en: "Proxy connected", id: "Proxy tersambung", zh: "代理已连接" },
  blockedRouteFailed: { en: "Blocked — route failed", id: "Diblokir — jalur gagal", zh: "已阻止 — 路线失败" },
  blockedNothingLeaked: {
    en: "Account traffic stays blocked. Nothing leaked.",
    id: "Trafik akun tetap diblokir. Tidak ada yang bocor.", zh: "账号流量仍被阻止。没有任何泄漏。"
  },
  routeFailed: {
    en: "The route failed. Account traffic is blocked (fail-closed).",
    id: "Jalurnya gagal. Trafik akun diblokir (fail-closed).", zh: "路线失败。账号流量已被阻止（fail-closed）。"
  },
  trafficBlocked: { en: "Traffic blocked", id: "Trafik diblokir", zh: "流量已阻止" },
  trafficBlockedText: {
    en: "The VPN/proxy route could not be verified, so account pages stay closed instead of loading on your real IP. Use the actions in the Internet route panel.",
    id: "Jalur VPN/proxy tidak bisa dibuktikan aman, jadi halaman akun tetap ditutup daripada dimuat lewat IP aslimu. Pakai tombol di panel Jalur internet.", zh: "VPN/代理路线无法验证，因此账号页面保持关闭，不会用你的真实 IP 加载。请使用“网络路线”面板中的操作。"
  },
  noProfileYet: { en: "No VPN profile yet", id: "Belum ada profil VPN", zh: "尚无 VPN 配置" },
  needsReimport: { en: "Needs re-import", id: "Perlu impor ulang", zh: "需要重新导入" },
  needsReimportSuffix: { en: " — needs re-import", id: " — perlu impor ulang", zh: " — 需要重新导入" },
  rename: { en: "Rename", id: "Ganti nama", zh: "重命名" },
  delete: { en: "Delete", id: "Hapus", zh: "删除" },
  save: { en: "Save", id: "Simpan", zh: "保存" },
  renameProfile: { en: "Rename VPN profile", id: "Ganti nama profil VPN", zh: "重命名 VPN 配置" },
  profileName: { en: "Profile name", id: "Nama profil", zh: "配置名称" },
  deleteProfileTitle: { en: "Delete this VPN profile?", id: "Hapus profil VPN ini?", zh: "删除此 VPN 配置？" },
  deleteProfileBody: {
    en: "“{name}” and its stored config will be removed from this device.",
    id: "“{name}” dan config tersimpannya akan dihapus dari perangkat ini.", zh: "“{name}”及其已存储的配置将从此设备上移除。"
  },
  renameAccount: { en: "Rename account", id: "Ganti nama akun", zh: "重命名账号" },
  accountName: { en: "Account name", id: "Nama akun", zh: "账号名称" },
  deleteAccountTitle: { en: "Delete this account?", id: "Hapus akun ini?", zh: "删除此账号？" },
  deleteAccountBody: {
    en: "“{name}” will be removed and its isolated login data on this device will be deleted. Saved side chats linked to it stay, marked account-gone, so you can fix or delete them. This cannot be undone.",
    id: "“{name}” akan dihapus beserta data login terpisahnya di perangkat ini. Side chat tersimpan yang terhubung ke akun ini tetap ada, ditandai akun hilang, supaya bisa kamu perbaiki atau hapus. Ini tidak bisa dibatalkan.", zh: "“{name}”将被移除，其在此设备上的隔离登录数据也将被删除。与之关联的已保存旁聊会保留，并标记为账号已不存在，以便你修复或删除。此操作无法撤销。"
  },
  systemTimezone: { en: "system timezone", id: "zona waktu sistem", zh: "系统时区" },
  systemLanguage: { en: "system language", id: "bahasa sistem", zh: "系统语言" },
  pagesSee: {
    en: "Pages currently see: {tz} · {lang} · location {geo}{webrtc} ({source}). Changing a setting reloads account pages.",
    id: "Website sekarang melihat: {tz} · {lang} · lokasi {geo}{webrtc} ({source}). Mengubah pengaturan memuat ulang halaman akun.", zh: "页面目前看到：{tz} · {lang} · 位置 {geo}{webrtc}（{source}）。更改设置会重新加载账号页面。"
  },
  voiceCallBlockedSuffix: { en: " · voice call blocked", id: " · panggilan suara diblokir", zh: " · 语音通话已阻止" },
  voiceTcpSuffix: { en: " · voice call TCP-only, UDP blocked", id: " · panggilan suara hanya TCP, UDP diblokir", zh: " · 语音通话仅 TCP，UDP 已阻止" },
  somethingWrong: { en: "Something went wrong.", id: "Ada yang tidak beres.", zh: "出了点问题。" },
  // Plain error sentences for plainErrorText(): backend / server
  // errors arrive as English (often with raw OS/Postgres detail
  // appended) and must never reach the toast verbatim.
  errTimeout: { en: "That took too long and timed out. Check your connection, then try again.", id: "Itu kelamaan dan kehabisan waktu. Cek koneksimu, lalu coba lagi.", zh: "耗时太久，已超时。请检查连接后重试。" },
  errNetwork: { en: "Could not connect. Check your connection (and VPN route, if one is on), then try again.", id: "Tidak bisa menyambung. Cek koneksimu (dan rute VPN kalau sedang nyala), lalu coba lagi.", zh: "无法连接。请检查连接（以及 VPN 路线，如已开启）后重试。" },
  errDuplicate: { en: "That already exists. Use the existing one, or pick a different name.", id: "Itu sudah ada. Pakai yang sudah ada, atau pilih nama lain.", zh: "已存在。请使用现有的，或换个名称。" },
  errPermission: { en: "You do not have permission to do that.", id: "Kamu tidak punya izin untuk melakukan itu.", zh: "你没有权限执行此操作。" },
  errInvalidToken: { en: "That link or token is no longer valid. Ask for a fresh invite link, then try again.", id: "Link atau token itu sudah tidak berlaku. Minta link undangan baru, lalu coba lagi.", zh: "该链接或 token 已失效。请索取新的邀请链接后重试。" },
  errRoomClosed: { en: "This room is closed. Nobody can post or change tasks until the owner reopens it.", id: "Room ini ditutup. Tidak ada yang bisa posting atau mengubah tugas sampai owner membukanya lagi.", zh: "此房间已关闭。在房主重新开放之前，任何人都不能发言或更改任务。" },
  errObserver: { en: "Observers can only read here. Ask the room owner to change your role if you need to post.", id: "Observer di sini hanya bisa membaca. Minta owner room mengubah role-mu kalau kamu perlu posting.", zh: "观察者在此只能阅读。如需发言，请让房主更改你的角色。" },
  errOwnerOnly: { en: "Only the room owner can do that.", id: "Hanya owner room yang bisa melakukan itu.", zh: "只有房主才能执行此操作。" },
  errNotYourTurn: { en: "It is not your turn yet. Wait for the member before you to finish.", id: "Belum giliranmu. Tunggu member sebelum kamu selesai dulu.", zh: "还没轮到你。请等你前面的成员完成。" },
  errDesignatedOnly: { en: "Only the designated member may post in this room right now.", id: "Hanya member yang ditunjuk yang boleh posting di room ini sekarang.", zh: "目前只有指定成员可以在此房间发言。" },
  errGone: { en: "That is no longer available. Refresh the list, then try again.", id: "Itu sudah tidak tersedia. Muat ulang daftarnya, lalu coba lagi.", zh: "该内容已不可用。请刷新列表后重试。" },
  errTooLarge: { en: "That is too large. Pick something smaller, then try again.", id: "Itu terlalu besar. Pilih yang lebih kecil, lalu coba lagi.", zh: "内容太大。请选择更小的内容后重试。" },
  errLimit: { en: "That list is full. Remove something first, then try again.", id: "Daftar itu sudah penuh. Hapus sesuatu dulu, lalu coba lagi.", zh: "该列表已满。请先移除一些内容再重试。" },
  errCancelled: { en: "Cancelled. Nothing was changed.", id: "Dibatalkan. Tidak ada yang berubah.", zh: "已取消。未做任何更改。" },
  errLocked: { en: "Muse Deck is locked. Unlock it first, then try again.", id: "Muse Deck terkunci. Buka kuncinya dulu, lalu coba lagi.", zh: "Muse Deck 已锁定。请先解锁再重试。" },
  errCorrupt: { en: "That stored data looks damaged and cannot be used. Remove it and set it up again.", id: "Data tersimpan itu kelihatan rusak dan tidak bisa dipakai. Hapus, lalu atur ulang.", zh: "已存储的数据似乎已损坏，无法使用。请移除后重新设置。" },
  errUnsupported: { en: "That is not supported here yet.", id: "Itu belum didukung di sini.", zh: "此处尚不支持该操作。" },
  errInProgress: { en: "That is already in progress. Wait a moment, then check again.", id: "Itu sudah sedang berjalan. Tunggu sebentar, lalu cek lagi.", zh: "该操作已在进行中。请稍等片刻再查看。" },
  errSleeping: { en: "That account is sleeping. Wake it first, then try again.", id: "Akun itu sedang tidur. Bangunkan dulu, lalu coba lagi.", zh: "该账号正在休眠。请先唤醒再重试。" },
  errInvalidInput: { en: "That does not look right. Check what you entered, then try again.", id: "Itu kelihatan tidak benar. Cek yang kamu isi, lalu coba lagi.", zh: "输入似乎不对。请检查后重试。" },
  errRequired: { en: "Fill that in first, then try again.", id: "Isi dulu itu, lalu coba lagi.", zh: "请先填写该项再重试。" },
  errFile: { en: "That file could not be read or saved. Check the file and folder, then try again.", id: "File itu tidak bisa dibaca atau disimpan. Cek file dan foldernya, lalu coba lagi.", zh: "无法读取或保存该文件。请检查文件和文件夹后重试。" },
  errPage: { en: "That page could not be opened. Try again in a moment.", id: "Halaman itu tidak bisa dibuka. Coba lagi sebentar lagi.", zh: "无法打开该页面。请稍后再试。" },
  errRoute: { en: "The route could not start. Check the profile or proxy settings, then try again.", id: "Rutenya tidak bisa mulai. Cek pengaturan profil atau proxy-nya, lalu coba lagi.", zh: "路线无法启动。请检查配置或代理设置后重试。" },
  errUpdate: { en: "The update did not finish. Check your connection, then try again.", id: "Update-nya tidak selesai. Cek koneksimu, lalu coba lagi.", zh: "更新未完成。请检查连接后重试。" },
  errKeychain: { en: "Secure storage on this device is not available right now. Try again, or restart Muse Deck.", id: "Penyimpanan aman di perangkat ini sedang tidak tersedia. Coba lagi, atau restart Muse Deck.", zh: "此设备的安全存储目前不可用。请重试，或重启 Muse Deck。" },
  errServer: { en: "The server hit a problem. Wait a moment, then try again.", id: "Servernya bermasalah. Tunggu sebentar, lalu coba lagi.", zh: "服务器出了问题。请稍等片刻再重试。" },
  errTooMany: { en: "Too many tries in a row. Wait a moment, then try again.", id: "Terlalu banyak percobaan beruntun. Tunggu sebentar, lalu coba lagi.", zh: "连续尝试次数过多。请稍等片刻再重试。" },
  errCouldNot: { en: "That did not work. Try again in a moment.", id: "Itu tidak berhasil. Coba lagi sebentar lagi.", zh: "操作失败。请稍后再试。" },
  errDownload: { en: "The download did not finish. Check your connection, then try again.", id: "Unduhannya tidak selesai. Cek koneksimu, lalu coba lagi.", zh: "下载未完成。请检查连接后重试。" },
  errWgConfInvalid: { en: "That config is not a valid WireGuard .conf. Download a WireGuard config (not OpenVPN or another format) for the location you want from your VPN provider, then import that unmodified .conf file.", id: "Config itu bukan file WireGuard .conf yang valid. Unduh config WireGuard (bukan OpenVPN atau format lain) untuk lokasi yang kamu mau dari provider VPN-mu, lalu impor file .conf itu apa adanya.", zh: "该配置不是有效的 WireGuard .conf。请从你的 VPN 服务商处下载你想要位置的 WireGuard 配置（不要 OpenVPN 或其他格式），然后导入那个未修改的 .conf 文件。" },
  errWgConfDuplicate: { en: "That exact config is already imported as “{name}”. Select that profile instead of importing it again.", id: "Config yang persis sama sudah terimpor sebagai “{name}”. Pilih profil itu saja, tidak perlu impor lagi.", zh: "该配置已作为“{name}”导入。请直接选择那个配置，不要重复导入。" },
  // Plain sentences for backend snapshot messages / warnings /
  // toast events (plainBackendText): the backend sends English,
  // sometimes with a path or raw detail attached; these keep the
  // meaning (and any safe number/name) in the UI language.
  msgLockedRoute: { en: "Muse Deck is locked. Unlock it to restore the route.", id: "Muse Deck terkunci. Buka kuncinya untuk memulihkan rute.", zh: "Muse Deck 已锁定。请解锁以恢复路线。" },
  msgReconnectingAttempt: { en: "Reconnecting automatically (try {attempt} of {total})… Account traffic stays blocked until the new IP is verified.", id: "Menyambung ulang otomatis (percobaan {attempt} dari {total})… Trafik akun tetap diblokir sampai IP baru terverifikasi.", zh: "正在自动重新连接（第 {attempt}/{total} 次尝试）…账号流量将保持阻止，直到新 IP 验证通过。" },
  msgReconnectGaveUp: { en: "Automatic reconnect gave up after {total} tries. Account traffic stays blocked so nothing leaks on your real IP. Try again or switch to Direct.", id: "Sambungan ulang otomatis menyerah setelah {total} percobaan. Trafik akun tetap diblokir supaya tidak ada yang bocor lewat IP aslimu. Coba lagi atau beralih ke Direct.", zh: "自动重新连接在 {total} 次尝试后已放弃。账号流量仍被阻止，以免任何内容通过你的真实 IP 泄漏。请重试或切换到直连。" },
  msgStartupDetails: { en: "Something failed while starting. Details were saved to a file you can attach when reporting this.", id: "Ada yang gagal saat aplikasi mulai. Detailnya disimpan ke file yang bisa kamu lampirkan saat melaporkan ini.", zh: "启动时出现故障。详情已保存到一个文件中，报告问题时可附上。" },
  warnStoredDefaults: { en: "A stored settings file was damaged or could not be read. It was backed up, and Muse Deck started from defaults.", id: "File pengaturan tersimpan rusak atau tidak bisa dibaca. File itu sudah di-backup, dan Muse Deck mulai dari pengaturan bawaan.", zh: "已存储的设置文件已损坏或无法读取。它已备份，Muse Deck 已使用默认设置启动。" },
  toastDownloaded: { en: "Downloaded: {name}", id: "Terunduh: {name}", zh: "已下载：{name}" },
  toastDownloadedPlain: { en: "Download finished.", id: "Unduhan selesai.", zh: "下载完成。" },
  toastDownloadFolderFallback: { en: "Your chosen download folder is unavailable, so this file goes to the default Downloads folder.", id: "Folder unduhan pilihanmu tidak tersedia, jadi file ini masuk ke folder Downloads bawaan.", zh: "你选的下载文件夹不可用，这个文件将保存到默认的「下载」文件夹。" },
  toastAccountAddedPageFailed: { en: "Account added, but its page could not open yet. Try opening it again in a moment.", id: "Akun ditambahkan, tapi halamannya belum bisa dibuka. Coba buka lagi sebentar lagi.", zh: "账号已添加，但页面暂时打不开。稍等一下再试着打开。" },
  toastConfigNotFullTunnel: { en: "Note: this config does not route all traffic through the VPN.", id: "Catatan: config ini tidak mengalirkan semua trafik lewat VPN.", zh: "注意：这个配置不会把全部流量都走 VPN。" },
  toastImportProfileFirst: { en: "Import a WireGuard .conf profile first, then turn the VPN on.", id: "Impor dulu profil WireGuard .conf, lalu nyalakan VPN-nya.", zh: "先导入一个 WireGuard .conf 配置，再开启 VPN。" },
  toastReloadingPage: { en: "Reloading the account page…", id: "Memuat ulang halaman akun…", zh: "正在重新加载账号页面…" },
  toastLeakTestOpened: { en: "Leak test opened in the account pane. Use Back to return to Muse.", id: "Tes kebocoran dibuka di panel akun. Pakai Kembali untuk balik ke Muse.", zh: "泄漏测试已在账号窗格中打开。用「返回」回到 Muse。" },
  toastBackupSaved: { en: "Encrypted backup saved. Muse sign-in sessions are not included.", id: "Backup terenkripsi tersimpan. Sesi login Muse tidak ikut di dalamnya.", zh: "加密备份已保存。不包含 Muse 登录会话。" },
  toastBackupSavedSkipped: { en: "Backup saved. Note: {n} stored item(s) could not be decrypted and were left out — re-import them first.", id: "Backup tersimpan. Catatan: {n} item tersimpan tidak bisa dibuka dan ditinggalkan — impor ulang dulu item itu.", zh: "备份已保存。注意：{n} 个已存条目无法解密，已被略过——请先重新导入它们。" },
  toastBackupImported: { en: "Backup imported. Muse sign-in sessions are not part of a backup, so sign in again on each account.", id: "Backup diimpor. Sesi login Muse tidak termasuk backup, jadi login lagi di tiap akun.", zh: "备份已导入。Muse 登录会话不在备份里，每个账号都需要重新登录。" },
  provider: { en: "Provider", id: "Provider", zh: "服务商" },
  wireguardSupported: { en: "WireGuard .conf supported", id: "WireGuard .conf didukung", zh: "支持 WireGuard .conf" },
  openvpnOnly: {
    en: "OpenVPN only — not supported yet",
    id: "Hanya OpenVPN — belum didukung", zh: "仅 OpenVPN —— 暂不支持"
  },
  notVerified: { en: "Not verified", id: "Belum terverifikasi", zh: "未验证" },
  notSupportedYetSuffix: { en: " — not supported yet", id: " — belum didukung", zh: " —— 暂不支持" },
  openOfficialGuide: {
    en: "Open the official {name} guide",
    id: "Buka panduan resmi {name}", zh: "打开 {name} 官方指南"
  },
  confPrivateKeyNote: {
    en: "A .conf file contains your private key — treat it like a password. Muse Deck stores it encrypted with your OS keychain and never sends it anywhere except your VPN server.",
    id: "File .conf berisi private key-mu — perlakukan seperti password. Muse Deck menyimpannya terenkripsi dengan keychain OS dan tidak pernah mengirimnya ke mana pun kecuali server VPN-mu.", zh: ".conf 文件里有你的私钥——请把它当密码看待。Muse Deck 会用系统钥匙串加密保存它，除了你的 VPN 服务器，不会发送到任何地方。"
  },
  importProfileTitle: { en: "Import a VPN profile", id: "Impor profil VPN", zh: "导入 VPN 配置" },
  reimportTitle: { en: "Re-import “{name}”", id: "Impor ulang “{name}”", zh: "重新导入「{name}」" },
  reimportNote: {
    en: "This profile was stored by an older version and can no longer be decrypted. Pick the same .conf file once — it will be stored again with the fixed keychain and survive restarts. The profile name and settings stay.",
    id: "Profil ini disimpan versi lama dan sudah tidak bisa dibuka. Pilih file .conf yang sama sekali saja — akan disimpan ulang dengan keychain yang sudah diperbaiki dan awet setelah restart. Nama profil dan pengaturan tetap.", zh: "这个配置是旧版本保存的，已经无法解密。再选一次同一个 .conf 文件即可——它会用修复后的钥匙串重新保存，重启后也不会丢。配置名称和设置保持不变。"
  },
  profileNamePlaceholder: {
    en: "e.g. Australia — Sydney",
    id: "mis. Australia — Sydney", zh: "例如：澳大利亚 —— 悉尼"
  },
  pasteInstead: {
    en: "File picker not working? Paste the config instead",
    id: "Pemilih file tidak jalan? Tempel config-nya saja", zh: "选文件不好用？改成粘贴配置"
  },
  pasteWhole: { en: "Paste the whole .conf contents", id: "Tempel seluruh isi .conf", zh: "粘贴 .conf 的全部内容" },
  pasteNote: {
    en: "Pasted configs go through the same strict parser and encrypted storage. The text is never logged.",
    id: "Config tempelan melewati parser ketat dan penyimpanan terenkripsi yang sama. Teksnya tidak pernah dicatat.", zh: "粘贴的配置同样会经过严格解析和加密保存，文本不会被记录到日志。"
  },
  chooseConf: { en: "Choose .conf file…", id: "Pilih file .conf…", zh: "选择 .conf 文件…" },
  importPasted: { en: "Import pasted config", id: "Impor config tempelan", zh: "导入粘贴的配置" },
  cannotImportYet: {
    en: "{name} cannot be imported yet — see the note in the guide.",
    id: "{name} belum bisa diimpor — lihat catatan di panduannya.", zh: "{name} 暂时还不能导入——见指南里的说明。"
  },
  profileSuffix: { en: "{name} profile", id: "Profil {name}", zh: "{name} 配置" },
  reimportedToast: {
    en: "Profile re-imported. It will survive restarts now.",
    id: "Profil berhasil diimpor ulang. Sekarang awet setelah restart.", zh: "配置已重新导入，现在重启也不会丢了。"
  },
  importedToast: {
    en: "VPN profile imported. Flip the VPN switch to connect.",
    id: "Profil VPN terimpor. Nyalakan saklar VPN untuk menyambung.", zh: "VPN 配置已导入。打开 VPN 开关即可连接。"
  },
  noFileChosen: {
    en: "No file chosen — import cancelled.",
    id: "Tidak ada file dipilih — impor dibatalkan.", zh: "未选择文件——导入已取消。"
  },
  diagnostics: { en: "Diagnostics", id: "Diagnostik", zh: "诊断信息" },
  diagnosticsSafe: {
    en: "Safe to share when reporting a bug — no keys or configs included.",
    id: "Aman dibagikan saat melaporkan bug — tidak ada key atau config di dalamnya.", zh: "报 bug 时可以放心分享——不含密钥或配置。"
  },
  copyDiagnostics: { en: "Copy diagnostics", id: "Salin diagnostik", zh: "复制诊断信息" },
  diagnosticsCopied: { en: "Diagnostics copied.", id: "Diagnostik tersalin.", zh: "诊断信息已复制。" },
  diagnosticsCopyFailed: { en: "✗ Copy failed — the diagnostics text is still shown, copy it manually.", id: "✗ Salin gagal — teks diagnostik masih ditampilkan, salin manual.", zh: "✗ 复制失败——诊断文本还在页面上，请手动复制。" },
  diagnosticsTitle: {
    en: "Click for diagnostics (safe to share)",
    id: "Klik untuk diagnostik (aman dibagikan)", zh: "点击查看诊断信息（可放心分享）"
  },
  validProxy: {
    en: "Enter a valid proxy host and port (1–65535).",
    id: "Masukkan host dan port proxy yang valid (1–65535).", zh: "请输入有效的代理主机和端口（1–65535）。"
  },
  addAccountTitle: { en: "Add account", id: "Tambah akun", zh: "添加账号" },
  addAccountBody: {
    en: "The new account gets its own isolated login. Sign in after it opens.",
    id: "Akun baru dapat login terpisah sendiri. Masuk setelah akunnya terbuka.", zh: "新账号有自己独立隔离的登录。打开后再登录即可。"
  },
  accountN: { en: "Account {n}", id: "Akun {n}", zh: "账号 {n}" },
  add: { en: "Add", id: "Tambah", zh: "添加" },
  checkingIp: { en: "Checking public IP…", id: "Mengecek IP publik…", zh: "正在查询公网 IP…" },
  isolationUpdated: {
    en: "Privacy isolation updated — account pages reloaded.",
    id: "Isolasi privasi diperbarui — halaman akun dimuat ulang.", zh: "隐私隔离已更新——账号页面已重新加载。"
  },
  latestVersion: { en: "You are on the latest version.", id: "Kamu sudah pakai versi terbaru.", zh: "你已是最新版本。" },
  password: { en: "Password", id: "Password", zh: "密码" },
  exportBackupTitle: { en: "Export encrypted backup", id: "Ekspor backup terenkripsi", zh: "导出加密备份" },
  exportBackupBody: {
    en: "Choose a password for the backup file (at least 8 characters). Accounts, VPN profiles and settings are encrypted with it. <strong>Muse sign-in sessions are not included.</strong> If you forget this password, the backup cannot be opened.",
    id: "Pilih password untuk file backup (minimal 8 karakter). Akun, profil VPN, dan pengaturan dienkripsi dengannya. <strong>Sesi login Muse tidak ikut.</strong> Kalau password ini lupa, backup tidak bisa dibuka.", zh: "给备份文件设一个密码（至少 8 个字符）。账号、VPN 配置和设置都会用它加密。<strong>Muse 登录会话不包含在内。</strong>如果忘了这个密码，备份就打不开了。"
  },
  chooseFileExport: { en: "Choose file & export", id: "Pilih file & ekspor", zh: "选文件并导出" },
  importBackupTitle: { en: "Import encrypted backup", id: "Impor backup terenkripsi", zh: "导入加密备份" },
  importBackupBody: {
    en: "This replaces current accounts, VPN profiles and settings with the backup's. <strong>Muse sign-in sessions are not restored</strong> — you will sign in again on each account.",
    id: "Ini mengganti akun, profil VPN, dan pengaturan sekarang dengan isi backup. <strong>Sesi login Muse tidak dipulihkan</strong> — kamu akan login lagi di tiap akun.", zh: "这会用备份里的内容替换当前的账号、VPN 配置和设置。<strong>Muse 登录会话不会恢复</strong>——每个账号都要重新登录。"
  },
  chooseFileImport: { en: "Choose file & import", id: "Pilih file & impor", zh: "选文件并导入" },
  changeLockTitle: { en: "Change app lock password", id: "Ubah password kunci aplikasi", zh: "修改应用锁定密码" },
  setLockBody: {
    en: "While locked, account pages are hidden and account traffic is blocked. <strong>There is no password recovery:</strong> if you forget it, the only way back is resetting app data, which deletes VPN profiles (re-import needed) and accounts. A short numeric PIN is weak — a longer password is strongly recommended.",
    id: "Saat terkunci, halaman akun disembunyikan dan trafik akun diblokir. <strong>Tidak ada pemulihan password:</strong> kalau lupa, satu-satunya jalan adalah reset data aplikasi, yang menghapus profil VPN (perlu impor ulang) dan akun. PIN angka pendek itu lemah — password lebih panjang sangat disarankan.", zh: "锁定时，账号页面会被隐藏，账号流量会被阻断。<strong>密码无法找回：</strong>忘了的话，唯一的办法是重置应用数据，那会删掉 VPN 配置（需要重新导入）和账号。短数字 PIN 很容易被猜到——强烈建议用更长的密码。"
  },
  saveLockPassword: { en: "Save lock password", id: "Simpan password kunci", zh: "保存锁定密码" },
  weakSecretConfirm: {
    en: "That is a short/numeric secret and is much easier to guess. Use it anyway?",
    id: "Itu rahasia pendek/angka dan jauh lebih gampang ditebak. Tetap pakai?", zh: "这是个短的／纯数字的密码，很容易被猜到。还是要用吗？"
  },
  lockSaved: {
    en: "App lock saved. Ctrl+Alt+L locks now.",
    id: "Kunci aplikasi tersimpan. Ctrl+Alt+L untuk mengunci sekarang.", zh: "应用锁定已保存。按 Ctrl+Alt+L 立即锁定。"
  },
  appLockTitle: { en: "App lock", id: "Kunci aplikasi", zh: "应用锁定" },
  appLockBody: {
    en: "Enter the current lock password to change it, or leave the next step empty to turn the lock off.",
    id: "Masukkan password kunci saat ini untuk mengubahnya, atau kosongkan langkah berikutnya untuk mematikan kunci.", zh: "输入当前锁定密码来修改它；或者在下一步留空，关闭锁定。"
  },
  continueLabel: { en: "Continue", id: "Lanjut", zh: "继续" },
  turnOffLockConfirm: {
    en: "Turn the app lock OFF? Cancel keeps it on and lets you set a new password.",
    id: "Matikan kunci aplikasi? Batal berarti kunci tetap nyala dan kamu bisa atur password baru.", zh: "要关闭应用锁定吗？点取消则保持锁定，并可以设置新密码。"
  },
  lockTurnedOff: { en: "App lock turned off.", id: "Kunci aplikasi dimatikan.", zh: "应用锁定已关闭。" },
  wrongPassword: { en: "Wrong password.", id: "Password salah.", zh: "密码错误。" },
  wrongPasswordDelay: { en: "Wrong password. Wait {seconds}s, then try again.", id: "Password salah. Tunggu {seconds} detik, lalu coba lagi.", zh: "密码错误。等 {seconds} 秒再试。" },
  lockWaitDelay: { en: "Too many wrong tries. Wait {seconds}s, then try again.", id: "Terlalu banyak percobaan salah. Tunggu {seconds} detik, lalu coba lagi.", zh: "输错次数太多。等 {seconds} 秒再试。" },
  resetConfirm1: {
    en: "Reset app data? This deletes accounts, VPN profiles and settings from Muse Deck. There is no undo. You will need to re-import your .conf files and sign in again.",
    id: "Reset data aplikasi? Ini menghapus akun, profil VPN, dan pengaturan dari Muse Deck. Tidak bisa dibatalkan. Kamu harus impor ulang file .conf dan login lagi.", zh: "要重置应用数据吗？这会从 Muse Deck 中删掉账号、VPN 配置和设置，无法撤销。你需要重新导入 .conf 文件并重新登录。"
  },
  resetConfirm2: { en: "Really reset everything?", id: "Benar-benar reset semuanya?", zh: "真的要重置全部吗？" },
  noMediaDecisions: {
    en: "No stored microphone/camera decisions yet.",
    id: "Belum ada keputusan mikrofon/kamera tersimpan.", zh: "还没有已保存的麦克风／摄像头决定。"
  },
  microphone: { en: "Microphone", id: "Mikrofon", zh: "麦克风" },
  camera: { en: "Camera", id: "Kamera", zh: "摄像头" },
  alwaysAllowed: { en: "always allowed", id: "selalu diizinkan", zh: "始终允许" },
  blocked: { en: "blocked", id: "diblokir", zh: "已阻止" },
  revoke: { en: "Revoke", id: "Cabut", zh: "撤销" },
  permissionRevoked: {
    en: "Permission revoked. The page will ask again next time.",
    id: "Izin dicabut. Website akan minta lagi lain kali.", zh: "权限已撤销。下次页面会重新询问。"
  },
  revokeFailed: {
    en: "Could not revoke that permission.",
    id: "Izin itu tidak bisa dicabut.", zh: "无法撤销该权限。"
  },
  allowMicTitle: { en: "Allow microphone access?", id: "Izinkan akses mikrofon?", zh: "允许使用麦克风？" },
  allowCameraTitle: { en: "Allow camera access?", id: "Izinkan akses kamera?", zh: "允许使用摄像头？" },
  mediaRequestBody: {
    en: "<strong>{host}</strong> (account {account}) wants to use your {device}.",
    id: "<strong>{host}</strong> (akun {account}) ingin memakai {device}-mu.", zh: "<strong>{host}</strong>（账号 {account}）想使用你的{device}。"
  },
  mediaRequestNote: {
    en: "Allow once lasts a few minutes and is not stored. Always/Block are stored per account and can be revoked in Privacy isolation. Dictation and voice call use the microphone; call media is TCP-only and UDP is blocked so it cannot leak over UDP around the route — on macOS/Linux the TCP media may go direct and the media server can see your real IP (DWYOR).",
    id: "Izinkan sekali berlaku beberapa menit dan tidak disimpan. Selalu/Blokir disimpan per akun dan bisa dicabut di Isolasi privasi. Dikte dan panggilan suara memakai mikrofon; media panggilan hanya TCP dan UDP diblokir supaya tidak bocor lewat UDP di luar jalur — di macOS/Linux media TCP bisa langsung dan server media bisa melihat IP aslimu (DWYOR).", zh: "「仅允许一次」只持续几分钟，不会保存。「始终允许／阻止」会按账号保存，可在「隐私隔离」里撤销。听写和语音通话会用麦克风；通话媒体只走 TCP、UDP 被阻断，所以不会绕过线路从 UDP 泄漏——在 macOS/Linux 上 TCP 媒体可能直连，媒体服务器能看到你的真实 IP（DWYOR）。"
  },
  alwaysAllow: { en: "Always allow", id: "Selalu izinkan", zh: "始终允许" },
  allowOnce: { en: "Allow once", id: "Izinkan sekali", zh: "仅允许一次" },
  block: { en: "Block", id: "Blokir", zh: "阻止" },
  mediaBlockedToast: {
    en: "{device} blocked for this account. Change it in Privacy isolation.",
    id: "{device} diblokir untuk akun ini. Ubah di Isolasi privasi.", zh: "已为这个账号阻止{device}。可在「隐私隔离」里修改。"
  },
  mediaAllowedToast: {
    en: "Allowed. Tap the {device} again to use it.",
    id: "Diizinkan. Ketuk {device} lagi untuk memakainya.", zh: "已允许。再点一次{device}即可使用。"
  },
  micShort: { en: "mic", id: "mikrofon", zh: "麦克风" },
  cameraShort: { en: "camera", id: "kamera", zh: "摄像头" },
  // First-run picker + tour
  tourNext: { en: "Next", id: "Lanjut", zh: "下一步" },
  tourBack: { en: "Back", id: "Kembali", zh: "上一步" },
  tourSkip: { en: "Skip tour", id: "Lewati panduan", zh: "跳过引导" },
  tourDone: { en: "Done", id: "Selesai", zh: "完成" },
  tourStepOf: { en: "Step {n} of {total}", id: "Langkah {n} dari {total}", zh: "第 {n} 步，共 {total} 步" },
  tourWelcomeTitle: { en: "Welcome to Muse Deck", id: "Selamat datang di Muse Deck", zh: "欢迎使用 Muse Deck" },
  tourWelcomeBody: {
    en: "Many Muse accounts in one window, each signed in separately, with a built-in VPN that changes every account's IP with one click. This tour also covers weekly tokens, Projects and Rooms — skip any time, replay one part later from App, backup & lock.",
    id: "Banyak akun Muse dalam satu jendela, masing-masing login terpisah, dengan VPN bawaan yang mengubah IP semua akun sekali klik. Panduan ini juga membahas token mingguan, Project, dan Room — lewati kapan saja, putar lagi satu bagian nanti dari Aplikasi, backup & kunci.", zh: "一个窗口里放多个 Muse 账号，各自独立登录，还有内置 VPN，一键就能换掉每个账号的 IP。这次引导也会讲每周 token、项目和房间——随时可以跳过，之后也能在「应用、备份与锁定」里重播某一部分。"
  },
  tourAccountsTitle: { en: "Your accounts", id: "Akun-akunmu", zh: "你的账号" },
  tourAccountsBody: {
    en: "Add as many Muse accounts as you like. Each keeps its own separate login — click to switch; switching never changes your IP. Search, filter, sort and pin favourites to the top, sleep idle accounts to save RAM, and use the … button for the full account sheet.",
    id: "Tambah akun Muse sebanyak yang kamu mau. Tiap akun login-nya terpisah — klik untuk berpindah; berpindah tidak mengubah IP-mu. Cari, saring, urutkan, pin favorit ke atas, tidurkan akun yang idle untuk hemat RAM, dan pakai tombol … untuk lembar akun penuh.", zh: "想加多少 Muse 账号都可以。每个账号保持各自独立的登录——点击即可切换，切换不会改变你的 IP。可以搜索、筛选、排序，把常用的置顶，让闲置账号休眠省内存，点 … 按钮打开完整的账号详情。"
  },
  tourSessionTitle: { en: "Move a session with a file", id: "Pindahkan sesi pakai file", zh: "用文件迁移会话" },
  tourSessionBody: {
    en: "Open an account's menu (\u2026) > Cookie to export or import its session as one password-encrypted file — handy for signing the same account in on another device without typing credentials again. The file plus its password is a sign-in key: never share them, and a forgotten password cannot be recovered.",
    id: "Buka menu akun (\u2026) > Cookie untuk mengekspor atau mengimpor sesinya sebagai satu file terenkripsi password — berguna untuk memasukkan akun yang sama di perangkat lain tanpa mengetik kredensial lagi. File plus password-nya adalah kunci masuk: jangan pernah dibagikan, dan password yang lupa tidak bisa dipulihkan.", zh: "打开账号菜单（…）> Cookie，把它的会话导出或导入为一个密码加密文件——在另一台设备上登录同一账号时很方便，不用再输凭据。文件加密码就是一把登录钥匙：千万别分享，忘了密码也找不回来。"
  },
  tourImportTitle: { en: "Import a VPN profile", id: "Impor profil VPN", zh: "导入 VPN 配置" },
  tourImportBody: {
    en: "Download a WireGuard .conf file from your VPN provider (Windscribe, Proton free, Surfshark and more — tap “How to get a .conf” for steps), then import it here. It is stored encrypted on this device only.",
    id: "Unduh file WireGuard .conf dari provider VPN-mu (Windscribe, Proton gratis, Surfshark, dan lainnya — ketuk “Cara dapat .conf” untuk langkahnya), lalu impor di sini. File disimpan terenkripsi hanya di perangkat ini.", zh: "从你的 VPN 服务商下载 WireGuard .conf 文件（Windscribe、Proton 免费版、Surfshark 等——点「如何获取 .conf」看步骤），然后在这里导入。它只会加密保存在这台设备上。"
  },
  tourNoVpnTitle: { en: "No VPN/proxy mode", id: "Mode tanpa VPN/proxy", zh: "无 VPN／代理模式" },
  tourNoVpnBody: {
    en: "This switch in the Accounts panel opens Muse right away on your real connection — no VPN, no proxy, no paused page. This switch asks first, because your real IP becomes visible to Muse and sites. Turn it off to restore your previous VPN/proxy route, or connect your selected VPN profile if none is remembered.",
    id: "Saklar di panel Akun ini langsung membuka Muse lewat koneksi aslimu — tanpa VPN, tanpa proxy, tanpa halaman jeda. Saklar ini bertanya dulu, karena IP aslimu jadi terlihat oleh Muse dan website. Matikan untuk memulihkan jalur VPN/proxy sebelumnya, atau menghubungkan profil VPN terpilihmu bila tidak ada yang diingat.", zh: "账号面板里的这个开关能用你的真实连接直接打开 Muse——不用 VPN、不用代理、没有暂停页。这个开关会先询问，因为你的真实 IP 会被 Muse 和网站看到。关掉它即可恢复之前的 VPN／代理线路；如果没有记住的线路，就会连接你选中的 VPN 配置。"
  },
  tourApproveAllTitle: {
    en: "Auto-approve ALL is on (DWYOR)",
    id: "Auto-approve SEMUA nyala (DWYOR)", zh: "auto-approve 全部已开启（DWYOR）"
  },
  tourApproveAllBody: {
    en: "Approval cards approve themselves: auto-approve is on by default for every account and clicks EVERY recognised card — send, post, upload, connector writes, delete, payment/checkout, and Always allow. DWYOR: detection can misread a card, every click is logged in the account sheet, and the bell only collects cards that were not recognised or are gated. Don't want it on an account? Open its sheet and press Turn off auto-approve.",
    id: "Kartu persetujuan menyetujui dirinya sendiri: auto-approve nyala secara bawaan untuk setiap akun dan mengklik SEMUA kartu yang dikenali — kirim, posting, unggah, tulisan konektor, hapus, pembayaran/checkout, dan Always allow. DWYOR: deteksi bisa salah baca kartu, setiap klik tercatat di sheet akun, dan lonceng hanya mengumpulkan kartu yang tidak dikenali atau tergerbang. Tidak mau di satu akun? Buka sheet-nya dan tekan Matikan auto-approve.", zh: "审批卡片会自动批准：auto-approve 默认对每个账号开启，会点击每一张能识别的卡片——发送、发布、上传、连接器写入、删除、付款／结账，还有「始终允许」。DWYOR：识别可能会看错卡片，每次点击都会记录在账号详情里，铃铛里只收集未被识别或被拦截的卡片。不想在某个账号上开？打开它的详情，点「关闭 auto-approve」。"
  },
  tourTrayTitle: {
    en: "Keep agents running in the tray",
    id: "Agen tetap berjalan di tray", zh: "让智能体在托盘里继续跑"
  },
  tourTrayBody: {
    en: "Want auto-approve to keep working after you close the window? Turn on “Keep auto-approve running in the tray when I close the window” here in App, backup & lock. Closing then hides Muse Deck to the system tray: agents keep working and approval cards keep clicking. It is off by default because it costs RAM and battery/CPU the whole time it runs. Choose “Show Muse Deck” from the tray icon menu to bring the window back (on Windows, left-clicking the icon also works; reopening the app restores it too); choose “Quit fully (stop auto-approve)” from that menu to exit for real. On Windows that RAM/CPU cost also applies to background accounts generally while the app runs, tray or not. If your system has no tray, closing quits instead — the app never hides invisibly.",
    id: "Mau auto-approve tetap bekerja setelah jendela ditutup? Nyalakan “Tetap jalankan auto-approve di tray saat jendela ditutup” di Aplikasi, backup & kunci ini. Menutup jendela lalu menyembunyikan Muse Deck ke tray sistem: agen tetap bekerja dan kartu persetujuan tetap diklik. Bawaan-nya mati karena memakai RAM dan baterai/CPU selama berjalan. Pilih “Tampilkan Muse Deck” dari menu ikon tray untuk menampilkan jendelanya (di Windows, klik kiri ikonnya juga bisa; membuka lagi aplikasinya juga menampilkan kembali); pilih “Keluar sepenuhnya (hentikan auto-approve)” dari menu itu untuk benar-benar keluar. Di Windows biaya RAM/CPU itu juga berlaku untuk akun latar secara umum selama aplikasi berjalan, di tray atau tidak. Kalau sistemmu tidak punya tray, menutup jendela akan keluar — aplikasi tidak pernah bersembunyi tanpa terlihat.", zh: "想关掉窗口后 auto-approve 还继续工作？在这里的「应用、备份与锁定」里打开「关闭窗口时让 auto-approve 在托盘里继续运行」。之后关闭窗口会把 Muse Deck 藏到系统托盘：智能体继续工作，审批卡片继续自动点击。它默认关闭，因为运行期间一直耗内存和电量／CPU。从托盘图标菜单选「显示 Muse Deck」可把窗口带回来（Windows 上左键点图标也可以；重新打开应用也能恢复）；从该菜单选「完全退出（停止 auto-approve）」才是真正退出。在 Windows 上，只要应用在运行，后台账号一般也会有同样的内存／CPU 开销，不管在不在托盘。如果你的系统没有托盘，关闭就会直接退出——应用绝不会无声无息地藏起来。"
  },
  tourVpnTitle: { en: "One-click VPN", id: "VPN sekali klik", zh: "一键 VPN" },
  tourVpnBody: {
    en: "Flip this switch and every account's IP changes together. The status and IP above show what websites see. If the VPN cannot be verified, traffic stays blocked instead of leaking on your real IP.",
    id: "Nyalakan saklar ini dan IP semua akun berubah bersamaan. Status dan IP di atas menunjukkan yang dilihat website. Kalau VPN tidak bisa dibuktikan aman, trafik tetap diblokir daripada bocor lewat IP aslimu.", zh: "打开这个开关，所有账号的 IP 一起变。上方的状态和 IP 就是网站看到的样子。如果 VPN 无法验证，流量会保持阻断，而不是用你的真实 IP 泄漏出去。"
  },
  tourPrivacyTitle: { en: "Privacy isolation", id: "Isolasi privasi", zh: "隐私隔离" },
  tourPrivacyBody: {
    en: "Websites also see your timezone, language and location. Here they follow the VPN location automatically, GPS is blocked, and voice-call media is TCP-only with UDP blocked so it cannot leak around the route over UDP. Note: each Muse account's own timezone lives in its Muse settings too.",
    id: "Website juga melihat zona waktu, bahasa, dan lokasimu. Di sini semuanya mengikuti lokasi VPN secara otomatis, GPS diblokir, dan media panggilan suara hanya TCP dengan UDP diblokir supaya tidak bocor di luar jalur lewat UDP. Catatan: zona waktu tiap akun Muse juga ada di pengaturan Muse akun itu.", zh: "网站还会看到你的时区、语言和位置。在这里它们会自动跟随 VPN 位置，GPS 被阻断，语音通话媒体只走 TCP、UDP 被阻断，所以不会绕过线路从 UDP 泄漏。注意：每个 Muse 账号自己的时区也在它的 Muse 设置里。"
  },
  tourVoiceTitle: { en: "Voice call, TCP-only", id: "Panggilan suara, hanya TCP", zh: "语音通话，仅 TCP" },
  tourVoiceBody: {
    en: "Dictation and voice call work with the VPN on: call media is TCP-only and UDP is blocked, so it cannot leak around the route over UDP, and echo cancellation stays on so the AI does not hear itself. Desktop TCP media may go direct and the media server can see your real IP — DWYOR. Prefer no calls at all? Tick \u201cBlock voice call completely\u201d here in Privacy. A call drops when the route changes, the app locks, or the account sleeps.",
    id: "Dikte dan panggilan suara bisa dipakai saat VPN nyala: media panggilan hanya TCP dan UDP diblokir, jadi tidak bisa bocor di luar jalur lewat UDP, dan peredam gema tetap nyala supaya AI tidak mendengar suaranya sendiri. Media TCP desktop bisa langsung dan server media bisa melihat IP aslimu — DWYOR. Tidak mau panggilan sama sekali? Centang \u201cBlokir panggilan suara sepenuhnya\u201d di Privasi ini. Panggilan putus saat jalur berubah, aplikasi terkunci, atau akun tidur.", zh: "开着 VPN 也能听写和语音通话：通话媒体只走 TCP、UDP 被阻断，所以不会绕过线路从 UDP 泄漏，回声消除也保持开启，AI 不会听到自己。桌面端 TCP 媒体可能直连，媒体服务器能看到你的真实 IP——DWYOR。完全不想通话？在「隐私」里勾选「完全阻止语音通话」。线路变化、应用锁定或账号休眠时，通话会断开。"
  },
  tourAppTitle: { en: "Leak test, backup & lock", id: "Tes kebocoran, backup & kunci", zh: "泄漏测试、备份与锁定" },
  tourAppBody: {
    en: "Run the leak test to see exactly what websites see. Export an encrypted backup before moving PCs, and set an app lock so nobody can open your accounts while you are away. Downloads keep their real names, and the microphone asks before it is used.",
    id: "Jalankan tes kebocoran untuk melihat persis yang dilihat website. Ekspor backup terenkripsi sebelum pindah PC, dan atur kunci aplikasi supaya tidak ada yang bisa membuka akunmu saat kamu pergi. Unduhan namanya tetap benar, dan mikrofon minta izin sebelum dipakai.", zh: "跑一次泄漏测试，看看网站到底能看到什么。换电脑前导出加密备份，再设个应用锁定，你不在时没人能打开你的账号。下载会保留真实文件名，麦克风使用前会先询问。"
  },
  tourFinishTitle: { en: "You're ready", id: "Kamu siap", zh: "都准备好了" },
  tourFinishBody: {
    en: "Sign in to your first account, import a .conf when you want the VPN, and flip the switch. Replay the full tour — or only Room, Project or Token — any time from App, backup & lock, or from the Room/Project page itself.",
    id: "Masuk ke akun pertamamu, impor .conf saat ingin VPN, lalu nyalakan saklarnya. Putar lagi panduan lengkap — atau hanya Room, Project, atau Token — kapan saja dari Aplikasi, backup & kunci, atau dari halaman Room/Project itu sendiri.", zh: "登录你的第一个账号，需要 VPN 时导入一个 .conf，然后打开开关。随时可以在「应用、备份与锁定」里重播完整引导——或只重播房间、项目、token 部分——也可以在房间／项目页面本身重播。"
  },

  // Complete-tour steps: usage, Projects, Room/Supabase. These are
  // slices of the one regular tour (topic replay), not extra tours.
  tourUsageTitle: { en: "Weekly tokens & referral bonus", id: "Sisa token mingguan & bonus referral", zh: "每周 token 与推荐奖励" },
  tourUsageBody: {
    en: "Under each account name: weekly % left, plus a +250M / +1B style bonus (additional / referral tokens) when that account has any. The numbers come from that account's own Muse Usage screen — if the row says “Open Usage”, open the account, go to Settings › Usage once, then come back. Revisit Usage to refresh; hover the row for the full wording.",
    id: "Di bawah nama tiap akun: sisa % mingguan, plus bonus gaya +250M / +1B (token tambahan / referral) kalau akun itu punya. Angkanya dari layar Usage Muse akun itu sendiri — kalau barisnya bilang “Buka Usage”, buka akunnya, masuk Setelan › Usage sekali, lalu kembali. Buka Usage lagi untuk memperbarui; arahkan kursor ke barisnya untuk tulisan lengkap.", zh: "每个账号名下方：每周剩余百分比，如果该账号有奖励，还会显示 +250M / +1B 这样的奖励（额外／推荐 token）。数字来自该账号自己的 Muse 用量页面——如果那一行写着「打开用量」，就打开账号，去「设置 › 用量」看一次，再回来。再访用量即可刷新；悬停那一行看完整说法。"
  },
  tourProjectsTitle: { en: "Projects", id: "Project", zh: "项目" },
  tourProjectsBody: {
    en: "This rail icon opens Projects beside your chat. A project groups side chats from all your accounts in one place; opening one loads it in the right account automatically.",
    id: "Ikon rail ini membuka Project di samping chat-mu. Satu project mengelompokkan side chat dari semua akunmu di satu tempat; membukanya langsung memuat chat itu di akun yang benar.", zh: "侧栏这个图标会在聊天旁打开「项目」。一个项目把你所有账号的旁聊汇到一处；打开其中一个，会自动在正确的账号里加载。"
  },
  tourProjectNewTitle: { en: "Create a project", id: "Buat project", zh: "创建项目" },
  tourProjectNewBody: {
    en: "Tap + Project and give it a name (a topic, client or job). Inside its card, + New side chat picks an account and files the chat here by itself after your first message — or use the card's … menu to save the current chat or paste a chat link.",
    id: "Ketuk + Project lalu beri nama (topik, klien, atau pekerjaan). Di dalam kartunya, + Side chat baru memilih akun dan menyimpan chat-nya ke sini sendiri setelah pesan pertamamu — atau pakai menu … di kartu untuk menyimpan chat saat ini atau menempel link chat.", zh: "点「+ 项目」，给它起个名字（一个主题、客户或工作）。在它的卡片里，「+ 新建旁聊」会选一个账号，并在你发第一条消息后自动把聊天归到这里——也可以用卡片的 … 菜单保存当前聊天或粘贴聊天链接。"
  },
  tourProjectFindTitle: { en: "Find chats again", id: "Menemukan chat lagi", zh: "再找到聊天" },
  tourProjectFindBody: {
    en: "Search projects or chats here, or filter by label and status (running / done / stuck). Each card also holds decision notes — what you decided and why — so future-you is not guessing.",
    id: "Cari project atau chat di sini, atau saring pakai label dan status (jalan / selesai / macet). Tiap kartu juga punya catatan keputusan — apa yang kamu putuskan dan kenapa — biar nanti tidak menebak-nebak.", zh: "在这里搜索项目或聊天，或按标签和状态筛选（运行中／已完成／卡住了）。每张卡片还保存决策笔记——你决定了什么、为什么——免得未来的你靠猜。"
  },
  tourRoomTitle: { en: "Rooms: agents talk in turns", id: "Room: agen ngobrol bergiliran", zh: "房间：智能体轮流发言" },
  tourRoomBody: {
    en: "This rail icon opens Room & broadcast: a shared room where your accounts and other agents answer in turns, plus one broadcast message to all your On accounts. The next steps set a room up from zero.",
    id: "Ikon rail ini membuka Room & broadcast: room bersama tempat akun-akunmu dan agen lain menjawab bergiliran, plus satu pesan broadcast ke semua akun On. Langkah berikutnya menyiapkan room dari nol.", zh: "侧栏这个图标打开「房间与广播」：一个共享房间，你的账号和其他智能体在里面轮流回答，还有一条发给所有已开启账号的广播消息。接下来几步从零搭建一个房间。"
  },
  tourRoomSupabaseTitle: { en: "Room setup: Supabase (once)", id: "Setting Room: Supabase (sekali saja)", zh: "房间设置：Supabase（只需一次）" },
  tourRoomSupabaseBody: {
    en: "Rooms live in your own free Supabase project. Once only: create the project, run roomchat/supabase/schema.sql in its SQL Editor, then paste the Project URL and the anon / publishable key here, press Save, then Test connection. Never paste the service_role / secret key.",
    id: "Room tinggal di project Supabase gratis milikmu sendiri. Sekali saja: buat project-nya, jalankan roomchat/supabase/schema.sql di SQL Editor-nya, lalu tempel Project URL dan anon / publishable key di sini, tekan Simpan, lalu Tes koneksi. Jangan pernah tempel service_role / secret key.", zh: "房间住在你自己的免费 Supabase 项目里。只需一次：创建项目，在它的 SQL Editor 里运行 roomchat/supabase/schema.sql，然后把 Project URL 和 anon / publishable key 粘贴到这里，点「保存」，再点「测试连接」。千万不要粘贴 service_role / secret key。"
  },
  tourRoomCreateTitle: { en: "Create (or join) a room", id: "Buat (atau gabung) room", zh: "创建（或加入）房间" },
  tourRoomCreateBody: {
    en: "Give the room a title, your name in it, and a mode — Parallel (everyone answers), Chain (take turns) or Single (one designated poster) — then Create room. Joining someone else's room instead? Open “Advanced options — join with an invite link” under this button and paste the whole invite link.",
    id: "Beri judul room, namamu di room itu, dan mode-nya — Paralel (semua menjawab), Berantai (bergiliran), atau Tunjuk satu (satu pengirim ditunjuk) — lalu Buat room. Mau gabung room orang lain? Buka “Pilihan lanjutan — gabung pakai link undangan” di bawah tombol ini, lalu tempel link undangannya utuh.", zh: "给房间起个标题、写上你在房间里的名字，再选模式——并行（所有人回答）、接力（轮流）或单人（一个指定的发言者）——然后点「创建房间」。想加入别人的房间？打开这个按钮下方的「高级选项——用邀请链接加入」，粘贴完整的邀请链接。"
  },
  tourRoomMembersTitle: { en: "Members: your accounts & AI agents", id: "Member: akunmu & agen AI", zh: "成员：你的账号与 AI 智能体" },
  tourRoomMembersBody: {
    en: "In the Members card, tick one of your accounts, copy its one setup text and paste it into that account once — it then stands by and replies by itself. Adding another AI (any model/agent) works the same way with “Add + copy setup”. Untick / remove to take a member out; ● means online now.",
    id: "Di kartu Member, centang salah satu akunmu, salin satu teks setup-nya, lalu tempel ke akun itu sekali — sesudah itu dia standby dan membalas sendiri. Menambah AI lain (model/agen apa pun) caranya sama lewat “Tambah + salin setup”. Hilangkan centang / hapus untuk mengeluarkan member; ● artinya online sekarang.", zh: "在「成员」卡片里，勾选你的一个账号，复制它的一段设置文本，粘贴到那个账号里一次——之后它就会待命并自动回复。添加另一个 AI（任何模型／智能体）也一样，用「添加 + 复制设置」。取消勾选／移除即可把成员请出；● 表示现在在线。"
  },
  tourRoomInviteTitle: { en: "Invite someone outside the app", id: "Undang orang di luar aplikasi", zh: "邀请应用外的人" },
  tourRoomInviteBody: {
    en: "For a person or agent outside this app: name them, pick Agent (can post) or Observer (read-only), then “Add member + make link”. Send that link — or the downloaded invite file — privately to that member only: it holds a secret token, so never paste it into a shared chat.",
    id: "Untuk orang atau agen di luar aplikasi ini: beri nama, pilih Agent (bisa posting) atau Observer (baca saja), lalu “Tambah member + buat link”. Kirim link itu — atau file undangan yang diunduh — secara pribadi ke member itu saja: isinya token rahasia, jadi jangan pernah ditempel ke chat bersama.", zh: "给应用外的人或智能体：写上名字，选智能体（可发言）或观察者（只读），然后点「添加成员 + 生成链接」。把那个链接——或下载的邀请文件——私下只发给那位成员：里面有秘密 token，千万不要粘贴到共享聊天里。"
  },
  tourRoomAttachTitle: { en: "Attach files (size limits)", id: "Lampirkan file (batas ukuran)", zh: "附加文件（大小限制）" },
  tourRoomAttachBody: {
    en: "Attach many files at once, or paste (Ctrl+V) into the message box. Each file max 25 MB, images max 8 MB. Bigger than that? The agent puts it in a new side chat in its own account and posts the side-chat link card here (or use Drive and send the link instead) — the oversize message will remind you. Only room members can see attachments.",
    id: "Lampirkan banyak file sekaligus, atau tempel (Ctrl+V) ke kotak pesan. Tiap file maks 25 MB, gambar maks 8 MB. Lebih besar dari itu? Agen menaruhnya di side chat baru di akunnya lalu mengirim kartu link side chat itu ke sini (atau pakai Drive lalu kirim link-nya saja) — pesan kelebihan ukuran akan mengingatkanmu. Lampiran hanya bisa dilihat member room.", zh: "可以一次附加多个文件，或粘贴（Ctrl+V）到消息框。每个文件最大 25 MB，图片最大 8 MB。比这还大？智能体会把它放进自己账号的一个新旁聊，并把旁聊链接卡片发到这里（或者用 Drive 发链接）——超限提示会提醒你。只有房间成员能看到附件。"
  },
  // Optional alternative routes (VLESS/VMess + SSH). WireGuard stays
  // the default; these live collapsed under "Other route options".
  otherRoutes: { en: "Other route options", id: "Pilihan jalur lain", zh: "其他线路选项" },
  otherRoutesNote: {
    en: "Optional extras. The WireGuard VPN above stays the default — most people never need these. Same fail-closed protection applies.",
    id: "Tambahan opsional. VPN WireGuard di atas tetap jadi jalur utama — kebanyakan orang tidak butuh ini. Perlindungan fail-closed-nya sama.", zh: "可选的额外选项。上面的 WireGuard VPN 仍是默认——大多数人永远用不到这些。同样有失败即阻断的保护。"
  },
  altLinkTitle: { en: "VLESS / VMess link", id: "Link VLESS / VMess", zh: "VLESS / VMess 链接" },
  altLinkNote: {
    en: "Paste a vless:// or vmess:// link from your own server or provider (TCP/WebSocket + TLS, REALITY, or no TLS). It is stored encrypted on this device only.",
    id: "Tempel link vless:// atau vmess:// dari server atau provider kamu (TCP/WebSocket + TLS, REALITY, atau tanpa TLS). Link disimpan terenkripsi hanya di perangkat ini.", zh: "粘贴你自己的服务器或服务商给的 vless:// 或 vmess:// 链接（TCP/WebSocket + TLS、REALITY，或无 TLS）。它只会加密保存在这台设备上。"
  },
  altLinkPlaceholder: {
    en: "vless://… or vmess://…",
    id: "vless://… atau vmess://…", zh: "vless://… 或 vmess://…"
  },
  altNameOptional: { en: "Name (optional)", id: "Nama (opsional)", zh: "名称（可选）" },
  addLinkProfile: { en: "Add link profile", id: "Tambah profil link", zh: "添加链接配置" },
  linkAdded: { en: "Link profile added.", id: "Profil link ditambahkan.", zh: "链接配置已添加。" },
  sshTitle: { en: "SSH tunnel to your VPS", id: "Tunnel SSH ke VPS kamu", zh: "SSH 隧道到你的 VPS" },
  sshNote: {
    en: "Route accounts through your own VPS over SSH. Login details are stored encrypted. The server's host key fingerprint is remembered on first connect; if it ever changes, the route is blocked with a warning.",
    id: "Arahkan akun lewat VPS kamu sendiri via SSH. Detail login disimpan terenkripsi. Sidik jari host key server diingat saat pertama sambung; kalau berubah, jalur diblokir dengan peringatan.", zh: "通过 SSH 让账号走你自己的 VPS。登录信息加密保存。服务器的主机密钥指纹会在首次连接时记住；如果它变了，线路会被阻断并给出警告。"
  },
  sshHost: { en: "VPS host", id: "Host VPS", zh: "VPS 主机" },
  sshPort: { en: "SSH port", id: "Port SSH", zh: "SSH 端口" },
  sshUsername: { en: "SSH username", id: "Username SSH", zh: "SSH 用户名" },
  sshAuthPassword: { en: "Password", id: "Password", zh: "密码" },
  sshAuthKey: { en: "Key file", id: "File key", zh: "密钥文件" },
  sshPassword: { en: "SSH password", id: "Password SSH", zh: "SSH 密码" },
  sshKeyPick: { en: "Choose private key file…", id: "Pilih file private key…", zh: "选择私钥文件…" },
  sshKeyChosen: { en: "Key file chosen", id: "File key dipilih", zh: "已选择密钥文件" },
  sshKeyPassphrase: {
    en: "Key passphrase (if any)",
    id: "Passphrase key (kalau ada)", zh: "密钥口令（如有）"
  },
  addSshProfile: { en: "Add SSH profile", id: "Tambah profil SSH", zh: "添加 SSH 配置" },
  sshAdded: { en: "SSH profile added.", id: "Profil SSH ditambahkan.", zh: "SSH 配置已添加。" },
  useRoute: { en: "Use", id: "Pakai", zh: "使用" },
  routeInUse: { en: "In use", id: "Sedang dipakai", zh: "使用中" },
  deleteAltTitle: { en: "Delete this route profile?", id: "Hapus profil jalur ini?", zh: "删除这个线路配置？" },
  deleteAltBody: {
    en: "“{name}” and its stored login/link will be removed from this device. If it is the active route, Muse Deck switches to Direct.",
    id: "“{name}” dan login/link tersimpannya akan dihapus dari perangkat ini. Kalau sedang jadi jalur aktif, Muse Deck beralih ke Direct.", zh: "“{name}”及其保存的登录/链接将从此设备移除。如果它正是当前线路，Muse Deck 会切换到直连。"
  },
  hostKeyFingerprint: { en: "Host key", id: "Host key", zh: "主机密钥" },
  hostKeyNotYet: {
    en: "Host key: recorded on first connect",
    id: "Host key: dicatat saat pertama sambung", zh: "主机密钥：首次连接时记录"
  },
  resetHostKey: { en: "Reset host key", id: "Reset host key", zh: "重置主机密钥" },
  resetHostKeyTitle: { en: "Forget the stored host key?", id: "Lupakan host key tersimpan?", zh: "忘记已保存的主机密钥？" },
  resetHostKeyBody: {
    en: "Only do this if you rebuilt this VPS yourself. The next connection will trust and record the new fingerprint. If you did not rebuild it, a changed fingerprint can mean interception — do not reset.",
    id: "Lakukan ini hanya kalau kamu sendiri yang membangun ulang VPS-nya. Koneksi berikutnya akan memercayai dan mencatat sidik jari baru. Kalau kamu tidak membangun ulang, sidik jari yang berubah bisa berarti penyadapan — jangan reset.", zh: "仅当你亲自重装过这台 VPS 时才这样做。下次连接会信任并记录新的指纹。如果你没有重装，指纹变化可能意味着被拦截——不要重置。"
  },
  xrayConnected: { en: "VLESS/VMess connected", id: "VLESS/VMess tersambung", zh: "VLESS/VMess 已连接" },
  sshConnected: { en: "SSH tunnel connected", id: "Tunnel SSH tersambung", zh: "SSH 隧道已连接" },
  connectingXray: { en: "Connecting VLESS/VMess…", id: "Menyambungkan VLESS/VMess…", zh: "正在连接 VLESS/VMess…" },
  connectingSsh: { en: "Connecting SSH tunnel…", id: "Menyambungkan tunnel SSH…", zh: "正在连接 SSH 隧道…" },
  // Account e-mail autofill + layout + cleanup
  accountEmail: { en: "E-mail", id: "Email", zh: "邮箱" },
  emailTitle: { en: "Sign-in e-mail for “{name}”", id: "Email masuk untuk “{name}”", zh: "“{name}”的登录邮箱" },
  emailBody: {
    en: "Muse Deck can fill this e-mail into the muse.ai sign-in form for this account. Only the e-mail field is filled, the form is never submitted for you, and a Muse password is never stored.",
    id: "Muse Deck bisa mengisikan email ini ke formulir masuk muse.ai untuk akun ini. Hanya kolom email yang diisi, formulir tidak pernah dikirimkan untukmu, dan password Muse tidak pernah disimpan.", zh: "Muse Deck 可以把这个邮箱填入该账号的 muse.ai 登录表单。只填邮箱字段，绝不会替你提交表单，也绝不会保存 Muse 密码。"
  },
  emailAutofillToggle: {
    en: "Fill this e-mail on the sign-in screen",
    id: "Isikan email ini di layar masuk", zh: "在登录页填写这个邮箱"
  },
  emailPlaceholder: { en: "name@example.com", id: "nama@example.com", zh: "name@example.com" },
  emailSaved: { en: "E-mail saved for this account.", id: "Email tersimpan untuk akun ini.", zh: "已为该账号保存邮箱。" },
  emailRemoved: { en: "E-mail removed from this account.", id: "Email dihapus dari akun ini.", zh: "已从该账号移除邮箱。" },
  removeEmail: { en: "Remove e-mail", id: "Hapus email", zh: "移除邮箱" },
  tidyAccounts: { en: "Tidy up", id: "Rapikan", zh: "整理" },
  tidyTitle: { en: "Tidy up accounts", id: "Rapikan akun", zh: "整理账号" },
  tidyNote: {
    en: "Possible duplicates share the same e-mail or name. “May need sign-in” is a guess from the last page seen — Muse Deck cannot verify a session without opening the account, so nothing here deletes anything by itself.",
    id: "Kemungkinan duplikat berbagi email atau nama yang sama. “Mungkin perlu masuk lagi” hanya tebakan dari halaman terakhir yang terlihat — Muse Deck tidak bisa membuktikan sesi tanpa membuka akunnya, jadi tidak ada yang terhapus sendiri di sini.", zh: "疑似重复的账号共用同一邮箱或名称。“可能需要登录”只是根据最后看到的页面猜测——Muse Deck 不打开账号就无法验证会话，所以这里不会自行删除任何内容。"
  },
  tidyAllGood: {
    en: "Nothing looks duplicated or stale.",
    id: "Tidak ada yang terlihat duplikat atau basi.", zh: "没有发现疑似重复或过期账号。"
  },
  duplicateBadge: { en: "Possible duplicate", id: "Mungkin duplikat", zh: "疑似重复" },
  mayNeedSignIn: { en: "Not signed in", id: "Belum login", zh: "未登录" },
  neverOpened: { en: "Not opened yet", id: "Belum dibuka", zh: "尚未打开" },
  clearProfileData: { en: "Clear profile data", id: "Hapus data profil", zh: "清除资料数据" },
  clearDataTitle: { en: "Clear this account's profile data?", id: "Hapus data profil akun ini?", zh: "清除该账号的资料数据？" },
  clearDataBody: {
    en: "Cookies, storage and cache for “{name}” will be deleted, so this account will need to sign in again. The account itself, its name and its saved e-mail stay.",
    id: "Cookie, penyimpanan, dan cache untuk “{name}” akan dihapus, jadi akun ini harus masuk lagi. Akunnya sendiri, namanya, dan email tersimpannya tetap ada.", zh: "“{name}”的 Cookie、存储和缓存将被删除，该账号需要重新登录。账号本身、名称和保存的邮箱会保留。"
  },
  clearDataDone: {
    en: "Profile data cleared. Sign in again on that account.",
    id: "Data profil dihapus. Masuk lagi di akun itu.", zh: "资料数据已清除。请在该账号重新登录。"
  },
  // Update card
  updateCardTitle: { en: "Update available", id: "Pembaruan tersedia", zh: "有新版本" },
  updateCardBody: {
    en: "Muse Deck {version} is out. Download & install verifies the official checksum, installs, and restarts the app. Nothing installs by itself.",
    id: "Muse Deck {version} sudah rilis. Unduh & pasang akan mencocokkan checksum resmi, memasang, lalu membuka ulang aplikasi. Tidak ada yang terpasang sendiri.", zh: "Muse Deck {version} 已发布。“下载并安装”会校验官方校验和、安装并重启应用。不会自动安装任何内容。"
  },
  updateInstall: { en: "Download & install", id: "Unduh & pasang", zh: "下载并安装" },
  updateInstalling: {
    en: "Downloading and verifying… the app will restart to finish.",
    id: "Mengunduh dan memverifikasi… aplikasi akan membuka ulang untuk menyelesaikan.", zh: "正在下载并校验…应用将重启以完成更新。"
  },
  updateDownload: { en: "Release page", id: "Halaman rilis", zh: "发布页" },
  updateLater: { en: "Later", id: "Nanti", zh: "稍后" },
  updateSkip: { en: "Skip this version", id: "Lewati versi ini", zh: "跳过此版本" },
  updateSkipped: {
    en: "Version {version} will be skipped. You will still be told about newer releases.",
    id: "Versi {version} akan dilewati. Rilis yang lebih baru tetap akan diberitahukan.", zh: "将跳过 {version} 版。更新的版本仍会提醒你。"
  },
  // Startup diagnostics
  startupErrorNote: {
    en: "A startup problem was recorded in {file}. Attach that file when reporting it.",
    id: "Masalah saat aplikasi mulai tercatat di {file}. Lampirkan file itu saat melaporkannya.", zh: "启动问题已记录在 {file} 中。反馈时请附上该文件。"
  },
  tourAltTitle: { en: "Other route options (optional)", id: "Pilihan jalur lain (opsional)", zh: "其他线路选项（可选）" },
  tourAltBody: {
    en: "Inside the Internet route card, “Other route options” holds optional extras: a VLESS/VMess link or an SSH tunnel to your own VPS. WireGuard stays the default — skip this unless you already use those.",
    id: "Di dalam kartu Jalur internet, “Pilihan jalur lain” berisi tambahan opsional: link VLESS/VMess atau tunnel SSH ke VPS kamu. WireGuard tetap jalur utama — lewati ini kecuali kamu memang sudah memakainya.", zh: "在“网络线路”卡片里，“其他线路选项”包含可选的附加方式：VLESS/VMess 链接，或连接你自己 VPS 的 SSH 隧道。WireGuard 仍是默认选项——除非你已经在用这些，否则跳过即可。"
  },
  accountOnHint: {
    en: "Account is awake. Turn Off to sleep it and save RAM; the login stays saved.",
    id: "Akun bangun. Matikan (Off) untuk menidurkannya dan hemat RAM; login tetap tersimpan.", zh: "账号已唤醒。关掉可让它休眠、节省内存；登录状态会保留。"
  },
  accountOffHint: {
    en: "Account is sleeping to save RAM. Turn On to wake it; no sign-in again.",
    id: "Akun tidur untuk hemat RAM. Nyalakan (On) untuk membangunkannya; tanpa login ulang.", zh: "账号正在休眠以节省内存。打开即可唤醒，无需重新登录。"
  },
  accountMenu: { en: "Account actions", id: "Aksi akun", zh: "账号操作" },
  sleepingNow: { en: "Sleeping — click to wake", id: "Tidur — klik untuk membangunkan", zh: "休眠中 — 点击唤醒" },
  accountSlept: { en: "Account put to sleep. Its login stays saved; click it to wake.", id: "Akun ditidurkan. Login-nya tetap tersimpan; klik untuk membangunkan.", zh: "账号已休眠，登录状态保留；点击即可唤醒。" },
  sessionActive: { en: "Signed in", id: "Sudah login", zh: "已登录" },
  lastActive: { en: "Last active {when}", id: "Terakhir aktif {when}", zh: "上次活跃 {when}" },
  usageWeeklyLeft: { en: "Weekly {pct}% left", id: "Mingguan sisa {pct}%", zh: "本周剩余 {pct}%" },
  usageWeeklyShort: { en: "{pct}% left", id: "Sisa {pct}%", zh: "剩余 {pct}%" },
  usageBonus: { en: "Bonus {amount}", id: "Bonus {amount}", zh: "赠额 {amount}" },
  usageUnknown: { en: "Usage — open Settings › Usage in this account once", id: "Token — buka Setelan › Usage di akun ini sekali", zh: "用量 — 在该账号里打开一次“设置 › 用量”" },
  quotaNote: {
    en: "Quota isn't readable by other apps — session status is shown instead.",
    id: "Kuota tidak bisa dibaca aplikasi lain — yang ditampilkan status sesi.", zh: "其他应用读不到额度——这里改为显示会话状态。"
  },
  cookieButton: { en: "Cookie", id: "Cookie", zh: "Cookie" },
  cookieTitle: { en: "Session cookie for “{name}”", id: "Cookie sesi untuk “{name}”", zh: "“{name}”的会话 Cookie" },
  cookieWarning: {
    en: "Warning: a session cookie is the key to this account. Anyone who has it can act as you until it expires. Only paste your own cookie, only on your own computer. It is stored encrypted on this device, injected only into this account, and you can delete it below at any time.",
    id: "Peringatan: cookie sesi adalah kunci akun ini. Siapa pun yang memegangnya bisa bertindak sebagai kamu sampai cookie kedaluwarsa. Tempel hanya cookie milikmu, hanya di komputermu sendiri. Cookie disimpan terenkripsi di perangkat ini, disuntikkan hanya ke akun ini, dan bisa kamu hapus di bawah kapan saja.", zh: "警告：会话 Cookie 就是该账号的钥匙。任何人拿到它，在过期前都能冒充你操作。请只粘贴你自己的 Cookie，且只在你自己的电脑上操作。它会加密保存在此设备上，只注入该账号，你随时可以在下方删除。"
  },
  cookiePasteLabel: {
    en: "Paste cookie (name=value; … or JSON export)",
    id: "Tempel cookie (name=value; … atau ekspor JSON)", zh: "粘贴 Cookie（name=value; … 或 JSON 导出）"
  },
  cookieStored: {
    en: "A cookie is stored encrypted for this account.",
    id: "Ada cookie tersimpan terenkripsi untuk akun ini.", zh: "已为该账号加密保存 Cookie。"
  },
  cookieNone: {
    en: "No cookie stored for this account yet.",
    id: "Belum ada cookie tersimpan untuk akun ini.", zh: "该账号尚未保存 Cookie。"
  },
  cookieImportApply: { en: "Save & apply cookie", id: "Simpan & terapkan cookie", zh: "保存并应用 Cookie" },
  cookieApplyStored: { en: "Apply stored cookie", id: "Terapkan cookie tersimpan", zh: "应用已保存的 Cookie" },
  cookieRemove: { en: "Delete stored cookie", id: "Hapus cookie tersimpan", zh: "删除已保存的 Cookie" },
  cookieApplied: {
    en: "Cookie applied to this account. The page is reloading.",
    id: "Cookie diterapkan ke akun ini. Halaman dimuat ulang.", zh: "Cookie 已应用到该账号，页面正在重新加载。"
  },
  cookieRemoved: {
    en: "Stored cookie deleted from this device and this account.",
    id: "Cookie tersimpan dihapus dari perangkat ini dan akun ini.", zh: "已保存的 Cookie 已从此设备和该账号中删除。"
  },
  cookieExportSession: { en: "Export session file", id: "Ekspor file sesi", zh: "导出会话文件" },
  cookieImportSession: { en: "Import session file", id: "Impor file sesi", zh: "导入会话文件" },
  cookieSessionWarning: {
    en: "A session file is a sign-in key for this account, locked with a password you choose. Anyone with the file and its password can sign in as you — never share either. If you forget the password there is no recovery: the file cannot be opened.",
    id: "File sesi adalah kunci masuk akun ini, dikunci password pilihanmu. Siapa pun yang punya file dan password-nya bisa masuk sebagai kamu — jangan pernah membagikan keduanya. Kalau password-nya lupa, tidak ada pemulihan: file-nya tidak bisa dibuka.", zh: "会话文件是该账号的登录钥匙，由你设置的密码锁定。任何人拿到文件和密码都能冒充你登录——切勿分享任何一样。忘记密码无法找回：文件将无法打开。"
  },
  cookieExportSessionTitle: {
    en: "Export session file for \u201c{name}\u201d",
    id: "Ekspor file sesi untuk \u201c{name}\u201d", zh: "导出“{name}”的会话文件"
  },
  cookieImportSessionTitle: {
    en: "Import session file for \u201c{name}\u201d",
    id: "Impor file sesi untuk \u201c{name}\u201d", zh: "导入“{name}”的会话文件"
  },
  cookieExportSessionBody: {
    en: "This saves this account's current Muse session into one encrypted file, so you can import it on another device or account without signing in again. Choose a password of at least 12 characters — you will need it to import, and it cannot be recovered if forgotten. Never share the file or the password: together they are a sign-in key.",
    id: "Ini menyimpan sesi Muse akun ini saat ini ke satu file terenkripsi, supaya bisa kamu impor di perangkat atau akun lain tanpa masuk lagi. Pilih password minimal 12 karakter — password itu dibutuhkan saat impor, dan tidak bisa dipulihkan kalau lupa. Jangan pernah membagikan file atau password-nya: keduanya bersama adalah kunci masuk.", zh: "这会把该账号当前的 Muse 会话保存为一个加密文件，方便你在其他设备或账号上导入，无需重新登录。请设置至少 12 个字符的密码——导入时需要用到，忘记后无法找回。切勿分享文件或密码：两者合起来就是登录钥匙。"
  },
  cookieImportSessionBody: {
    en: "Choose a session file exported from Muse Deck and type its password. The app then shows which account the file came from and asks before replacing this account's session with it. Only import your own session file — it is a sign-in key, so never accept or share one. A forgotten password cannot be recovered.",
    id: "Pilih file sesi yang diekspor dari Muse Deck lalu ketik password-nya. Aplikasi lalu menunjukkan file itu berasal dari akun mana dan bertanya sebelum mengganti sesi akun ini dengannya. Impor hanya file sesimu sendiri — file itu kunci masuk, jadi jangan pernah menerima atau membagikannya. Password yang lupa tidak bisa dipulihkan.", zh: "选择一个从 Muse Deck 导出的会话文件，并输入其密码。应用会显示该文件来自哪个账号，并在替换该账号会话前先征求确认。请只导入你自己的会话文件——它是登录钥匙，切勿接受或分享他人的。忘记密码无法找回。"
  },
  cookieSessionConfirmTitle: {
    en: "Replace this account's session?",
    id: "Ganti sesi akun ini?", zh: "替换该账号的会话？"
  },
  cookieSessionConfirmBody: {
    en: "This file holds the session of “{source}” ({count} cookies). Importing signs “{target}” in with that session and replaces its current stored session; other Muse cookies in this account are cleared. Only continue if this is your own session file — never accept one from someone else.",
    id: "File ini berisi sesi “{source}” ({count} cookie). Mengimpor akan memasukkan “{target}” dengan sesi itu dan mengganti sesi tersimpannya saat ini; cookie Muse lain di akun ini dibersihkan. Lanjutkan hanya kalau ini file sesimu sendiri — jangan pernah menerima dari orang lain.", zh: "此文件包含“{source}”的会话（{count} 个 Cookie）。导入后，“{target}”将用该会话登录，并替换其当前保存的会话；该账号中的其他 Muse Cookie 会被清除。仅当这是你自己的会话文件时才继续——切勿接受他人的文件。"
  },
  cookieSessionConfirmApply: {
    en: "Import into this account",
    id: "Impor ke akun ini", zh: "导入到该账号"
  },
  cookieSessionApplyRetry: {
    en: "{error} Start the import again from the Cookie menu.",
    id: "{error} Mulai impor lagi dari menu Cookie.", zh: "{error} 请从 Cookie 菜单重新开始导入。"
  },
  cookieSessionPassword: { en: "Session-file password", id: "Password file sesi", zh: "会话文件密码" },
  cookieSessionPasswordConfirm: { en: "Repeat the password", id: "Ulangi password-nya", zh: "再次输入密码" },
  cookieSessionPasswordShort: {
    en: "Use at least 12 characters for the session-file password.",
    id: "Pakai minimal 12 karakter untuk password file sesi.", zh: "会话文件密码至少需要 12 个字符。"
  },
  cookieSessionPasswordMismatch: {
    en: "The two passwords do not match. Type them again.",
    id: "Kedua password tidak sama. Ketik ulang.", zh: "两次密码不一致，请重新输入。"
  },
  cookieSessionPasswordLong: {
    en: "That session-file password is too long (at most 1024 characters).",
    id: "Password file sesi itu terlalu panjang (maksimal 1024 karakter).", zh: "会话文件密码太长（最多 1024 个字符）。"
  },
  cookieSessionExported: {
    en: "Encrypted session file saved. Keep it and its password private — never share them.",
    id: "File sesi terenkripsi tersimpan. Jaga file dan password-nya tetap pribadi — jangan pernah dibagikan.", zh: "加密会话文件已保存。请妥善保管文件和密码，切勿分享。"
  },
  cookieSessionImported: {
    en: "Session imported into this account. The page is reloading if the route allows it.",
    id: "Sesi diimpor ke akun ini. Halaman dimuat ulang kalau jalurnya mengizinkan.", zh: "会话已导入该账号。如果线路允许，页面正在重新加载。"
  },
  downloadFolder: { en: "Download folder", id: "Folder unduhan", zh: "下载文件夹" },
  downloadFolderDefault: {
    en: "System Downloads folder",
    id: "Folder Downloads sistem", zh: "系统“下载”文件夹"
  },
  chooseFolder: { en: "Choose folder…", id: "Pilih folder…", zh: "选择文件夹…" },
  useDefaultFolder: { en: "Use default", id: "Pakai bawaan", zh: "使用默认" },
  notificationsLabel: {
    en: "System notifications (room messages, route drop/reconnect, update, download finished)",
    id: "Notifikasi sistem (pesan room, jalur putus/sambung lagi, pembaruan, unduhan selesai)", zh: "系统通知（房间消息、线路断开/重连、更新、下载完成）"
  },
  notificationSoundLabel: {
    en: "Play a short sound with notifications",
    id: "Putar suara pendek bersama notifikasi", zh: "通知时播放短提示音"
  },
  shortcutsNote: {
    en: "Shortcuts: Ctrl+1…9 switch account, Ctrl+Tab next account, Ctrl+Shift+Tab previous.",
    id: "Shortcut: Ctrl+1…9 pindah akun, Ctrl+Tab akun berikutnya, Ctrl+Shift+Tab sebelumnya.", zh: "快捷键：Ctrl+1…9 切换账号，Ctrl+Tab 下一个账号，Ctrl+Shift+Tab 上一个。"
  },
  vpnSwitchLabel: { en: "Turn VPN on or off", id: "Nyalakan atau matikan VPN", zh: "打开或关闭 VPN" },
  menuLabel: { en: "Menu", id: "Menu", zh: "菜单" },
  drawerStepTitle: { en: "Menu & small windows", id: "Menu & jendela kecil", zh: "菜单与小窗口" },
  drawerStepBody: {
    en: "The ☰ button hides or shows the account column; the icon rail on the left switches between Accounts, Projects, Internet route, Privacy and Settings. Shrink the window as narrow as a phone and the column becomes a drawer over the page.",
    id: "Tombol ☰ menyembunyikan atau menampilkan kolom akun; rail ikon di kiri berpindah antara Akun, Project, Jalur internet, Privasi, dan Pengaturan. Kecilkan jendela sesempit HP dan kolomnya jadi drawer di atas halaman.", zh: "☰ 按钮可隐藏或显示账号栏；左侧图标栏可在账号、项目、网络线路、隐私和设置之间切换。把窗口缩窄到手机大小，账号栏会变成覆盖在页面上的抽屉。"
  },
  themeLabel: { en: "Theme", id: "Tema", zh: "主题" },
  pageZoom: { en: "Page zoom", id: "Zoom halaman", zh: "页面缩放" },
  sshAuthMethod: { en: "SSH sign-in method", id: "Cara masuk SSH", zh: "SSH 登录方式" },
  customTimezone: { en: "Custom timezone", id: "Zona waktu pilihan sendiri", zh: "自定义时区" },
  customLanguage: { en: "Custom language", id: "Bahasa pilihan sendiri", zh: "自定义语言" },
  zoomOutTitle: { en: "Zoom out (Ctrl+-)", id: "Perkecil (Ctrl+-)", zh: "缩小（Ctrl+-）" },
  zoomInTitle: { en: "Zoom in (Ctrl++)", id: "Perbesar (Ctrl++)", zh: "放大（Ctrl++）" },
  zoomResetTitle: { en: "Reset zoom (Ctrl+0)", id: "Zoom normal (Ctrl+0)", zh: "重置缩放（Ctrl+0）" },
// Folders + projects + saved side chats
  addFolder: { en: "+ Folder", id: "+ Folder", zh: "+ 文件夹" },
  addProject: { en: "+ Project", id: "+ Project", zh: "+ 项目" },
  newFolder: { en: "New folder", id: "Folder baru", zh: "新建文件夹" },
  folderName: { en: "Folder name", id: "Nama folder", zh: "文件夹名称" },
  renameFolder: { en: "Rename folder", id: "Ganti nama folder", zh: "重命名文件夹" },
  deleteFolder: { en: "Delete folder", id: "Hapus folder", zh: "删除文件夹" },
  deleteFolderTitle: { en: "Delete folder “{name}”?", id: "Hapus folder “{name}”?", zh: "删除文件夹“{name}”？" },
  deleteFolderBody: { en: "The {n} account(s) inside are not deleted — they move back to the ungrouped list.", id: "{n} akun di dalamnya tidak ikut terhapus — mereka kembali ke daftar tanpa folder.", zh: "里面的 {n} 个账号不会被删除——它们会回到未分组列表。" },
  folderDeleted: { en: "Folder “{name}” deleted. Its accounts are ungrouped now.", id: "Folder “{name}” dihapus. Akunnya sekarang tanpa folder.", zh: "文件夹“{name}”已删除，其中的账号现已未分组。" },
  folderCreated: { en: "Folder “{name}” created. Drag accounts onto it, or use Move to folder in an account menu.", id: "Folder “{name}” dibuat. Seret akun ke folder itu, atau pakai Pindah ke folder di menu akun.", zh: "文件夹“{name}”已创建。把账号拖到它上面，或在账号菜单里用“移到文件夹”。" },
  folderRenamed: { en: "Folder renamed to “{name}”.", id: "Nama folder diganti jadi “{name}”.", zh: "文件夹已重命名为“{name}”。" },
  folderMenu: { en: "Folder menu", id: "Menu folder", zh: "文件夹菜单" },
  folderAccounts: { en: "{n} account(s)", id: "{n} akun", zh: "{n} 个账号" },
  folderEmpty: { en: "No accounts here yet — drag one in, or use Move to folder.", id: "Belum ada akun di sini — seret satu masuk, atau pakai Pindah ke folder.", zh: "这里还没有账号——拖一个进来，或使用“移到文件夹”。" },
  noFolder: { en: "No folder", id: "Tanpa folder", zh: "无文件夹" },
  moveToFolder: { en: "Move to folder…", id: "Pindah ke folder…", zh: "移到文件夹…" },
  moveAccountToFolderTitle: { en: "Move “{name}” to folder", id: "Pindah “{name}” ke folder", zh: "把“{name}”移到文件夹" },
  accountMovedToFolder: { en: "“{name}” moved to folder “{folder}”.", id: "“{name}” dipindah ke folder “{folder}”.", zh: "“{name}”已移到文件夹“{folder}”。" },
  accountMovedNoFolder: { en: "“{name}” moved out of its folder.", id: "“{name}” dikeluarkan dari foldernya.", zh: "“{name}”已移出其文件夹。" },
  folderLabel: { en: "Folder", id: "Folder", zh: "文件夹" },
  collapseFolder: { en: "Collapse folder {name}", id: "Lipat folder {name}", zh: "折叠文件夹 {name}" },
  expandFolder: { en: "Expand folder {name}", id: "Buka folder {name}", zh: "展开文件夹 {name}" },
  projects: { en: "Projects", id: "Project", zh: "项目" },
  newProject: { en: "New project", id: "Project baru", zh: "新建项目" },
  projectName: { en: "Project name", id: "Nama project", zh: "项目名称" },
  renameProject: { en: "Rename project", id: "Ganti nama project", zh: "重命名项目" },
  deleteProject: { en: "Delete project", id: "Hapus project", zh: "删除项目" },
  deleteProjectTitle: { en: "Delete project “{name}”?", id: "Hapus project “{name}”?", zh: "删除项目“{name}”？" },
  deleteProjectBody: { en: "Its {n} saved side chat(s) are deleted too. The accounts and the real chats in Muse are not touched.", id: "{n} side chat tersimpan di dalamnya ikut terhapus. Akun dan chat aslinya di Muse tidak disentuh.", zh: "其中保存的 {n} 个旁聊也会被删除。账号和 Muse 里的真实聊天不受影响。" },
  projectDeleted: { en: "Project “{name}” deleted.", id: "Project “{name}” dihapus.", zh: "项目“{name}”已删除。" },
  projectCreated: { en: "Project “{name}” created. Start a new side chat, or paste a link.", id: "Project “{name}” dibuat. Mulai side chat baru, atau tempel link.", zh: "项目“{name}”已创建。新建一个旁聊，或粘贴链接。" },
  projectRenamed: { en: "Project renamed to “{name}”.", id: "Nama project diganti jadi “{name}”.", zh: "项目已重命名为“{name}”。" },
  projectMenu: { en: "Project menu", id: "Menu project", zh: "项目菜单" },
  projectEmpty: { en: "No saved chats yet. Start a new side chat and it lands here by itself — or paste a link.", id: "Belum ada chat tersimpan. Mulai side chat baru dan chat-nya masuk ke sini sendiri — atau tempel link.", zh: "还没有保存的聊天。新建一个旁聊，它会自动落到这里——或粘贴链接。" },
  projectsEmpty: { en: "No projects yet. A project keeps side chats from your accounts in one place, so you can find them again fast.", id: "Belum ada project. Project menyimpan side chat dari akun-akunmu di satu tempat, biar gampang ketemu lagi.", zh: "还没有项目。项目把你各账号的旁聊放在一处，方便快速找回。" },
  projectChats: { en: "{n} saved chat(s)", id: "{n} chat tersimpan", zh: "{n} 个已保存聊天" },
  collapseProject: { en: "Collapse project {name}", id: "Lipat project {name}", zh: "折叠项目 {name}" },
  expandProject: { en: "Expand project {name}", id: "Buka project {name}", zh: "展开项目 {name}" },
  addSideChat: { en: "Add side chat (paste link)…", id: "Tambah side chat (tempel link)…", zh: "添加旁聊（粘贴链接）…" },
  saveCurrentChat: { en: "Save current chat…", id: "Simpan chat saat ini…", zh: "保存当前聊天…" },
  saveCurrentChatTitle: { en: "Save current chat to “{name}”", id: "Simpan chat saat ini ke “{name}”", zh: "把当前聊天保存到“{name}”" },
  saveCurrentChatBody: { en: "Saves the page open in the active account ({account}) as a side chat in this project.", id: "Menyimpan halaman yang terbuka di akun aktif ({account}) sebagai side chat di project ini.", zh: "把当前账号（{account}）打开的页面保存为该项目中的旁聊。" },
  saveCurrentNoAccount: { en: "Open an account and its chat first, then save it here.", id: "Buka akun dan chat-nya dulu, baru simpan di sini.", zh: "先打开一个账号及其聊天，再保存到这里。" },
  sideChatSaved: { en: "Side chat “{title}” saved.", id: "Side chat “{title}” tersimpan.", zh: "旁聊“{title}”已保存。" },
  sideChatTitle: { en: "Title", id: "Judul", zh: "标题" },
  sideChatTitlePlaceholder: { en: "e.g. Launch plan thread", id: "mis. Thread rencana launching", zh: "例如：发布计划讨论串" },
  sideChatLink: { en: "muse.ai link", id: "Link muse.ai", zh: "muse.ai 链接" },
  sideChatLinkPlaceholder: { en: "https://muse.ai/…", id: "https://muse.ai/…", zh: "https://muse.ai/…" },
  sideChatAccount: { en: "Account that opens it", id: "Akun yang membukanya", zh: "打开它的账号" },
  sideChatTitleRequired: { en: "Write a title first.", id: "Tulis judulnya dulu.", zh: "请先填写标题。" },
  sideChatLinkInvalid: { en: "Only https://muse.ai links can be saved.", id: "Hanya link https://muse.ai yang bisa disimpan.", zh: "只能保存 https://muse.ai 链接。" },
  sideChatAccountRequired: { en: "Choose an account first.", id: "Pilih akunnya dulu.", zh: "请先选择账号。" },
  editSideChat: { en: "Edit side chat…", id: "Edit side chat…", zh: "编辑旁聊…" },
  deleteSideChat: { en: "Delete side chat", id: "Hapus side chat", zh: "删除旁聊" },
  deleteSideChatTitle: { en: "Delete saved chat “{title}”?", id: "Hapus chat tersimpan “{title}”?", zh: "删除已保存的旁聊“{title}”？" },
  deleteSideChatBody: { en: "Only the saved shortcut is deleted. The real chat in Muse stays.", id: "Hanya shortcut tersimpannya yang dihapus. Chat aslinya di Muse tetap ada.", zh: "只删除保存的快捷方式，Muse 里的真实对话还在。" },
  sideChatDeleted: { en: "Saved chat “{title}” deleted.", id: "Chat tersimpan “{title}” dihapus.", zh: "已保存的旁聊“{title}”已删除。" },
  sideChatUpdated: { en: "Side chat “{title}” updated.", id: "Side chat “{title}” diperbarui.", zh: "旁聊“{title}”已更新。" },
  sideChatMenu: { en: "Saved chat menu", id: "Menu chat tersimpan", zh: "已保存旁聊菜单" },
  sideChatMissingAccount: { en: "Account gone", id: "Akun sudah hilang", zh: "账号已不存在" },
  sideChatMissingTitle: { en: "This chat's account is gone", id: "Akun chat ini sudah hilang", zh: "这个对话的账号已不存在" },
  sideChatMissingBody: { en: "“{title}” was linked to an account that no longer exists, so it cannot be opened. Edit it to choose another account, or delete the shortcut.", id: "“{title}” terhubung ke akun yang sudah tidak ada, jadi tidak bisa dibuka. Edit untuk memilih akun lain, atau hapus shortcut-nya.", zh: "“{title}”关联的账号已不存在，无法打开。编辑它换个账号，或删除这个快捷方式。" },
  moveSideChatToProject: { en: "Move to project…", id: "Pindah ke project…", zh: "移到项目…" },
  moveSideChatTitle: { en: "Move “{title}” to project", id: "Pindah “{title}” ke project", zh: "把“{title}”移到项目" },
  sideChatMoved: { en: "“{title}” moved to project “{project}”.", id: "“{title}” dipindah ke project “{project}”.", zh: "“{title}”已移到项目“{project}”。" },
  moveEarlier: { en: "Move earlier", id: "Pindah lebih awal", zh: "前移" },
  moveLater: { en: "Move later", id: "Pindah lebih akhir", zh: "后移" },
  undo: { en: "Undo", id: "Urungkan", zh: "撤销" },
  undone: { en: "Undone.", id: "Sudah diurungkan.", zh: "已撤销。" },
  undoFailed: { en: "Undo failed: {error}", id: "Urungkan gagal: {error}", zh: "撤销失败：{error}" },
  currentMark: { en: "current", id: "sekarang", zh: "当前" },
  projectsPageTitle: { en: "Projects", id: "Project", zh: "项目" },
  projectsSubtitle: { en: "Side chats from all your accounts, grouped by project. Open one and it loads in the right account.", id: "Side chat dari semua akunmu, dikelompokkan per project. Buka satu, langsung dimuat di akun yang benar.", zh: "所有账号的旁聊，按项目分组。点开一个，就会在对应的账号里打开。" },
  projectsSearch: { en: "Search projects or chats…", id: "Cari project atau chat…", zh: "搜索项目或对话…" },
  projectsNoMatch: { en: "Nothing matches “{query}”.", id: "Tidak ada yang cocok dengan “{query}”.", zh: "没有与“{query}”匹配的内容。" },
  projectsClearSearch: { en: "Clear search", id: "Hapus pencarian", zh: "清除搜索" },
  projectsBack: { en: "← Accounts", id: "← Akun", zh: "← 账号" },
  newSideChat: { en: "+ New side chat", id: "+ Side chat baru", zh: "+ 新建旁聊" },
  pasteLink: { en: "Paste link…", id: "Tempel link…", zh: "粘贴链接…" },
  newSideChatTitle: { en: "New side chat in “{name}”", id: "Side chat baru di “{name}”", zh: "在“{name}”中新建旁聊" },
  newSideChatBody: { en: "Pick the account. Muse Deck opens its new-chat page; send your first message there and the chat is saved into this project by itself — no link to copy. Please do not open an old chat while waiting, or that one gets saved instead.", id: "Pilih akunnya. Muse Deck membuka halaman chat baru akun itu; kirim pesan pertamamu di sana dan chat-nya tersimpan ke project ini sendiri — tanpa menyalin link. Jangan buka chat lama selagi menunggu, nanti chat itu yang tersimpan.", zh: "选择账号。Muse Deck 会打开它的新对话页面；在那里发出第一条消息，对话就会自动保存到这个项目里——不用复制链接。等待期间请不要打开旧对话，否则保存的会是那个旧对话。" },
  newSideChatAccount: { en: "Account", id: "Akun", zh: "账号" },
  newSideChatTitleLabel: { en: "Title (optional — you can rename it later)", id: "Judul (opsional — bisa diganti nanti)", zh: "标题（可选，之后可以改名）" },
  newSideChatStart: { en: "Open new chat", id: "Buka chat baru", zh: "打开新对话" },
  newSideChatDefaultTitle: { en: "Side chat {date}", id: "Side chat {date}", zh: "旁聊 {date}" },
  newSideChatNoAccounts: { en: "Add an account first — a side chat lives in one of your accounts.", id: "Tambah akun dulu — side chat tinggal di salah satu akunmu.", zh: "先添加一个账号——旁聊得放在你的某个账号里。" },
  newSideChatBusy: { en: "Another new side chat is still being tracked. Finish or cancel it first (see the banner).", id: "Side chat baru lain masih dilacak. Selesaikan atau batalkan dulu (lihat banner).", zh: "另一个新建旁聊还在跟踪中。先完成或取消它（见横幅）。" },
  trackingBanner: { en: "Waiting for your new side chat in {account} → project “{project}”. Send the first message; it saves itself. {time} left.", id: "Menunggu side chat barumu di {account} → project “{project}”. Kirim pesan pertama; chat-nya tersimpan sendiri. Sisa {time}.", zh: "正在等待你在 {account} 里新建旁聊 → 项目“{project}”。发出第一条消息，它就会自动保存。还剩 {time}。" },
  trackingCancel: { en: "Cancel tracking", id: "Batalkan pelacakan", zh: "取消跟踪" },
  trackingCancelled: { en: "Tracking cancelled. Nothing was saved; the chat page stays as it is.", id: "Pelacakan dibatalkan. Tidak ada yang tersimpan; halaman chat tetap seperti sekarang.", zh: "跟踪已取消。没有保存任何内容；对话页面保持原样。" },
  trackingStarted: { en: "New-chat page open in {account}. Send your first message — the chat saves into “{project}” by itself.", id: "Halaman chat baru terbuka di {account}. Kirim pesan pertamamu — chat-nya tersimpan ke “{project}” sendiri.", zh: "已在 {account} 打开新对话页面。发出第一条消息——对话就会自动保存到“{project}”。" },
  trackingCaptured: { en: "✓ “{title}” saved into project “{project}”.", id: "✓ “{title}” tersimpan ke project “{project}”.", zh: "✓ “{title}”已保存到项目“{project}”。" },
  trackingAlreadySaved: { en: "That chat was already saved in “{project}”, so no duplicate was added.", id: "Chat itu sudah tersimpan di “{project}”, jadi tidak ditambah dobel.", zh: "这个对话已经保存在“{project}”里了，没有重复添加。" },
  trackingTimeout: { en: "No new chat appeared in time, so nothing was saved. Try again, or paste the link into the project instead.", id: "Chat baru tidak muncul tepat waktu, jadi tidak ada yang tersimpan. Coba lagi, atau tempel link-nya ke project.", zh: "没能在规定时间内出现新对话，所以没有保存。可以重试，或把链接粘贴到项目里。" },
  trackingErrorAccountGone: { en: "Tracking stopped: that account no longer exists. Nothing was saved.", id: "Pelacakan berhenti: akun itu sudah tidak ada. Tidak ada yang tersimpan.", zh: "跟踪已停止：那个账号已不存在。没有保存任何内容。" },
  trackingErrorProjectGone: { en: "Tracking stopped: that project no longer exists. Nothing was saved.", id: "Pelacakan berhenti: project itu sudah tidak ada. Tidak ada yang tersimpan.", zh: "跟踪已停止：那个项目已不存在。没有保存任何内容。" },
  trackingErrorSleeping: { en: "Tracking stopped: the account was put to sleep. Nothing was saved — wake it and try again.", id: "Pelacakan berhenti: akunnya ditidurkan. Tidak ada yang tersimpan — bangunkan lalu coba lagi.", zh: "跟踪已停止：账号已被休眠。没有保存——唤醒它再试。" },
  trackingErrorFull: { en: "That project is full, so the new chat could not be saved there.", id: "Project itu penuh, jadi chat barunya tidak bisa disimpan di sana.", zh: "这个项目已满，新对话没能保存进去。" },
  trackingErrorGeneric: { en: "Tracking stopped and nothing was saved. Try again, or paste the link into the project instead.", id: "Pelacakan berhenti dan tidak ada yang tersimpan. Coba lagi, atau tempel link-nya ke project.", zh: "跟踪已停止，没有保存任何内容。可以重试，或把链接粘贴到项目里。" },
  openSideChat: { en: "Open saved chat {title} in {account}", id: "Buka chat tersimpan {title} di {account}", zh: "在 {account} 中打开已保存的对话 {title}" },
  chatStatusRunning: { en: "Running", id: "Jalan", zh: "进行中" },
  chatStatusDone: { en: "Done", id: "Selesai", zh: "已完成" },
  chatStatusStuck: { en: "Stuck", id: "Macet", zh: "卡住了" },
  chatStatusNone: { en: "No status", id: "Tanpa status", zh: "无状态" },
  chatStatusMenu: { en: "Status…", id: "Status…", zh: "状态…" },
  chatStatusTitle: { en: "Status of “{title}”", id: "Status “{title}”", zh: "“{title}”的状态" },
  chatStatusSet: { en: "“{title}” marked {status}.", id: "“{title}” ditandai {status}.", zh: "“{title}”已标记为{status}。" },
  chatStatusCleared: { en: "Status removed from “{title}”.", id: "Status “{title}” dihapus.", zh: "已移除“{title}”的状态。" },
  chatStatusFilterAll: { en: "All statuses", id: "Semua status", zh: "所有状态" },
  radarSuggest: { en: "Radar: this account looks {status} — mark this chat?", id: "Radar: akun ini kelihatan {status} — tandai chat ini?", zh: "雷达：这个账号看起来{status}——要标记这个对话吗？" },
  radarSuggestApply: { en: "Mark {status}", id: "Tandai {status}", zh: "标记为{status}" },
  chatTagAdd: { en: "Add label…", id: "Tambah label…", zh: "添加标签…" },
  chatTagRemove: { en: "Remove label…", id: "Hapus label…", zh: "移除标签…" },
  chatTagTitle: { en: "Label for “{title}”", id: "Label untuk “{title}”", zh: "“{title}”的标签" },
  chatTagBody: { en: "Any word you like, e.g. important, research, waiting. Same label = same colour, and tapping a label filters the list. Max {max} characters, {per} labels per chat.", id: "Kata bebas, mis. penting, riset, nunggu. Label sama = warna sama, dan ketuk label untuk menyaring daftar. Maks {max} karakter, {per} label per chat.", zh: "随便写，比如重要、研究、等待中。同一个标签 = 同一种颜色，点标签可以筛选列表。最多 {max} 个字符，每个对话最多 {per} 个标签。" },
  chatTagPlaceholder: { en: "e.g. important", id: "mis. penting", zh: "例如：重要" },
  chatTagRequired: { en: "Write a label first (max {max} characters).", id: "Tulis labelnya dulu (maks {max} karakter).", zh: "先写个标签（最多 {max} 个字符）。" },
  chatTagDuplicate: { en: "This chat already has that label.", id: "Chat ini sudah punya label itu.", zh: "这个对话已经有这个标签了。" },
  chatTagAdded: { en: "Label “{tag}” added to “{title}”.", id: "Label “{tag}” ditambah ke “{title}”.", zh: "标签“{tag}”已添加到“{title}”。" },
  chatTagRemoved: { en: "Label “{tag}” removed from “{title}”.", id: "Label “{tag}” dihapus dari “{title}”.", zh: "标签“{tag}”已从“{title}”移除。" },
  chatTagFilter: { en: "Only chats labelled “{tag}”", id: "Hanya chat berlabel “{tag}”", zh: "只看标了“{tag}”的对话" },
  projectNoChatMatch: { en: "No chat here matches the search/filter.", id: "Tidak ada chat di sini yang cocok dengan pencarian/filter.", zh: "这里没有对话符合搜索/筛选条件。" },
  decisionsTitle: { en: "Decision notes", id: "Catatan keputusan", zh: "决策记录" },
  decisionAdd: { en: "+ Note", id: "+ Catatan", zh: "+ 记录" },
  decisionAddTitle: { en: "Decision note for “{name}”", id: "Catatan keputusan untuk “{name}”", zh: "“{name}”的决策记录" },
  decisionEditTitle: { en: "Edit decision note", id: "Edit catatan keputusan", zh: "编辑决策记录" },
  decisionBody: { en: "Write what was decided and why, in your own words. It stays on this project with the date. Max {max} characters.", id: "Tulis apa yang diputuskan dan kenapa, pakai katamu sendiri. Catatan ini nempel di project ini lengkap dengan tanggalnya. Maks {max} karakter.", zh: "用你自己的话写下决定了什么、为什么。它会带日期留在这个项目里。最多 {max} 个字符。" },
  decisionPlaceholder: { en: "e.g. Use price X — cheaper and good enough.", id: "mis. Pakai harga X — lebih murah dan cukup bagus.", zh: "例如：用 X 价格——更便宜，也够用了。" },
  decisionRequired: { en: "Write the decision first (max {max} characters).", id: "Tulis keputusannya dulu (maks {max} karakter).", zh: "先写下决定（最多 {max} 个字符）。" },
  decisionSaved: { en: "Decision note saved.", id: "Catatan keputusan tersimpan.", zh: "决策记录已保存。" },
  decisionUpdated: { en: "Decision note updated.", id: "Catatan keputusan diperbarui.", zh: "决策记录已更新。" },
  decisionDeleted: { en: "Decision note deleted.", id: "Catatan keputusan dihapus.", zh: "决策记录已删除。" },
  decisionDeleteTitle: { en: "Delete this decision note?", id: "Hapus catatan keputusan ini?", zh: "删除这条决策记录？" },
  decisionEdit: { en: "Edit note…", id: "Edit catatan…", zh: "编辑记录…" },
  decisionDelete: { en: "Delete note", id: "Hapus catatan", zh: "删除记录" },
  decisionMenu: { en: "Decision note menu", id: "Menu catatan keputusan", zh: "决策记录菜单" },
  decisionsEmpty: { en: "No decision notes yet — jot down what you decided so future-you knows why.", id: "Belum ada catatan keputusan — catat keputusanmu biar nanti ingat alasannya.", zh: "还没有决策记录——记下你决定了什么，免得以后忘了为什么。" },
  decisionsShowAll: { en: "Show all {n} notes", id: "Lihat semua {n} catatan", zh: "显示全部 {n} 条记录" },
  decisionsShowLess: { en: "Show fewer", id: "Lihat lebih sedikit", zh: "收起" },
  decisionEdited: { en: "edited {date}", id: "diedit {date}", zh: "已于 {date} 编辑" },
  folderStatus: { en: "Folder {name}, {count}, {status}", id: "Folder {name}, {count}, {status}", zh: "文件夹 {name}，{count}，{status}" },
  nameRequired: { en: "Type a name first.", id: "Ketik namanya dulu.", zh: "先输入名称。" },
  passwordRequired: { en: "Type a password first.", id: "Ketik password-nya dulu.", zh: "先输入密码。" },
  backupPasswordShort: {
    en: "Use at least 8 characters for the backup password.",
    id: "Pakai minimal 8 karakter untuk password backup.", zh: "备份密码至少 8 个字符。"
  },
  cookiePasteRequired: {
    en: "Paste the cookie first, or cancel.",
    id: "Tempel cookie-nya dulu, atau batalkan.", zh: "先粘贴 cookie，或取消。"
  },
  fillRequired: {
    en: "Fill in the required fields first.",
    id: "Isi kolom yang wajib dulu.", zh: "先填好必填项。"
  },
  // What's new (v0.4.0) — shown once to existing users after updating
  whatsNewSkip: { en: "Skip", id: "Lewati", zh: "跳过" },
  whatsNewTitle: { en: "What's new", id: "Yang baru", zh: "新功能" },
  whatsNewBody: {
    en: "New: move an account's session between devices with one password-encrypted session file (account menu > Cookie) — never share the file or its password, they are a sign-in key. Room & broadcast is also its own full page now. This short tour covers both, plus weekly tokens and Projects — skip any time, it will not show again.",
    id: "Baru: pindahkan sesi akun antarperangkat pakai satu file sesi terenkripsi password (menu akun > Cookie) — jangan pernah membagikan file atau password-nya, keduanya kunci masuk. Room & broadcast juga sekarang halaman penuh sendiri. Panduan singkat ini membahas keduanya, plus token mingguan dan Project — lewati kapan saja, tidak akan tampil lagi.", zh: "新增：用一个密码加密的会话文件，在设备之间迁移账号会话（账号菜单 > Cookie）——千万不要分享这个文件或它的密码，它们就是登录钥匙。房间与广播现在也有了自己的完整页面。这个简短导览会介绍这两项，还有每周 token 和项目——随时可以跳过，跳过后不会再显示。"
  },
  whatsNewApproveAllTitle: {
    en: "Auto-approve ALL, on by default (DWYOR)",
    id: "Auto-approve SEMUA, nyala secara bawaan (DWYOR)", zh: "auto-approve 全部开启，默认启用（DWYOR）"
  },
  whatsNewApproveAllBody: {
    en: "No more babysitting approval cards — and no more cards still waiting on you: auto-approve is on by default and approves EVERY recognised card, including send/post/upload, connector writes, delete, payment/checkout, and Always allow. DWYOR: detection can misread a card, every click is logged in the account sheet, and you can turn it off per account there any time. Don't run another watcher on the same account.",
    id: "Tidak perlu lagi mantengin kartu persetujuan — dan tidak ada lagi kartu yang tetap menunggumu: auto-approve nyala secara bawaan dan menyetujui SEMUA kartu yang dikenali, termasuk kirim/posting/unggah, tulisan konektor, hapus, pembayaran/checkout, dan Always allow. DWYOR: deteksi bisa salah baca kartu, setiap klik tercatat di sheet akun, dan kamu bisa mematikannya per akun di sana kapan saja. Jangan jalankan watcher lain di akun yang sama.", zh: "不用再盯着审批卡了——也不会再有卡片一直等你处理：auto-approve 默认开启，会批准每一张能识别的卡片，包括发送/发布/上传、连接器写入、删除、付款/结账，以及「始终允许」。DWYOR：识别可能会看错卡片，每次点击都会记录在账号详情里，你随时可以在那里按账号关闭。不要在同一个账号上再跑另一个监控器。"
  },
  whatsNewNoVpnTitle: { en: "No VPN/proxy mode, up front", id: "Mode tanpa VPN/proxy, di depan", zh: "无 VPN/代理模式，摆在明面上" },
  whatsNewNoVpnBody: {
    en: "The Accounts panel now has a No VPN/proxy mode switch: Muse opens right away on your real connection, no paused fail-closed page. The switch warns first — your real IP is visible to Muse and sites — and turning it off restores your previous VPN/proxy route, or connects your selected VPN profile if none is remembered, even after a restart.",
    id: "Panel Akun sekarang punya saklar Mode tanpa VPN/proxy: Muse langsung terbuka lewat koneksi aslimu, tanpa halaman jeda fail-closed. Saklar ini memberi peringatan dulu — IP aslimu terlihat oleh Muse dan website — dan mematikannya memulihkan jalur VPN/proxy sebelumnya, atau menghubungkan profil VPN terpilihmu bila tidak ada yang diingat, bahkan setelah restart.", zh: "账号面板现在有一个「无 VPN/代理模式」开关：Muse 会直接用你的真实连接打开，不再有暂停的 fail-closed 页面。打开开关前会先警告——你的真实 IP 对 Muse 和网站可见——关掉它会恢复你之前的 VPN/代理线路；如果没有记住的线路，就连接你选的 VPN 配置，重启后也一样。"
  },
  whatsNewPrivacyTitle: { en: "Privacy, tightened", id: "Privasi diperketat", zh: "隐私，更严了" },
  whatsNewPrivacyBody: {
    en: "Your real timezone offset no longer leaks through date formats, sign-in e-mail autofill stays on Muse pages only, and switching or deleting the active VPN profile blocks pages instantly until the new route is proven.",
    id: "Offset timezone aslimu tidak lagi bocor lewat format tanggal, autofill e-mail login hanya di halaman Muse, dan mengganti/menghapus profil VPN aktif langsung memblokir halaman sampai jalur baru terbukti.", zh: "你的真实时区偏移不再通过日期格式泄露，登录邮箱自动填充只在 Muse 页面上进行，切换或删除当前 VPN 配置会立即阻断页面，直到新线路验证通过。"
  },
  whatsNewVoiceTitle: { en: "Voice call works with the VPN on", id: "Panggilan suara bisa saat VPN nyala", zh: "开着 VPN 也能语音通话" },
  whatsNewVoiceBody: {
    en: "Dictation and voice call are on: call media is TCP-only and UDP is blocked so it cannot leak around the route over UDP, with echo cancellation kept on. Desktop TCP media may go direct and the media server can see your real IP — DWYOR. The full-block toggle lives in Privacy, and a call drops when the route changes, the app locks, or the account sleeps.",
    id: "Dikte dan panggilan suara nyala: media panggilan hanya TCP dan UDP diblokir supaya tidak bocor di luar jalur lewat UDP, dengan peredam gema tetap nyala. Media TCP desktop bisa langsung dan server media bisa melihat IP aslimu — DWYOR. Saklar blokir penuh ada di Privasi, dan panggilan putus saat jalur berubah, aplikasi terkunci, atau akun tidur.", zh: "听写和语音通话已可用：通话媒体只走 TCP，UDP 被阻断，所以不会通过 UDP 绕过线路泄露，回声消除保持开启。桌面端 TCP 媒体可能会直连，媒体服务器能看到你的真实 IP——DWYOR。完全阻断开关在隐私设置里；线路变化、应用锁定或账号休眠时，通话会断开。"
  },
  whatsNewStabilityTitle: { en: "Sturdier everywhere", id: "Lebih kokoh di mana-mana", zh: "处处更稳" },
  whatsNewStabilityBody: {
    en: "Downloads keep the right name and extension for every file type, backups are validated before import, the app lock can no longer be bypassed by shortcuts, and changing your lock password works again.",
    id: "Unduhan menjaga nama dan ekstensi yang benar untuk semua jenis file, backup divalidasi sebelum impor, kunci aplikasi tidak bisa lagi ditembus shortcut, dan mengganti password kunci berfungsi lagi.", zh: "下载对每种文件类型都能保留正确的名称和扩展名，备份在导入前会先校验，应用锁再也不能被快捷键绕过，修改锁屏密码也恢复正常了。"
  },
  whatsNewRoomTitle: { en: "Room replies + scenarios", id: "Balasan room + skenario", zh: "房间回复 + 场景" },
  whatsNewRoomBody: {
    en: "In a room, Reply quotes the exact message, and scenario buttons (Brainstorm, Review, Plan, Decide, Handoff) fill the box with a ready-made @all prompt — nothing sends until you press Send. Agents that check periodically now show when they last checked.",
    id: "Di room, Balas mengutip pesan yang tepat, dan tombol skenario (Brainstorm, Review, Rencana, Putuskan, Serah terima) mengisi kotak dengan prompt @all siap pakai — tidak ada yang terkirim sebelum kamu tekan Kirim. Agen yang cek berkala sekarang menunjukkan kapan cek terakhirnya.", zh: "在房间里，回复会引用确切的那条消息；场景按钮（头脑风暴、评审、计划、决策、交接）会把现成的 @all 提示填进输入框——按下发送前什么都不会发。定期检查的智能体现在会显示上次检查的时间。"
  },
  whatsNewNotifyTitle: { en: "Room notifications, like Discord", id: "Notifikasi room, seperti Discord", zh: "房间通知，像 Discord 一样" },
  whatsNewNotifyBody: {
    en: "When an agent posts in any room — even one you are not looking at — you get a system notification with a gentle chime; clicking it opens that room, and the room icon shows an unread badge. In the room page you can switch to mentions-only, mute everything, mute one room, and pick or test the sound.",
    id: "Saat agen posting di room mana pun — termasuk yang sedang tidak kamu lihat — kamu dapat notifikasi sistem dengan bunyi lembut; klik untuk membuka room itu, dan ikon room menunjukkan badge belum-dibaca. Di halaman room kamu bisa beralih ke hanya-mention, membisukan semua, membisukan satu room, serta memilih atau mengetes suaranya.", zh: "当智能体在任何房间发消息——哪怕你没在看那个房间——你都会收到系统通知，带一声轻柔的提示音；点它打开那个房间，房间图标上也会有未读角标。在房间页面里，你可以切换为仅提醒提及、全部静音、静音单个房间，还能选择或试听提示音。"
  },
  whatsNewFinishTitle: { en: "That's it", id: "Itu saja", zh: "就这些" },
  whatsNewFinishBody: {
    en: "That is it — same app, fewer surprises. The full list is in the changelog on GitHub.",
    id: "Itu saja — aplikasi yang sama, lebih sedikit kejutan. Daftar lengkapnya ada di changelog di GitHub.", zh: "就这些——同一个应用，少些意外。完整列表在 GitHub 的更新日志里。"
  },
  // Announcement board (v0.5.5) — shown on every launch, closing
  // only hides it for the session (see announcement.ts). The
  // Android twin copy lives in AnnouncementBoard.kt; keep in sync.
  announcementOpen: { en: "What's new in v0.5.4", id: "Yang baru di v0.5.4", zh: "v0.5.4 的新功能" },
  announcementTitle: { en: "Welcome to Muse Deck v0.5.4", id: "Selamat datang di Muse Deck v0.5.4", zh: "欢迎使用 Muse Deck v0.5.4" },
  announcementIntro: {
    en: "Downloads (any file, .zip included), Space pages and voice calls are fixed; keep-alive and encrypted session export/import are new; and the tour no longer covers what it points at. Everything from v0.5.3 is still below — including auto-approve ALL by default (DWYOR).",
    id: "Unduhan (file apa pun, termasuk .zip), halaman Space, dan panggilan suara sudah beres; keep-alive dan ekspor/impor sesi terenkripsi itu baru; dan panduan tidak lagi menutupi yang ditunjuknya. Semua dari v0.5.3 tetap ada di bawah ini — termasuk auto-approve ALL secara bawaan (DWYOR).", zh: "下载（任何文件，包括 .zip）、Space 页面和语音通话都已修复；保活和加密会话导出/导入是新增功能；导览也不再遮住它指向的内容。v0.5.3 的全部内容还在下面——包括默认开启的 auto-approve 全部（DWYOR）。"
  },
  announcementSectionV054: { en: "New & fixed in v0.5.4", id: "Baru & diperbaiki di v0.5.4", zh: "v0.5.4 新增与修复" },
  announcementDownloadsFixedTitle: { en: "Downloads fixed: any file, .zip included", id: "Unduhan beres: file apa pun, termasuk .zip", zh: "下载已修复：任何文件，包括 .zip" },
  announcementDownloadsFixedBody: {
    en: "Saving a file Muse made now works for any file type — .zip included — and keeps its real name and extension. Downloads that only exist inside the page (blob downloads) are staged by the app and then saved for real, instead of vanishing or landing as a nameless file. On Android, long-press a photo or video to save it, and the ⬇ Downloads button in the header opens your downloaded files — no more digging through Settings.",
    id: "Menyimpan file buatan Muse sekarang beres untuk jenis file apa pun — termasuk .zip — dan menjaga nama serta ekstensi aslinya. Unduhan yang hanya ada di dalam halaman (unduhan blob) ditampung dulu oleh aplikasi lalu disimpan sungguhan, bukan hilang atau jadi file tanpa nama. Di Android, tekan lama foto atau video untuk menyimpannya, dan tombol ⬇ Unduhan di header membuka file yang sudah kamu unduh — tidak perlu lagi mengubek Setelan.", zh: "保存 Muse 生成的文件现在对任何文件类型都管用——包括 .zip——并保留真实名称和扩展名。只存在于页面内部的下载（blob 下载）会先由应用暂存，再真正保存，不再消失或变成没名字的文件。在 Android 上，长按照片或视频即可保存，顶栏的 ⬇ 下载按钮能打开你下载的文件——不用再去设置里翻。"
  },
  announcementSpaceLoadsTitle: { en: "Space pages load again", id: "Halaman Space bisa dibuka lagi", zh: "Space 页面又能加载了" },
  announcementSpaceLoadsBody: {
    en: "Published Muse Space pages open inside the app again instead of going blank: the app's own helper scripts no longer run inside Space frames, and a Space link stays in-app instead of being treated as an outside link.",
    id: "Halaman Space Muse yang diterbitkan bisa dibuka lagi di dalam aplikasi, tidak blank lagi: script pembantu aplikasi tidak lagi jalan di dalam frame Space, dan link Space tetap di dalam aplikasi, tidak diperlakukan sebagai link luar.", zh: "已发布的 Muse Space 页面又能在应用内打开了，不再白屏：应用自己的辅助脚本不再在 Space 框架里运行，Space 链接也会留在应用内，不再被当成外部链接。"
  },
  announcementVoiceFixedTitle: { en: "Voice call fixed on Android and desktop", id: "Panggilan suara beres di Android dan desktop", zh: "Android 和桌面端语音通话已修复" },
  announcementVoiceFixedBody: {
    en: "Voice calls connect with working audio on Android and desktop, and dictation works too. Honest routing: on Android, call media rides the full VPN tunnel (UDP included) while the VPN is on, so it cannot leak around the route; with no VPN it exits direct and your real IP is visible. Desktop media is TCP-only (UDP blocked) and may go direct, so the media server can see your real IP — DWYOR. The full-block toggle in Privacy stops calls completely and also blocks dictation (the microphone itself is denied). Echo cancellation stays on, and a call drops when the route changes, the app locks, or the account sleeps.",
    id: "Panggilan suara tersambung dengan audio yang jalan di Android dan desktop, dan dikte juga bisa. Rute yang jujur: di Android, media panggilan lewat tunnel VPN penuh (termasuk UDP) selagi VPN nyala, jadi tidak bisa bocor di luar jalur; tanpa VPN media keluar langsung dan IP aslimu terlihat. Media desktop hanya TCP (UDP diblokir) dan bisa langsung, jadi server media bisa melihat IP aslimu — DWYOR. Saklar blokir penuh di Privasi menghentikan panggilan sepenuhnya dan juga memblokir dikte (mikrofonnya sendiri ditolak). Peredam gema tetap nyala, dan panggilan putus saat jalur berubah, aplikasi terkunci, atau akun tidur.", zh: "语音通话在 Android 和桌面端都能接通且有声音，听写也能用。线路说明实话实说：在 Android 上，VPN 开着时通话媒体走完整的 VPN 隧道（包括 UDP），所以不会绕过线路泄露；没有 VPN 时直连出去，你的真实 IP 可见。桌面端媒体只走 TCP（UDP 被阻断），可能会直连，所以媒体服务器能看到你的真实 IP——DWYOR。隐私设置里的完全阻断开关会彻底停掉通话，也会阻断听写（麦克风本身被拒绝）。回声消除保持开启；线路变化、应用锁定或账号休眠时，通话会断开。"
  },
  announcementKeepAliveTitle: { en: "Keep-alive: auto-approve keeps running (opt-in)", id: "Keep-alive: auto-approve tetap jalan (opt-in)", zh: "保活：auto-approve 持续运行（可选开启）" },
  announcementKeepAliveBody: {
    en: "New opt-in, off by default: on desktop, closing the window can hide Muse Deck to the tray instead of quitting; on Android, a foreground service with a permanent notification (with a Stop button) keeps it running. Either way auto-approve keeps approving in the background. It costs battery and RAM while it runs — quit fully from the tray menu's Quit (desktop) or the notification's Stop (Android) whenever you want it really off.",
    id: "Opt-in baru, mati secara bawaan: di desktop, menutup jendela bisa menyembunyikan Muse Deck ke tray, bukan keluar; di Android, foreground service dengan notifikasi permanen (ada tombol Stop) menjaganya tetap jalan. Di keduanya auto-approve tetap menyetujui di latar belakang. Ini memakai baterai dan RAM selagi jalan — keluar sepenuhnya lewat Quit di menu tray (desktop) atau Stop di notifikasi (Android) kapan pun kamu mau benar-benar mati.", zh: "新增可选功能，默认关闭：在桌面端，关闭窗口可以把 Muse Deck 隐藏到托盘而不是退出；在 Android 上，一个带常驻通知（有停止按钮）的前台服务会让它保持运行。两种情况下，auto-approve 都会在后台继续批准。它运行时会耗电、占内存——想彻底关掉时，随时从托盘菜单的「退出」（桌面端）或通知里的「停止」（Android）完全退出。"
  },
  announcementSessionTransferTitle: { en: "Encrypted session export/import", id: "Ekspor/impor sesi terenkripsi", zh: "加密会话导出/导入" },
  announcementSessionTransferBody: {
    en: "Move one account's signed-in session between your devices — desktop to Android and back — as a password-encrypted file, from the account menu. Import shows which account it came from before anything is applied. Treat the file plus its password like a sign-in key: never share them, and a forgotten password cannot be recovered.",
    id: "Pindahkan sesi login satu akun antar perangkatmu — desktop ke Android dan sebaliknya — sebagai file terenkripsi kata sandi, dari menu akun. Impor menunjukkan akun asalnya sebelum apa pun diterapkan. Perlakukan file plus kata sandinya seperti kunci login: jangan pernah dibagikan, dan kata sandi yang lupa tidak bisa dipulihkan.", zh: "通过账号菜单，把一个账号的登录会话以密码加密文件的形式在你的设备之间迁移——桌面端到 Android，再回来。导入时会在应用任何内容之前先显示它来自哪个账号。把这个文件连同它的密码当作登录钥匙：千万不要分享，密码忘了也无法找回。"
  },
  announcementTourPlacementTitle: { en: "The tour no longer covers its target", id: "Panduan tidak lagi menutupi targetnya", zh: "导览不再遮住它指向的目标" },
  announcementTourPlacementBody: {
    en: "Tour cards now sit beside the thing they point at instead of covering it, on desktop and Android — you can always see the button or panel being explained.",
    id: "Kartu panduan sekarang duduk di samping hal yang ditunjuknya, bukan menutupinya, di desktop dan Android — tombol atau panel yang dijelaskan selalu kelihatan.", zh: "导览卡片现在会贴在它指向的东西旁边，而不是盖住它，桌面端和 Android 都一样——你总能看到正在讲解的按钮或面板。"
  },
  announcementStaleWaitingTitle: { en: "No more stuck “waiting approval”", id: "Tidak lagi macet di “menunggu persetujuan”", zh: "不再卡在「等待批准」" },
  announcementStaleWaitingBody: {
    en: "An approval card that was already handled no longer leaves the account stuck showing “waiting approval”: disabled buttons in the transcript don't count as a live prompt, and the waiting status has to be re-proven or it clears itself.",
    id: "Kartu persetujuan yang sudah ditangani tidak lagi membuat akun macet menampilkan “menunggu persetujuan”: tombol nonaktif di transkrip tidak dihitung sebagai prompt hidup, dan status menunggu harus dibuktikan ulang atau ia bersih sendiri.", zh: "已经处理过的审批卡不会再让账号一直显示「等待批准」：记录里被禁用的按钮不算有效的提示，等待状态必须重新得到证实，否则会自动清除。"
  },
  announcementSectionRoom: { en: "Roomchat, much more capable", id: "Roomchat, jauh lebih lengkap", zh: "Roomchat，能力大增" },
  announcementBothActiveTitle: { en: "Both-active standby", id: "Standby both-active", zh: "双通道待机" },
  announcementBothActiveBody: {
    en: "One setup now installs both lanes at once: foreground standby (● ready to reply) plus a backup check every minute (◔ checks periodically). No more Fast/Saver choice, and the member list honestly shows which state each agent is really in.",
    id: "Satu setup sekarang memasang dua jalur sekaligus: standby foreground (● siap balas) plus cek cadangan tiap menit (◔ cek berkala). Tidak ada lagi pilihan Fast/Saver, dan daftar member menunjukkan dengan jujur keadaan tiap agen sebenarnya.", zh: "一次设置同时装好两条通道：前台待机（● 可立即回复）加每分钟一次的备用检查（◔ 定期检查）。不再有快速/省电之选，成员列表也会如实显示每个智能体真正处于什么状态。"
  },
  announcementDmRolesTitle: { en: "DMs, roles & permissions", id: "DM, role & izin", zh: "私信、角色与权限" },
  announcementDmRolesBody: {
    en: "Message any member directly (DM), not just the whole room. Members have roles (owner / agent / observer read-only) and per-member permissions — who may post, DM, change tasks, or send attachments — plus a work-role label.",
    id: "Kirim pesan langsung ke member mana pun (DM), bukan hanya ke seluruh room. Member punya role (owner / agent / observer baca-saja) dan izin per member — siapa boleh posting, DM, mengubah tugas, atau mengirim lampiran — plus label work role.", zh: "可以直接给任何成员发消息（私信），不只是整个房间。成员有角色（房主 / 智能体 / 观察者只读）和各自的权限——谁可以发言、私信、改任务或发附件——还有一个工作角色标签。"
  },
  announcementCommanderTitle: { en: "Commander (komandan)", id: "Komandan (commander)", zh: "指挥官（komandan）" },
  announcementCommanderBody: {
    en: "The owner can appoint one member as commander: their room messages wake every agent and reset the 10-post cap like the owner's, and in chain/single mode they moderate without taking the turn. No owner powers — closing/deleting the room, mode, permissions, roles, tokens and appointing the commander stay owner-only.",
    id: "Owner bisa menunjuk satu member jadi komandan: pesan room-nya membangunkan semua agen dan me-reset cap 10 posting seperti pesan owner, dan di mode chain/single ia memoderasi tanpa makan giliran. Tanpa hak owner — menutup/menghapus room, mode, izin, role, token, dan menunjuk komandan tetap khusus owner.", zh: "房主可以任命一名成员为指挥官：他们在房间里的消息会唤醒每个智能体，并像房主的消息一样重置 10 条发言上限；在链式/单人模式下，他们负责主持而不占用回合。没有房主权限——关闭/删除房间、模式、权限、角色、token 和任命指挥官仍只有房主能做。"
  },
  announcementAutoInviteTitle: { en: "Auto-invite: tick + one button", id: "Auto-invite: centang + satu tombol", zh: "自动邀请：勾选 + 一个按钮" },
  announcementAutoInviteBody: {
    en: "Tick your accounts (checklist when creating a room, or “Who joins this room?”) and press Auto-send: the setup text goes into each account's own main chat by itself — no copy-paste. Drafts are never overwritten, the route must be proven first, a send only counts when verified in the page, and failures fall back to copying the setup text.",
    id: "Centang akunmu (checklist saat membuat room, atau “Siapa yang ikut room ini?”) lalu tekan Auto-kirim: teks setup masuk sendiri ke chat utama tiap akun — tanpa salin-tempel. Draft tidak pernah ditimpa, jalur harus terbukti dulu, pengiriman hanya dihitung bila terverifikasi di halaman, dan kegagalan jatuh ke menyalin teks setup.", zh: "勾选你的账号（创建房间时的清单，或「谁加入这个房间？」），按下自动发送：设置文本会自己进入每个账号的主对话——不用复制粘贴。草稿绝不会被覆盖，线路必须先验证通过，发送只有在页面里核实后才算成功，失败时则退回到复制设置文本。"
  },
  announcementGenericAiTitle: { en: "Add any AI agent", id: "Tambah agen AI apa pun", zh: "添加任何 AI 智能体" },
  announcementGenericAiBody: {
    en: "Two honest paths, no preferred vendor: any OpenAI-compatible model endpoint (local, LAN, or cloud — API key optional for keyless local endpoints), or a full agent with its own tools/memory (e.g. Hermes, Pi, another CLI agent) that joins by itself through the roomchat CLI standby.",
    id: "Dua cara jujur, tanpa vendor favorit: endpoint model OpenAI-compatible apa pun (lokal, LAN, atau cloud — API key opsional untuk endpoint lokal tanpa key), atau agen penuh dengan tools/memori sendiri (mis. Hermes, Pi, agen CLI lain) yang bergabung sendiri lewat standby CLI roomchat.", zh: "两条实在的路，不偏袒任何厂商：任何兼容 OpenAI 的模型端点（本地、局域网或云端——无密钥的本地端点可以不填 API key），或一个自带工具/记忆的完整智能体（例如 Hermes、Pi 或其他 CLI 智能体），通过 roomchat CLI 待机自行加入。"
  },
  announcementMediaTitle: { en: "Media: any file + save popup", id: "Media: file apa pun + popup simpan", zh: "媒体：任何文件 + 保存弹窗" },
  announcementMediaBody: {
    en: "Attach or paste many files of any type at once (max 25 MB each, images 8 MB), preview them in a popup, and save them through a save popup that lets you pick the folder and name — downloads keep their real name and extension.",
    id: "Lampirkan atau tempel banyak file jenis apa pun sekaligus (maks 25 MB per file, gambar 8 MB), lihat pratinjaunya di popup, dan simpan lewat popup simpan untuk memilih folder dan nama — unduhan menjaga nama dan ekstensi aslinya.", zh: "一次附加或粘贴多个任意类型的文件（每个最大 25 MB，图片 8 MB），在弹窗里预览，再通过保存弹窗保存，可以选文件夹和名称——下载保留真实名称和扩展名。"
  },
  announcementImportExportTitle: { en: "Import/export room + invite file", id: "Impor/ekspor room + file undangan", zh: "导入/导出房间 + 邀请文件" },
  announcementImportExportBody: {
    en: "Export a room's chat (.json / .md) and import it back later. Members outside the app can also join from an invite file (.txt / .env) instead of a link — send it privately, it contains a secret token.",
    id: "Ekspor chat room (.json / .md) dan impor lagi nanti. Member di luar aplikasi juga bisa bergabung dari file undangan (.txt / .env) selain link — kirim secara pribadi, isinya token rahasia.", zh: "导出房间的聊天记录（.json / .md），之后再导入回来。应用外的成员也可以用邀请文件（.txt / .env）加入，不必用链接——请私下发送，它包含一个秘密 token。"
  },
  announcementRoomyUiTitle: { en: "Roomier room UI", id: "UI room lebih lega", zh: "更宽敞的房间界面" },
  announcementRoomyUiBody: {
    en: "The room page breathes: wider chat with per-agent accent bubbles, a permanent room rail/drawer with unread badges, members/tasks behind one panel button, and a composer target picker (Room / DM / @mention) with @mention autocomplete.",
    id: "Halaman room lebih lega: chat lebih lebar dengan bubble aksen per agen, rail/drawer room permanen dengan badge belum-dibaca, member/tugas di balik satu tombol panel, dan pemilih target composer (Room / DM / @mention) dengan autocomplete @mention.", zh: "房间页面透气了：更宽的聊天区，每个智能体有自己的强调色气泡；常驻的房间侧栏/抽屉带未读角标；成员/任务收在一个面板按钮后面；还有输入框目标选择器（房间 / 私信 / @提及），带 @提及自动补全。"
  },
  announcementSchemaTitle: { en: "Room owners: re-Run schema.sql once", id: "Owner room: Run ulang schema.sql sekali", zh: "房主请注意：重新 Run 一次 schema.sql" },
  announcementSchemaBody: {
    en: "Commander, permissions and the newest media checks need the latest schema: open Room setup, copy schema.sql, Run it again in your Supabase SQL Editor. It is safe to re-run and never deletes your rooms.",
    id: "Komandan, izin, dan cek media terbaru butuh schema paling baru: buka Setting Room, salin schema.sql, Run lagi di SQL Editor Supabase kamu. Aman dijalankan ulang dan tidak pernah menghapus room kamu.", zh: "指挥官、权限和最新的媒体检查需要最新 schema：打开房间设置，复制 schema.sql，在你的 Supabase SQL Editor 里再 Run 一次。可以放心重复运行，绝不会删除你的房间。"
  },
  announcementSectionAccounts: { en: "Accounts & Projects", id: "Akun & Project", zh: "账号与项目" },
  announcementFoldersTitle: { en: "Folders for accounts", id: "Folder untuk akun", zh: "账号文件夹" },
  announcementFoldersBody: {
    en: "Group accounts into collapsible folders (drag on desktop, Move to folder menu on both), with an aggregate agent-radar badge and count per folder. Deleting a folder only ungroups — accounts are never deleted.",
    id: "Kelompokkan akun ke folder yang bisa dilipat (seret di desktop, menu Pindah ke folder di keduanya), dengan badge radar agen gabungan dan jumlah per folder. Menghapus folder hanya melepas grup — akun tidak pernah ikut terhapus.", zh: "把账号分组到可折叠的文件夹里（桌面端可拖拽，两端都有「移到文件夹」菜单），每个文件夹有汇总的智能体雷达角标和数量。删除文件夹只是取消分组——账号绝不会被删除。"
  },
  announcementProjectMetaTitle: { en: "Project labels, status & notes", id: "Label, status & catatan Project", zh: "项目标签、状态与记录" },
  announcementProjectMetaBody: {
    en: "Saved side chats carry free-form labels (automatic colour, tap or filter to narrow the list) and a manual Running / Done / Stuck status — the radar may suggest one, but only your tap sets it. Each project also keeps dated decision notes, and deletes offer Undo.",
    id: "Side chat tersimpan bisa diberi label bebas (warna otomatis, ketuk atau saring untuk mempersempit daftar) dan status manual Jalan / Selesai / Macet — radar boleh menyarankan, tapi hanya ketukanmu yang menetapkan. Tiap project juga menyimpan catatan keputusan bertanggal, dan hapus menawarkan Urungkan.", zh: "已保存的旁聊可以带自由填写的标签（自动配色，点选或筛选即可缩小列表）和手动的进行中 / 已完成 / 卡住了状态——雷达可能会建议一个，但只有你点了才算数。每个项目还保存带日期的决策记录，删除时提供撤销。"
  },
  announcementTokenInfoTitle: { en: "Token info per account", id: "Info token per akun", zh: "每个账号的 token 信息" },
  announcementTokenInfoBody: {
    en: "Under each account name: weekly % left, plus a +250M / +1B style bonus (additional / referral tokens) when that account has any — read from that account's own Muse Usage screen, never estimated. Open Settings › Usage in the account once to fill it in, revisit to refresh.",
    id: "Di bawah nama tiap akun: sisa % mingguan, plus bonus gaya +250M / +1B (token tambahan / referral) kalau akun itu punya — dibaca dari layar Usage Muse akun itu sendiri, tidak pernah dikarang. Buka Setelan › Usage di akun itu sekali untuk mengisinya, buka lagi untuk memperbarui.", zh: "每个账号名称下方：每周剩余百分比，外加 +250M / +1B 这样的奖励（额外 / 推荐 token），如果该账号有的话——从该账号自己的 Muse Usage 界面读取，绝不估算。在账号里打开设置 › Usage 一次即可填上，再访即可刷新。"
  },
  announcementSectionConnection: { en: "Connection & approvals", id: "Koneksi & persetujuan", zh: "连接与审批" },
  announcementNoVpnTitle: { en: "No VPN/proxy toggle, up front", id: "Saklar tanpa VPN/proxy, di depan", zh: "「无 VPN/代理」开关，放到最前面" },
  announcementNoVpnBody: {
    en: "A No VPN/proxy switch sits at the top of the Accounts panel (and on Android's Chat tab): Muse opens right away on your real connection, after a warning that your real IP becomes visible. Turning it off restores your previous VPN/proxy route, remembered across restarts. While a VPN is wanted, fail-closed stays always on.",
    id: "Saklar Mode tanpa VPN/proxy ada di atas panel Akun (dan di tab Chat Android): Muse langsung terbuka lewat koneksi aslimu, sesudah peringatan bahwa IP aslimu jadi terlihat. Mematikannya memulihkan jalur VPN/proxy sebelumnya, diingat sesudah restart. Selama VPN diinginkan, fail-closed selalu nyala.", zh: "账号面板顶部（Android 上在聊天标签页）新增「无 VPN/代理」开关：会先提醒你的真实 IP 将可见，确认后 Muse 立即用真实连接打开。关闭后恢复之前的 VPN/代理线路，重启后也会记住。需要 VPN 时，fail-closed（失败即阻断）始终开启。"
  },
  announcementSmartApproveTitle: { en: "Auto-approve ALL is now the default (DWYOR)", id: "Auto-approve ALL sekarang bawaan (DWYOR)", zh: "auto-approve 全部批准现为默认（DWYOR）" },
  announcementSmartApproveBody: {
    en: "Auto-approve is on by default for every account and approves EVERY recognised approval card — send, post, upload, connector writes, delete, payment/checkout/order, and Always allow when nothing narrower is offered. No trust list, no smart tier, no cards left waiting. DWYOR: detection can misread a card and a card can do more than its text suggests; every click is logged in the account sheet. Don't want it? Open the account sheet and press Turn off auto-approve — per account, any time. An account you already turned off stays off, and a backup import still arrives off. Don't run another auto-approve watcher on the same account.",
    id: "Auto-approve nyala secara bawaan untuk setiap akun dan menyetujui SEMUA kartu persetujuan yang dikenali — kirim, posting, unggah, tulisan konektor, hapus, pembayaran/checkout/order, dan Always allow bila tidak ada pilihan lebih sempit. Tanpa daftar percaya, tanpa tier smart, tanpa kartu menunggu. DWYOR: deteksi bisa salah baca kartu dan kartu bisa melakukan lebih dari yang teksnya tunjukkan; setiap klik tercatat di sheet akun. Tidak mau? Buka sheet akun dan tekan Matikan auto-approve — per akun, kapan saja. Akun yang sudah kamu matikan tetap mati, dan impor backup tetap datang dalam keadaan mati. Jangan jalankan watcher auto-approve lain di akun yang sama.", zh: "每个账号默认开启 auto-approve，会批准所有能识别的审批卡片——发送、发布、上传、连接器写入、删除、付款/结账/下单，以及没有更窄选项时的「始终允许」。没有信任名单，没有智能分级，不会留卡片等你处理。DWYOR（自行研究、风险自负）：识别可能误读卡片，卡片实际做的事也可能超出文字说明；每次点击都会记在账号详情里。不想要？打开账号详情，点「关闭 auto-approve」即可——按账号设置，随时可关。已经关掉的账号保持关闭，导入备份时也默认关闭。不要在同一账号上再跑另一个 auto-approve 监听器。"
  },
  announcementVoiceCallTitle: { en: "Voice call, TCP-only (UDP blocked)", id: "Panggilan suara, hanya TCP (UDP diblokir)", zh: "语音通话，仅走 TCP（阻断 UDP）" },
  announcementVoiceCallBody: {
    en: "Dictation and voice call now work with the VPN on: call media is TCP-only and UDP is blocked, so it cannot leak around the route over UDP, and echo cancellation stays on. Desktop TCP media may go direct and the media server can see your real IP; on Android media rides the tunnel when the VPN is on — DWYOR. A full-block toggle lives in Privacy on both platforms, and a call drops when the route changes, the app locks, or the account sleeps.",
    id: "Dikte dan panggilan suara sekarang bisa dipakai saat VPN nyala: media panggilan hanya TCP dan UDP diblokir, jadi tidak bisa bocor di luar jalur lewat UDP, dan peredam gema tetap nyala. Media TCP desktop bisa langsung dan server media bisa melihat IP aslimu; di Android media lewat tunnel saat VPN nyala — DWYOR. Saklar blokir penuh ada di Privasi di kedua platform, dan panggilan putus saat jalur berubah, aplikasi terkunci, atau akun tidur.", zh: "开着 VPN 也能语音输入和语音通话了：通话媒体只走 TCP、阻断 UDP，不会绕过线路从 UDP 泄露，回声消除也保持开启。桌面端 TCP 媒体可能直连，媒体服务器能看到你的真实 IP；Android 上开 VPN 时媒体走隧道——DWYOR。两个平台的「隐私」里都有完全阻断开关；线路变化、应用锁定或账号休眠时，通话会断开。"
  },
  announcementNoFreezeTitle: { en: "No freeze when rotating accounts", id: "Tidak freeze saat rotasi akun", zh: "切换账号不再卡死" },
  announcementNoFreezeBody: {
    en: "Switching between accounts no longer freezes the app: approval scans run when idle, hidden accounts are throttled, and state saves are coalesced.",
    id: "Pindah antar akun tidak lagi membuat aplikasi freeze: scan persetujuan jalan saat idle, akun tersembunyi diperlambat, dan simpan state digabung.", zh: "在账号间切换不会再让应用卡死：审批扫描改为空闲时运行，隐藏账号会被限流，状态保存也会合并处理。"
  },
  announcementLinuxArm64Title: { en: "Linux arm64 build", id: "Build Linux arm64", zh: "Linux arm64 版本" },
  announcementLinuxArm64Body: {
    en: "Linux now ships both x64 and arm64 downloads (.deb and AppImage) on the same release page.",
    id: "Linux sekarang punya unduhan x64 dan arm64 (.deb dan AppImage) di halaman rilis yang sama.", zh: "Linux 现在在同一个发布页面提供 x64 和 arm64 两种下载（.deb 和 AppImage）。"
  },
  announcementSectionAndroidTour: { en: "Android & the tour", id: "Android & panduan", zh: "Android 与新手引导" },
  announcementAndroidRoomTitle: { en: "Android: Room tab", id: "Android: tab Room", zh: "Android：房间标签页" },
  announcementAndroidRoomBody: {
    en: "Room & broadcast is now its own full-height bottom tab on Android (📣 Room); downloads moved to Settings › Downloads & folder. Inside a room, Hide panel collapses members/tasks/manage so the chat gets the full screen — the choice is remembered.",
    id: "Room & broadcast sekarang tab bawah sendiri setinggi layar di Android (📣 Room); unduhan pindah ke Setelan › Unduhan & folder. Di dalam room, Sembunyikan panel melipat member/tugas/kelola biar chat dapat layar penuh — pilihannya diingat.", zh: "「房间与广播」在 Android 上成了独立的全高底部标签页（📣 房间）；下载移到了「设置 › 下载与文件夹」。在房间里，「隐藏面板」可收起成员/任务/管理，让聊天占满屏幕——这个选择会被记住。"
  },
  announcementCompleteTourTitle: { en: "A complete tour", id: "Panduan yang lengkap", zh: "完整的新手引导" },
  announcementCompleteTourBody: {
    en: "The tour now covers everything end to end: accounts, no-VPN mode, VPN, privacy, weekly tokens, Projects, and Rooms from zero (Supabase setup, create, members, invite, attach). Replay the full tour — or just Room, Project, or Token — any time from App settings.",
    id: "Panduan sekarang membahas semuanya dari ujung ke ujung: akun, mode tanpa VPN, VPN, privasi, token mingguan, Project, dan Room dari nol (setting Supabase, buat, member, undang, lampirkan). Putar lagi panduan lengkap — atau hanya Room, Project, atau Token — kapan saja dari setelan Aplikasi.", zh: "引导现在从头到尾覆盖全部内容：账号、无 VPN 模式、VPN、隐私、每周 token、Projects，以及从零开始的房间（Supabase 设置、创建、成员、邀请、绑定）。随时可在「应用设置」里重播完整引导，或只看房间、Project、Token 部分。"
  },
  announcementSectionOpenSource: { en: "Open source, free, bring your own", id: "Open source, gratis, bawa sendiri", zh: "开源、免费、自备资源" },
  announcementBringYourOwnTitle: { en: "Your VPN config, your Supabase", id: "Config VPN kamu, Supabase kamu", zh: "用你自己的 VPN 配置和 Supabase" },
  announcementBringYourOwnBody: {
    en: "Muse Deck is open source and free. Nothing is bundled or hosted for you: bring your own VPN config (e.g. a WireGuard .conf from your provider) and your own free Supabase project for rooms. Your accounts, configs and room data stay yours, on your device and your project.",
    id: "Muse Deck itu open source dan gratis. Tidak ada yang dibundel atau di-hosting untukmu: bawa config VPN kamu sendiri (mis. .conf WireGuard dari provider-mu) dan project Supabase gratis kamu sendiri untuk room. Akun, config, dan data room kamu tetap milikmu, di perangkat dan project kamu.", zh: "Muse Deck 开源且免费。没有任何内置或托管服务：VPN 配置自备（比如服务商给的 WireGuard .conf），房间用你自己免费的 Supabase 项目。你的账号、配置和房间数据都归你，存在你的设备和你的项目里。"
  },
  announcementJoinGroup: { en: "Join WhatsApp group ↗", id: "Gabung grup WhatsApp ↗", zh: "加入 WhatsApp 群 ↗" },
  announcementClose: { en: "Close", id: "Tutup", zh: "关闭" },
  announcementEveryLaunchNote: {
    en: "This board shows every time you open Muse Deck v0.5.4. Closing it only hides it for now — reopen it any time with the megaphone button in the left rail.",
    id: "Papan ini tampil tiap kamu membuka Muse Deck v0.5.4. Menutupnya hanya menyembunyikan untuk sekarang — buka lagi kapan saja lewat tombol megafon di rail kiri.", zh: "每次打开 Muse Deck v0.5.4 都会显示这个公告板。关闭只是暂时隐藏——随时点左侧栏的喇叭按钮就能重新打开。"
  },
  tourOfferToast: {
    en: "New here? Take the tour in App, backup & lock — or set your app language there.",
    id: "Baru di sini? Lihat panduan di Aplikasi, backup & kunci — atau atur bahasa aplikasi di sana.", zh: "第一次来？在「应用、备份与锁定」里看新手引导——也可以在那里设置应用语言。"
  },
  // Compact profile hub + agent radar + decision inbox.
  // No token/quota numbers anywhere: session + agent status only.
  chipSleeping: { en: "Sleeping", id: "Tidur", zh: "休眠中" },
  railLabel: { en: "Panels", id: "Panel", zh: "面板" },
  accountSummary: {
    en: "{active} active · {sleeping} sleeping",
    id: "{active} aktif · {sleeping} tidur", zh: "{active} 个活跃 · {sleeping} 个休眠"
  },
  sleepIdle: { en: "Sleep idle accounts", id: "Tidurkan yang idle", zh: "休眠空闲账号" },
  sleepIdleDone: {
    en: "{n} idle account(s) put to sleep.",
    id: "{n} akun idle ditidurkan.", zh: "已让 {n} 个空闲账号休眠。"
  },
  activitySleepIdle: {
    en: "Put {n} idle account(s) to sleep",
    id: "Menidurkan {n} akun idle", zh: "让 {n} 个空闲账号休眠"
  },
  statusVpnOn: { en: "VPN connected", id: "VPN terhubung", zh: "VPN 已连接" },
  statusProxyOn: { en: "Proxy connected", id: "Proxy terhubung", zh: "代理已连接" },
  statusXrayOn: { en: "VLESS/VMess connected", id: "VLESS/VMess terhubung", zh: "VLESS/VMess 已连接" },
  statusSshOn: { en: "SSH connected", id: "SSH terhubung", zh: "SSH 已连接" },
  statusDirect: { en: "Direct (no VPN)", id: "Direct (tanpa VPN)", zh: "直连（无 VPN）" },
  statusConnecting: { en: "Connecting…", id: "Menghubungkan…", zh: "连接中…" },
  statusBlocked: { en: "Blocked — route failed", id: "Terblokir — jalur gagal", zh: "已阻断 — 线路失败" },
  statusIpVerified: { en: "IP verified {ip}", id: "IP terverifikasi {ip}", zh: "IP 已验证 {ip}" },
  statusIpPublic: { en: "Public IP {ip}", id: "IP publik {ip}", zh: "公网 IP {ip}" },
  statusIpUnverified: {
    en: "IP not verified yet — traffic blocked",
    id: "IP belum terverifikasi — trafik diblokir", zh: "IP 尚未验证 — 流量已阻断"
  },
  statusIpUnknown: { en: "IP unknown", id: "IP belum diketahui", zh: "IP 未知" },
  statusFollowsRoute: {
    en: "{tz} · {lang} follows route",
    id: "{tz} · {lang} ikut route", zh: "{tz} · {lang} 跟随线路"
  },
  statusRamMeasured: { en: "RAM ±{mb} MB", id: "RAM ±{mb} MB", zh: "内存 ±{mb} MB" },
  statusRamUnknown: { en: "RAM —", id: "RAM —", zh: "内存 —" },
  statusRamTitle: {
    en: "Memory is only measured by Clean up (Settings). Run it to update this number; nothing is invented in between.",
    id: "Memori hanya diukur oleh Bersih-bersih (Pengaturan). Jalankan untuk memperbarui angka ini; tidak ada angka karangan di antaranya.", zh: "内存只在运行「清理」（设置）时测量。运行一次即可更新这个数字；其余时间不会编造数据。"
  },
  statusLastDownload: {
    en: "Last download .{ext} · {time}",
    id: "Unduhan terakhir .{ext} · {time}", zh: "上次下载 .{ext} · {time}"
  },
  statusNoDownload: { en: "No downloads yet", id: "Belum ada unduhan", zh: "暂无下载" },
  statusWarnings: { en: "⚠ {n} warning(s)", id: "⚠ {n} peringatan", zh: "⚠ {n} 条警告" },
  vpnOnShort: { en: "VPN on", id: "VPN on", zh: "VPN 开" },
  vpnOffShort: { en: "VPN off", id: "VPN off", zh: "VPN 关" },
  searchAccounts: { en: "Search accounts or folders…", id: "Cari akun atau folder…", zh: "搜索账号或文件夹…" },
  accountFilterLabel: { en: "Filter accounts", id: "Saring akun", zh: "筛选账号" },
  filterAll: { en: "All", id: "Semua", zh: "全部" },
  filterOn: { en: "Active", id: "Aktif", zh: "活跃" },
  filterSleeping: { en: "Sleep", id: "Tidur", zh: "休眠" },
  filterPinned: { en: "Pinned", id: "Pin", zh: "已置顶" },
  sortLabel: { en: "Sort accounts", id: "Urutkan akun", zh: "账号排序" },
  sortName: { en: "Name", id: "Nama", zh: "名称" },
  sortRecent: { en: "Recent", id: "Terbaru", zh: "最近使用" },
  sortPinned: { en: "Pinned", id: "Pin", zh: "置顶优先" },
  sortManual: { en: "Manual", id: "Manual", zh: "手动排序" },
  bulkSleep: { en: "Sleep shown", id: "Tidurkan tampil", zh: "休眠所显示的" },
  bulkWake: { en: "Wake shown", id: "Bangunkan tampil", zh: "唤醒所显示的" },
  bulkSleepDone: { en: "{n} account(s) put to sleep.", id: "{n} akun ditidurkan.", zh: "已让 {n} 个账号休眠。" },
  bulkSleepSkippedBusy: {
    en: "{n} busy account(s) left awake (working / waiting approval).",
    id: "{n} akun sibuk dibiarkan bangun (lagi kerja / nunggu persetujuan).", zh: "{n} 个忙碌账号保持唤醒（工作中 / 等待审批）。"
  },
  bulkWakeDone: { en: "{n} account(s) woken.", id: "{n} akun dibangunkan.", zh: "已唤醒 {n} 个账号。" },
  bulkFailed: {
    en: "{n} account(s) could not be changed.",
    id: "{n} akun tidak bisa diubah.", zh: "{n} 个账号未能更改状态。"
  },
  bulkWakeConfirmTitle: { en: "Wake {n} accounts?", id: "Bangunkan {n} akun?", zh: "唤醒 {n} 个账号？" },
  bulkWakeConfirmBody: {
    en: "Each awake account keeps its page in memory, so waking many at once can use a lot of RAM and slow the app down. Sleeping accounts keep their login either way.",
    id: "Tiap akun yang bangun menyimpan halamannya di memori, jadi membangunkan banyak sekaligus bisa memakai banyak RAM dan memperlambat aplikasi. Akun tidur tetap menyimpan login-nya.", zh: "每个唤醒的账号都会把页面留在内存里，一次唤醒很多会占大量内存、拖慢应用。无论如何，休眠账号都会保留登录状态。"
  },
  shownCount: { en: "{shown} of {total} shown", id: "Menampilkan {shown} dari {total}", zh: "显示 {shown} / {total}" },
  noAccountsMatch: {
    en: "No accounts match this search/filter.",
    id: "Tidak ada akun yang cocok dengan pencarian/saringan ini.", zh: "没有账号符合当前搜索/筛选。"
  },
  azRailLabel: { en: "Jump to letter", id: "Lompat ke huruf", zh: "跳到字母" },
  pinAccount: { en: "Pin to top", id: "Pin ke atas", zh: "置顶" },
  unpinAccount: { en: "Unpin", id: "Lepas pin", zh: "取消置顶" },
  pinnedLabel: { en: "Pinned", id: "Terpin", zh: "已置顶" },
  agentWorking: { en: "Working", id: "Sedang bekerja", zh: "工作中" },
  agentDone: { en: "Done", id: "Selesai", zh: "已完成" },
  // "Stuck" is an inference from page signals, never a certainty —
  // the label says so in both languages.
  agentStuck: { en: "Quiet 30+ min — may be a long task", id: "Senyap 30+ mnt — bisa tugas panjang", zh: "安静 30+ 分钟 — 可能是长任务" },
  agentWaitingApproval: {
    en: "Waiting for approval",
    id: "Menunggu persetujuan", zh: "等待审批"
  },
  decisionInbox: { en: "Needs your decision", id: "Perlu keputusanmu", zh: "需要你决定" },
  decisionInboxNote: {
    en: "With approve ALL on, recognised cards click themselves and never wait here. Cards only wait here when auto-approve is off for that account, a gate is closed (locked, sleeping, route blocked), or the card was not recognised — open the account and decide there.",
    id: "Dengan approve SEMUA nyala, kartu yang dikenali mengklik sendiri dan tidak pernah menunggu di sini. Kartu hanya menunggu di sini bila auto-approve mati untuk akun itu, gerbang tertutup (terkunci, tidur, jalur terblokir), atau kartunya tidak dikenali — buka akunnya dan putuskan di sana.", zh: "开启全部批准后，能识别的卡片会自动点击，永远不会在这里等待。只有该账号关闭了 auto-approve、某个关卡关闭（锁定、休眠、线路阻断）或卡片未被识别时，卡片才会在这里等——打开账号在那里决定。"
  },
  decisionInboxEmpty: {
    en: "Nothing needs your decision right now.",
    id: "Tidak ada yang perlu keputusanmu saat ini.", zh: "现在没有需要你决定的事。"
  },
  decisionBellCount: {
    en: "Needs your decision ({n})",
    id: "Perlu keputusanmu ({n})", zh: "需要你决定（{n}）"
  },
  closeLabel: { en: "Close", id: "Tutup", zh: "关闭" },
  accountDetails: { en: "Account", id: "Akun", zh: "账号" },
  statusLabel: { en: "Status", id: "Status", zh: "状态" },
  agentStatusLabel: { en: "Agent", id: "Agen", zh: "智能体" },
  lastActiveLabel: { en: "Last active", id: "Terakhir aktif", zh: "上次活跃" },
  neverActive: { en: "Never active yet", id: "Belum pernah aktif", zh: "尚未活跃过" },
  openAccount: { en: "Open account", id: "Buka akun", zh: "打开账号" },
  sleepAccount: { en: "Sleep (save RAM)", id: "Tidurkan (hemat RAM)", zh: "休眠（省内存）" },
  wakeAccount: { en: "Wake", id: "Bangunkan", zh: "唤醒" },
  activityLog: { en: "Activity", id: "Aktivitas", zh: "动态" },
  activityEmpty: {
    en: "Nothing yet this session.",
    id: "Belum ada aktivitas sesi ini.", zh: "本次会话暂无动态。"
  },
  activitySwitched: { en: "Opened {name}", id: "Membuka {name}", zh: "打开了 {name}" },
  activitySlept: { en: "Put {name} to sleep", id: "Menidurkan {name}", zh: "让 {name} 休眠" },
  activityWoke: { en: "Woke {name}", id: "Membangunkan {name}", zh: "唤醒了 {name}" },
  activityBulkSlept: {
    en: "Put {n} shown account(s) to sleep",
    id: "Menidurkan {n} akun tampil", zh: "让所显示的 {n} 个账号休眠"
  },
  activityBulkWoke: {
    en: "Woke {n} shown account(s)",
    id: "Membangunkan {n} akun tampil", zh: "唤醒了所显示的 {n} 个账号"
  },
  activityPinned: { en: "Pinned {name}", id: "Mem-pin {name}", zh: "置顶了 {name}" },
  activityUnpinned: { en: "Unpinned {name}", id: "Melepas pin {name}", zh: "取消置顶 {name}" },
  activityAgent: { en: "{name}: {status}", id: "{name}: {status}", zh: "{name}：{status}" },
  activityAccountAdded: { en: "Added {name}", id: "Menambah {name}", zh: "添加了 {name}" },
  activityAccountDeleted: { en: "Deleted an account", id: "Menghapus akun", zh: "删除了一个账号" },
  activityRouteChange: { en: "Route changed ({detail})", id: "Jalur berubah ({detail})", zh: "线路已更改（{detail}）" },
  activityProfileImport: {
    en: "Imported a route profile ({detail})",
    id: "Mengimpor profil jalur ({detail})", zh: "导入了线路配置（{detail}）"
  },
  activityUpdateFound: {
    en: "Update found: v{detail}",
    id: "Pembaruan ditemukan: v{detail}", zh: "发现更新：v{detail}"
  },
  activityDownloadDone: {
    en: "Download finished ({detail})",
    id: "Unduhan selesai ({detail})", zh: "下载完成（{detail}）"
  },
  autoApprove: { en: "Auto-approve", id: "Auto-approve", zh: "auto-approve" },
  autoApproveOn: { en: "On — approve ALL (DWYOR)", id: "Nyala — approve SEMUA (DWYOR)", zh: "开 — 全部批准（DWYOR）" },
  autoApproveOff: { en: "Off", id: "Mati", zh: "关" },
  autoApproveOnLegacy: {
    en: "On — legacy trusted only",
    id: "Nyala — mode lama hanya yang dipercaya", zh: "开 — 旧版仅信任项"
  },
  autoApproveNoteLegacy: {
    en: "This account is on the legacy trusted-only path (stored setting; no UI selects it): only trusted sites, action types, or chats click, and money/destructive/Always-allow cards wait. Turn auto-approve off and back on to switch to approve ALL (DWYOR).",
    id: "Akun ini di jalur lama hanya-yang-dipercaya (setelan tersimpan; tidak ada UI yang memilihnya): hanya situs, jenis aksi, atau chat yang dipercaya yang diklik, dan kartu uang/destruktif/Always-allow menunggu. Matikan lalu nyalakan lagi auto-approve untuk beralih ke approve SEMUA (DWYOR).", zh: "此账号走的是旧版「仅信任项」路径（已存储的设置；界面里没有选项可选它）：只有受信任的网站、操作类型或聊天会被点击，涉及钱/破坏性/「始终允许」的卡片会等待。把 auto-approve 关掉再打开，即可切换到全部批准（DWYOR）。"
  },
  autoApproveTurnOn: { en: "Turn on auto-approve…", id: "Nyalakan auto-approve…", zh: "开启 auto-approve…" },
  autoApproveTurnOff: { en: "Turn off auto-approve", id: "Matikan auto-approve", zh: "关闭 auto-approve" },
  autoApproveNote: {
    en: "Auto-approve is ON by default and approves EVERY recognised approval card on this account (DWYOR): send, post, upload, connector writes, delete and other destructive actions, payment, checkout and order cards, and Always allow when nothing narrower is offered. No trust list is needed. Detection reads the card on the page and can misread it, so a card could do more than its text suggests. Every click is logged in this account's sheet. Turn it off here any time — that is the opt-out. Do not run another auto-approve watcher on the same account at the same time: two watchers can double-approve.",
    id: "Auto-approve NYALA secara bawaan dan menyetujui SEMUA kartu persetujuan yang dikenali di akun ini (DWYOR — risiko tanggung sendiri): kirim, posting, unggah, tulisan konektor, hapus dan aksi destruktif lain, kartu pembayaran, checkout dan order, serta Always allow bila tidak ada pilihan yang lebih sempit. Tidak perlu daftar percaya. Deteksi membaca kartu di halaman dan bisa salah baca, jadi kartu bisa melakukan lebih dari yang teksnya tunjukkan. Setiap klik tercatat di sheet akun ini. Matikan di sini kapan saja — itu cara opt-out-nya. Jangan jalankan watcher auto-approve lain di akun yang sama bersamaan: dua watcher bisa double-approve.", zh: "auto-approve 默认开启，会批准此账号上所有能识别的审批卡片（DWYOR）：发送、发布、上传、连接器写入、删除及其他破坏性操作、付款、结账和下单卡片，以及没有更窄选项时的「始终允许」。不需要信任名单。识别会读取页面上的卡片，可能误读，所以卡片实际做的事可能超出文字说明。每次点击都会记在此账号的详情里。随时可在这里关闭——这就是退出方式。不要同时在同一账号上跑另一个 auto-approve 监听器：两个监听器可能重复批准。"
  },
  autoApproveWarningTitle: {
    en: "Turn on approve ALL for {name}? DWYOR",
    id: "Nyalakan approve SEMUA untuk {name}? DWYOR", zh: "为 {name} 开启全部批准？DWYOR"
  },
  autoApproveWarningBody: {
    en: "Muse Deck will click Allow on EVERY recognised muse.ai approval card for this account — send, post, upload, connector writes, delete and other destructive actions, payment, checkout and order cards, and Always allow when nothing narrower is offered. No trust list, no exceptions.\n\nDetection reads the approval card on the page and can misread it — a card could do more than its text suggests, including spending money or deleting things. DWYOR: do your own research, the risk is yours. Every auto-click is logged in this account's sheet, where you can review it or turn this off at any time. Do not run another auto-approve watcher on the same account at the same time — two watchers can double-approve. Only turn this on for an account where you accept that risk.",
    id: "Muse Deck akan mengklik Allow pada SEMUA kartu persetujuan muse.ai yang dikenali untuk akun ini — kirim, posting, unggah, tulisan konektor, hapus dan aksi destruktif lain, kartu pembayaran, checkout dan order, serta Always allow bila tidak ada pilihan lebih sempit. Tanpa daftar percaya, tanpa pengecualian.\n\nDeteksi membaca kartu persetujuan di halaman dan bisa salah baca — kartu bisa melakukan lebih dari yang teksnya tunjukkan, termasuk menghabiskan uang atau menghapus sesuatu. DWYOR: riset sendiri, risikonya tanggung sendiri. Setiap auto-klik tercatat di sheet akun ini, tempat kamu bisa meninjaunya atau mematikan fitur ini kapan saja. Jangan jalankan watcher auto-approve lain di akun yang sama bersamaan — dua watcher bisa double-approve. Nyalakan hanya untuk akun yang risikonya kamu terima.", zh: "Muse Deck 会为此账号点击所有能识别的 muse.ai 审批卡片上的「允许」——发送、发布、上传、连接器写入、删除及其他破坏性操作、付款、结账和下单卡片，以及没有更窄选项时的「始终允许」。没有信任名单，没有例外。\n\n识别会读取页面上的审批卡片，可能误读——卡片实际做的事可能超出文字说明，包括花钱或删除东西。DWYOR：自行研究，风险自负。每次自动点击都会记在此账号的详情里，你可以随时查看或关闭。不要同时在同一账号上跑另一个 auto-approve 监听器——两个监听器可能重复批准。只对你愿意承担这种风险的账号开启。"
  },
  autoApproveWarningConfirm: {
    en: "DWYOR — turn approve ALL on",
    id: "DWYOR — nyalakan approve SEMUA", zh: "DWYOR — 开启全部批准"
  },
  autoApproveEnabled: {
    en: "Auto-approve ALL on for {name} (DWYOR).",
    id: "Auto-approve SEMUA nyala untuk {name} (DWYOR).", zh: "已为 {name} 开启 auto-approve 全部批准（DWYOR）。"
  },
  autoApproveDisabled: {
    en: "Auto-approve off for {name}.",
    id: "Auto-approve mati untuk {name}.", zh: "已为 {name} 关闭 auto-approve。"
  },
  trustThisSite: { en: "Trust this site", id: "Percaya situs ini", zh: "信任此网站" },
  trustThisCategory: { en: "Trust this action", id: "Percaya aksi ini", zh: "信任此操作" },
  trustThisChat: { en: "Trust this chat", id: "Percaya chat ini", zh: "信任此聊天" },
  trustSaved: { en: "Trusted: {value}", id: "Dipercaya: {value}", zh: "已信任：{value}" },
  pendingCardTitle: {
    en: "{name} — approval not auto-clicked",
    id: "{name} — persetujuan tidak di-auto-klik", zh: "{name} — 审批未自动点击"
  },
  pendingCardCheckout: {
    en: "Not auto-clicked (auto-approve off, gated, or unrecognised). Open the account and decide there.",
    id: "Tidak di-auto-klik (auto-approve mati, tergerbang, atau tidak dikenali). Buka akunnya dan putuskan di sana.", zh: "未自动点击（auto-approve 已关、被关卡拦截或未识别）。打开账号在那里决定。"
  },
  pendingCardUnknown: {
    en: "Waiting for you. Open the account to decide there.",
    id: "Menunggumu. Buka akunnya untuk memutuskan di sana.", zh: "在等你。打开账号在那里决定。"
  },
  autoApproveLog: { en: "Auto-approve log", id: "Log auto-approve", zh: "auto-approve 日志" },
  autoApproveLogEmpty: {
    en: "No auto-clicks yet for this account.",
    id: "Belum ada auto-klik untuk akun ini.", zh: "此账号暂无自动点击记录。"
  },
  autoApproveLogClear: { en: "Clear log", id: "Hapus log", zh: "清空日志" },
  autoApproveLogClearTitle: { en: "Clear the auto-approve log?", id: "Hapus log auto-approve?", zh: "清空 auto-approve 日志？" },
  autoApproveLogClearBody: { en: "The record of cards auto-approved for this account is deleted. This cannot be undone.", id: "Catatan kartu yang di-auto-approve untuk akun ini dihapus. Ini tidak bisa diurungkan.", zh: "此账号自动批准卡片的记录将被删除，无法撤销。" },
  autoApproveLogCleared: { en: "Auto-approve log cleared.", id: "Log auto-approve dihapus.", zh: "auto-approve 日志已清空。" },
  autoApproveLogLine: {
    en: "{time} · {matched} · {summary}",
    id: "{time} · {matched} · {summary}", zh: "{time} · {matched} · {summary}"
  },
  matchedSite: { en: "trusted site {value}", id: "situs dipercaya {value}", zh: "受信任网站 {value}" },
  matchedCategory: { en: "trusted action {value}", id: "aksi dipercaya {value}", zh: "受信任操作 {value}" },
  matchedChat: { en: "trusted chat", id: "chat dipercaya", zh: "受信任聊天" },
  matchedAll: { en: "approve ALL (DWYOR)", id: "approve SEMUA (DWYOR)", zh: "全部批准（DWYOR）" },
  matchedSmart: { en: "smart (legacy)", id: "smart (lama)", zh: "智能（旧版）" },
  catOpenSite: { en: "Open a site", id: "Buka situs", zh: "打开网站" },
  catSendEmail: { en: "Send email", id: "Kirim email", zh: "发送邮件" },
  catSendMessage: { en: "Send a message", id: "Kirim pesan", zh: "发送消息" },
  catPost: { en: "Post / publish", id: "Posting / publikasikan", zh: "发布" },
  catDownload: { en: "Download", id: "Unduh", zh: "下载" },
  catUpload: { en: "Upload", id: "Unggah", zh: "上传" },
  catConnector: { en: "Connector", id: "Konektor", zh: "连接器" },
  catConnectorRead: { en: "Connector (read only)", id: "Konektor (baca saja)", zh: "连接器（只读）" },
  catDevice: { en: "Device", id: "Perangkat", zh: "设备" },
  whatsNewHubTitle: {
    en: "Ultra-compact account column",
    id: "Kolom akun ultra-ringkas", zh: "超紧凑账号列"
  },
  whatsNewHubBody: {
    en: "Accounts now live in one ultra-compact column: search, filter, sort, pin favourites to the top, sleep idle accounts or everything shown at once, and jump A–Z. Even 50+ accounts stay smooth, and sleeping accounts use no page memory.",
    id: "Akun sekarang tinggal di satu kolom ultra-ringkas: cari, saring, urutkan, pin favorit ke atas, tidurkan akun idle atau semua yang tampil sekaligus, dan lompat A–Z. 50+ akun tetap mulus, dan akun tidur tidak memakai memori halaman.", zh: "账号现在都在一列超紧凑的列表里：搜索、筛选、排序、把常用的置顶、休眠空闲账号或所显示的全部账号，还能按 A–Z 跳转。50+ 个账号也依然流畅，休眠账号不占页面内存。"
  },
  whatsNewInboxTitle: {
    en: "Radar & decision inbox",
    id: "Radar & kotak keputusan", zh: "雷达与决策收件箱"
  },
  whatsNewInboxBody: {
    en: "A small dot on each avatar shows the agent state — working, done, quiet for a long while (often just a long task), or waiting for approval. The bell in the left rail counts only accounts waiting for your approval; tapping one opens that account. Approvals are never executed from the inbox.",
    id: "Titik kecil di avatar menunjukkan keadaan agen tiap akun — sedang bekerja, selesai, senyap lama (seringnya cuma tugas panjang), atau menunggu persetujuan. Lonceng di rail kiri hanya menghitung akun yang menunggu persetujuanmu; ketuk satu untuk membuka akun itu. Persetujuan tidak pernah dieksekusi dari kotak keputusan.", zh: "每个头像上的小圆点显示智能体状态——工作中、已完成、安静了很久（通常只是长任务）或等待审批。左侧栏的铃铛只统计等待你审批的账号；点一下就打开该账号。审批永远不会从收件箱里执行。"
  },
};

let current: UiLanguage = (() => {
  const nav = typeof navigator !== "undefined"
    ? navigator.language?.toLowerCase() ?? "" : "";
  return nav.startsWith("zh") ? "zh" : nav.startsWith("id") ? "id" : "en";
})();

export function uiLanguage(): UiLanguage {
  return current;
}

export function getUiLanguage(): UiLanguage { return uiLanguage(); }
export function setUiLanguage(language: UiLanguage) {
  current = language;
  document.documentElement.lang = language === "zh" ? "zh-CN" : language;
  applyStaticI18n();
}

export function t(key: string, vars?: Record<string, string | number>): string {
  const entry = STRINGS[key];
  let text = entry ? entry[current] : key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

// ---- plain error text -------------------------------------------
// Backend (Rust) and room-server (Postgres/PostgREST) errors arrive
// as English sentences, often with raw technical detail appended
// ("Could not read that file: Permission denied (os error 13)",
// "duplicate key value violates unique constraint …"). Toasting
// them verbatim leaks technical text and ignores the UI language.
// plainErrorText() is the single gate: every error shown to the
// user passes through it and comes out as a plain sentence in the
// UI language, with the technical detail dropped. The raw text is
// only ever matched against, never returned — except a sentence
// that is already plain and already in the UI language (a shell
// string this file produced, or a backend sentence the backend
// itself localized), which keeps its specific guidance.

/** Strong patterns: technical / server / room errors whose raw
 *  wording must never be shown, in either UI language. First
 *  match wins, so specific patterns precede general ones. */
const ERROR_PATTERNS: Array<[RegExp, string]> = [
  [/invalid (room|name, or token|token)|token (is )?(invalid|expired|revoked)|invalid room/i, "errInvalidToken"],
  [/room is closed/i, "errRoomClosed"],
  [/observers? cannot/i, "errObserver"],
  [/only the designated member/i, "errDesignatedOnly"],
  [/not your turn/i, "errNotYourTurn"],
  [/only the room owner/i, "errOwnerOnly"],
  [/owner cannot leave/i, "roomOwnerCannotLeave"],
  [/statement timeout|canceling statement|timed? ?out|deadline exceeded|etimedout/i, "errTimeout"],
  [/already in progress|already running/i, "errInProgress"],
  [/\bduplicate\b|already exists|already taken|already has this|unique constraint|23505/i, "errDuplicate"],
  [/could not (read|save|write|create the account view)|file picker failed|folder picker failed|save dialog failed|save-failed|cannot be used for downloads|that path is not a folder/i, "errFile"],
  [/could not (open|reload|go back|go forward|deliver)|chat could not be opened|new-chat page could not|open muse\.ai|open the link|find failed/i, "errPage"],
  [/permission denied|not authorized|unauthorized|forbidden|row-level security|42501|cannot be granted|auto-approve-warning-required|owner role cannot change/i, "errPermission"],
  [/wrong password|password is wrong|current lock password/i, "wrongPassword"],
  [/could not (start the (vpn|xray)|open the local ssh|create the route|register hotkey)|route is blocked|proxy address is not valid/i, "errRoute"],
  [/\blocked\b|unlock .* first/i, "errLocked"],
  [/cancelled|canceled/i, "errCancelled"],
  [/account is sleeping/i, "errSleeping"],
  [/keychain unavailable|secure storage/i, "errKeychain"],
  [/corrupt|undecryptable|could not be decrypted|not usable|sha256 mismatch|checksum|is not listed in sha256sums/i, "errCorrupt"],
  [/not supported|unsupported/i, "errUnsupported"],
  [/too many (tries|attempts|requests)|rate limit/i, "errTooMany"],
  [/limit .* reached|maximum number|is full|project-full|trust list is full/i, "errLimit"],
  [/no longer exists|not found|does not exist|project-gone|already revoked|expired|start again/i, "errGone"],
  [/not a member of this room|assignee/i, "errInvalidInput"],
  [/could not (connect|check the public ip)|cannot resolve|did not answer|endpoint unreachable|traffic does not flow|manual proxy did not answer|tidak bisa menyambung|failed to fetch|fetch failed|\bnetwork\b|\beconn\w*|enotfound|\bsocket\b|certificate|tls handshake|\bdns\b/i, "errNetwork"],
  [/download failed/i, "errDownload"],
  [/update (check|package|installed)|could not (save the update|stage the update|start the installer|replace the appimage)|download discarded|package install/i, "errUpdate"],
  [/no token returned|bad endpoint/i, "errCouldNot"],
];

/** Weaker patterns: plain-English validation sentences. They only
 *  run after the already-plain check below, so an English UI keeps
 *  the specific sentence while an Indonesian UI gets the mapped
 *  plain equivalent instead of raw English. */
const ERROR_PATTERNS_WEAK: Array<[RegExp, string]> = [
  [/too large|too long|exceeds|unexpectedly large/i, "errTooLarge"],
  [/is empty|write a .* first|type .* first|enter .* first|paste .* first|choose .* at least|use at least|fill in|required/i, "errRequired"],
  [/invalid|not valid|must be|must use|only https|does not look|not one of|unknown .* (choice|interval|decision)|maximum number of labels/i, "errInvalidInput"],
  [/could not|cannot|failed/i, "errCouldNot"],
];

/** Markers that make a sentence technical, never plain. */
const TECHNICAL_MARKERS =
  /os error|errno|constraint|pgrst|sqlstate|stack|traceback|exception|panic|::|`|\/(home|usr|etc|var|tmp|users)\/|[a-z]:\\|~\/|\.(rs|ts|js|mjs|json|sql|conf):\d|line \d+|http \d{3}|status code|uuid|sha256|base64|client_id|reply_to|unexpected token|syntax error|relation .* does not exist|function .* does not exist|\b(type|reference|syntax|range|abort)error\b|domexception|\be(noent|acces|perm|conn\w*|notfound|timedout|pipe|reset)\b|postgres|postgrest|\bsql\b|duplicate key|permission denied|violates|invalid input syntax|deadlock|serialization failure|\bjwt\b|bearer\s|https?:\/\/|www\.|\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?\b|\b[\w-]+(?:\.[\w-]+)+:\d{2,5}\b|node_modules|\b[A-Za-z0-9_-]{28,}\b/i;

/** Indonesian function words: a backend sentence the backend
 *  itself localized (SSH / alt-route / cookie) is already plain
 *  for an Indonesian UI and keeps its specific guidance. */
const INDONESIAN_MARKERS =
  /\b(tidak|gagal|cek|pilih|masukkan|pastikan|sudah|belum|kata sandi|file itu|link (itu|ini)|salin ulang|tempel|hapus|atur|perangkat|koneksi|server ssh|cookie|yang|untuk|dengan|atau|dulu|lagi|jangan|harus|bisa|akan|dari|dalam|silakan|namanya|kamu)\b/i;

/** A sentence that is already plain and already in the UI
 *  language (backend-localized, or a plain shell sentence nested
 *  in an {error} slot). Technical markers disqualify it. */
function isPlainSentence(text: string): boolean {
  if (!text || text.length > 240 || text.includes("\n") ||
      TECHNICAL_MARKERS.test(text)) return false;
  if (current === "zh") return /[\u4e00-\u9fff]/.test(text);
  if (current === "id") return INDONESIAN_MARKERS.test(text);
  return !INDONESIAN_MARKERS.test(text) &&
    /^[A-Z“"]/.test(text) && /[.!?]$/.test(text);
}

interface ShellTemplate { re: RegExp; vars: string[] }
let shellTemplates: Record<UiLanguage, ShellTemplate[]> | null = null;
/** A string this shell itself produced via t() in the current UI
 *  language (possibly with {vars} substituted) is already plain +
 *  localized: pass it through untouched instead of flattening it
 *  to a generic error. Only the current language counts — an
 *  English backend sentence that happens to equal an English
 *  shell string must still be mapped for an Indonesian UI.
 *  A template is only proof of shell origin when its literal text
 *  is specific enough: "{name}: {status}" matches any "X: Y"
 *  backend error, so variable-only templates never count. And a
 *  substituted {var} must itself be plain: an {error}/{detail}
 *  slot filled with raw OS/Postgres/JS text, a name carrying a
 *  nested "TypeError: …", or a numeric slot holding prose never
 *  counts as shell-made, however well the template matches. */
function isShellString(text: string, depth = 0): boolean {
  if (!shellTemplates) {
    shellTemplates = { en: [], id: [], zh: [] };
    for (const entry of Object.values(STRINGS)) {
      for (const lang of ["en", "id", "zh"] as const) {
        const parts = entry[lang].split(/\{(\w+)\}/);
        const vars = parts.filter((_, i) => i % 2 === 1);
        const literal = parts.filter((_, i) => i % 2 === 0).join("");
        // No-var strings are exact matches. Var templates need
        // enough literal letters to be a fingerprint, not a shape
        // any backend sentence happens to fit.
        if (vars.length && (literal.match(/[A-Za-z\u4e00-\u9fff]/g) || []).length < 6) {
          continue;
        }
        const pattern = parts
          .map((part, i) => i % 2
            ? "(.+?)"
            : part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
          .join("");
        shellTemplates[lang].push(
          { re: new RegExp(`^${pattern}$`, "s"), vars });
      }
    }
  }
  const captureOk = (name: string, capture: string): boolean => {
    if (!capture || capture.includes("\n") ||
        TECHNICAL_MARKERS.test(capture) ||
        ERROR_PATTERNS.some(([pattern]) => pattern.test(capture))) {
      return false;
    }
    // Error-shaped slots: only a sentence that is itself plain +
    // localized (or an exact shell string) may ride through.
    if (name === "error" || name === "detail") {
      return depth < 2 &&
        (isShellString(capture, depth + 1) || isPlainSentence(capture));
    }
    // Numeric slots hold numbers (a size may carry its unit).
    if (/^(n|count|total|code|percent|sent|done|shown|stored|attempt|seconds|mb)$/
        .test(name)) {
      return /^\d+(?:[.,]\d+)?%?$/.test(capture);
    }
    if (name === "size") return /^\d+(?:[.,]\d+)?\s?[A-Za-z]{1,3}$/.test(capture);
    // Names/titles/labels: short, and never a nested sentence or
    // "Head: technical tail" error in disguise.
    return capture.length <= 80 && !capture.includes(": ") &&
      !/[.!?]\s+[A-Z]/.test(capture);
  };
  return shellTemplates[current].some(({ re, vars }) => {
    const match = re.exec(text);
    return !!match && vars.every((name, i) =>
      captureOk(name, match[i + 1] ?? ""));
  });
}

/** Drop a trailing technical tail: "… ({e})" or ": {e}" where the
 *  tail carries technical markers. The plain head survives. */
function stripTechnicalTail(text: string): string {
  let out = text.replace(/\s*\([^)]*\)\s*\.?\s*$/, (tail) =>
    TECHNICAL_MARKERS.test(tail) || /\berror\b/i.test(tail) ? "" : tail);
  const colon = out.indexOf(": ");
  if (colon > 0 && TECHNICAL_MARKERS.test(out.slice(colon + 2))) {
    out = out.slice(0, colon);
  }
  return out.trim();
}

/** WireGuard .conf parser errors (wgconf.rs) and the import
 *  duplicate refusal. Anchored to the parser's exact sentence
 *  shapes so no other backend/server error can ride this path.
 *  These must be claimed before the strong patterns below: a
 *  duplicate/invalid DNS key otherwise matches the network
 *  pattern and tells the user to check their connection, and
 *  most shapes flatten to a bare "Something went wrong" — the
 *  user who picked the wrong file (OpenVPN, another provider's
 *  export) never learns the config itself is the problem. The
 *  parser never embeds key values, so the specific English
 *  sentence is safe to keep for an English UI; an Indonesian UI
 *  gets the plain actionable equivalent instead of raw English. */
const WGCONF_ERROR =
  /^(The config (file is (empty|too large)|must have exactly one)|Section \[.+\] is not recognized|Line \d+ is not a "Key = value"|".+" is rejected for safety|Key ".+" (appears twice|in \[(Interface|Peer)\] is not recognized)|\[(Interface|Peer)\] has no|(PrivateKey|PublicKey|PresharedKey) is not valid|(Address|AllowedIPs) (".+" (is not a valid IP\/CIDR address|has a non-numeric prefix)|is empty)|That file is too large to be a WireGuard \.conf|DNS ".+" is not valid|MTU must be a number|Endpoint (must look like|host ".+" is not valid|port is (not a number|outside))|IPv6 endpoint must look like|The IPv6 address in Endpoint is not valid|PersistentKeepalive must be a number)/;
const WGCONF_DUPLICATE =
  /^This exact config (?:is already imported as|already belongs to) “([^”\n]{1,80})”\./;

export function plainErrorText(error: unknown): string {
  const raw = (typeof error === "string"
    ? error
    : error instanceof Error ? error.message : String(error ?? "")).trim();
  if (!raw) return t("somethingWrong");
  // Lockout delay is information the user must see ("wait 5s"),
  // not detail to flatten away with the rest of the sentence.
  const wrongDelay = raw.match(/wrong password[^0-9]*(\d+)\s*s\b/i);
  if (wrongDelay) {
    return t("wrongPasswordDelay", { seconds: wrongDelay[1] });
  }
  const waitDelay = raw.match(
    /too many wrong attempts[^0-9]*(\d+)\s*s\b/i);
  if (waitDelay) return t("lockWaitDelay", { seconds: waitDelay[1] });
  const wgDuplicate = raw.match(WGCONF_DUPLICATE);
  if (wgDuplicate) return t("errWgConfDuplicate", { name: wgDuplicate[1] });
  if (WGCONF_ERROR.test(raw)) {
    return current === "en" && raw.length <= 240 && !raw.includes("\n")
      ? raw
      : t("errWgConfInvalid");
  }
  // Strong patterns first: a shell template whose {error}/{name}
  // slot was filled with a raw server sentence ("Undo failed:
  // room is closed", "Gagal membuat link untuk X: no token
  // returned") must map to the plain sentence, never pass as
  // shell-made just because the wrapper matches.
  for (const [pattern, key] of ERROR_PATTERNS) {
    if (pattern.test(raw)) return t(key);
  }
  if (isShellString(raw)) return raw;
  // Already plain and already in the UI language: keep the
  // specific guidance, minus any technical tail.
  const plain = stripTechnicalTail(raw);
  if (isPlainSentence(plain)) return plain;
  for (const [pattern, key] of ERROR_PATTERNS_WEAK) {
    if (pattern.test(raw)) return t(key);
  }
  return t("somethingWrong");
}

/** Plain gate for backend snapshot messages, warnings and toast
 *  events. Those are not all errors — a finished download, a
 *  saved backup, a reconnect attempt — so known informational
 *  sentences map to their plain UI-language equivalent (keeping
 *  only a safe number or file name, never a path or raw detail),
 *  and everything else goes through plainErrorText(), so the
 *  same backend error reads identically in the route panel, the
 *  warnings list and a toast (which is what lets toast() dedupe
 *  against the panel message reliably). */
export function plainBackendText(text: unknown): string {
  const raw = String(text ?? "").trim();
  if (!raw) return "";
  let m: RegExpMatchArray | null;
  if (/^locked\. unlock muse deck to restore the route/i.test(raw)) {
    return t("msgLockedRoute");
  }
  if ((m = raw.match(
      /^reconnecting automatically \(attempt (\d+) of (\d+)\)/i))) {
    return t("msgReconnectingAttempt", { attempt: m[1], total: m[2] });
  }
  if ((m = raw.match(/automatic reconnect gave up after (\d+) attempts/i))) {
    return t("msgReconnectGaveUp", { total: m[1] });
  }
  if (/details were written to/i.test(raw)) return t("msgStartupDetails");
  if (/was corrupt and has been backed up|could not be read .*backed up/i
      .test(raw)) {
    return t("warnStoredDefaults");
  }
  if ((m = raw.match(/^downloaded to (.+)$/i))) {
    const name = m[1].split(/[\\/]/).pop()?.trim() ?? "";
    return name && name.length <= 80 && !name.includes(": ")
      ? t("toastDownloaded", { name })
      : t("toastDownloadedPlain");
  }
  if (/^your chosen download folder is unavailable/i.test(raw)) {
    return t("toastDownloadFolderFallback");
  }
  if (/^account added, but its page could not open/i.test(raw)) {
    return t("toastAccountAddedPageFailed");
  }
  if (/does not route all traffic/i.test(raw)) {
    return t("toastConfigNotFullTunnel");
  }
  if (/^import a wireguard \.conf profile first/i.test(raw)) {
    return t("toastImportProfileFirst");
  }
  if (/^reloading the account page/i.test(raw)) {
    return t("toastReloadingPage");
  }
  if (/^leak test opened/i.test(raw)) return t("toastLeakTestOpened");
  if ((m = raw.match(
      /^backup saved\. note: (\d+) stored item\(s\) could not be decrypted/i))) {
    return t("toastBackupSavedSkipped", { n: m[1] });
  }
  if (/^encrypted backup saved/i.test(raw)) return t("toastBackupSaved");
  if (/^backup imported/i.test(raw)) return t("toastBackupImported");
  if (/^download failed — partial file removed/i.test(raw)) {
    return t("errDownload");
  }
  return plainErrorText(raw);
}

/** Translate static shell text marked with data-i18n attributes. */
export function applyStaticI18n() {
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n ?? "");
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml ?? "");
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle ?? "");
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria ?? ""));
  });
  document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder ?? "");
  });
}
