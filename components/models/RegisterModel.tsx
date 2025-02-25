"use client";
import useLoginModel from "@/hooks/useLoginModel";
import { useCallback, useState } from "react";
import Input from "../Input";
import Model from "../Model";
import useRegisterModel from "@/hooks/useRegisterModel";
import axios from "axios";
import { toast } from "react-hot-toast";
import { signIn } from "next-auth/react";

const RegisterModel = () => {
  // const loginModel = useLoginModel
  const { iisOpen, oonOpen, oonClose } = useLoginModel();
  const { isOpen, onOpen, onClose } = useRegisterModel();

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [name, setname] = useState("");
  const [loading, setloading] = useState(false);
  const [username, setusername] = useState("");
  const onToogle = useCallback(() => {
    if (loading) {
      return;
    }
    oonOpen();
    onClose();
  }, [loading, onClose, oonOpen]);
  const onSubmit = useCallback(async () => {
    try {
      setloading(true);
      await axios.post("/api/register", { email, password, name, username });
      toast.success("Account Created");
      signIn("credentials", { email, password });
      onClose();
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    } finally {
      setloading(false);
    }
  }, [useRegisterModel, email, password, name, username]);
  const bodyContent = (
    <div className="flex flex-col gap-4">
      <Input
        placeholder="Email"
        onChange={(e) => setemail(e.target.value)}
        value={email}
        disabled={loading}
      />
      <Input
        placeholder="Name"
        onChange={(e) => setname(e.target.value)}
        value={name}
        disabled={loading}
      />
      <Input
        placeholder="UserName"
        onChange={(e) => setusername(e.target.value)}
        value={username}
        disabled={loading}
      />
      <Input
        placeholder="Password"
        onChange={(e) => setpassword(e.target.value)}
        value={password}
        disabled={loading}
      />
    </div>
  );
  const footerContent = (
    <div className="text-neutral-400 text-center mt-4">
      <p>
        Already have an Account
        <span
          className="text-white cursor-pointer hover:underline"
          onClick={onToogle}
        >
          {" "}
          Sign In
        </span>
      </p>
    </div>
  );
  return (
    <Model
      disabled={loading}
      isOpen={isOpen}
      title="Create An Account"
      actionLabel="Register"
      onClose={onClose}
      onSubmit={onSubmit}
      body={bodyContent}
      footer={footerContent}
    />
  );
};

export default RegisterModel;
