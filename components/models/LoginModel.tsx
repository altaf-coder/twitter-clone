"use client";
import useLoginModel from "@/hooks/useLoginModel";
import { useCallback, useState } from "react";
import Input from "../Input";
import Model from "../Model";
import useRegisterModel from "@/hooks/useRegisterModel";
import { signIn } from "next-auth/react";

const LoginModel = () => {
  // const loginModel = useLoginModel
  const { iisOpen, oonOpen, oonClose } = useLoginModel();
  const { isOpen, onOpen, onClose } = useRegisterModel();
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [loading, setloading] = useState(false);
  const onToogle = useCallback(() => {
    if (loading) {
      return;
    }
    oonClose();
    onOpen();
  }, [loading, oonClose, onOpen]);
  const onSubmit = useCallback(async () => {
    try {
      setloading(true);
      await signIn("credentials", { email, password });
      oonClose();
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  }, [email, password, oonClose]);
  const bodyContent = (
    <div className="flex flex-col gap-4">
      <Input
        placeholder="Email"
        onChange={(e) => setemail(e.target.value)}
        value={email}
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
        Have not an Account
        <span
          className="text-white cursor-pointer hover:underline"
          onClick={onToogle}
        >
          {" "}
          Register
        </span>
      </p>
    </div>
  );
  return (
    <Model
      disabled={loading}
      isOpen={iisOpen}
      title="Login"
      actionLabel="Sign Up"
      onClose={oonClose}
      onSubmit={onSubmit}
      body={bodyContent}
      footer={footerContent}
    />
  );
};

export default LoginModel;
