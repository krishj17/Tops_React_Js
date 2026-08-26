import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";

const loginSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email format").required("Email is required"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export default function LoginForm() {
  const [data, setData] = useState(null);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-50 rounded">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={loginSchema}
        onSubmit={(values, { resetForm }) => {
          setData(values);
          resetForm();
        }}
      >
        {({ values, errors, touched, handleChange }) => (
          <Form className="space-y-4">
            <div>
              <label className="block text-sm">Email</label>
              <input
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              {errors.email && touched.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm">Password</label>
              <input
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              {errors.password && touched.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">Submit</button>
          </Form>
        )}
      </Formik>

      {data && (
        <div className="mt-6 p-4 bg-white border rounded">
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Password:</strong> {data.password}</p>
        </div>
      )}
    </div>
  );
}
