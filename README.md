# 🤖 AI Chat App (NestJS + Prisma + Groq API)

Bu loyiha NestJS, Prisma ORM va Groq API yordamida qurilgan sun’iy intellektga asoslangan chat dasturidir. Foydalanuvchi yuborgan xabarlar tarixini saqlaydi va Groq AI modeli yordamida sun'iy intellekt javob qaytaradi.

---

## 🚀 Texnologiyalar

- **NestJS** — TypeScript asosidagi backend framework
- **Prisma ORM** — PostgreSQL bilan ishlash uchun ORM
- **Groq API** — LLaMA 3.3 70B sun’iy intellekt modeli
- **PostgreSQL** — Ma’lumotlar bazasi
- **Axios** — HTTP so‘rovlar uchun kutubxona

---

## 🔧 O‘rnatish

### 1. Repozitoriyani yuklab oling

```bash
git clone https://github.com/nasimxonov/ai-chat.git
cd ai-chat
```

### 2. `.env` fayl yarating

```env
DATABASE_URL="postgresql://user:password@localhost:5432/ai_chat_db"
GROQ_API_KEY="gsk_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
```

### 3. Paketlarni o‘rnating

```bash
npm install
```

### 4. Prisma clientni generatsiya va migratsiya qilish

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Loyihani ishga tushiring

```bash
npm run start:dev
```

---

## 📬 API Endpointlar

### 🔹 POST `/chat`

Sun’iy intellektga xabar yuborish va AI'dan javob olish.

**Request Body:**

```json
{
  "userId": 1,
  "messages": [
    { "role": "user", "content": "Salom" },
    { "role": "assistant", "content": "Salom! Qanday yordam bera olaman?" },
    { "role": "user", "content": "HP noutbuklari haqida aytib ber" }
  ]
}
```

**Response:**

```json
{
  "reply": "HP noutbuklari ishonchliligi bilan mashhur..."
}
```

---

### 🔹 GET `/chat/history?userId=1&limit=10`

Foydalanuvchining oxirgi `limit` ta xabarini olib beradi.

**Query parametrlar:**

- `userId` — foydalanuvchining ID'si
- `limit` _(ixtiyoriy)_ — qancha xabar olib kelish (default: 10)

**Response:**

```json
{
  "messages": [
    {
      "id": 1,
      "role": "user",
      "content": "Salom",
      "createdAt": "2025-07-04T12:00:00Z",
      "userId": 1
    },
    {
      "id": 2,
      "role": "assistant",
      "content": "Salom! Qanday yordam bera olaman?",
      "createdAt": "2025-07-04T12:00:01Z",
      "userId": 1
    }
  ]
}
```

---

## 🧠 AI Model

- **Model:** `llama-3.3-70b-versatile`
- **Provider:** [Groq API](https://console.groq.com/)
- **API kaliti:** `.env` faylda `GROQ_API_KEY` sifatida saqlanadi

---

## 📁 Loyihaning papka tuzilmasi

```
src/
├── modules/
│   └── chat/
│       ├── chat.controller.ts
│       ├── chat.service.ts
├── core/
│   └── database/
│       └── prisma.service.ts
prisma/
├── schema.prisma
.env
main.ts
README.md
```

---

## 🛡️ Eslatmalar

- Agar `userId` bazada mavjud bo‘lmasa, avtomatik yaratiladi (`getOrCreateUser()` metodi orqali)
- `username` avtomatik `user_{userId}` shaklida belgilanadi
- `role` qiymatlari faqat `user` yoki `assistant` bo‘lishi kerak (`enum Role` orqali)

---

## 🧑‍💻 Muallif

**Saidnurmuhammadulloxon**  
Telegram: [@saidnurmuhammadulloxon]  
GitHub: [github.com/nasimxonov](https://github.com/nasimxonov)

---

## 📄 Litsenziya

MIT — erkin foydalanishingiz mumkin. O‘zgartirish va tarqatish uchun ochiq manba.
