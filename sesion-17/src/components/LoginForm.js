import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const LoginForm = () => {
  const initialValues = { email: "", password: "" };

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email format").required("Required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Required"),
  });

  const handleSubmit = (values) => {
    console.log("Form data:", values);
    alert(`Email: ${values.email}, Password: ${values.password}`);
  };

  return (
    <div>
      <h2>Login Form</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ touched, errors }) => (
          <Form>
            <div>
              <label>Email: </label>
              <Field type="email" name="email" />
              {touched.email && <ErrorMessage name="email" component="div" />}
            </div>
            <div>
              <label>Password: </label>
              <Field type="password" name="password" />
              {touched.password && (
                <ErrorMessage name="password" component="div" />
              )}
            </div>
            <button type="submit">Login</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginForm;
