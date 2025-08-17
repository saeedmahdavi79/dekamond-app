"use client";

import { ApiResponse } from "@/utils/types";
import { Button, Result } from "antd";
import { deleteCookie } from "cookies-next";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";

const DashboardDeka = () => {
  const [dataUser, setDataUser] = useState<ApiResponse | null>(null);

  useEffect(() => {
    try {
      const userDataCookie = Cookies.get("userData");

      if (!userDataCookie) {
        location.replace("/auth/login");
        throw new Error("User data cookie not found");
      }

      const parsedData: ApiResponse = JSON.parse(userDataCookie);

      setDataUser(parsedData);
    } catch (error) {
      console.error("Failed to load user data:", error);
      setDataUser(null);
    }
  }, []);

  const logout = () => {
    deleteCookie("userData");
    location.replace("/auth/login");
  };

  return (
    <Result
      status="success"
      title={`Welcome To Dekamond Dashboard , ${dataUser?.results[0].name.title} ${dataUser?.results[0].name.first} ${dataUser?.results[0].name.last}`}
      subTitle=""
      extra={[
        <Button type="primary" key="console">
          Say Hello
        </Button>,
        <Button onClick={logout} key="buy">
          Logout
        </Button>,
      ]}
    />
  );
};

export default DashboardDeka;
