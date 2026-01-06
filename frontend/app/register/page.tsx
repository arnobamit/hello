"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validations";
import { useRouter } from "next/navigation";
import axios from "axios";
import Input from "@/components/Input";

export default function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      await axios.post("http://localhost:3001/register", data);
      alert("Registration Successful!");
      router.push("/login");
    } catch (error: any) {
      alert(
        "Error: " + (error.response?.data?.message || "Failed to register")
      );
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2 className="title">Create Account</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Full Name"
            type="text"
            register={register("fullName")}
            error={errors.fullName?.message as string}
          />
          <Input
            label="Username"
            type="text"
            register={register("username")}
            error={errors.username?.message as string}
          />
          <Input
            label="Email"
            type="email"
            register={register("email")}
            error={errors.email?.message as string}
          />
          <Input
            label="Phone"
            type="text"
            register={register("phone")}
            error={errors.phone?.message as string}
          />
          <Input
            label="Address"
            type="text"
            register={register("address")}
            error={errors.address?.message as string}
          />

          {/* Gender */}
          <div className="input-group">
            <label className="input-label">Gender</label>
            <select {...register("gender")} className="input">
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <Input
            label="Password"
            type="password"
            register={register("password")}
            error={errors.password?.message as string}
          />

          <button type="submit" className="btn btn-success">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
