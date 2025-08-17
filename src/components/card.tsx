"use client";

import { Button, Input, message } from "antd";
import { setCookie } from "cookies-next";
import { useState } from "react";

const CardApp = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [messageApi, contextHolder] = message.useMessage();
  const loginHandler = async () => {
    const getData = await fetch("https://randomuser.me/api/?results=1&nat=us");
    const getResponse = await getData.json();

    messageApi.open({
      type: "success",
      content: "Login Success",
    });

    setCookie("userData", getResponse, {
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    location.replace("/dashboard");
  };

  return (
    <>
      {contextHolder}
      <div className="border flex flex-col gap-3 p-6 border-zinc-200 w-1/5  rounded-lg">
        <h1 className="text-3xl w-full text-center mb-6">Hi Dekamond 👋</h1>
        <Input
          onChange={(e) => setUserName(e.target.value)}
          size="large"
          placeholder="Username"
        />
        <Input
          onChange={(e) => setPassword(e.target.value)}
          size="large"
          type="password"
          placeholder="Password"
        />
        <Button onClick={loginHandler} type="primary" size="large">
          Login
        </Button>
      </div>
    </>
  );
};

export default CardApp;
