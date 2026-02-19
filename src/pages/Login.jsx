import Input from "../components/Input";
import Button from "../components/Button";
import { useState } from "react";

const Login = () => {

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });

  const onChange = (e) => {
    const { name, value } = e.target

    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  }

  const Validate = () => {
    let errors = {};
    const { email, password } = form;

    // Email
    const emailRegex =
      /^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?\.[a-zA-Z]{2,}$/;

    if (!email.trim()) {
      errors.email = "Email address is required";
    } else if (!emailRegex.test(email)) {
      errors.email = "Please provide a valid email address";
    }

    // Password
    if (!password.trim()) {
      errors.password = "Password is required";
    } else {
      if (password.length < 8) {
        errors.password = "Password must be at least 8 characters long";
      } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        errors.password =
          "Password must contain uppercase, lowercase, and number";
      }
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const onLogin = () => {
    if (Validate()) {
      alert("Login Successfully");
    }

  }
  return (
    <div className="screen-shell">
      <div className="w-[360px] p-6 shadow">
            {/* Header */}
        <h2 className="text-2xl font-bold mb-2">Signin to your PopX account</h2>
        <p className="text-textGray mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
              {/* Form part */}
        <Input name="email" label="Email address" type="email" placeholder="Enter email"
          value={form.email} required={true} onChange={onChange} error={errors.email} />

        <Input name="password" label="Password" type="password" placeholder="Enter password"
          value={form.password} required={true} onChange={onChange} error={errors.password} />
              {/* Login button */}
        <Button text="Login" onClick={onLogin} />
      </div>
    </div>
  );
};

export default Login;
