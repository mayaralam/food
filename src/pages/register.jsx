import { ErrorMessage, Field, Form, Formik } from "formik";
import tripcov from "../assets/tripcov.jpg";
import * as yup from "yup";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
export default function registration() {
  const Navigate = useNavigate();
  const validationSchema = yup.object({
    email: yup.string().email("Invalid email format").required("Required"),
    password: yup.string().min(6, "Minimum 6 characters").required("Required"),
    username: yup.string().min(3, "Minimum 3 characters").required("Required"),
  });
  const handleSubmit = (values, { resetForm }) => {
    const newUser = {
      username: values.username,
      email: values.email,
      password: values.password,
    };
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));
    Swal.fire({
      title: "تم انشاء الحساب بنجاح!",
      icon: "success",
      draggable: true,
    });
    resetForm();
    Navigate("/login");
  };
  return (
    <div
      className="w-screen h-screen bg-cover bg-center flex items-center justify-center "
      style={{ backgroundImage: `url(${tripcov})` }}
    >
      <div
        className="h-screen w-screen flex  items-center justify-center "
        dir="rtl"
      >
        <Formik
          initialValues={{ email: "", password: "", username: ""}}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          <Form className="flex flex-col gap-4  bg-opacity-50 p-10 rounded-lg  bg-black/40 text-white w-80 sm:w-96">
            <h1 className="text-white text-3xl text-center opacity-80">
              إنشاء حساب جديد
            </h1>
            <h1 className="text-white text-3xl text-center opacity-80">
              قم بملء البيانات التالية لإنشاء حسابك
            </h1>
            <div>
              <label htmlFor="username">الاسم الكامل :</label>
              <Field
                className="input  focus:outline-none mt-3 text-black dark:text-white"
                id="username"
                name="username"
                placeholder="أدخل اسمك الكامل"
              />
              <ErrorMessage
                name="username"
                component="div"
                className="text-red-600"
              />
            </div>
            <div>
              <label htmlFor="email">البريد الإلكتروني  :</label>
              <Field
                className="input  focus:outline-none mt-3 text-black dark:text-white"
                id="email"
                name="email"
                placeholder="example@email.com"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-600"
              />
            </div>
            <div>
              <label htmlFor="password">كلمة المرور :</label>
              <Field
                className="input  focus:outline-none mt-3 text-black dark:text-white"
                id="password"
                name="password"
                placeholder="أدخل كلمة المرور"
                type="password"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-600"
              />
            </div>
            <button
              className="bg-orange-600 hover:bg-blue-600 cursor-pointer text-white py-2 px-4 rounded mt-4"
              type="submit"
            >
              انشاء حساب
            </button>
            <div className="flex gap-2">
              <p className="text-white font-light">هل لديك حساب بالفعل؟</p>
              <a href="/login" className="cursor-pointer text-orange-600 text-shadow-lg/70 text-shadow-orange-600 font-light">
                تسجيل الدخول
              </a>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
