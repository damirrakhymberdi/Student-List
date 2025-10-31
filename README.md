# 🎓 Student Directory

A student database management system built with Vue.js 3 and MockAPI.io backend.

## 📋 Features

- ✅ View, add, edit, and delete students
- ✅ Search by name
- ✅ Filter by group
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ MacOS Terminal style design
- ✅ Real-time data updates

## 🛠️ Technologies

- **Frontend**: Vue.js 3 (Composition API)
- **HTTP Client**: Axios
- **Backend API**: MockAPI.io
- **Styling**: CSS3
- **Routing**: Vue Router

## 📦 Installation

### Requirements:
- Node.js (v16 or higher)
- npm or yarn

### Steps:

```bash
# Clone the repository
git clone https://690060a3ff8d792314b98cc4.mockapi.io/student-directory/students
cd student-directory

# Install packages
npm install

# Run development server
npm run dev
```

Open in browser: `http://localhost:5173`

## 🚀 Build and Deploy

```bash
# Create production build
npm run build
```

Build files will be in the `dist/` folder. Deploy to Netlify, Vercel, or GitHub Pages.

## 📂 Project Structure
```
src/
├── components/
│   ├── LoadingSpinner.vue
│   ├── Modal.vue
│   ├── SearchBar.vue
│   ├── StudentCard.vue
│   ├── StudentForm.vue
│   └── StudentList.vue
├── services/
│   └── api.js
├── views/
│   └── HomeView.vue
└── App.vue
```

## 🔧 API Configuration

1. Go to https://mockapi.io and create a new project
2. Create a `students` resource with schema:
   - `name`, `age`, `group`, `email`, `profession`, `about`, `avatar`
3. Update `src/services/api.js`:
```javascript
const API_URL = 'https://690060a3ff8d792314b98cc4.mockapi.io/student-directory/students';
```

## 📖 Usage

- **Add Student**: Click " New Student" button, fill form, save
- **Edit Student**: Click " Edit" on card, modify data, save
- **Delete Student**: Click " Delete" on card, confirm
- **Search**: Type student name in search field
- **Filter**: Select group from dropdown

## 🎯 Key Features

### CRUD Operations
Full Create, Read, Update, Delete functionality via REST API

### UI/UX
- MacOS Terminal design
- Smooth animations and hover effects
- Responsive layout
- Loading states and error handling

## 🔮 Future Plans

- [ ] Pagination
- [ ] Sorting (by name, age)
- [ ] Dark/Light mode
- [ ] Excel/CSV export
- [ ] Authentication

## 👨‍💻 Author
 Damir Rahymberdi
 
**[Your Name]**
- GitHub: [damirrakhymberdi](https://github.com/damirrakhymberdi)
- Email: damirrahymberdi662@gmail.com

## 📄 License

MIT License

---

Made with ❤️ using Vue.js