import { Button } from "antd";
import CardApp from "../components/card";

export default function Home() {
  return (
    <div className="w-full flex flex-col gap-3 h-dvh items-center justify-center">
      <span className="text-2xl">
        Hi Dear Welcome ✌ To Dekamond Auth System.
      </span>
      <a href="/auth/login">
        <Button type="primary" size="large">
          Signin
        </Button>
      </a>
    </div>
  );
}
