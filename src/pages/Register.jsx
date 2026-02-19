import Input from "../components/Input";
import Button from "../components/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "Marry Doe",
    phoneNumber: "Marry Doe",
    email: "Marry Doe",
    password: "Marry Doe",
    companyName: "Marry Doe",
    Agency: "Yes",
  });
  const [errors, setErrors] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    Agency: "",
  });

  const Validate = () => {
    let errors = {};
    const { fullName, phoneNumber, email, password } = form;
    // Full Name
    if (!fullName.trim()) {
      errors.fullName = "Full name is required";
    } else if (!/^[a-zA-Z\s]+$/.test(fullName)) {
      errors.fullName = "Only alphabets and spaces are allowed";
    }

    // Phone Number
    if (!phoneNumber.trim()) {
      errors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(phoneNumber)) {
      errors.phoneNumber = "Please provide a valid phone number";
    }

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
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const onSubmit = () => {
    if (Validate()) {
      localStorage.setItem(
        "data",
        JSON.stringify({ name: form.fullName, email: form.email })
      );
      navigate("/account");
    }
  };
  return (
    <div className="screen-shell">
      <div className="w-[360px] p-6 shadow">
        <h2 className="text-2xl font-bold mb-4">Create your PopX account</h2>
          {/* Form part */}
        <Input
          name="fullName"
          label="Full Name"
          placeholder="Enter your name"
          value={form.fullName}
          required={true}
          onChange={onChange}
          error={errors.fullName}
        />

        <Input
          name="phoneNumber"
          label="Phone number"
          placeholder="Enter phone number"
          value={form.phoneNumber}
          required={true}
          onChange={onChange}
          error={errors.phoneNumber}
        />

        <Input
          name="email"
          label="Email address"
          type="email"
          placeholder="Enter email"
          value={form.email}
          required={true}
          onChange={onChange}
          error={errors.email}
        />

        <Input
          name="password"
          label="Password"
          type="password"
          placeholder="Enter password"
          value={form.password}
          required={true}
          onChange={onChange}
          error={errors.password}
        />

        <Input
          name="companyName"
          label="Company name"
          placeholder="Enter company name"
          value={form.companyName}
          onChange={onChange}
        />

        <div className="mb-6">
          <p className="text-sm mb-2">Are you an Agency?</p>
          <label className="mr-4 text-sm">
            <input
              type="radio"
              value="Yes"
              name="Agency"
              className="accent-primary w-4 h-4"
              onChange={onChange}
              checked={form.Agency == "Yes"}
            />{" "}
            Yes
          </label>

          <label className="text-sm">
            <input
              type="radio"
              value="No"
              name="Agency"
              className="accent-primary w-4 h-4"
              onChange={onChange}
              checked={form.Agency == "No"}
            />{" "}
            No
          </label>
        </div>
           {/* Submit button */}
        <Button text="Create Account" onClick={onSubmit} />
      </div>
    </div>
  );
};

export default Register;
