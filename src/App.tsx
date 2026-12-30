import { Title } from "@solidjs/meta";
import { Loading } from "solid-js";
import { Router } from "./router";
import { APP_NAME } from "@/shared/constants/app";
import "@/styles/global.css";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>{APP_NAME}</Title>

          <Loading fallback={<main>読み込み中...</main>}>{props.children}</Loading>
        </>
      )}
    </Router>
  );
}
