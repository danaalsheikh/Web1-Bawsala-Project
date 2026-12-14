import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const color = message.startsWith("تم") ? "text-green-600" : "text-red-600";

  function handleLogin() {
    if (email === "" || password === "") {
      setMessage("يرجى تعبئة جميع الحقول.");
    } else if (!email.includes("@")) {
      setMessage("يرجى إدخال بريد إلكتروني صحيح.");
    } else if (password.length < 6) {
      setMessage("يجب ألا تقل كلمة المرور عن 6 خانات.");
    } else {
      setMessage("تم تسجيل الدخول بنجاح .");
      navigate("/");
    }
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 my-10 max-w-md mx-auto flex flex-col gap-4">
      <h1 className="text-navy text-2xl font-bold text-center">تسجيل الدخول</h1>
      <p className="text-slate-600 text-center">
        أهلاً بكم في بوصلة، يرجى إدخال بياناتكم للمتابعة.
      </p>

      <label className="flex flex-col gap-1 text-navy">
        البريد الإلكتروني
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded-lg p-2"
        />
      </label>

      <label className="flex flex-col gap-1 text-navy">
        كلمة المرور
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded-lg p-2"
        />
      </label>

      <button onClick={handleLogin} className="bg-ocean text-white rounded-lg p-2">
        تسجيل الدخول
      </button>

      <p className={`text-center ${color}`}>{message}</p>
    </div>
  );
}