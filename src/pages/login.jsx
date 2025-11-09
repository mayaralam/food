import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import tripcov from "../assets/tripcov.jpg";
import Swal from 'sweetalert2'
import { useNavigate } from "react-router-dom";
export default function login() {
  const navigate = useNavigate();
  const validationSchema = yup.object({
    loginInput: yup
      .string()
      .required("Required")
      .test("is-valid", "Enter a valid email or phone number", (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10,15}$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      }),
    password: yup.string().required("Required"),
  });

  const handleLogin = (values, { resetForm }) => {
    const { loginInput, password } = values;
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) =>
        (u.email === loginInput || u.phone === loginInput) &&
        u.password === password
    );

    if (foundUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      Swal.fire({
        title: `مرحبا, ${foundUser.username}!`,
        icon: "success",
        draggable: true,
      });
      resetForm();
      navigate("/");
    } else {
      Swal.fire({
        icon: "error",
        title: "خطأ في تسجيل الدخول",
        text: "البريد الإلكتروني أو كلمة المرور غير صحيحة!",
      });
    }
  };
  return (
    <div
      className="w-screen h-screen bg-cover bg-center flex items-center justify-center "
      style={{ backgroundImage: `url(${tripcov})` }}
    >
      <div
        className="h-screen w-screen flex  items-center justify-center"
        dir="rtl"
      >
        <Formik
          initialValues={{ loginInput: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleLogin}
        >
          <Form className="flex flex-col gap-4 bg-opacity-50 p-10 rounded-lg bg-black/40 text-white w-80 sm:w-96">
            <h1 className="text-white text-3xl text-center opacity-80">
              مرحباً بك
            </h1>
            <h1 className="text-white text-3xl text-center opacity-80 mb-4">
              قم بتسجيل الدخول للوصول إلى حسابك
            </h1>
            <div>
              <label htmlFor="loginInput">
                البريد الإلكتروني او رقم الهاتف:
              </label>
              <Field
                className="input focus:outline-none  px-2 py-1 rounded mt-3 text-black dark:text-white"
                id="loginInput"
                name="loginInput"
                placeholder="أدخل رقم الهاتف او الايميل الخاص بك"
              />
              <ErrorMessage
                name="loginInput"
                component="div"
                className="text-red-400 text-sm"
              />
            </div>
            <div>
              <label htmlFor="password">كلمة المرور:</label>
              <Field
                className="input focus:outline-none px-2 py-1 rounded mt-3 text-black dark:text-white"
                id="password"
                name="password"
                placeholder="أدخل كلمة المرور"
                type="password"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-400 text-sm"
              />
            </div>
            <button
              type="submit"
              className="cursor-pointer bg-orange-600 hover:bg-blue-600 text-white py-2 px-4 rounded mt-4"
            >
              تسجيل الدخول
            </button>
            <div className="flex gap-2">
              <p className="text-white font-light">ليس لديك حساب؟ </p>
              <a
                href="/register"
                className="cursor-pointer text-orange-600 text-shadow-lg/70 text-shadow-orange-600 font-light"
              >
                سجل الآن
              </a>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
