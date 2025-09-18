# TypeScript + Express + PostgreSQL + Sequelize Backend

Bu loyiha TypeScript, Express.js, PostgreSQL va Sequelize ORM yordamida yaratilgan backend API. Eslatib otaman siz ozizni .env faylizni to'g'irlab quying. Gitignorega tiqmadim

## Funksiyalari

- **Users CRUD**: Foydalanuvchilarni yaratish, o'qish, yangilash va o'chirish
- **Groups CRUD**: Guruhlarni boshqarish
- **Group-Students**: Talabalarni guruhlarga qo'shish va chiqarish
- **Role-based system**: O'qituvchi (1) va Talaba (2) rollari
- **Validation**: Zod kutubxonasi yordamida ma'lumotlarni tekshirish
- **Password hashing**: bcrypt yordamida parollarni shifrlash


```sql
CREATE DATABASE exam6_db;
```

### Users
- `POST /api/users` - Yangi foydalanuvchi yaratish
- `GET /api/users` - Barcha foydalanuvchilarni olish
- `GET /api/users/:id` - Foydalanuvchini ID bo'yicha olish
- `PUT /api/users/:id` - Foydalanuvchini yangilash
- `DELETE /api/users/:id` - Foydalanuvchini o'chirish

### Groups
- `POST /api/groups` - Yangi guruh yaratish
- `GET /api/groups` - Barcha guruhlarni olish
- `GET /api/groups/:id` - Guruhni ID bo'yicha olish
- `PUT /api/groups/:id` - Guruhni yangilash
- `DELETE /api/groups/:id` - Guruhni o'chirish

### Group-Students
- `POST /api/group-students/add` - Talabani guruhga qo'shish
- `POST /api/group-students/remove` - Talabani guruhdan chiqarish
- `GET /api/group-students/student/:studentId` - Talabaning guruhlarini olish
- `GET /api/group-students/group/:groupId` - Guruh talabalarini olish

## API Misollari

### Foydalanuvchi yaratish
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Dior",
    "last_name": "Akbarov",
    "password": "password123",
    "contact": "Dior@example.com",
    "roles": 1
  }'
```

### Guruh yaratish
```bash
curl -X POST http://localhost:3000/api/groups \
  -H "Content-Type: application/json" \
  -d '{
    "group_name": "Math 101",
    "teacher_id": 1
  }'
```

### Talabani guruhga qo'shish
```bash
curl -X POST http://localhost:3000/api/group-students/add \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": 1,
    "group_id": 1
  }'
```

# Linux uchun ishlaydigan joylardan foydalanganman! Windows yoki Macda ishlamasligi mumkin API misollari

### Qo'shimcha savollar uchun telegramim: @dior_uzb