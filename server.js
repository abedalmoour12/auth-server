const express = require('express');
const app = express();
app.use(express.json());

// قاعدة بيانات تجريبية لتخزين المستخدمين
const licensesDB = [
    { userId: "4Z2ADK", status: "active", expiryDate: "2027-08-11T22:47:00Z" }
];

// مسار التحقق من الترخيص
app.post('/api/verify', (req, res) => {
    const { userId } = req.body;
    
    const user = licensesDB.find(u => u.userId === userId);
    
    if (!user) {
        return res.json({ success: false, message: "معرف المستخدم غير موجود!" });
    }

    const isExpired = new Date() > new Date(user.expiryDate);
    if (isExpired || user.status !== "active") {
        return res.json({ success: false, message: "عذراً، الاشتراك منتهي أو الحساب معطل!" });
    }

    return res.json({ 
        success: true, 
        message: "أهلاً بك، تم التحقق من الاشتراك بنجاح!",
        expiryDate: user.expiryDate 
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
