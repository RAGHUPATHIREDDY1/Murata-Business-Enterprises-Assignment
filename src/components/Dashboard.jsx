import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Home from "./Home";
import Employees from "./Employees";

function Dashboard() {

  const [active, setActive] =
    useState("home");

  const [media, setMedia] =
    useState("");

  return (
    <div>

      <Header />

      <div className="dashboard-layout">

        <Sidebar
          active={active}
          setActive={setActive}
        />

        <div className="main-content">

          {active === "home" ? (
            <Home
              media={media}
              setMedia={setMedia}
            />
          ) : (
            <Employees media={media} />
          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;